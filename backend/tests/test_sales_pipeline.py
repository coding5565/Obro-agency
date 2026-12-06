"""Sotuv voronkasi (Notion «Bizneslar ro'yxati») va saytdagi «Bepul audit» formasi."""
import pytest
from rest_framework.test import APIClient

from apps.catalog.models import Tariff
from apps.clients.models import Client, SocialAccount
from apps.clients.services import instagram_username
from apps.notifications.models import Notification
from tests.conftest import api_for

AUDIT_URL = "/api/v1/public/audit/"
FORM = {"full_name": "Dilnoza", "phone": "90 123 45 67", "instagram": "https://www.instagram.com/Nur_Klinika/?igsh=x"}


@pytest.mark.parametrize("raw, expected", [
    ("@obroagency", "obroagency"),
    ("obroagency", "obroagency"),
    ("https://instagram.com/obro.agency/", "obro.agency"),
    ("instagram.com/Obro_Agency?igsh=abc", "obro_agency"),
    ("", ""),
    ("salom dunyo!", ""),
])
def test_instagram_username(raw, expected):
    assert instagram_username(raw) == expected


class TestAuditForm:
    def test_creates_lead_in_pipeline_once_a_day(self, rahbar):
        first = APIClient().post(AUDIT_URL, FORM, format="json")
        assert first.status_code == 201
        client = Client.objects.get(name="@nur_klinika")
        assert client.status == "lead" and client.stage == "new" and client.source == "Sayt: bepul audit"
        assert client.contacts.get().phone == "+998901234567"
        assert client.social_accounts.get().username == "nur_klinika"
        assert Notification.objects.filter(user=rahbar, kind="client.lead", link=f"/app/clients/{client.pk}").exists()
        # Takroriy bosish yangi lid ochmaydi.
        assert APIClient().post(AUDIT_URL, FORM, format="json").status_code == 201
        assert Client.objects.filter(source="Sayt: bepul audit").count() == 1

    def test_validation_errors_per_field(self, db):
        bad = APIClient().post(AUDIT_URL, {"full_name": "", "phone": "12", "instagram": "!!"}, format="json")
        assert bad.status_code == 400
        assert {"full_name", "phone", "instagram"} <= set(bad.data)
        assert not Client.objects.exists()

    def test_honeypot_creates_nothing(self, db):
        response = APIClient().post(AUDIT_URL, {**FORM, "website": "http://spam"}, format="json")
        assert response.status_code == 201
        assert not Client.objects.exists()

    def test_taken_instagram_is_not_duplicated(self, project):
        SocialAccount.objects.create(client=project.client, platform="instagram", username="nur_klinika")
        assert APIClient().post(AUDIT_URL, FORM, format="json").status_code == 201
        lead = Client.objects.get(name="@nur_klinika")
        assert not lead.social_accounts.exists()

    def test_logged_in_token_is_ignored(self, client_user):
        # Kabinetga kirgan mijoz ham formani yubora oladi (token kerak emas, xalaqit ham bermaydi).
        assert api_for(client_user).post(AUDIT_URL, FORM, format="json").status_code == 201


class TestPipelineFields:
    def test_manager_moves_lead_through_stages(self, rahbar):
        lead = Client.objects.create(name="Mebel uyi", niche="furniture")
        basic = Tariff.objects.get(code="basic")
        api = api_for(rahbar)
        response = api.patch(f"/api/v1/clients/{lead.pk}/", {
            "stage": "proposal", "owner": rahbar.pk, "audit_score": 62, "next_step": "Taklifni qayta qo‘ng‘iroq",
            "next_step_date": "2026-12-10", "last_contact_at": "2026-12-06", "expected_amount": "800",
            "runs_ads": False, "offered_tariff": basic.pk,
        }, format="json")
        assert response.status_code == 200, response.data
        assert response.data["stage_label"] == "Taklif yuborildi"
        assert response.data["owner_name"] == "Rahbar" and response.data["offered_tariff_name"] == basic.name
        assert response.data["niche_label"] == "Mebel"
        listed = api.get("/api/v1/clients/", {"stage": "proposal"}).data["results"]
        assert [c["id"] for c in listed] == [lead.pk]
        from apps.core.models import AuditLog

        assert AuditLog.objects.filter(action="client.update", entity_id=str(lead.pk)).exists()

    def test_score_limit_and_owner_must_be_team(self, rahbar, client_user):
        lead = Client.objects.create(name="Lid")
        api = api_for(rahbar)
        assert api.patch(f"/api/v1/clients/{lead.pk}/", {"audit_score": 101}, format="json").status_code == 400
        assert api.patch(f"/api/v1/clients/{lead.pk}/", {"owner": client_user.pk}, format="json").status_code == 400

    def test_team_member_does_not_see_expected_amount(self, team, project):
        Client.objects.filter(pk=project.client_id).update(expected_amount=1000)
        data = api_for(team["smm"]).get(f"/api/v1/clients/{project.client_id}/").data
        assert "expected_amount" not in data and "notes" not in data
        assert api_for(team["smm"]).patch(f"/api/v1/clients/{project.client_id}/", {"stage": "lost"},
                                          format="json").status_code == 403

    def test_search_by_phone_and_instagram(self, rahbar):
        APIClient().post(AUDIT_URL, FORM, format="json")
        api = api_for(rahbar)
        assert api.get("/api/v1/clients/", {"search": "4567"}).data["count"] == 1
        assert api.get("/api/v1/clients/", {"search": "nur_kli"}).data["count"] == 1


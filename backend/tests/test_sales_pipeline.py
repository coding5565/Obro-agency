"""Sotuv voronkasi (Notion «Bizneslar ro'yxati») va saytdagi «Bepul audit» formasi."""
import pytest
from django.core.cache import cache
from rest_framework.test import APIClient
from rest_framework.throttling import ScopedRateThrottle

from apps.catalog.models import Tariff
from apps.clients.models import Client, Project, ProjectAssignment, SocialAccount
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
    # Post, reels va boshqa sahifa havolalaridan sahifa nomi chiqmaydi — bo'sh qaytadi (formada xato).
    ("https://www.instagram.com/p/C9xyz123/?igsh=abc", ""),
    ("instagram.com/reel/C9xyz/", ""),
    ("instagram.com/explore", ""),
    ("https://instagram.com", ""),
    ("instagram.com/stories/nur_klinika/123", "nur_klinika"),
    ("https://instagram.com/_u/nur_klinika", "nur_klinika"),
    ("https://www.instagram.com/nur_klinika?utm_source=qr", "nur_klinika"),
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

    def test_non_object_body_is_400_not_500(self, db):
        for body in ([1, 2], "abc"):
            assert APIClient().post(AUDIT_URL, body, format="json").status_code == 400

    def test_spoofed_forwarded_for_does_not_bypass_ip_limit(self, db, settings, monkeypatch):
        # Serverdagidek: nginx yagona proksi va haqiqiy IP'ni X-Forwarded-For oxiriga qo'shadi.
        settings.REST_FRAMEWORK = {**settings.REST_FRAMEWORK, "NUM_PROXIES": 1}
        monkeypatch.setattr(ScopedRateThrottle, "THROTTLE_RATES", {"public_form": "2/hour"})
        cache.clear()
        codes = [APIClient().post(AUDIT_URL, {**FORM, "phone": f"90 000 00 0{i}", "instagram": f"lid_{i}"},
                                  format="json", HTTP_X_FORWARDED_FOR=f"10.0.0.{i}, 5.5.5.5").status_code
                 for i in range(4)]
        assert codes == [201, 201, 429, 429]
        assert Client.objects.count() == 2

    def test_hourly_cap_stops_floods(self, rahbar, monkeypatch):
        monkeypatch.setattr("apps.clients.services.AUDIT_HOURLY_CAP", 2)
        codes = [APIClient().post(AUDIT_URL, {**FORM, "phone": f"90 000 00 0{i}", "instagram": f"lid_{i}"},
                                  format="json").status_code for i in range(3)]
        assert codes == [201, 201, 429]
        assert Notification.objects.filter(user=rahbar, kind="client.lead").count() == 2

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

    def test_signed_client_lands_in_won_stage(self, rahbar):
        api = api_for(rahbar)
        created = api.post("/api/v1/clients/", {"name": "Imzolangan", "status": "active"}, format="json")
        assert created.status_code == 201 and created.data["stage"] == "won"
        lead = Client.objects.create(name="Lid", stage="meeting")
        assert api.patch(f"/api/v1/clients/{lead.pk}/", {"status": "active"}, format="json").data["stage"] == "won"
        # Qo'lda tanlangan bosqich va holatga tegmaydigan tahrir bosqichni o'zgartirmaydi.
        upsell = Client.objects.create(name="Qo‘shimcha taklif", status="active", stage="proposal")
        assert api.patch(f"/api/v1/clients/{upsell.pk}/", {"next_step": "Qo‘ng‘iroq"},
                         format="json").data["stage"] == "proposal"

    def test_unchanged_inactive_owner_does_not_block_saving(self, rahbar, team):
        lead = Client.objects.create(name="Lid", owner=team["smm"])
        team["smm"].is_active = False
        team["smm"].save(update_fields=["is_active"])
        body = {"owner": team["smm"].pk, "next_step": "Yozish"}
        response = api_for(rahbar).patch(f"/api/v1/clients/{lead.pk}/", body, format="json")
        assert response.status_code == 200, response.data
        other = Client.objects.create(name="Boshqa lid")
        assert api_for(rahbar).patch(f"/api/v1/clients/{other.pk}/", {"owner": team["smm"].pk},
                                     format="json").status_code == 400

    def test_cannot_sort_by_hidden_amount(self, team, project, other_project):
        from tests.conftest import make_project

        second = make_project("Aa mijoz", "basic", {"smm": team["smm"]})
        Client.objects.filter(pk=project.client_id).update(expected_amount=10)
        Client.objects.filter(pk=second.client_id).update(expected_amount=5000)
        rows = api_for(team["smm"]).get("/api/v1/clients/", {"ordering": "-expected_amount"}).data["results"]
        assert [r["name"] for r in rows] == ["Aa mijoz", "Klinika A"]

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



WORKSHOP_URL = "/api/v1/public/workshop/"
WORKSHOP_FORM = {"full_name": "Sardor", "phone": "+998 91 234 56 78", "business": "cafe"}


class TestWorkshopForm:
    def test_registration_creates_lead_and_notifies(self, rahbar):
        res = APIClient().post(WORKSHOP_URL, WORKSHOP_FORM, format="json")
        assert res.status_code == 201
        client = Client.objects.get(source="Workshop: 19-dekabr 2026")
        assert client.name == "Sardor" and client.status == "lead" and client.stage == "new"
        assert client.niche == "restaurant"
        assert client.contacts.get().phone == "+998912345678"
        assert "Kafe / restoran" in client.notes
        assert Notification.objects.filter(user=rahbar, kind="client.lead", link=f"/app/clients/{client.pk}").exists()

    def test_repeat_registration_is_idempotent(self, rahbar):
        APIClient().post(WORKSHOP_URL, WORKSHOP_FORM, format="json")
        again = APIClient().post(WORKSHOP_URL, {**WORKSHOP_FORM, "phone": "91 234 56 78"}, format="json")
        assert again.status_code == 201
        assert Client.objects.filter(source="Workshop: 19-dekabr 2026").count() == 1
        assert Notification.objects.filter(user=rahbar, kind="client.lead").count() == 1

    def test_existing_contact_gets_note_not_new_client(self, rahbar):
        old = Client.objects.create(name="Eski lid", status="lead", stage="contacted", source="Instagram: lid formasi")
        old.contacts.create(full_name="Sardor", phone="+998912345678", is_primary=True)
        assert APIClient().post(WORKSHOP_URL, WORKSHOP_FORM, format="json").status_code == 201
        old.refresh_from_db()
        assert Client.objects.count() == 1
        assert "Workshop" in old.notes and old.stage == "contacted"

    def test_validation_and_honeypot(self, db):
        bad = APIClient().post(WORKSHOP_URL, {"full_name": "", "phone": "12", "business": "xyz"}, format="json")
        assert bad.status_code == 400
        assert {"full_name", "phone", "business"} <= set(bad.data)
        bot = APIClient().post(WORKSHOP_URL, {**WORKSHOP_FORM, "website": "spam"}, format="json")
        assert bot.status_code == 201
        assert not Client.objects.exists()

    def test_incomplete_uzbek_number_is_rejected(self, db):
        for typo in ["+998 90 123 45 6", "+998 90 123 45 678", "90 123 45 6"]:
            res = APIClient().post(WORKSHOP_URL, {**WORKSHOP_FORM, "phone": typo}, format="json")
            assert res.status_code == 400 and "phone" in res.data, typo
        assert not Client.objects.exists()
        assert APIClient().post(WORKSHOP_URL, {**WORKSHOP_FORM, "phone": "998901234567"}, format="json").status_code == 201

    def test_hand_typed_crm_phone_is_matched(self, rahbar):
        old = Client.objects.create(name="Faol mijoz", status="active", stage="won", source="Tavsiya")
        old.contacts.create(full_name="Sardor", phone="91-234-56 78", is_primary=True)
        assert APIClient().post(WORKSHOP_URL, WORKSHOP_FORM, format="json").status_code == 201
        old.refresh_from_db()
        assert Client.objects.count() == 1
        assert "Workshop" in old.notes
        assert Notification.objects.get(user=rahbar, kind="client.lead").title.endswith("(CRM’da bor)")

    def test_over_hourly_cap_still_saves_without_notifying(self, rahbar, monkeypatch):
        from apps.clients import services
        monkeypatch.setattr(services, "WORKSHOP_HOURLY_CAP", 1)
        APIClient().post(WORKSHOP_URL, WORKSHOP_FORM, format="json")
        res = APIClient().post(WORKSHOP_URL, {**WORKSHOP_FORM, "phone": "90 765 43 21"}, format="json")
        assert res.status_code == 201
        assert Client.objects.filter(source="Workshop: 19-dekabr 2026").count() == 2
        assert Notification.objects.filter(user=rahbar, kind="client.lead").count() == 1

    def test_form_encoded_post_is_refused(self, db):
        res = APIClient().post(WORKSHOP_URL, WORKSHOP_FORM)
        assert res.status_code == 415
        assert not Client.objects.exists()


class TestSourceFilter:
    def test_workshop_filter_includes_existing_clients_with_note(self, rahbar):
        APIClient().post(WORKSHOP_URL, WORKSHOP_FORM, format="json")
        old = Client.objects.create(name="Eski mijoz", status="active", stage="won", source="Tavsiya")
        old.contacts.create(full_name="Ali", phone="+998907654321", is_primary=True)
        APIClient().post(WORKSHOP_URL, {**WORKSHOP_FORM, "full_name": "Ali", "phone": "90 765 43 21"}, format="json")
        Client.objects.create(name="Boshqa lid", source="Instagram: lid formasi")
        api = api_for(rahbar)
        res = api.get("/api/v1/clients/", {"source": "Workshop: 19-dekabr 2026"})
        assert res.status_code == 200
        assert {c["name"] for c in res.data["results"]} == {"Sardor", "Eski mijoz"}
        assert {c["name"] for c in api.get("/api/v1/clients/", {"source": "Tavsiya"}).data["results"]} == {"Eski mijoz"}
        sources = api.get("/api/v1/clients/sources/").data
        assert sources[0] == {"source": "Workshop: 19-dekabr 2026", "count": 2}
        assert {"source": "Instagram: lid formasi", "count": 1} in sources

    def test_sources_respect_visibility(self, project, team):
        # SMM izohni ko'rmaydi: izohdagi workshop qatori bo'yicha ham topa olmasin.
        project.client.source = "Tavsiya"
        project.client.notes = "Workshop «Instagram orqali mijoz topish» (19-dekabr 2026) uchun ro‘yxatdan o‘tdi. Biznesi: Klinika."
        project.client.save(update_fields=["source", "notes"])
        Client.objects.create(name="Begona lid", source="Workshop: 19-dekabr 2026")
        api = api_for(team["smm"])
        assert api.get("/api/v1/clients/sources/").data == [{"source": "Tavsiya", "count": 1}]
        assert api.get("/api/v1/clients/", {"source": "Workshop: 19-dekabr 2026"}).data["count"] == 0

    def test_sources_count_client_once_with_several_projects(self, project, team):
        # Shartnoma yangilangan mijoz: SMM ikkala loyihada ham bor — ro'yxatda u bitta mijoz.
        project.client.source = "Tavsiya"
        project.client.save(update_fields=["source"])
        second = Project.objects.create(client=project.client, tariff_version=project.tariff_version, price=project.price,
                                        currency=project.currency, start_date=project.start_date)
        ProjectAssignment.objects.create(project=second, user=team["smm"], position=team["smm"].positions.first(),
                                         started_at=project.start_date)
        api = api_for(team["smm"])
        assert api.get("/api/v1/clients/sources/").data == [{"source": "Tavsiya", "count": 1}]
        assert api.get("/api/v1/clients/", {"source": "Tavsiya"}).data["count"] == 1

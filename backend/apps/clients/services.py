"""Saytdan kelgan so'rovlar: potensial mijoz bo'lib CRM voronkasiga («Yangi» bosqich) tushadi."""
import re
from datetime import timedelta

from django.db import transaction
from django.utils import timezone
from rest_framework.exceptions import Throttled, ValidationError

from apps.accounts.models import User, normalize_phone
from apps.clients.models import Client, ClientContact, SocialAccount
from apps.notifications.services import notify
from common import access

AUDIT_SOURCE = "Sayt: bepul audit"
# Bir soatda saytdan shundan ko'p so'rov kelsa — bu hujum: yangi lid ochilmaydi, rahbarlar xabarga ko'milmaydi.
AUDIT_HOURLY_CAP = 30
_USERNAME = re.compile(r"^[a-z0-9._]{1,30}$")
# Profil emas, post/reels/sahifa havolalari: bulardan sahifa nomini bilib bo'lmaydi.
_NOT_PROFILE = {"p", "reel", "reels", "tv", "explore", "accounts", "direct", "about", "legal"}
# Bu bo'limlardan keyingi qism — sahifa nomi (instagram.com/stories/nom/…, instagram.com/_u/nom).
_PREFIXED = {"stories", "_u"}


def instagram_username(raw):
    """«@nom», «nom» yoki «instagram.com/nom/?igsh=…» → «nom». Aniqlab bo'lmasa bo'sh satr."""
    text = (raw or "").strip().lower()
    if "instagram.com" in text:
        path = text.split("instagram.com", 1)[1]
        parts = [part for part in re.split(r"[/?#]", path.split("?", 1)[0].split("#", 1)[0]) if part]
        if parts and parts[0] in _PREFIXED:
            parts = parts[1:]
        if not parts or parts[0] in _NOT_PROFILE:
            return ""
        text = parts[0]
    text = text.lstrip("@")
    return text if _USERNAME.match(text) else ""


def create_audit_request(*, full_name, phone, instagram):
    """Bepul audit so'rovi. Bir raqamdan bir kunda bitta lid ochiladi, rahbarlarga xabar boradi."""
    phone = normalize_phone(phone)
    full_name = (full_name or "").strip()[:150]
    errors = {}
    if not full_name:
        errors["full_name"] = "Ismingizni yozing."
    if not 12 <= len(phone) <= 16:
        errors["phone"] = "Telefon raqamini to‘g‘ri yozing, masalan 90 123 45 67."
    username = instagram_username(instagram)
    if not username:
        errors["instagram"] = "Instagram sahifa nomini yozing (post havolasi emas), masalan @obroagency."
    if errors:
        raise ValidationError(errors)

    now = timezone.now()
    recent = ClientContact.objects.select_related("client").filter(
        phone=phone, client__status="lead", client__created_at__gte=now - timedelta(days=1)).first()
    if recent:
        return recent.client, False
    if Client.objects.filter(source=AUDIT_SOURCE, created_at__gte=now - timedelta(hours=1)).count() >= AUDIT_HOURLY_CAP:
        raise Throttled(detail="Hozir so‘rovlar juda ko‘p. Iltimos, qo‘ng‘iroq qiling: +998 93 644 40 39.")
    with transaction.atomic():
        client = Client.objects.create(
            name=f"@{username}", status="lead", stage="new", source=AUDIT_SOURCE,
            notes=(f"Saytdan bepul audit so‘rovi. Instagram: https://instagram.com/{username}\n"
                   f"Kiritilgani: {str(instagram)[:200]}"),
        )
        ClientContact.objects.create(client=client, full_name=full_name, phone=phone, is_primary=True)
        if not SocialAccount.objects.filter(platform="instagram", username__iexact=username).exists():
            SocialAccount.objects.create(client=client, platform="instagram", username=username,
                                         url=f"https://instagram.com/{username}")
    managers = User.objects.filter(role__in=access.MANAGEMENT_ROLES, is_active=True)
    notify(managers, "client.lead", f"Saytdan bepul audit so‘rovi: @{username}", body=f"{full_name} · {phone}",
           link=f"/app/clients/{client.pk}")
    return client, True

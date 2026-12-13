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


# ───────────────────────── Workshop ro'yxati ─────────────────────────
# Landing (obroagency.uz/workshop/) formasi. Ro'yxatdan o'tgan odam — agentlik uchun potensial mijoz:
# CRM voronkasiga «Yangi» bosqichda tushadi. Raqam CRM'da bor bo'lsa — yangi kartochka ochilmaydi, izoh qo'shiladi.
WORKSHOP_TITLE = "Instagram orqali mijoz topish"
WORKSHOP_DATE = "19-dekabr 2026"
# CRM'da oldin bor mijoz workshopga yozilsa, manbasi o'zgarmaydi — izohiga shu qator qo'shiladi (filtr ham shu bo'yicha).
WORKSHOP_NOTE = f"Workshop «{WORKSHOP_TITLE}» ({WORKSHOP_DATE}) uchun ro‘yxatdan o‘tdi."
WORKSHOP_SOURCE = "Workshop: 19-dekabr 2026"
WORKSHOP_HOURLY_CAP = 120
# Formadagi tanlov → (CRM sohasi, ko'rinadigan nomi)
WORKSHOP_BUSINESS = {
    "cafe": ("restaurant", "Kafe / restoran"),
    "education": ("education", "O‘quv markazi"),
    "beauty": ("beauty", "Go‘zallik"),
    "clinic": ("clinic", "Klinika"),
    "retail": ("retail", "Savdo"),
    "service": ("other", "Xizmat ko‘rsatish"),
    "other": ("other", "Boshqa"),
}


def _phone_digits(value):
    return "".join(ch for ch in str(value or "") if ch.isdigit())


def _workshop_phone_ok(phone):
    """normalize_phone natijasi: O'zbekiston raqami aniq 12 raqam (998 + 9), chet el raqami 11–15 raqam."""
    digits = phone[1:]
    return len(digits) == 12 if digits.startswith("998") else 11 <= len(digits) <= 15


def _find_contact_by_phone(phone):
    """CRM'da raqamlar qo'lda turlicha yozilgan bo'lishi mumkin («91 234 56 78», «+998-91-…»):
    avval aniq moslik, keyin oxirgi 9 raqam bo'yicha solishtiramiz."""
    contacts = ClientContact.objects.select_related("client")
    exact = contacts.filter(phone=phone).first()
    if exact:
        return exact
    tail = _phone_digits(phone)[-9:]
    for contact in contacts.filter(phone__endswith=tail[-2:]).order_by("pk"):
        if _phone_digits(contact.phone)[-9:] == tail:
            return contact
    return None


def create_workshop_registration(*, full_name, phone, business):
    """Workshopga ro'yxat. Qaytaradi: (client, yangi_ro'yxatmi)."""
    phone = normalize_phone(phone)
    full_name = (full_name or "").strip()[:150]
    errors = {}
    if not full_name:
        errors["full_name"] = "Ismingizni yozing."
    if not _workshop_phone_ok(phone):
        errors["phone"] = "Telefon raqamini to‘liq yozing, masalan 90 123 45 67."
    if business not in WORKSHOP_BUSINESS:
        errors["business"] = "Biznesingiz turini tanlang."
    if errors:
        raise ValidationError(errors)
    niche, label = WORKSHOP_BUSINESS[business]
    line = f"{WORKSHOP_NOTE} Biznesi: {label}."

    existing = _find_contact_by_phone(phone)
    if existing:
        client = existing.client
        if line not in client.notes:
            client.notes = f"{client.notes}\n{line}".strip()
            client.save(update_fields=["notes"])
            _notify_workshop(client, full_name, phone, label, repeat=True)
            return client, True
        return client, False

    # Reklama trafigida haqiqiy ro'yxat yo'qolmasin: soatlik chegaradan oshsa ham saqlaymiz,
    # faqat rahbarlarga xabar yubormaymiz (spam bo'lsa telefonlar xabarga ko'milib ketmasin).
    busy = Client.objects.filter(source=WORKSHOP_SOURCE,
                                 created_at__gte=timezone.now() - timedelta(hours=1)).count() >= WORKSHOP_HOURLY_CAP
    with transaction.atomic():
        client = Client.objects.create(name=full_name, niche=niche, status="lead", stage="new",
                                       source=WORKSHOP_SOURCE, notes=line)
        ClientContact.objects.create(client=client, full_name=full_name, phone=phone, is_primary=True)
    if not busy:
        _notify_workshop(client, full_name, phone, label, repeat=False)
    return client, True


def _notify_workshop(client, full_name, phone, label, *, repeat):
    managers = User.objects.filter(role__in=access.MANAGEMENT_ROLES, is_active=True)
    title = f"Workshopga ro‘yxat: {full_name}" + (" (CRM’da bor)" if repeat else "")
    notify(managers, "client.lead", title, body=f"{phone} · {label}", link=f"/app/clients/{client.pk}")

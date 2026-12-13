from collections.abc import Mapping

from django.db.models import Count, Prefetch, Q
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.parsers import JSONParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from apps.clients import serializers as s
from apps.clients import services
from apps.clients.models import ClientContact, ClientMembership, Project, ProjectAssignment, SocialAccount
from apps.clients.selectors import visible_clients, visible_projects
from common import access, audit
from common.permissions import ObroPermission


class ClientViewSet(viewsets.ModelViewSet):
    serializer_class = s.ClientSerializer
    permission_classes = [ObroPermission]
    required_perms = {"read": access.CLIENTS_VIEW, "write": access.CLIENTS_MANAGE}
    filterset_fields = ["status", "niche", "stage", "owner"]
    search_fields = ["name", "contacts__phone", "social_accounts__username"]
    # Faqat shu maydonlar bo'yicha saralanadi: yashirin maydonlar (oylik summa, izoh) orqali tartib bilib bo'lmasin.
    ordering_fields = ["name", "created_at", "status", "stage", "next_step_date", "last_contact_at"]
    http_method_names = ["get", "post", "patch", "head", "options"]

    def get_queryset(self):
        projects = Project.objects.select_related("tariff_version__tariff")
        return visible_clients(self.request.user).select_related("owner", "offered_tariff").prefetch_related(
            "contacts", "social_accounts", Prefetch("projects", queryset=projects))

    @staticmethod
    def _source_q(source, user):
        # Workshop: yangi lidlar (manbasi workshop) + CRM'da oldin bor bo'lib, workshopga yozilganlar (izohida qator).
        # Izoh ichki maydon: u bo'yicha faqat izohni ko'ra oladiganlar filtrlaydi (serializer bilan bir xil qoida).
        q = Q(source=source)
        if source == services.WORKSHOP_SOURCE and user.has_obro_perm(access.CLIENTS_MANAGE):
            q |= Q(notes__contains=services.WORKSHOP_NOTE)
        return q

    def filter_queryset(self, queryset):
        queryset = super().filter_queryset(queryset)
        source = self.request.query_params.get("source", "").strip()
        if source and self.action == "list":
            queryset = queryset.filter(self._source_q(source, self.request.user))
        return queryset

    @action(detail=False)
    def sources(self, request):
        """«Manba» filtri uchun: foydalanuvchi ko'radigan mijozlarning manbalari va soni (eng ko'pi birinchi)."""
        visible = visible_clients(request.user)
        # distinct=True: loyihalar orqali ko'rinadigan mijoz (bir nechta loyihasi bo'lsa) bir martadan sanalsin.
        rows = list(visible.exclude(source="").values("source").annotate(count=Count("id", distinct=True))
                    .order_by("-count", "source")[:100])
        workshop = visible.filter(self._source_q(services.WORKSHOP_SOURCE, request.user)).count()
        rows = [row for row in rows if row["source"] != services.WORKSHOP_SOURCE]
        if workshop:
            rows.insert(0, {"source": services.WORKSHOP_SOURCE, "count": workshop})
        return Response(rows)

    def perform_create(self, serializer):
        client = serializer.save()
        audit.log(self.request.user, "client.create", client, after=audit.snapshot(client))

    def perform_update(self, serializer):
        before = audit.snapshot(serializer.instance)
        client = serializer.save()
        audit.log(self.request.user, "client.update", client, before=before, after=audit.snapshot(client))


class AuditRequestView(APIView):
    """Saytdagi «Bepul audit» formasi. Kirish talab qilinmaydi, IP bo'yicha cheklangan."""

    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "public_form"

    def post(self, request):
        data = request.data
        if not isinstance(data, Mapping):
            raise ValidationError({"detail": "So‘rov noto‘g‘ri yuborildi."})
        # Bot to'ldiradigan yashirin maydon: to'ldirilgan bo'lsa jim qabul qilamiz, lekin hech narsa yozmaymiz.
        if str(data.get("website") or "").strip():
            return Response({"ok": True}, status=status.HTTP_201_CREATED)
        services.create_audit_request(full_name=str(data.get("full_name") or ""), phone=str(data.get("phone") or ""),
                                      instagram=str(data.get("instagram") or ""))
        return Response({"ok": True}, status=status.HTTP_201_CREATED)


class WorkshopRegistrationView(APIView):
    """Workshop landingidagi ro'yxat formasi. Kirish talab qilinmaydi, IP bo'yicha cheklangan."""

    authentication_classes = []
    permission_classes = [AllowAny]
    # Faqat JSON: boshqa saytdagi yashirin HTML forma (CORS preflight'siz) ro'yxat yubora olmasin.
    parser_classes = [JSONParser]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "workshop_form"

    def post(self, request):
        data = request.data
        if not isinstance(data, Mapping):
            raise ValidationError({"detail": "So‘rov noto‘g‘ri yuborildi."})
        if str(data.get("website") or "").strip():
            return Response({"ok": True}, status=status.HTTP_201_CREATED)
        services.create_workshop_registration(full_name=str(data.get("full_name") or ""),
                                              phone=str(data.get("phone") or ""),
                                              business=str(data.get("business") or ""))
        return Response({"ok": True}, status=status.HTTP_201_CREATED)


class ClientContactViewSet(viewsets.ModelViewSet):
    serializer_class = s.ClientContactSerializer
    permission_classes = [ObroPermission]
    required_perms = {"read": access.CLIENTS_VIEW, "write": access.CLIENTS_MANAGE}
    filterset_fields = ["client"]

    def get_queryset(self):
        return ClientContact.objects.filter(client__in=visible_clients(self.request.user))


class SocialAccountViewSet(viewsets.ModelViewSet):
    serializer_class = s.SocialAccountSerializer
    permission_classes = [ObroPermission]
    required_perms = {"read": access.CLIENTS_VIEW, "write": access.METRICS_MANAGE}
    filterset_fields = ["client", "platform"]
    pagination_class = None

    def get_queryset(self):
        return SocialAccount.objects.filter(client__in=visible_clients(self.request.user))


class ProjectViewSet(viewsets.ModelViewSet):
    serializer_class = s.ProjectSerializer
    permission_classes = [ObroPermission]
    required_perms = {"read": access.CLIENTS_VIEW, "write": access.CLIENTS_MANAGE}
    filterset_fields = ["client", "status"]
    http_method_names = ["get", "post", "patch", "head", "options"]

    def get_queryset(self):
        return visible_projects(self.request.user).prefetch_related(
            "tariff_version__limits", "assignments__user", "assignments__position")

    def perform_create(self, serializer):
        project = serializer.save()
        audit.log(self.request.user, "project.create", project, after=audit.snapshot(project))

    def perform_update(self, serializer):
        before = audit.snapshot(serializer.instance)
        project = serializer.save()
        audit.log(self.request.user, "project.update", project, before=before, after=audit.snapshot(project))


class AssignmentViewSet(viewsets.ModelViewSet):
    serializer_class = s.AssignmentSerializer
    permission_classes = [ObroPermission]
    required_perms = {"read": access.CLIENTS_VIEW, "write": access.CLIENTS_MANAGE}
    filterset_fields = ["project", "user"]
    pagination_class = None
    http_method_names = ["get", "post", "patch", "head", "options"]

    def get_queryset(self):
        return ProjectAssignment.objects.select_related("user", "position").filter(
            project__in=visible_projects(self.request.user))

    def perform_create(self, serializer):
        assignment = serializer.save()
        audit.log(self.request.user, "assignment.create", assignment, after=audit.snapshot(assignment))

    def perform_update(self, serializer):
        before = audit.snapshot(serializer.instance)
        assignment = serializer.save()
        audit.log(self.request.user, "assignment.update", assignment, before=before,
                  after=audit.snapshot(assignment))


class MembershipViewSet(viewsets.ModelViewSet):
    """Mijoz kabinetiga kiradiganlar (akkaunt taklif orqali ochiladi)."""

    serializer_class = s.MembershipSerializer
    permission_classes = [ObroPermission]
    required_perms = {"read": access.CLIENTS_MANAGE, "write": access.USERS_MANAGE}
    filterset_fields = ["client"]
    pagination_class = None
    http_method_names = ["get", "patch", "delete", "head", "options"]

    def get_queryset(self):
        return ClientMembership.objects.select_related("user", "client")

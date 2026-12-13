import { DndContext, DragOverlay, MouseSensor, pointerWithin, rectIntersection, TouchSensor, useDraggable, useDroppable, useSensor, useSensors } from '@dnd-kit/core'
import type { CollisionDetection, DragEndEvent } from '@dnd-kit/core'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarDays, PhoneCall, Plus } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { get, patch, post } from '../../shared/api/client'
import type { Client, Page } from '../../shared/api/types'
import { useAuth } from '../../shared/auth/AuthProvider'
import { date, money, today } from '../../shared/lib/format'
import { Badge, Button, cn, Empty, ErrorBox, Field, Input, Modal, PageHeader, Select, Spinner, StatusBadge, Table, Tabs } from '../../shared/ui'
import type { Tone } from '../../shared/ui'
import { SalesScriptModal } from './SalesScript'

export const NICHES: [string, string][] = [['clinic', 'Klinika'], ['education', 'O‘quv markazi'], ['restaurant', 'Restoran / kafe'],
  ['retail', 'Savdo'], ['beauty', 'Go‘zallik'], ['furniture', 'Mebel'], ['wedding', 'To‘yxona'], ['auto', 'Avtosalon'], ['other', 'Boshqa']]
export const CLIENT_STATUSES: [string, string][] = [['lead', 'Potensial'], ['active', 'Faol'], ['paused', 'To‘xtatilgan'], ['churned', 'Ketgan']]
// Sotuv voronkasi bosqichlari — Notion'dagi «Bizneslar ro'yxati» bilan bir xil.
export const STAGES: { key: string; title: string; dot: string; tone: Tone }[] = [
  { key: 'new', title: 'Yangi', dot: 'bg-muted-2', tone: 'draft' },
  { key: 'contacted', title: 'Bog‘lanildi', dot: 'bg-info', tone: 'info' },
  { key: 'audit', title: 'Audit yuborildi', dot: 'bg-info', tone: 'info' },
  { key: 'meeting', title: 'Uchrashuv', dot: 'bg-warn', tone: 'warn' },
  { key: 'proposal', title: 'Taklif yuborildi', dot: 'bg-gold', tone: 'gold' },
  { key: 'won', title: 'Shartnoma', dot: 'bg-ok', tone: 'ok' },
  { key: 'lost', title: 'Rad etdi', dot: 'bg-bad', tone: 'bad' },
]
const OPEN_STAGES = ['new', 'contacted', 'audit', 'meeting', 'proposal']
// Kartochka barmoq/sichqoncha turgan ustunga tushadi; ustunlar orasida bo'lsa, eng ko'p ustma-ust tushganiga.
const dropTarget: CollisionDetection = (args) => { const hits = pointerWithin(args); return hits.length ? hits : rectIntersection(args) }
type ClientView = 'board' | 'list'

function initials(name?: string | null) {
  return (name ?? '?').split(' ').filter((word) => /^\p{L}/u.test(word)).slice(0, 2).map((word) => word[0]).join('').toUpperCase() || '?'
}

type ClientSource = { source: string; count: number }

function primaryPhone(client: Client) {
  return (client.contacts.find((contact) => contact.is_primary && contact.phone) ?? client.contacts.find((contact) => contact.phone))?.phone ?? ''
}

function amount(client: Client) {
  return Number(client.expected_amount ?? 0) || 0
}

export function ClientsPage() {
  const { can } = useAuth()
  const manage = can('clients.manage')
  const [params, setParams] = useSearchParams()
  const view: ClientView = params.get('view') === 'list' || (!params.get('view') && !manage) ? 'list' : 'board'
  const setView = (next: ClientView) => { const p = new URLSearchParams(params); p.set('view', next); setParams(p, { replace: true }) }
  // Manba URL'da turadi: «?source=Workshop: 19-dekabr 2026» havolasi to'g'ridan-to'g'ri workshop lidlarini ochadi.
  const source = params.get('source') ?? ''
  const setSource = (next: string) => { const p = new URLSearchParams(params); if (next) p.set('source', next); else p.delete('source'); setParams(p, { replace: true }) }
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [script, setScript] = useState(false)
  const [creating, setCreating] = useState(false)
  const queryKey = ['clients', search, status, view, source]
  const list = useQuery({
    queryKey,
    // Instagram nomlari '@'siz saqlanadi: «@nom» deb qidirilsa ham topilsin. Manba tanlansa — eng yangi lid birinchi.
    queryFn: () => get<Page<Client>>('/clients/', { search: search.trim().replace(/(^|\s)@+/g, '$1'), status, source,
      ordering: source ? '-created_at' : undefined, page_size: view === 'board' || source ? 500 : undefined }),
  })
  const sources = useQuery({ queryKey: ['clients', 'sources'], queryFn: () => get<ClientSource[]>('/clients/sources/') })
  const open = list.data?.results.filter((c) => OPEN_STAGES.includes(c.stage)) ?? []
  const openSum = open.reduce((sum, c) => sum + amount(c), 0)
  const subtitle = !list.data ? undefined : view === 'board'
    ? `Voronkada ${open.length} ta${openSum ? ` · kutilayotgan ${money(openSum, 'USD')} / oy` : ''}`
    : `${list.data.count} ta`
  return (
    <>
      <PageHeader title="Mijozlar" subtitle={subtitle}
        actions={
          <>
            <Button variant="ghost" onClick={() => setScript(true)}><PhoneCall size={16} />Sotuv skripti</Button>
            {can('clients.manage') && <Button onClick={() => setCreating(true)}><Plus size={16} />Yangi mijoz</Button>}
          </>
        } />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Tabs value={view} onChange={setView} items={[['board', 'Voronka'], ['list', 'Ro‘yxat']]} />
        <Input placeholder="Ism, telefon yoki @instagram…" value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} className="max-w-[180px]">
          <option value="">Barcha holatlar</option>
          {CLIENT_STATUSES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </Select>
        <Select value={source} onChange={(e) => setSource(e.target.value)} className="max-w-[280px]" aria-label="Manba">
          <option value="">Barcha manbalar</option>
          {source && !sources.data?.some((s) => s.source === source) && <option value={source}>{source}</option>}
          {sources.data?.map((s) => <option key={s.source} value={s.source}>{s.source} · {s.count}</option>)}
        </Select>
      </div>
      {list.isLoading ? <Spinner /> : list.error ? <ErrorBox error={list.error} /> : view === 'board' ? (
        <PipelineBoard clients={list.data?.results ?? []} queryKey={queryKey} canMove={manage} />
      ) : list.data?.results.length === 0 ? <Empty title="Mijoz topilmadi" /> : (
        <Table head={['Mijoz', 'Telefon', 'Soha', 'Holat', 'Bosqich', 'Tarif', 'Instagram']}>
          {list.data?.results.map((c) => (
            <tr key={c.id}>
              <td><Link to={`/app/clients/${c.id}`} className="font-semibold hover:text-bronze">{c.name}</Link><div className="text-[12px] text-muted">{[c.city, source && date(c.created_at)].filter(Boolean).join(' · ')}</div></td>
              <td className="num whitespace-nowrap text-[12.5px]">{primaryPhone(c) ? <a href={`tel:${primaryPhone(c)}`} className="hover:text-bronze">{primaryPhone(c)}</a> : '—'}</td>
              <td>{c.niche_label}</td>
              <td><StatusBadge status={c.status} label={c.status_label} /></td>
              <td><Badge tone={STAGES.find((st) => st.key === c.stage)?.tone ?? 'draft'}>{c.stage_label}</Badge></td>
              <td>{c.active_project ? <>{c.active_project.tariff} <span className="num text-muted">{money(c.active_project.price, c.active_project.currency)}</span></> : '—'}</td>
              <td className="num text-[12px]">{c.social_accounts.map((s) => `@${s.username}`).join(', ') || '—'}</td>
            </tr>
          ))}
        </Table>
      )}
      {creating && <ClientForm onClose={() => setCreating(false)} />}
      {script && <SalesScriptModal onClose={() => setScript(false)} />}
    </>
  )
}

// Sotuv voronkasi: kartochkani bosqichdan bosqichga surish (Notion'dagi «Voronka» ko'rinishi kabi).
function PipelineBoard({ clients, queryKey, canMove }: { clients: Client[]; queryKey: unknown[]; canMove: boolean }) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [dragging, setDragging] = useState<Client | null>(null)
  const move = useMutation({
    mutationFn: ({ client, stage }: { client: Client; stage: string }) => patch<Client>(`/clients/${client.id}/`, { stage }),
    onMutate: async ({ client, stage }) => {
      await queryClient.cancelQueries({ queryKey })
      const prev = queryClient.getQueryData<Page<Client>>(queryKey)
      const label = STAGES.find((st) => st.key === stage)?.title ?? stage
      if (prev) queryClient.setQueryData<Page<Client>>(queryKey, { ...prev, results: prev.results.map((c) => (c.id === client.id ? { ...c, stage, stage_label: label } : c)) })
      return { prev }
    },
    onError: (_error, _vars, context) => { if (context?.prev) queryClient.setQueryData(queryKey, context.prev) },
    onSettled: (_data, _error, { client }) => {
      queryClient.invalidateQueries({ queryKey: ['clients'] })
      queryClient.invalidateQueries({ queryKey: ['client', String(client.id)] })
    },
  })
  // Sichqoncha va barmoq alohida: PointerSensor teginishni o'zi olib, telefonda uzoq bosib surish ishlamay qolardi.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 8 } }),
  )
  const onDragEnd = (e: DragEndEvent) => {
    setDragging(null)
    const client = clients.find((c) => c.id === e.active.id)
    const to = e.over?.id ? String(e.over.id) : null
    if (client && to && to !== client.stage) move.mutate({ client, stage: to })
  }
  const byNextStep = (a: Client, b: Client) => (a.next_step_date ?? '9').localeCompare(b.next_step_date ?? '9') || b.created_at.localeCompare(a.created_at)
  const open = (id: number) => navigate(`/app/clients/${id}`)
  return (
    <>
      <ErrorBox error={move.error} />
      <DndContext sensors={sensors} collisionDetection={dropTarget} onDragCancel={() => setDragging(null)} onDragEnd={onDragEnd}
        onDragStart={(e) => setDragging(clients.find((c) => c.id === e.active.id) ?? null)}>
        <div className="-mx-4 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto px-4 pb-6 lg:mx-0 lg:px-0">
          {STAGES.map((stage) => {
            const items = clients.filter((c) => c.stage === stage.key).sort(byNextStep)
            const sum = items.reduce((total, c) => total + amount(c), 0)
            return (
              <StageColumn key={stage.key} id={stage.key} title={stage.title} dot={stage.dot} count={items.length} sum={sum ? `${money(sum, 'USD')}/oy` : undefined}>
                {items.map((c) => <LeadCard key={c.id} client={c} draggable={canMove} onOpen={open} />)}
              </StageColumn>
            )
          })}
        </div>
        <DragOverlay dropAnimation={null}>{dragging && <div className="w-[250px] rotate-2 shadow-raise"><LeadCardBody client={dragging} /></div>}</DragOverlay>
      </DndContext>
    </>
  )
}

function StageColumn({ id, title, dot, count, sum, children }: { id: string; title: string; dot: string; count: number; sum?: string; children: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id })
  return (
    <section ref={setNodeRef} aria-label={title} className={cn('flex w-[78vw] max-w-[290px] shrink-0 snap-start flex-col rounded-2xl bg-ivory p-2.5 transition-shadow sm:w-[255px]', isOver && 'ring-2 ring-gold')}>
      <header className="mb-2 px-1.5 pt-1">
        <div className="flex items-center gap-2">
          <span className={cn('h-2.5 w-2.5 rounded-full', dot)} />
          <h2 className="min-w-0 flex-1 truncate text-[13.5px] font-bold">{title}</h2>
          <span className="num rounded-full bg-white px-2 text-[11.5px] leading-5 text-muted">{count}</span>
        </div>
        {sum && <div className="num mt-0.5 pl-[18px] text-[11.5px] font-semibold text-muted">{sum}</div>}
      </header>
      <div className="min-h-14 space-y-2">{children}</div>
    </section>
  )
}

function LeadCard({ client, draggable, onOpen }: { client: Client; draggable: boolean; onOpen: (id: number) => void }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: client.id, disabled: !draggable })
  return (
    <div ref={setNodeRef} {...attributes} {...listeners} onClick={() => onOpen(client.id)} onKeyDown={(e) => { if (e.key === 'Enter') onOpen(client.id) }}
      role="button" tabIndex={0} aria-label={`${client.name}, ${client.stage_label}`}
      className={cn('touch-manipulation rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-gold', draggable && 'cursor-grab active:cursor-grabbing', isDragging && 'opacity-30')}>
      <LeadCardBody client={client} />
    </div>
  )
}

function LeadCardBody({ client }: { client: Client }) {
  const insta = client.social_accounts.find((s) => s.platform === 'instagram')
  const pending = OPEN_STAGES.includes(client.stage)
  const overdue = pending && !!client.next_step_date && client.next_step_date < today()
  const dueToday = pending && client.next_step_date === today()
  return (
    <div className="rounded-xl border border-line-soft bg-white p-3 shadow-[0_1px_2px_rgb(18_18_16/0.06)] hover:border-line-strong">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 text-[13.5px] leading-snug font-semibold break-words text-ink">{client.name}</div>
        {client.audit_score != null && <span className="num shrink-0 rounded-md bg-gold-soft px-1.5 text-[11.5px] leading-5 font-bold" title="Audit bali">{client.audit_score}/100</span>}
      </div>
      <div className="mt-0.5 truncate text-[12px] text-muted">{[client.niche_label, insta && `@${insta.username}`].filter(Boolean).join(' · ')}</div>
      {client.next_step && <div className="mt-2 text-[12.5px] leading-snug text-text-2">→ {client.next_step}</div>}
      {(client.next_step_date || amount(client) > 0 || client.owner_name) && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {client.next_step_date && (
            <span className={cn('num inline-flex items-center gap-1 rounded-md px-1.5 text-[11.5px] leading-5', overdue ? 'bg-bad-soft font-bold text-bad' : dueToday ? 'bg-warn-soft font-bold text-warn' : 'bg-ivory text-muted')}>
              <CalendarDays size={11} />{date(client.next_step_date)}
            </span>
          )}
          {amount(client) > 0 && <span className="num rounded-md bg-ok-soft px-1.5 text-[11.5px] leading-5 font-bold text-ok">{money(client.expected_amount, 'USD')}/oy</span>}
          {client.owner_name && <span className="ml-auto grid h-6 w-6 place-items-center rounded-full bg-ink text-[10px] font-bold text-gold" title={`Mas’ul: ${client.owner_name}`}>{initials(client.owner_name)}</span>}
        </div>
      )}
    </div>
  )
}

function ClientForm({ onClose }: { onClose: () => void }) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', niche: 'clinic', city: 'Farg‘ona', status: 'lead', source: '', notes: '' })
  const create = useMutation({
    mutationFn: () => post<Client>('/clients/', form),
    onSuccess: (client) => {
      queryClient.invalidateQueries({ queryKey: ['clients'] })
      navigate(`/app/clients/${client.id}`)
    },
  })
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value })
  const submit = (e: FormEvent) => { e.preventDefault(); create.mutate() }
  return (
    <Modal title="Yangi mijoz" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <Field label="Nomi"><Input value={form.name} onChange={set('name')} required autoFocus /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Soha"><Select value={form.niche} onChange={set('niche')}>{NICHES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
          <Field label="Holat"><Select value={form.status} onChange={set('status')}>{CLIENT_STATUSES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
        </div>
        <Field label="Shahar"><Input value={form.city} onChange={set('city')} /></Field>
        <Field label="Qayerdan keldi" hint="Masalan: Instagram audit, tavsiya"><Input value={form.source} onChange={set('source')} /></Field>
        <ErrorBox error={create.error} />
        <Button type="submit" disabled={create.isPending} className="w-full">Saqlash</Button>
      </form>
    </Modal>
  )
}

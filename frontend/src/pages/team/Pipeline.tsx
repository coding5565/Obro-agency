import { useMutation, useQuery } from '@tanstack/react-query'
import { PhoneCall } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { get, patch } from '../../shared/api/client'
import type { Client, Page, StaffUser, Tariff } from '../../shared/api/types'
import { date, money, today } from '../../shared/lib/format'
import { Badge, Button, Card, cn, ErrorBox, Field, Input, Kicker, Modal, Select, Textarea } from '../../shared/ui'
import { NICHES, STAGES } from './Clients'

// Mijoz sahifasidagi «Sotuv voronkasi» kartochkasi: Notion'dagi «Bizneslar ro'yxati» maydonlari.
export function PipelineCard({ client, manage, onSaved }: { client: Client; manage: boolean; onSaved: () => void }) {
  const [editing, setEditing] = useState(false)
  const save = useMutation({ mutationFn: (body: Partial<Client>) => patch(`/clients/${client.id}/`, body), onSuccess: onSaved })
  const stage = STAGES.find((s) => s.key === client.stage)
  const pending = !['won', 'lost'].includes(client.stage)
  const overdue = pending && !!client.next_step_date && client.next_step_date < today()
  const rows: [string, ReactNode][] = [
    ['Bizdan mas’ul', client.owner_name ?? '—'],
    ['Audit bali', client.audit_score != null ? `${client.audit_score} / 100` : '—'],
    ['Keyingi qadam', client.next_step || client.next_step_date ? (
      <>
        {client.next_step}
        {client.next_step_date && <span className={cn('num ml-1', overdue ? 'font-bold text-bad' : 'text-muted')}>{client.next_step ? '· ' : ''}{date(client.next_step_date)}</span>}
      </>
    ) : '—'],
    ['Oxirgi aloqa', date(client.last_contact_at)],
    ...(client.expected_amount !== undefined ? [['Oylik summa', client.expected_amount ? `${money(client.expected_amount, 'USD')} / oy` : '—'] as [string, ReactNode]] : []),
    ['Taklif qilingan tarif', client.offered_tariff_name ?? '—'],
    ['Reklama beryaptimi', client.runs_ads == null ? '—' : client.runs_ads ? 'Ha' : 'Yo‘q'],
    ['Manba', client.source || '—'],
  ]
  return (
    <Card>
      <div className="mb-3 flex items-center justify-between gap-2">
        <Kicker>Sotuv voronkasi</Kicker>
        {manage && <button type="button" className="text-[12.5px] font-semibold text-bronze" onClick={() => setEditing(true)}>Tahrirlash</button>}
      </div>
      {manage ? (
        <Select value={client.stage} onChange={(e) => save.mutate({ stage: e.target.value })} aria-label="Voronka bosqichi" className="mb-3">
          {STAGES.map((s) => <option key={s.key} value={s.key}>{s.title}</option>)}
        </Select>
      ) : <div className="mb-3"><Badge tone={stage?.tone ?? 'draft'} dot>{client.stage_label}</Badge></div>}
      <dl className="space-y-1.5 text-[13px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="shrink-0 text-muted">{label}</dt>
            <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
          </div>
        ))}
      </dl>
      {manage && client.last_contact_at !== today() && (
        <Button variant="ghost" className="mt-3 w-full" onClick={() => save.mutate({ last_contact_at: today() })} disabled={save.isPending}>
          <PhoneCall size={15} />Bugun gaplashdim
        </Button>
      )}
      <ErrorBox error={save.error} />
      {editing && <PipelineForm client={client} onClose={() => setEditing(false)} onSaved={onSaved} />}
    </Card>
  )
}

function PipelineForm({ client, onClose, onSaved }: { client: Client; onClose: () => void; onSaved: () => void }) {
  const tariffs = useQuery({ queryKey: ['tariffs'], queryFn: () => get<Tariff[]>('/catalog/tariffs/') })
  const users = useQuery({ queryKey: ['users', 'staff'], queryFn: () => get<Page<StaffUser>>('/users/', { staff: 1, page_size: 200 }), retry: false })
  const [form, setForm] = useState({
    name: client.name,
    niche: client.niche,
    stage: client.stage,
    owner: client.owner ? String(client.owner) : '',
    audit_score: client.audit_score != null ? String(client.audit_score) : '',
    next_step: client.next_step,
    next_step_date: client.next_step_date ?? '',
    last_contact_at: client.last_contact_at ?? '',
    expected_amount: client.expected_amount ?? '',
    runs_ads: client.runs_ads == null ? '' : String(client.runs_ads),
    offered_tariff: client.offered_tariff ? String(client.offered_tariff) : '',
    source: client.source,
    notes: client.notes ?? '',
  })
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value })
  const save = useMutation({
    mutationFn: () => patch(`/clients/${client.id}/`, {
      name: form.name,
      niche: form.niche,
      stage: form.stage,
      owner: form.owner ? Number(form.owner) : null,
      audit_score: form.audit_score === '' ? null : Number(form.audit_score),
      next_step: form.next_step,
      next_step_date: form.next_step_date || null,
      last_contact_at: form.last_contact_at || null,
      expected_amount: form.expected_amount === '' ? null : form.expected_amount,
      runs_ads: form.runs_ads === '' ? null : form.runs_ads === 'true',
      offered_tariff: form.offered_tariff ? Number(form.offered_tariff) : null,
      source: form.source,
      notes: form.notes,
    }),
    onSuccess: () => { onSaved(); onClose() },
  })
  const submit = (e: FormEvent) => { e.preventDefault(); save.mutate() }
  const staff = users.data?.results.filter((u) => u.is_active || u.id === client.owner) ?? []
  const tariffOptions = tariffs.data?.filter((t) => t.is_active || t.id === client.offered_tariff) ?? []
  return (
    <Modal title="Sotuv voronkasi" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <Field label="Biznes nomi"><Input value={form.name} onChange={set('name')} required /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Bosqich"><Select value={form.stage} onChange={set('stage')}>{STAGES.map((s) => <option key={s.key} value={s.key}>{s.title}</option>)}</Select></Field>
          <Field label="Soha"><Select value={form.niche} onChange={set('niche')}>{NICHES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Bizdan mas’ul">
            <Select value={form.owner} onChange={set('owner')}>
              <option value="">—</option>
              {client.owner && !staff.some((u) => u.id === client.owner) && <option value={client.owner}>{client.owner_name}</option>}
              {staff.map((u) => <option key={u.id} value={u.id}>{u.full_name}</option>)}
            </Select>
          </Field>
          <Field label="Audit bali (0–100)"><Input type="number" min="0" max="100" value={form.audit_score} onChange={set('audit_score')} /></Field>
        </div>
        <Field label="Keyingi qadam" hint="Masalan: auditni yuborish, uchrashuvga chaqirish"><Input value={form.next_step} onChange={set('next_step')} maxLength={200} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Keyingi qadam sanasi"><Input type="date" value={form.next_step_date} onChange={set('next_step_date')} /></Field>
          <Field label="Oxirgi aloqa"><Input type="date" value={form.last_contact_at} onChange={set('last_contact_at')} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Taklif qilingan tarif">
            <Select value={form.offered_tariff} onChange={set('offered_tariff')}>
              <option value="">—</option>
              {tariffOptions.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </Select>
          </Field>
          <Field label="Oylik summa, $"><Input type="number" min="0" step="1" value={form.expected_amount} onChange={set('expected_amount')} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Reklama beryaptimi">
            <Select value={form.runs_ads} onChange={set('runs_ads')}>
              <option value="">Noma’lum</option><option value="true">Ha</option><option value="false">Yo‘q</option>
            </Select>
          </Field>
          <Field label="Manba"><Input value={form.source} onChange={set('source')} placeholder="Instagram, tavsiya…" /></Field>
        </div>
        <Field label="Izoh"><Textarea value={form.notes} onChange={set('notes')} /></Field>
        <ErrorBox error={save.error} />
        <Button type="submit" className="w-full" disabled={save.isPending}>Saqlash</Button>
      </form>
    </Modal>
  )
}

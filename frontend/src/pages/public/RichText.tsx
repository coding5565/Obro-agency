import type { ReactNode } from 'react'
import type { Block } from './content'

// Kichik belgilash: [matn](/manzil/) — havola, **matn** — qalin. Boshqa hech narsa (HTML) qabul qilinmaydi.
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) {
      const external = /^https?:\/\//.test(m[2])
      out.push(<a key={i++} href={m[2]} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="font-bold text-bronze underline underline-offset-2">{m[1]}</a>)
    } else {
      out.push(<b key={i++}>{m[3]}</b>)
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2': return <h2 key={i} className="mt-10 mb-3 font-display text-[clamp(22px,5.6vw,30px)] leading-tight font-bold">{block.text}</h2>
          case 'h3': return <h3 key={i} className="mt-6 mb-2 font-display text-[19px] leading-snug font-bold">{block.text}</h3>
          case 'p': return <p key={i} className="mt-3 text-[17px] leading-[1.7]">{inline(block.text)}</p>
          case 'ul': return <ul key={i} className="mt-3 list-disc space-y-1.5 pl-6 text-[17px] leading-[1.6] marker:text-gold-deep">{block.items.map((item, j) => <li key={j}>{inline(item)}</li>)}</ul>
          case 'ol': return <ol key={i} className="mt-3 list-decimal space-y-1.5 pl-6 text-[17px] leading-[1.6] marker:font-bold">{block.items.map((item, j) => <li key={j}>{inline(item)}</li>)}</ol>
          case 'tip': return (
            <aside key={i} className="mt-5 rounded-2xl border-l-4 border-gold bg-gold-soft p-4 sm:p-5">
              <b className="block font-display text-[15px]">{block.title}</b>
              <p className="mt-1 text-[16px] leading-relaxed">{inline(block.text)}</p>
            </aside>
          )
          case 'table': return (
            <div key={i} className="relative mt-4 overflow-x-auto rounded-2xl bg-white shadow-card">
              <table className="w-full min-w-[480px] border-collapse text-[15px]">
                <thead><tr className="border-b border-line">{block.head.map((h, j) => <th key={j} scope="col" className="p-3 text-left font-display text-[13.5px] font-bold">{h}</th>)}</tr></thead>
                <tbody>{block.rows.map((row, j) => <tr key={j} className="border-b border-line-soft last:border-0">{row.map((cell, k) => <td key={k} className="p-3 align-top">{inline(cell)}</td>)}</tr>)}</tbody>
              </table>
            </div>
          )
          default: return null
        }
      })}
    </>
  )
}

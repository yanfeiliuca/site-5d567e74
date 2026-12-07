import type {NativeRouteProps} from './registry';
import type {PageSection} from '@/lib/content';
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {renderCopy as r} from './renderCopy';
export function Article({content,config,children}:NativeRouteProps & {children:React.ReactNode}) {return <><SiteHeader config={config}/><main id="main" className="article"><h1>{content.h1}</h1><p className="lead">{r(content.heroText)}</p>{children}{content.faq?.map(f=><details key={f.question}><summary>{f.question}</summary><p>{r(f.answer)}</p></details>)}</main><SiteFooter config={config}/></>}
export function Section({s}:{s:PageSection}) {return <section className="reading" id={s.id}><h2>{s.title}</h2><p>{r(s.body)}</p>{s.items&&<dl>{s.items.map(i=><div key={i.title}><dt>{i.title}</dt><dd>{r(i.body)}</dd></div>)}</dl>}{s.steps&&<ol>{s.steps.map(i=><li key={i.title}><strong>{i.title}</strong><p>{r(i.body)}</p></li>)}</ol>}{s.table&&<table><caption>{s.table.caption}</caption><thead><tr>{s.table.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{s.table.rows.map(row=><tr key={row.cells[0]}>{row.cells.map((c,i)=><td key={i}>{r(c)}</td>)}</tr>)}</tbody></table>}</section>}

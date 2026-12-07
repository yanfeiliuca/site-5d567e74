"use client";
import type {SiteConfig} from '@/lib/site-config';
import {usePathname} from 'next/navigation';
import {uiStringsFor} from '@/lib/ui-strings';
export function SiteHeader({config,currentPath,path}:{config:SiteConfig,currentPath?:string,path?:string}) {const active=usePathname() || currentPath || path; const t=uiStringsFor(config.language),links=config.nav.map(l=><a key={l.href} href={l.href} aria-current={active===l.href?'page':undefined}>{l.label}</a>);return <header><a className="skip" href="#main">{t.skip}</a><a className="brand" href="/">{config.brandLogo&&<img src={config.brandLogo} alt="" width="34" height="34"/>}{t.brand}</a><nav>{links}</nav><details className="mobileNav"><summary>{t.menu}</summary><div>{links}</div></details></header>}
export function SiteFooter({config}:{config:SiteConfig}) {return <footer>{config.footerGroups?.map(g=><section key={g.title}><h2>{g.title}</h2>{g.links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</section>)}<p>{config.footerNote}</p></footer>}

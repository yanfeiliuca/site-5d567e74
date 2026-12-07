import {renderCopy} from "./renderCopy";
import type {NativeRouteProps} from './registry';
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {uiStringsFor} from '@/lib/ui-strings';
import Timer from './Clock';
export default function HomePage({route,config,content}:NativeRouteProps){const t=uiStringsFor(config.language);return <><SiteHeader config={config} path={route.path}/><main id="main"><h1>{content.h1}</h1><p className="lead">{renderCopy(content.heroText)}</p><Timer t={t}/>{content.sections.map(s=><section id={s.id} key={s.id} className="reading"><h2>{s.title}</h2><p>{renderCopy(s.body)}</p></section>)}<a href="#tool">{t.start}</a></main><SiteFooter config={config}/></>}

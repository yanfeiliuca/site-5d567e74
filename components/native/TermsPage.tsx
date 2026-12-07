import type {NativeRouteProps} from "./registry";
import {Article,Section} from "./ArticleParts";

export default function TermsPage(props:NativeRouteProps){const sections=props.content.sections;return <Article {...props}>{sections.find(s=>s.id==="service") && <Section s={sections.find(s=>s.id==="service")!}/>}{sections.find(s=>s.id==="account") && <Section s={sections.find(s=>s.id==="account")!}/>}{sections.find(s=>s.id==="use") && <Section s={sections.find(s=>s.id==="use")!}/>}</Article>}

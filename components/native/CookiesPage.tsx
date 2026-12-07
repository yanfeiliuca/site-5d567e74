import type {NativeRouteProps} from "./registry";
import {Article,Section} from "./ArticleParts";

export default function CookiesPage(props:NativeRouteProps){const sections=props.content.sections;return <Article {...props}>{sections.find(s=>s.id==="stored") && <Section s={sections.find(s=>s.id==="stored")!}/>}{sections.find(s=>s.id==="clear") && <Section s={sections.find(s=>s.id==="clear")!}/>}</Article>}

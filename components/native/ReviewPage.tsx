import type {NativeRouteProps} from "./registry";
import {Article,Section} from "./ArticleParts";
import LocalHistory from "./LocalHistory";
export default function ReviewPage(props:NativeRouteProps){const sections=props.content.sections;return <Article {...props}><LocalHistory/>{sections.find(s=>s.id==="history") && <Section s={sections.find(s=>s.id==="history")!}/>}{sections.find(s=>s.id==="compare-export") && <Section s={sections.find(s=>s.id==="compare-export")!}/>}</Article>}

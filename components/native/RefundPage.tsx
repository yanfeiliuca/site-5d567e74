import type {NativeRouteProps} from "./registry";
import {Article,Section} from "./ArticleParts";

export default function RefundPage(props:NativeRouteProps){const sections=props.content.sections;return <Article {...props}>{sections.find(s=>s.id==="cancel") && <Section s={sections.find(s=>s.id==="cancel")!}/>}{sections.find(s=>s.id==="refunds") && <Section s={sections.find(s=>s.id==="refunds")!}/>}</Article>}

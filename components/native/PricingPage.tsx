import type {NativeRouteProps} from "./registry";
import {Article,Section} from "./ArticleParts";

export default function PricingPage(props:NativeRouteProps){const sections=props.content.sections;return <Article {...props}><p><strong>免费计时现已开放</strong> · 复盘会员尚未开放购买。</p><a href="/">开始免费计时</a>{sections.find(s=>s.id==="plans") && <Section s={sections.find(s=>s.id==="plans")!}/>}{sections.find(s=>s.id==="compare") && <Section s={sections.find(s=>s.id==="compare")!}/>}{sections.find(s=>s.id==="trust") && <Section s={sections.find(s=>s.id==="trust")!}/>}</Article>}

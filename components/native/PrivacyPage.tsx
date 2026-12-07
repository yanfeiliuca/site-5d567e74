import type {NativeRouteProps} from "./registry";
import {Article,Section} from "./ArticleParts";

export default function PrivacyPage(props:NativeRouteProps){const sections=props.content.sections;return <Article {...props}>{sections.find(s=>s.id==="device") && <Section s={sections.find(s=>s.id==="device")!}/>}{sections.find(s=>s.id==="account-data") && <Section s={sections.find(s=>s.id==="account-data")!}/>}{sections.find(s=>s.id==="sharing") && <Section s={sections.find(s=>s.id==="sharing")!}/>}{sections.find(s=>s.id==="rights") && <Section s={sections.find(s=>s.id==="rights")!}/>}</Article>}

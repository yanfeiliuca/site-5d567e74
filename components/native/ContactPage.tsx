import type {NativeRouteProps} from "./registry";
import {Article,Section} from "./ArticleParts";
import ContactForm from "./ContactForm";
export default function ContactPage(props:NativeRouteProps){const sections=props.content.sections;return <Article {...props}><ContactForm/>{sections.find(s=>s.id==="topics") && <Section s={sections.find(s=>s.id==="topics")!}/>}{sections.find(s=>s.id==="limits") && <Section s={sections.find(s=>s.id==="limits")!}/>}</Article>}

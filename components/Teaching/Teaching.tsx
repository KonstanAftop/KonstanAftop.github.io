import shared from "@/components/shared/shared.module.css";
import { teaching } from "@/content/site";
import Slideshow from "./Slideshow";

export default function Teaching() {
  return (
    <section id="teaching" className={shared.section}>
      <h2 className={shared.heading}>{teaching.heading}</h2>
      <Slideshow />
    </section>
  );
}

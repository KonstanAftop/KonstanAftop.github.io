import About from "@/components/About/About";
import Awards from "@/components/Awards/Awards";
import Contact from "@/components/Contact/Contact";
import Experience from "@/components/Experience/Experience";
import FloatingNav from "@/components/FloatingNav/FloatingNav";
import Hero from "@/components/Hero/Hero";
import InternationalExposure from "@/components/InternationalExposure/InternationalExposure";
import OtherProjects from "@/components/OtherProjects/OtherProjects";
import SelectedProjects from "@/components/SelectedProjects/SelectedProjects";
import Teaching from "@/components/Teaching/Teaching";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <FloatingNav />
      <Hero />
      <main className={styles.main}>
        <About />
        <Experience />
        <SelectedProjects />
        <OtherProjects />
        <Teaching />
        <Awards />
        <InternationalExposure />
      </main>
      <Contact />
    </div>
  );
}

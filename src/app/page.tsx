import { content, whatsappHref } from "@/lib/content";
import { FixedNav } from "@/components/FixedNav";
import { Hero } from "@/components/Hero";
import { WorkflowDemo } from "@/components/WorkflowDemo";
import { Capabilities } from "@/components/Capabilities";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Services } from "@/components/Services";
import { GTM } from "@/components/GTM";
import { Ecommerce } from "@/components/Ecommerce";
import { Results } from "@/components/Results";
import { Creative } from "@/components/Creative";
import { Process } from "@/components/Process";
import { Measurement } from "@/components/Measurement";
import { AudienceTabs } from "@/components/AudienceTabs";
import { ComparisonReveal } from "@/components/ComparisonReveal";
import { CaseStudies, Testimonials } from "@/components/ProofSections";
import { Certifications } from "@/components/Certifications";
import { FAQ } from "@/components/FAQ";
import { Contact, WhatsAppIcon } from "@/components/Contact";
import { Reveal } from "@/components/Reveal";
import { TrackedLink } from "@/components/TrackedLink";
import { PartIntro } from "@/components/PartIntro";
import { SectionHead } from "@/components/SectionHead";

export default function Page() {
  const c = content;
  const wa = whatsappHref(c);
  const resultSet = (g: "ecommerce" | "leadgen") => c.results.sets.find((s) => s.group === g);
  // Sections listed in content.hiddenSections stay in the JSON but are not rendered.
  const show = (s: (typeof c.hiddenSections)[number]) => !c.hiddenSections.includes(s);
  return (
    <>
      <span id="top" />
      <FixedNav name={c.profile.name} links={c.nav} avatar={c.hero.avatar} />
      <main id="main">
        <Hero hero={c.hero} whatsapp={wa} />
        <div className="page">
          <About about={c.about} profile={c.profile} first diagram={show("aboutDiagram")} />
          {/* How I work */}
          <section id="workflow" className="section" aria-labelledby="workflow-title">
            <div className="container">
              {c.workflow.heading ? (
                <SectionHead id="workflow-title" eyebrow={c.workflow.eyebrow} title={c.workflow.heading} accent={c.workflow.accent} intro={c.workflow.intro} />
              ) : null}
              <WorkflowDemo workflow={c.workflow} />
            </div>
          </section>
          {show("capabilities") ? <Capabilities capabilities={c.capabilities} tools={c.tools} /> : null}

          {/* Part 01 — E-commerce + Tracking */}
          <PartIntro part={c.parts.ecommerce} />
          {/* Proof first: real screenshots come before the approach write-up */}
          {resultSet("ecommerce") ? <Results results={c.results} set={resultSet("ecommerce")!} /> : null}
          <Ecommerce ecommerce={c.ecommerce} />
          <Creative creative={c.creative} />
          {show("measurement") ? <Measurement measurement={c.measurement} /> : null}

          {/* Part 02 — B2B + Lead generation */}
          <PartIntro part={c.parts.b2b} />
          {/* Proof first here too: lead gen screenshots before the GTM write-up */}
          {resultSet("leadgen") ? <Results results={c.results} set={resultSet("leadgen")!} /> : null}
          <GTM gtm={c.gtm} />

          <CaseStudies items={c.caseStudies} />
          <Experience experience={c.experience} cvUrl={c.profile.cvUrl} />
          {show("services") ? <Services services={c.services} /> : null}
          {show("process") ? <Process process={c.process} values={c.values} /> : null}
          {show("audiences") ? <AudienceTabs audiences={c.audiences} /> : null}
          {show("comparison") ? <ComparisonReveal comparison={c.comparison} /> : null}
          <Testimonials items={c.testimonials} />
          <Certifications certifications={c.certifications} />
          <FAQ faq={c.faq} />
        </div>
        <Contact c={c} />
      </main>
      {wa ? (
        <TrackedLink href={wa} target="_blank" rel="noopener noreferrer" className="wa-fab" aria-label="Chat on WhatsApp" event="contact_cta_click" params={{ location: "whatsapp_fab" }}>
          <WhatsAppIcon />
        </TrackedLink>
      ) : null}
      <Reveal />
    </>
  );
}

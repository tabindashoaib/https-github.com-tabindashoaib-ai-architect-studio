import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { Projects } from "@/components/portfolio/Projects";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { CTA } from "@/components/portfolio/CTA";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { BackToTop } from "@/components/portfolio/BackToTop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tabinda Shoaib — AI Automation Architect & Systems Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Tabinda Shoaib — Co-Founder of LOGITYX. AI automation, agentic workflows, RAG chatbots, voice agents and premium web experiences engineered for measurable business impact.",
      },
      {
        property: "og:title",
        content: "Tabinda Shoaib — AI Automation Architect",
      },
      {
        property: "og:description",
        content:
          "AI-powered systems that remove operational bottlenecks and scale businesses. Workflow automation, voice agents, RAG chatbots and premium digital experiences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Tabinda Shoaib — AI Automation Architect",
      },
      {
        name: "twitter:description",
        content:
          "AI-powered systems that remove operational bottlenecks and scale businesses.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Tabinda Shoaib",
          jobTitle: "AI Automation Architect",
          affiliation: "LOGITYX",
          email: "mailto:contacttabindashoaib@gmail.com",
          knowsAbout: [
            "AI Automation",
            "n8n",
            "AI Voice Agents",
            "RAG Chatbots",
            "Prompt Engineering",
            "Web Development",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}

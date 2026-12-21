import content from '@/content';
import { validateContent } from '@/lib/content-helpers';
import { findMissingFiles } from '@/lib/public-files';
import { siteUrl } from '@/lib/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Section } from '@/components/Section';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { Testimonials } from '@/components/sections/Testimonials';
import { Services } from '@/components/sections/Services';
import { Contact } from '@/components/sections/Contact';

// Fail the build early, with a readable message, if content.ts has mistakes.
const problems = [...validateContent(content), ...findMissingFiles(content)];
if (problems.length > 0) {
  throw new Error(`src/content.ts has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
}

export default function Home() {
  const { site, nav, hero, about, skills, experience, projects, testimonials, services, contact } = content;

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    url: `${siteUrl}/`,
    address: { '@type': 'PostalAddress', addressLocality: site.location },
    sameAs: site.socials.map((s) => s.href),
    knowsAbout: skills.flatMap((c) => c.skills.map((s) => s.name)),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <Header name={site.name} logoText={site.logoText} nav={nav} cta={{ label: 'Hire me', href: '#contact' }} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero hero={hero} site={site} />
        <About about={about} />
        <Skills skills={skills} />
        <Experience experience={experience} />
        <Section
          id="projects"
          eyebrow="Projects"
          title="Selected work"
          description="A few things I have designed, built and shipped. Open a case study for the story behind the numbers."
        >
          <Projects projects={projects} />
        </Section>
        <Testimonials testimonials={testimonials} />
        <Services services={services} />
        <Contact contact={contact} site={site} />
      </main>
      <Footer site={site} />
      <ScrollReveal />
    </>
  );
}

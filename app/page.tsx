import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectPorto from "@/components/ProjectPorto";
import Skills from "@/components/Skills";
import EducationAwards from "@/components/EducationAwards";
import Footer from "@/components/Footer";
import { CV_DATA, SITE_URL } from "@/lib/constant";

export default function Home() {
  const coreTopics = [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
    "Generative AI",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "Web Development",
    "Full-Stack Development",
  ];
  const allSkills = Array.from(
    new Set([...coreTopics, ...CV_DATA.skills.flatMap((group) => group.items)])
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: CV_DATA.name,
        alternateName: "Bar.",
        jobTitle: CV_DATA.title,
        description: CV_DATA.summary,
        url: SITE_URL,
        image: `${SITE_URL}/hero_photo.png`,
        email: CV_DATA.contact.email,
        nationality: {
          "@type": "Country",
          name: "Indonesia",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Purbalingga",
          addressRegion: "Jawa Tengah",
          addressCountry: "ID",
        },
        alumniOf: CV_DATA.education.map((edu) => ({
          "@type": "CollegeOrUniversity",
          name: edu.institution,
        })),
        sameAs: [CV_DATA.contact.github, CV_DATA.contact.linkedin],
        knowsAbout: allSkills,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `Bar. Portofolio — ${CV_DATA.name}`,
        description: CV_DATA.summary,
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${CV_DATA.name} — ${CV_DATA.title}`,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#person`,
        },
        mainEntity: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Portfolio Projects",
        itemListElement: CV_DATA.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.highlights.join(" "),
            url: project.demo || project.github || project.link || SITE_URL,
            author: {
              "@id": `${SITE_URL}/#person`,
            },
            keywords: project.tech.join(", "),
          },
        })),
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />

      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col gap-16 md:gap-24 mb-16 md:mb-24">
        <About />
        <ProjectPorto />
        <Skills />
        <EducationAwards />
      </div>

      <Footer />
    </div>
  );
}

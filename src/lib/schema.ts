import { ME, SITE, SOCIALS } from "@/config";

const personId = `${SITE.website}/#person`;
const websiteId = `${SITE.website}/#website`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: ME.name,
  alternateName: "Oraz Chollayev",
  url: `${SITE.website}/`,
  image: `${SITE.website}/avatar.jpg`,
  jobTitle: ME.profession,
  description: SITE.description,
  knowsAbout: ["Vue", "Nuxt", "Astro", "TypeScript", "Game development"],
  sameAs: SOCIALS.filter((social) => social.show).map((social) => social.url),
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${SITE.website}/`,
  name: ME.name,
  alternateName: SITE.logoText,
  description: SITE.description,
  inLanguage: SITE.lang,
  publisher: { "@id": personId },
};

const graph = (...items: object[]) => ({
  "@context": "https://schema.org",
  "@graph": [person, website, ...items],
});

const breadcrumbs = (...items: { name: string; url: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

const home = { name: "Home", url: `${SITE.website}/` };
const projects = { name: "Projects", url: `${SITE.website}/projects/` };

export const homeSchema = () =>
  graph({
    "@type": "ProfilePage",
    url: home.url,
    name: SITE.title,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  });

export const projectListSchema = (items: { name: string; url: string }[]) =>
  graph(
    {
      "@type": "CollectionPage",
      url: projects.url,
      name: `Projects | ${ME.name}`,
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...item,
        })),
      },
    },
    breadcrumbs(home, projects),
  );

export const projectSchema = (project: {
  name: string;
  description: string;
  url: string;
  image: string;
  liveUrl: string;
  repo?: string;
  tags: string[];
}) =>
  graph(
    {
      "@type": "SoftwareSourceCode",
      name: project.name,
      description: project.description,
      url: project.url,
      image: project.image,
      codeRepository: project.repo,
      sameAs: project.liveUrl,
      keywords: project.tags.join(", "),
      author: { "@id": personId },
    },
    breadcrumbs(home, projects, { name: project.name, url: project.url }),
  );

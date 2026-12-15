import type { Metadata } from "next";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import CosmicProjectDetail from "@/components/ui/CosmicProjectDetail";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, OWNER_DISPLAY, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return CURATED_PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = CURATED_PROJECTS.find((p) => p.id === id);
  if (!project) {
    return buildPageMetadata({
      title: "Project Case Study",
      description: "Engineering case study built by Ezhilarasan M (Ezhil) on ezhil.tech.",
      path: `/projects/${id}`,
    });
  }
  return buildPageMetadata({
    title: project.title.slice(0, 62),
    description: project.description.slice(0, 158),
    path: `/projects/${project.id}`,
    keywords: project.techStack,
    image: project.image || "/og-image.png",
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = CURATED_PROJECTS.find((p) => p.id === id) ?? null;

  return (
    <>
      {project && (
        <>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: project.title,
              description: project.description,
              applicationCategory: project.category,
              operatingSystem: "Web",
              url: project.liveUrl || `${SITE_URL}/projects/${project.id}`,
              codeRepository: project.githubUrl || "https://github.com/rcbezhil18",
              programmingLanguage: project.techStack,
              author: {
                "@type": "Person",
                "@id": `${SITE_URL}/#person`,
                name: OWNER_DISPLAY,
              },
            }}
          />
          <JsonLd
            data={buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
              { name: project.title, path: `/projects/${project.id}` },
            ])}
          />
        </>
      )}
      <CosmicProjectDetail projectId={id} initialProject={project} />
    </>
  );
}

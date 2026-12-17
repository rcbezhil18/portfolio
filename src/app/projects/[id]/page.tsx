import type { Metadata } from "next";
import { CURATED_PROJECTS } from "@/data/curated-v1-seed";
import { visualOf } from "@/data/project-visuals";
import CosmicProjectDetail from "@/components/ui/CosmicProjectDetail";
import JsonLd from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata, clip, DEFAULT_OG_IMAGE, OWNER_DISPLAY, SITE_URL } from "@/lib/seo";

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
      description: "A project by Ezhilarasan M (Ezhil).",
      path: `/projects/${id}`,
    });
  }
  return buildPageMetadata({
    title: `${project.title.replace(" : ", ": ")} | Ezhilarasan M`,
    description: clip(project.description),
    path: `/projects/${project.id}`,
    keywords: project.techStack,
    image: project.image || DEFAULT_OG_IMAGE,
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
              "@type": "CreativeWork",
              name: visualOf(project).name,
              description: project.description,
              url: `${SITE_URL}/projects/${project.id}`,
              image: `${SITE_URL}${project.image}`,
              keywords: project.techStack.join(", "),
              ...(project.liveUrl && { sameAs: project.liveUrl }),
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
              { name: visualOf(project).name, path: `/projects/${project.id}` },
            ])}
          />
        </>
      )}
      <CosmicProjectDetail projectId={id} initialProject={project} />
    </>
  );
}

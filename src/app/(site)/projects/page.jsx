import { PageHero } from "@/components/Ui";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { getProjects } from "@/lib/data";
export const revalidate = 60;
export const metadata = { title: "Elevator Installation Projects in Lahore & Pakistan", description: "See residential, commercial, glass, hospital and escalator projects by Lahore Elevators in Lahore, Islamabad, Karachi and other cities of Pakistan.", alternates: { canonical: "/projects" } };
export default async function Projects() {
  const projects = await getProjects();
  return (
    <>
      <PageHero title="Our Elevator" accent="Projects" text="A look at lifts, escalators and upgrades we have worked on." image={projects[0]?.image || "/images/images\elevator-company-lahore-hero.webp"} crumbs={[{ name: "Projects", href: "/projects" }]} />
      <section className="section wrap"><ProjectsExplorer projects={projects} /></section>
    </>
  );
}

import Carousel from "@/components/shared/Carousel";
import { selectedProjects } from "@/content/site";
import ProjectCard from "./ProjectCard";

export default function SelectedProjects() {
  const { heading, listLabel, previousLabel, nextLabel, projects } = selectedProjects;
  return (
    <Carousel
      id="work"
      heading={heading}
      listLabel={listLabel}
      previousLabel={previousLabel}
      nextLabel={nextLabel}
      count={projects.length}
    >
      {projects.map((project, i) => (
        <ProjectCard key={project.title} project={project} label={`Project ${i + 1} of ${projects.length}`} />
      ))}
    </Carousel>
  );
}

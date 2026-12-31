import ProjectCard from "./ProjectCard";
import projects from "./ProjectInfo";

function ProjectComponent() {
  return (
    <div className="space-y-8">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default ProjectComponent;

import ProjectCard from "./ProjectCard";
import Dot from "../DotCollision/dot";
import projects from "./ProjectData";





const ProjectsSection = () => {
  return (

    <section className="w-[95%] 2xl:max-w-[1500px] mx-auto py-5 mb-8  md:py-10  ">
      <div className="flex items-center justify-start mb-7 space-x-2">
        <Dot  />
        <h2 className="text-xl md:text-[24px] font-medium text-black">
          What projects are you aiming to accomplish?
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {projects.map((proj) => (
          <ProjectCard key={proj.id} data={proj} />
        ))}
      </div>
    </section>

  );
};
export default ProjectsSection;

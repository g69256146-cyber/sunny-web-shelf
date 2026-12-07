import { ArrowRight, HeartPulse, MessagesSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import teamPhoto from "@/assets/palliative-department-team.jpg.asset.json";

const projects = [
  {
    name: "Advance Care Planning (ACP)",
    description:
      "A multicentre implementation research project focused on developing and evaluating culturally appropriate Advance Care Planning pathways across Indian healthcare settings.",
    link: "/acp",
    action: "View ACP Project",
    icon: MessagesSquare,
    category: "Multicentre implementation research",
  },
  {
    name: "MATHRU ICU Palliative Care Research Project",
    description:
      "Research focused on integrating structured palliative and supportive care within intensive care settings.",
    link: "/mathru",
    action: "View MATHRU Project",
    icon: HeartPulse,
    category: "Intensive care research",
  },
];

const ResearchProjects = () => (
  <Layout project="research">
    <section className="research-hero relative">
      <div className="container relative z-10 mx-auto container-padding py-6 md:py-8 lg:py-8">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] md:gap-10 lg:gap-14">
          <div className="max-w-xl">
            <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase text-research-teal">
              <span className="h-px w-8 bg-research-warm" aria-hidden="true" />
              Kasturba Medical College, Manipal · MAHE
            </p>
            <h1 className="text-4xl font-display font-bold leading-tight text-research-blue sm:text-5xl">
              Research Projects
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-foreground md:text-xl">
              Department of Palliative Medicine and Supportive Care
              <span className="mt-1 block text-muted-foreground">Kasturba Medical College, Manipal</span>
            </p>
          </div>

          <div className="research-photo-frame md:ml-auto md:w-full">
            <img
              src={teamPhoto.url}
              alt="Department of Palliative Medicine and Supportive Care team at Kasturba Medical College, Manipal"
              className="aspect-[3/2] w-full rounded-md object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>

    <section id="projects" className="relative z-10 pb-12 pt-5 md:pb-16 md:pt-8">
      <div className="container mx-auto container-padding">
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="card-hover group flex h-full flex-col rounded-md border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md ${project.icon === HeartPulse ? "bg-research-blue/10 text-research-blue" : "bg-research-teal/10 text-research-teal"}`}>
                  <project.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-research-warm">{project.category}</p>
                  <h2 className="mt-2 text-2xl font-display font-semibold leading-snug text-foreground">
                    {project.name}
                  </h2>
                </div>
              </div>
              <p className="mt-6 flex-1 leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <Button asChild className="mt-8 w-fit">
                <Link to={project.link}>
                  {project.action}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default ResearchProjects;
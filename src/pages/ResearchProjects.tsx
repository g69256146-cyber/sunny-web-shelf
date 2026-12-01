import { ArrowRight, HeartPulse, MessagesSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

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
    <section className="relative overflow-hidden hero-gradient">
      <div className="container mx-auto container-padding py-16 md:py-24 lg:py-28">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase text-secondary">
            Kasturba Medical College, Manipal · MAHE
          </p>
          <h1 className="mt-4 text-4xl font-display font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
            Research Projects
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            Department of Palliative Medicine and Supportive Care
            <span className="block">Kasturba Medical College, Manipal</span>
          </p>
        </div>
      </div>
    </section>

    <section id="projects" className="section-padding">
      <div className="container mx-auto container-padding">
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="flex h-full flex-col border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <project.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-secondary">{project.category}</p>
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
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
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
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HeartHandshake,
  Image,
  Mail,
  MapPin,
  MessageCircle,
  Microscope,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const objectives = [
  "Identify contextual barriers and facilitators influencing ACP implementation in Indian hospitals and develop a contextually informed programme theory.",
  "Co-design a culturally appropriate ACP implementation package including clinical pathways, documentation templates, clinician training and multilingual patient and caregiver resources.",
  "Pilot and evaluate the ACP pathway across selected hospital departments.",
  "Assess implementation outcomes including reach, adoption, fidelity, feasibility and acceptability.",
  "Evaluate documentation of care preferences, exploratory patient-reported outcomes and implementation costs.",
];

const projectStaff = [
  {
    name: "Ashmitha Prasad",
    role: "Project Manager / Coordinator",
    detail: "Supports study implementation, data collection and research analysis activities.",
  },
  {
    name: "Dinesh Naik",
    role: "Project Technical Support III / Social Worker",
    detail: "Provides technical and psychosocial support to facilitate patient- and family-centred care processes.",
  },
  {
    name: "Karunya U P",
    role: "Data Management and Reporting Coordinator",
    detail: "Oversees data integrity, database management and preparation of study reports and summaries.",
  },
  {
    name: "Vijay C",
    role: "Project Research Scientist / Clinical Psychologist",
    detail:
      "Provides ACP communication and counselling training, implementation interviews, participant psychosocial support, interpretation of patient-reported and qualitative findings, and refinement of communication and training resources.",
  },
];

const coreTeam = [
  { name: "Dr Arunangshu Ghoshal", detail: "Clinical and methodological inputs; contextual evaluation and clinical workflow integration." },
  { name: "Dr Krithika Rao", detail: "Stakeholder engagement, co-design, clinician training and implementation." },
  { name: "Dr Abhinav Mishra", detail: "Participant recruitment, clinical implementation and monitoring." },
  { name: "Dr Gayatri S", detail: "Research coordination, data management, co-design and implementation monitoring." },
  { name: "Dr Varun T M", detail: "Contextual evaluation, co-design and clinical implementation." },
  { name: "Dr Kunal Das", detail: "Stakeholder engagement, clinician training and clinical implementation." },
];

const experts = [
  { name: "Dr Seema Rajesh Rao", detail: "ACP communication and counselling training." },
  { name: "Dr Naveen Salins", detail: "ACP implementation oversight and clinician training." },
  { name: "Dr Gayathri Prabhu", detail: "Medical humanities and sociocultural research." },
  { name: "Dr Shubha H S", detail: "Communication strategies and multilingual educational resources." },
  { name: "Mr Jibu Thomas", detail: "Hospital operations and workflow integration." },
  { name: "Dr Nagesh Simha", detail: "Clinical inputs and ACP pathway development." },
  { name: "Dr Dhvani Mehta", detail: "Legal and policy inputs on Advance Medical Directives." },
  { name: "Piyusha Majumdar", detail: "Implementation science and evaluation." },
];

const institutions = [
  "Kasturba Medical College, Manipal",
  "Sri Aurobindo Institute of Medical Sciences, Indore",
  "Mahamana Pandit Madan Mohan Malaviya Cancer Centre, Varanasi",
];

const galleryGroups = ["ACP Project Team", "Project Activities", "Collaborating Institutions"];

const CardGridSection = ({
  id,
  title,
  children,
  muted = false,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  muted?: boolean;
}) => (
  <section id={id} className={`section-padding scroll-mt-20 ${muted ? "bg-muted" : ""}`}>
    <div className="container mx-auto container-padding">
      <div className="mb-10 max-w-3xl">
        <h2 className="text-3xl font-display font-bold text-foreground md:text-4xl">{title}</h2>
      </div>
      {children}
    </div>
  </section>
);

const ProfileCard = ({
  name,
  role,
  detail,
  email,
}: {
  name: string;
  role: string;
  detail: string;
  email?: string;
}) => (
  <article className="h-full border border-border bg-card p-5">
    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
      <Users className="h-5 w-5" aria-hidden="true" />
    </div>
    <h3 className="text-lg font-display font-semibold text-foreground">{name}</h3>
    <p className="mt-1 font-medium text-primary">{role}</p>
    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p>
    {email && (
      <a className="mt-4 inline-flex max-w-full items-center gap-2 break-all text-sm text-primary hover:underline" href={`mailto:${email}`}>
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        {email}
      </a>
    )}
  </article>
);

const ACP = () => (
  <Layout project="acp">
    <section className="hero-gradient">
      <div className="container mx-auto container-padding py-16 md:py-24">
        <p className="text-sm font-semibold uppercase text-secondary">
          Department of Palliative Medicine and Supportive Care
        </p>
        <h1 className="mt-4 max-w-5xl text-4xl font-display font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
          Advance Care Planning (ACP)
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
          Developing and evaluating culturally appropriate Advance Care Planning pathways across Indian healthcare settings.
        </p>
        <Button size="lg" variant="secondary" className="mt-8" asChild>
          <Link to="/acp#about">
            Explore the Project
            <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>

    <CardGridSection id="about" title="About the Project" muted>
      <div className="max-w-4xl space-y-5 text-lg leading-relaxed text-muted-foreground">
        <p>
          Advance Care Planning (ACP) is a person-centred process that enables individuals to reflect on, discuss, and document their values and preferences regarding future healthcare, including decisions about life-sustaining treatments and identification of surrogate decision-makers.
        </p>
        <p>
          Despite the evolving legal framework for Advance Medical Directives in India, ACP remains inconsistently integrated into routine hospital practice due to challenges related to clinician training, communication, cultural and family-centred decision-making, documentation, and institutional workflows.
        </p>
        <p>
          This three-year, multicentre implementation research project aims to develop, implement, and evaluate a culturally and contextually appropriate ACP pathway across three tertiary care hospitals in India: Kasturba Medical College, Manipal (Karnataka); Sri Aurobindo Institute of Medical Sciences, Indore (Madhya Pradesh); and Mahamana Pandit Madan Mohan Malaviya Cancer Centre, Varanasi (Uttar Pradesh).
        </p>
        <p>
          Using a Human-Centred Co-Design approach, this implementation research involves patients, caregivers, healthcare professionals, administrators, and other stakeholders in developing an ACP implementation package tailored to diverse Indian healthcare settings.
        </p>
        <p>
          The project seeks to generate an empirically informed and contextually adaptable ACP implementation package that supports person-centred decision-making, strengthens communication between patients, families and healthcare professionals, and promotes systematic documentation and respect for individuals’ care preferences across diverse Indian hospital settings.
        </p>
      </div>
    </CardGridSection>

    <CardGridSection id="objectives" title="Study Objectives">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {objectives.map((objective, index) => (
          <article key={objective} className="flex gap-4 border border-border bg-card p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/15 text-secondary-foreground">
              {index === 0 ? <Microscope className="h-5 w-5" aria-hidden="true" /> : <CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-primary">Objective {index + 1}</p>
              <p className="text-sm leading-relaxed text-foreground">{objective}</p>
            </div>
          </article>
        ))}
      </div>
    </CardGridSection>

    <CardGridSection id="leadership" title="Project Leadership" muted>
      <div className="max-w-3xl">
        <ProfileCard
          name="Dr Anuja Damani"
          role="Principal Investigator"
          detail="Professor and Head, Department of Palliative Medicine and Supportive Care, Kasturba Medical College, Manipal, Manipal Academy of Higher Education (MAHE)."
          email="anuja.damani@manipal.edu"
        />
      </div>
    </CardGridSection>

    <CardGridSection id="team" title="Research Team">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {projectStaff.map((member) => (
          <ProfileCard key={member.name} {...member} />
        ))}
      </div>

      <div className="mt-14">
        <h3 className="mb-6 text-2xl font-display font-semibold text-foreground">Core Research Team – Manipal</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreTeam.map((member) => (
            <ProfileCard key={member.name} name={member.name} role="Core Research Team" detail={member.detail} />
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h3 className="mb-6 text-2xl font-display font-semibold text-foreground">Clinical, Technical &amp; Multidisciplinary Experts</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experts.map((member) => (
            <ProfileCard key={member.name} name={member.name} role="Project Expert" detail={member.detail} />
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h3 className="mb-6 text-2xl font-display font-semibold text-foreground">Clinical Site Investigators</h3>
        <div className="grid gap-4 lg:grid-cols-2">
          <article className="border border-border bg-card p-6">
            <h4 className="mb-4 flex items-center gap-2 font-display font-semibold text-foreground">
              <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
              Sri Aurobindo Institute of Medical Sciences (SAIMS), Indore
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><strong className="text-foreground">Dr Pankaj Singhai</strong> — Site Principal Investigator</li>
              <li><strong className="text-foreground">Dr Gauraiya Chinchalker</strong> — Site Co-Investigator</li>
            </ul>
          </article>
          <article className="border border-border bg-card p-6">
            <h4 className="mb-4 flex items-center gap-2 font-display font-semibold text-foreground">
              <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
              Mahamana Pandit Madan Mohan Malaviya Cancer Centre (MPMMCC), Varanasi
            </h4>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Dr Kunal Ranjan Vinayak</strong> — Site Principal Investigator
            </p>
          </article>
        </div>
      </div>
    </CardGridSection>

    <CardGridSection id="institutions" title="Participating Institutions" muted>
      <div className="grid gap-4 md:grid-cols-3">
        {institutions.map((institution, index) => (
          <article key={institution} className="flex min-h-36 items-start gap-4 border border-border bg-card p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-secondary">Site {index + 1}</p>
              <h3 className="font-display font-semibold leading-relaxed text-foreground">{institution}</h3>
            </div>
          </article>
        ))}
      </div>
    </CardGridSection>

    <CardGridSection id="gallery" title="Photo Gallery">
      <div className="grid gap-5 md:grid-cols-3">
        {galleryGroups.map((group) => (
          <article key={group} className="overflow-hidden border border-border bg-card">
            <div className="flex aspect-[4/3] items-center justify-center bg-muted text-muted-foreground">
              <div className="text-center">
                <Image className="mx-auto h-10 w-10" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium">Images will be added later</p>
              </div>
            </div>
            <h3 className="p-4 font-display font-semibold text-foreground">{group}</h3>
          </article>
        ))}
      </div>
    </CardGridSection>

    <CardGridSection id="publications" title="Publications" muted>
      <div className="flex items-start gap-4 border border-border bg-card p-6">
        <BookOpen className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-lg text-muted-foreground">Publications will be added as they become available.</p>
      </div>
    </CardGridSection>

    <CardGridSection id="resources" title="Resources">
      <div className="flex items-start gap-4 border border-border bg-card p-6">
        <FileText className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-lg text-muted-foreground">Project resources, reports and educational materials will be added soon.</p>
      </div>
    </CardGridSection>

    <CardGridSection id="contact" title="Contact" muted>
      <div className="mb-8 flex items-start gap-4 border border-border bg-card p-6">
        <MapPin className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <h3 className="font-display font-semibold text-foreground">Department of Palliative Medicine and Supportive Care</h3>
          <p className="mt-2 text-muted-foreground">
            Kasturba Medical College, Manipal Academy of Higher Education<br />
            Manipal, Karnataka, India
          </p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ProfileCard
          name="Dr Anuja Damani"
          role="Principal Investigator"
          detail="Department of Palliative Medicine and Supportive Care"
          email="anuja.damani@manipal.edu"
        />
        <ProfileCard
          name="Dr Arunangshu Ghoshal"
          role="Core Research Team"
          detail="Clinical and methodological inputs; contextual evaluation and clinical workflow integration."
          email="arun.ghoshal@manipal.edu"
        />
        <ProfileCard
          name="Dr Gayatri S"
          role="Core Research Team"
          detail="Research coordination, data management, co-design and implementation monitoring."
        />
      </div>
      <div className="mt-6 flex items-start gap-3 text-sm text-muted-foreground">
        <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
        <p>For academic collaboration and project inquiries, contact the team through the listed institutional email addresses.</p>
      </div>
      <div className="mt-8">
        <Button variant="outline" asChild>
          <Link to="/#projects">
            Return to project selection
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </CardGridSection>
  </Layout>
);

export default ACP;
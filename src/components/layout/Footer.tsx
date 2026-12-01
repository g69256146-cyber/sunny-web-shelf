import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

type Project = "research" | "mathru" | "acp";

const Footer = ({ project }: { project: Project }) => {
  const brand = project === "research" ? "Research Projects" : project === "acp" ? "Advance Care Planning (ACP)" : "MATHRU";
  const homePath = project === "research" ? "/" : project === "acp" ? "/acp" : "/mathru";
  const lead = project === "acp" ? "Dr Anuja Damani" : project === "mathru" ? "Dr. Naveen Salins" : "MATHRU and ACP research teams";

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto container-padding section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to={homePath} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">
                  {project === "research" ? "R" : project === "acp" ? "A" : "M"}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-xl">{brand}</span>
                <span className="text-xs text-primary-foreground/70">
                  Department of Palliative Medicine and Supportive Care
                </span>
              </div>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Research projects from the Department of Palliative Medicine and Supportive Care, Kasturba Medical College, Manipal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Research Projects</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  All Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/mathru"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  MATHRU ICU Palliative Care
                </Link>
              </li>
              <li>
                <Link
                  to="/acp"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Advance Care Planning (ACP)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
            <li className="flex items-center gap-3 text-primary-foreground/70">
                <Mail className="w-4 h-4 text-secondary" />
                <a
                  href="mailto:arun.ghoshal@manipal.edu"
                  className="hover:text-primary-foreground transition-colors"
                >
                  arun.ghoshal@manipal.edu
                </a>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Phone className="w-4 h-4 text-secondary" />
                <a
                  href="tel:+918202922221"
                  className="hover:text-primary-foreground transition-colors"
                >
                  0820 292 2221
                </a>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin className="w-4 h-4 text-secondary mt-1" />
                <span>
                  Manipal Hospice and Respite Centre
                  <br />
                  Kollalagiri-Bhandsalley Road
                  <br />
                  Banabettu, Havanje, Udupi
                  <br />
                  Karnataka 576124, India
                </span>
              </li>
            </ul>
          </div>

          {/* Institution */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Institution</h4>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-4">
              Department of Palliative Medicine and Supportive Care
              <br />
              Kasturba Medical College, Manipal
              <br />
              Manipal Academy of Higher Education (MAHE)
            </p>
            <p className="text-primary-foreground/50 text-xs">Project lead: {lead}</p>
          </div>
        </div>

        {/* Compliance Disclaimer */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="bg-primary-foreground/5 rounded-lg p-4 mb-6">
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              <strong className="text-primary-foreground">Disclaimer:</strong> The content 
              on this website is for academic and informational purposes only. It does not 
              replace clinical judgment, medical advice, or institutional policy. All research 
              activities are conducted in accordance with ethical approvals and institutional guidelines.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-primary-foreground/50 text-sm">
            <p>© {new Date().getFullYear()} Research Projects. All rights reserved.</p>
            <p>Manipal Academy of Higher Education (MAHE)</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

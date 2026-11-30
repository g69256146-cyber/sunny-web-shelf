import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type Project = "research" | "mathru" | "acp";

const navigation: Record<Project, { label: string; path: string }[]> = {
  research: [{ label: "Projects", path: "/" }],
  mathru: [
    { label: "Home", path: "/mathru" },
    { label: "About", path: "/mathru/about" },
    { label: "Outputs", path: "/mathru/outputs" },
    { label: "Team", path: "/mathru/team" },
    { label: "Contact", path: "/mathru/contact" },
  ],
  acp: [
    { label: "Overview", path: "/acp#about" },
    { label: "Objectives", path: "/acp#objectives" },
    { label: "Team", path: "/acp#team" },
    { label: "Institutions", path: "/acp#institutions" },
    { label: "Contact", path: "/acp#contact" },
  ],
};

const Header = ({ project }: { project: Project }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navItems = navigation[project];
  const homePath = project === "research" ? "/" : project === "acp" ? "/acp" : "/mathru";
  const brand = project === "research" ? "Research Projects" : project === "acp" ? "Advance Care Planning" : "MATHRU";
  const subBrand = project === "research" ? "Palliative Medicine & Supportive Care" : project === "acp" ? "ACP Research Project" : "ICU Palliative Care Research";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto container-padding">
        <nav className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to={homePath} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg hero-gradient flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">
                {project === "research" ? "R" : project === "acp" ? "A" : "M"}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-semibold text-lg text-foreground leading-tight">
                {brand}
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                {subBrand}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          {project !== "research" && (
            <div className="hidden lg:block">
              <Button asChild>
                <Link to={project === "acp" ? "/acp#contact" : "/mathru/contact"}>
                  {project === "acp" ? "Contact Team" : "Contact Us"}
                </Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`py-2 text-lg ${
                    location.pathname === item.path
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              {project !== "research" && (
                <Button asChild className="mt-2">
                  <Link
                    to={project === "acp" ? "/acp#contact" : "/mathru/contact"}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {project === "acp" ? "Contact Team" : "Contact Us"}
                  </Link>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

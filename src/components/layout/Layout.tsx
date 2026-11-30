import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
  project?: "research" | "mathru" | "acp";
}

const Layout = ({ children, project = "mathru" }: LayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header project={project} />
      <main className="flex-1 pt-16 lg:pt-20">
        {project !== "research" && (
          <div className="border-b border-border bg-background">
            <div className="container mx-auto container-padding py-2">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Research Projects
                </Link>
              </Button>
            </div>
          </div>
        )}
        {children}
      </main>
      <Footer project={project} />
    </div>
  );
};

export default Layout;

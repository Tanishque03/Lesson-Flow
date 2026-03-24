import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Breadcrumb from "../../components/ui/layout/breadcrumb.jsx";

export default function SubjectsCreate() {
  return (
    <div className="flex flex-col gap-4 max-w-xl">
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <Link
          to="/subjects"
          className="p-1.5 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
        </Link>
        <h1 className="text-lg font-medium text-foreground">Create Subject</h1>
      </div>
      <div className="bg-card border border-border rounded-lg p-6 text-sm text-muted-foreground">
        Create form goes here...
      </div>
    </div>
  );
}
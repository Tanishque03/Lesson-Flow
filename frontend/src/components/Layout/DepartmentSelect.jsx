import { SUBJECTS } from "../constants/subjects";
import { ChevronDown } from "lucide-react";

export default function DepartmentSelect({ selected, onChange }) {
  // Extract unique departments, including default "All Departments"
  const departments = ["All", ...new Set(SUBJECTS.map((s) => s.department))];

  return (
    <div className="relative w-64">
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none size-4 text-muted-foreground" />
    </div>
  );
}
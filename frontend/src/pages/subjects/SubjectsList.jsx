import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import ListView from "../../components/ui/views/ListView.jsx";
import Breadcrumb from "../../components/ui/layout/breadcrumb.jsx";
import { useState } from "react";
import Select from "../../components/ui/layout/Select.jsx";
import { DEPARTMENTS } from "../../constants/DEPARTMENTS.js";
import { SUBJECTS } from "../../constants/SUBJECT.js"; 

const DEPT_OPTIONS = [
  ...DEPARTMENTS.map((d) => ({ value: d.value, label: d.label })),
];

const STATUS_BADGE = {
  active: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  inactive: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
};

export default function SubjectsList() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedDept, setSelectedDept] = useState({ value: "all", label: "All Departments" });

  const filtered = SUBJECTS.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchValue.toLowerCase());
    const matchesDept = selectedDept.value === "all" || s.department === selectedDept.value;
    return matchesSearch && matchesDept;
  });

  return (
    <ListView
      title="Subjects"
      actions={
        <Link
          to="/subjects/create"
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Plus size={15} />
          Create
        </Link>
      }
    >
      <Breadcrumb />

      <div className="intro-row mb-4">
        <div className="actions-row">
          {/* Search */}
          <div className="search-field">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Subject name"
              className="
                w-full pl-9 pr-3 py-2 text-sm rounded-md
                border border-border bg-background text-foreground
                placeholder:text-muted-foreground
                transition-all duration-150
                outline-none
                focus:border-primary focus:ring-2 focus:ring-primary/25
              "
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>

          {/* Department filter */}
          <Select
            options={DEPT_OPTIONS}
            placeholder="All Departments"
            value={selectedDept}
            onChange={setSelectedDept}
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr>
               <th className="px-4 py-3 text-left font-medium">Code</th>
                <th className="px-4 py-3 text-left font-medium">Name</th>
                <th className="px-4 py-3 text-left font-medium">Department</th>
                <th className="px-4 py-3 text-left font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                  No subjects found.
                </td>
              </tr>
            ) : (
              filtered.map((subject) => (
                <tr
                  key={subject.id}
                  className="hover:bg-accent/50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded text-xs font-bold bg-red-500 text-white">
                      {subject.code}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {subject.name}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded text-xs bg-muted text-muted-foreground">
                      {subject.department}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-sm max-w-xs truncate">
                    {subject.description}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Footer count */}
        <div className="px-4 py-2.5 border-t border-border bg-muted/40 text-xs text-muted-foreground">
          Showing {filtered.length} of {SUBJECTS.length} subjects
        </div>
      </div>
    </ListView>
  );
}
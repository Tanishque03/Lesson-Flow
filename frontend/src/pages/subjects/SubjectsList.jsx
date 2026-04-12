import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";

import ListView from "../../components/ui/views/ListView.jsx";
import Breadcrumb from "../../components/ui/layout/breadcrumb.jsx";
import Select from "../../components/ui/layout/Select.jsx";
import SubjectTable from "../../components/Layout/SubjectTable.jsx";
import { useSubjects } from "../../hooks/useSubjects.js";
import { useDepartments } from "../../hooks/useDepartments.js";
import { useDebounce } from "../../hooks/useDebounce.js";

const STATUS_BADGE = {
  active: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  inactive: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
};

export default function SubjectsList() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedDept, setSelectedDept] = useState({ value: "all", label: "All Departments" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const debouncedSearch = useDebounce(searchValue, 500);


  const { data: deptData } = useDepartments();
const DEPT_OPTIONS = [
  { value: "all", label: "All Departments" },
  ...(deptData?.data ?? []).map((d) => ({
    value: d.name,   // use name since backend filters by name
    label: d.name,
  })),
];

const filters = [
  ...(debouncedSearch ? [{field: "name", value: debouncedSearch}] : [] ),
  ...(selectedDept.value !== "all" ? [{field: "department", value: selectedDept.value}] : [] ),
];

  const {data , isLoading, isError} = useSubjects(
    {currentPage: page, pageSize},
    filters
  );

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  const handleDeptChange = (dept) => {
    setSelectedDept(dept);
    setPage(1);
  };

  useEffect(() => {
    setPage(1);
}, [debouncedSearch]);

  const subjects = data?.data ?? [];
  const total = data?.total ?? 0;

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
          <div className="flex gap-2 sm:grid-cols-2">  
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
                onChange={(e) => handleSearchChange(e)}
                />
            </div>

            {/* Department filter */}
            <Select
              options={DEPT_OPTIONS}
              placeholder="All Departments"
              value={selectedDept}
              onChange={handleDeptChange}
              />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden">
        
        {isLoading && <p className=" text-sm text-muted-foreground py-4">Loading...</p>}
        {isError && <p className="text-sm text-destructive py-4">Failed to load Subjects.</p>}
        {!isLoading && !isError && <div className="overflow-x-auto">
              <SubjectTable 
                data = {subjects}
                page = {page}
                setPage = {setPage}
                pageSize = {pageSize}
                setPageSize = {setPageSize}
                total = {total} />
                </div>}

        {/* Footer count */}
     
      </div>
    </ListView>
  );
}
import  { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import ListView from '../../components/ui/views/ListView.jsx';
import Breadcrumb from '../../components/ui/layout/breadcrumb.jsx';
import { useSubjects } from '../../hooks/useSubjects.js';
import { useClasses } from '../../hooks/useClasses.js';
import Select from '../../components/ui/layout/Select.jsx'
import ClassTable from '../../components/Layout/ClassTable.jsx';
import { useDebounce } from '../../hooks/useDebounce.js';

const ClassesList = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedSubject, setSelectedSubject] = useState({value: "all", label: "All Subjects"});
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const debouncedSearch = useDebounce(searchValue, 500);

  const {data: subjectData} = useSubjects({mode: "off"}, []);

  const SUBJECT_OPTIONS = [
    {value: "all", label: "All Subjects"},
    ...(subjectData?.data ?? []).map((s) => ({value: s.id, label: s.name})),
  ];

  const filters = [
    ...(debouncedSearch ? [{field: "name", value: debouncedSearch}]: []),
    ...(selectedSubject.value !== "all"
      ? [{field: "subject", value: selectedSubject.value}] : []
    ),
  ];

  const { data, isLoading, isError } = useClasses(
    {currentPage: page, pageSize},
    filters
  )

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  const handleSubjectChange = (subject) => {
    setSelectedSubject(subject);
    setPage(1);
  };

  useEffect(() => {
    setPage(1);
}, [debouncedSearch]);

  const classes = data?.data ?? [];
  const total = data?.total ?? 0;

  return (
    <ListView 
      title= "Classes"
      actions={
        <Link
          to = "create"
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
          <Plus size={15}/>
          Create
        </Link>
      }
    >
      <Breadcrumb />

      <div className='intro-row mb-4'>
        <div className='action-row'>
          {/* Search */}
          <div className='flex gap-2 sm:grid-cols-2'>
            <div className='search-field'>
              <Search className='search-icon' />
              < input
              type='text'
              placeholder='Class name'
              className="
                w-full pl-9 pr-3 py-2 text-sm rounded-md
                border border-border bg-background text-foreground
                placeholder:text-muted-foreground
                transition-all duration-150
                outline-none
                focus:border-primary focus:ring-2 focus:ring-primary/25
                "
              value={searchValue}
              onChange={handleSearchChange}
              />
            </div>

            <Select 
              options={SUBJECT_OPTIONS}
              placeholder='All Subjects'
              value={selectedSubject}
              onChange={handleSubjectChange} 
            />
          </div>
        </div>
      </div>
      <div className="rounded-lg border border-border overflow-hidden">
          {isLoading && (
            <p className="text-sm text-muted-foreground py-4 px-4">Loading...</p>
          )}
          {isError && (
            <p className="text-sm text-destructive py-4 px-4">Failed to load classes.</p>
          )}
          {!isLoading && !isError && (
            <div className="overflow-x-auto">
              <ClassTable
                data={classes}
                page={page}
                setPage={setPage}
                pageSize={pageSize}
                setPageSize={setPageSize}
                total={total}
              />
            </div>
        )}
      </div>

      
    </ListView>
  );
}

export default ClassesList 
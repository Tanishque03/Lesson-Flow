import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const PAGE_SIZE = [5,10];

export default function SubjectTable({data}) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const totalPages = Math.ceil(data.length/ pageSize);
  const paginatedData = data.slice((page - 1) * pageSize, page * pageSize);

  const handlePageSize = (e) => {
    setPageSize(Number(e.target.value));
    setPage(1); // Reset to first page when page size changes
  };

  return (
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
          {paginatedData === 0 ? (
            <tr>
              <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                No Subject Found...
              </td>
            </tr>
          ): (
            paginatedData.map((subject) => (
              <tr key={subject.id} className="hover:bg-accent/50 transition-colors">
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded text-xs font-bold bg-red-500 text-white">
                    {subject.code}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-foreground">{
                  subject.name}
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded text-xs bg-muted text-muted-foreground">
                    {subject.department}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground max-w-xs truncate">
                  {subject.description}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {/*Footer*/}
      <div className="px-4 py-2.5 border-t border-border bg-muted/40 flex items-center justify-between text-xs text-muted-foreground">
          <span>{data.length} row(s)</span>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span>Rows per page</span>
              <select 
                value={pageSize}
                onChange={handlePageSize}
                className="border border-border rouded px-2 py-1 bg-background text-foreground text-xs"
                >
                  {PAGE_SIZE.map((s) =>(
                    <option key={s} value={s}>{s}</option>
                  ))}
              </select>
            </div>
            <span>Page {page} of {totalPages}</span>
            <div className="flex items-center gap-1">
                  <button onClick={()=> setPage(1)} disabled= {page ===1} className="disabled:opacity-40 px-1">"</button>
                  <button onClick={()=> setPage((p) => p-1)} disabled= {page ===1} className="disabled:opacity-40 px-1">
                    <ChevronLeft size={14}/>
                  </button>
                  <button onClick={()=> setPage((p) => p+1)} disabled= {page === totalPages} className="disabled:opacity-40 px-1"></button>
                  <button onClick={()=> setPage(totalPages)} disabled= {page === totalPages} className="disabled:opacity-40 px-1">
                    <ChevronRight size={14}/>
                  </button>
            </div>
          </div>
      </div>
    </div>
  )
};
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZE = [5, 10];

export default function ClassTable({ data, page, setPage, pageSize, setPageSize, total }) {
  const totalPages = Math.ceil(total / pageSize);
  const rows = data ?? [];

  const handlePageSize = (e) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Name</th>
              <th className="px-4 py-3 text-left font-medium">Subject</th>
              <th className="px-4 py-3 text-left font-medium">Teacher</th>
              <th className="px-4 py-3 text-left font-medium">Capacity</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No classes found...
                </td>
              </tr>
            ) : (
              rows.map((cls) => (
                <tr key={cls.id} className="hover:bg-accent/50 transition-colors">

                  {/* Name */}
                  <td className="px-4 py-3 font-medium text-foreground">
                    {cls.name}
                  </td>

                  {/* Subject */}
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded text-xs bg-muted text-muted-foreground">
                      {cls.subject?.name ?? cls.subject}
                    </span>
                  </td>

                  {/* Teacher */}
                  <td className="px-4 py-3 text-foreground">
                    {cls.teacher?.name ?? cls.teacher ?? "—"}
                  </td>

                  {/* Capacity */}
                  <td className="px-4 py-3 text-muted-foreground">
                    {cls.capacity}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <span
                      className={`
                        px-2 py-1 rounded-full text-xs font-medium
                        ${cls.status === "active"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-muted text-muted-foreground"
                        }
                      `}
                    >
                      {cls.status}
                    </span>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 border-t border-border bg-muted/40 flex items-center justify-between text-xs text-muted-foreground">
        <span>{total} row(s)</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span>Rows per page</span>
            <select
              value={pageSize}
              onChange={handlePageSize}
              className="border border-border rounded px-2 py-1 bg-background text-foreground text-xs"
            >
              {PAGE_SIZE.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <span>Page {page} of {totalPages}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(1)} disabled={page === 1} className="disabled:opacity-40 px-1">«</button>
            <button onClick={() => setPage((p) => p - 1)} disabled={page === 1} className="disabled:opacity-40 px-1">
              <ChevronLeft size={14} />
            </button>
            <button onClick={() => setPage((p) => p + 1)} disabled={page === totalPages} className="disabled:opacity-40 px-1">
              <ChevronRight size={14} />
            </button>
            <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className="disabled:opacity-40 px-1">»</button>
          </div>
        </div>
      </div>
    </div>
  );
}
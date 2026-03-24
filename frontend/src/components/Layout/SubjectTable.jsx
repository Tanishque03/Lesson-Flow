import React, { useState, useMemo } from "react";
import { useTable, useSortBy, usePagination, useGlobalFilter } from "@tanstack/react-table";
import { SUBJECTS } from "../constants/subjects";
import { ChevronUp, ChevronDown } from "lucide-react";

export default function SubjectTable() {
  const data = useMemo(() => SUBJECTS, []);
  
  const columns = useMemo(() => [
    {
      Header: "Subject",
      accessor: "name",
    },
    {
      Header: "Department",
      accessor: "department",
    },
    {
      Header: "State",
      accessor: "state",
      Cell: ({ value }) => (
        <span className={value === "active" ? "text-green-600" : "text-destructive"}>
          {value}
        </span>
      ),
    },
  ], []);

  const [globalFilter, setGlobalFilter] = useState("");

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    page,
    nextPage,
    previousPage,
    canNextPage,
    canPreviousPage,
    pageOptions,
    state,
    setGlobalFilter: setFilter
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 5 },
      globalFilter: (rows, columnIds, filterValue) => {
        return rows.filter((row) =>
          columnIds.some((col) =>
            String(row.values[col]).toLowerCase().includes(filterValue.toLowerCase())
          )
        );
      },
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  return (
    <div className="overflow-x-auto">
      {/* Global Filter */}
      <input
        value={globalFilter}
        onChange={(e) => {
          setGlobalFilter(e.target.value);
          setFilter(e.target.value);
        }}
        placeholder="Search subjects..."
        className="border border-border rounded-md px-3 py-2 mb-3 w-full max-w-sm"
      />

      <table {...getTableProps()} className="min-w-full border border-border divide-y divide-border rounded-md">
        <thead className="bg-muted text-muted-foreground text-left text-sm">
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  className="px-4 py-2 cursor-pointer"
                >
                  <div className="flex items-center gap-1">
                    {column.render("Header")}
                    {column.isSorted ? (
                      column.isSortedDesc ? <ChevronDown size={14} /> : <ChevronUp size={14} />
                    ) : null}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody {...getTableBodyProps()} className="bg-background divide-y divide-border text-sm">
          {page.map((row) => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()}>
                {row.cells.map((cell) => (
                  <td {...cell.getCellProps()} className="px-4 py-2">
                    {cell.render("Cell")}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="mt-3 flex justify-between items-center">
        <button
          onClick={() => previousPage()}
          disabled={!canPreviousPage}
          className="px-3 py-1 border rounded-md disabled:opacity-50"
        >
          Previous
        </button>
        <span>
          Page {state.pageIndex + 1} of {pageOptions.length}
        </span>
        <button
          onClick={() => nextPage()}
          disabled={!canNextPage}
          className="px-3 py-1 border rounded-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
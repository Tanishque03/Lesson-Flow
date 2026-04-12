import {  useQuery } from "@tanstack/react-query";
import { getList } from "../api";

export function useSubjects(pagination, filters) {
  return useQuery({
    queryKey: ["subjects", JSON.stringify(pagination), JSON.stringify(filters)],
    queryFn: () =>
      getList({
        resource: "subjects",
        pagination,
        filters,
      }),
  });
}
import { useQuery } from "@tanstack/react-query";
import { getList } from "../api";

export function useDepartments() {
  return useQuery({
    queryKey: ["departments"],
    queryFn: () => getList({resource: "departments", pagination: {mode: "off"}, filters: []}),
  });
}
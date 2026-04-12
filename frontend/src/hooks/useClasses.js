import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createItem, getList, getOne } from "../api";

export function useClasses(pagination, filters) {
  return useQuery({
    queryKey: ["classes", 
      JSON.stringify(pagination), 
      JSON.stringify(filters)],
    queryFn: () => getList({ 
      resource: "classes", 
      pagination, 
      filters 
    }),
  });
}

export function useClass(id) {
  return useQuery({
    queryKey: ["class", id],
    queryFn: () => getOne({ resource: "classes", id }),
    enabled: !!id,   
  });
}

export function useCreateClass() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (variables) => createItem({ resource: "classes", variables }),
    onSuccess: () => {
      queryClient.invalidateQueries(["classes"]);
    },
  });
}
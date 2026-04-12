import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createItem, getList, getOne } from "../api";

export function useUsers(pagination, filters) {
  return useQuery({
    queryKey: ["users",JSON.stringify(pagination), JSON.stringify(filters)],
    queryFn: () =>
      getList({
        resource: "users",
        pagination, 
        filters,
      }),
  });
}

export function useUser(id) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => getOne({resource: "users", id}),
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables) => createItem({ resource: "users", variables}),

    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
    },
  });
}
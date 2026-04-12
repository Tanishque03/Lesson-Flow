import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "@/schemas/userSchema";
import { createItem } from "@/api/baseApi";
export const useUserForm = () => {
  const form = useForm({
    resolver: zodResolver(userSchema),
  });
  const onSubmit = async (data) => {
    await createItem({
      resource:"classes/create",
      variables: data,
    });
  };

  return {
    ...form,
    onSubmit,
  }
}
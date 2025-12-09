import type { Context } from "elysia";

export default async function deleteHome(context: Context) {
  const id = context.params?.id as string;

  if (!id) {
    return {
      success: false,
      message: "ID is required",
      data: null,
    };
  }
}

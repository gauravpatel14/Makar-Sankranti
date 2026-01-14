"use server";

import { getLohriTraditionInfo } from "@/ai/flows/lohris-tradition-assistance";
import { z } from "zod";

export interface LohriTraditionState {
  traditionInfo: string | null;
  error: string | null;
}

const QuerySchema = z.object({
  query: z.string().min(3, "Query is too short."),
});

export async function getLohriTraditionInfoAction(
  prevState: LohriTraditionState,
  formData: FormData
): Promise<LohriTraditionState> {
  const validatedFields = QuerySchema.safeParse({
    query: formData.get("query"),
  });

  if (!validatedFields.success) {
    return {
      traditionInfo: null,
      error: validatedFields.error.flatten().fieldErrors.query?.join(", ") ?? "Invalid input.",
    };
  }

  try {
    const result = await getLohriTraditionInfo({ query: validatedFields.data.query });
    if (result.traditionInfo) {
      return {
        traditionInfo: result.traditionInfo,
        error: null,
      };
    }
    return {
        traditionInfo: null,
        error: "Could not retrieve information. Please try again.",
    };
  } catch (e) {
    console.error(e);
    return {
      traditionInfo: null,
      error: "An unexpected error occurred. Please try again later.",
    };
  }
}

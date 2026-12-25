import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

function redactSensitiveText(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;

  return value
    .replace(/\bsb_(?:publishable|secret)_[A-Za-z0-9_-]+\b/g, "[redacted]")
    .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, "[redacted]")
    .replace(/\b(authorization|cookie|apikey)\s*[:=]\s*[^\s,;]+/gi, "$1=[redacted]");
}

function getSafeErrorDiagnostics(error: unknown) {
  const diagnostics: Record<string, string>[] = [];
  let current: unknown = error;

  for (let depth = 0; depth < 3 && current && typeof current === "object"; depth++) {
    const source = current as Record<string, unknown>;
    const fields: Record<string, string> = {};

    for (const field of ["name", "message", "code", "details", "hint"]) {
      const value = redactSensitiveText(source[field]);
      if (value) fields[field] = value;
    }

    if (Object.keys(fields).length > 0) diagnostics.push(fields);
    current = source.cause;
  }

  return diagnostics.length > 0 ? diagnostics : [{ message: "Unknown Supabase error" }];
}

export const getHomepageContent = cache(async () => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("home_page_content")
      .select("content")
      .eq("id", "home")
      .maybeSingle();

    if (error) {
      console.error(
        "Homepage content fetch error: " +
          JSON.stringify(getSafeErrorDiagnostics(error))
      );
      return null;
    }

    return data?.content ?? null;
  } catch (error) {
    console.error(
      "Homepage content fetch error: " +
        JSON.stringify(getSafeErrorDiagnostics(error))
    );
    return null;
  }
});

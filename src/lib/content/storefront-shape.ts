const stableFields = new Set([
  "id",
  "code",
  "sourcePage",
  "imagePages",
  "image",
  "priceFrom",
]);
const placeholders = (text: string) =>
  [...new Set(text.match(/\{[A-Za-z]+\}/g) ?? [])].sort().join(" ");

// FAQ fields must retain each template token once, with no stray braces.
function validFaqPlaceholders(template: string, candidate: string) {
  const tokens = /\{[A-Za-z]+\}/g;
  return (
    !/[{}]/.test(candidate.replace(tokens, "")) &&
    (candidate.match(tokens) ?? []).sort().join(" ") === placeholders(template)
  );
}

export function storefrontShapeProblem(
  template: unknown,
  candidate: unknown,
  path: string[] = [],
): string | null {
  const field = path.at(-1) ?? "";
  const problem = path.join(".") || "content";
  if (stableFields.has(field)) {
    return JSON.stringify(candidate) === JSON.stringify(template)
      ? null
      : problem;
  }
  if (field === "teamPhone") {
    return typeof candidate === "string" && /^\+[1-9]\d{7,14}$/.test(candidate)
      ? null
      : problem;
  }
  if (field === "outdoorReturnTime") {
    return typeof candidate === "string" &&
      /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(candidate)
      ? null
      : problem;
  }
  if (field === "guest") {
    return candidate === "none" ||
      candidate === "once" ||
      candidate === "monthly"
      ? null
      : problem;
  }
  if (template === null || typeof template === "number") {
    if (
      candidate === null &&
      (template === null ||
        ["hot", "iced", "blended", "originalPrice"].includes(field))
    )
      return null;
    if (
      typeof candidate !== "number" ||
      !Number.isFinite(candidate) ||
      candidate < 0 ||
      candidate > (field === "discount" ? 100 : 1_000_000)
    )
      return problem;
    if (["adultMinimum", "childHeightCm", "spendWindowYears"].includes(field)) {
      return Number.isInteger(candidate) && candidate > 0 ? null : problem;
    }
    if (field === "bahtPerPoint" && candidate <= 0) return problem;
    return Number(candidate.toFixed(2)) === candidate ? null : problem;
  }
  if (typeof template === "string") {
    return typeof candidate === "string" &&
      candidate.length <= 4000 &&
      (!template.trim() || candidate.trim().length > 0) &&
      (path[0] === "groups" || path[0] === "faq"
        ? validFaqPlaceholders(template, candidate)
        : placeholders(template) === placeholders(candidate))
      ? null
      : problem;
  }
  if (typeof template === "boolean") {
    return typeof candidate === "boolean" ? null : problem;
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(candidate) || candidate.length !== template.length)
      return problem;
    for (const [index, value] of template.entries()) {
      const error = storefrontShapeProblem(value, candidate[index], [
        ...path,
        String(index),
      ]);
      if (error) return error;
    }
    return null;
  }
  if (
    !template ||
    typeof template !== "object" ||
    !candidate ||
    typeof candidate !== "object" ||
    Array.isArray(candidate)
  )
    return problem;
  const values = candidate as Record<string, unknown>;
  const properties = Object.entries(template);
  if (Object.keys(values).length !== properties.length) return problem;
  for (const [key, value] of properties) {
    if (!Object.hasOwn(values, key)) return [...path, key].join(".");
    const error = storefrontShapeProblem(value, values[key], [...path, key]);
    if (error) return error;
  }
  if (
    field === "pricing" &&
    ["hot", "iced", "blended"].every((key) => values[key] === null)
  ) {
    return problem;
  }
  return null;
}

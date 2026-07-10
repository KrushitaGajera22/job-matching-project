export function getUserInitials(
  firstName?: string | null,
  lastName?: string | null,
) {
  return `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
}

export function getUserDisplayName(
  firstName?: string | null,
  lastName?: string | null,
  fallback?: string,
) {
  const name = `${firstName ?? ""} ${lastName ?? ""}`.trim();
  return name || fallback || "";
}

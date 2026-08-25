export function getSkip(limit: number | undefined, page: number | undefined) {
  if (limit === undefined || page === undefined) return undefined;
  return (page - 1) * limit;
}

export function paginatePosts(posts, page) {
  const pageNumber = Number(page || 1);
  const count = Math.max(1, Math.ceil(posts.length / 12));
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > count) return null;
  return {pageNumber,count,visiblePosts:[...posts].sort((a,b)=>b.date.localeCompare(a.date)).slice((pageNumber-1)*12,pageNumber*12)};
}

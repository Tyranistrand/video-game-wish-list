export const generalGameQuery = (videoGameName) => {
  return `fields name,id,cover.image_id, storyline, total_rating, total_rating_count; search "${videoGameName}"; limit 20;`;
};

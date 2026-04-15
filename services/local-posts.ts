export type LocalPost = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

const localPosts: LocalPost[] = [];

export const getLocalPosts = () => {
  return [...localPosts];
};

export const getLocalPostById = (id: number) => {
  return localPosts.find((post) => post.id === id) ?? null;
};

export const addLocalPost = (post: Omit<LocalPost, "id">) => {
  const newPost: LocalPost = {
    ...post,
    id: Date.now(),
  };

  localPosts.unshift(newPost);
  return newPost;
};

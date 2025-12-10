export type Post = {
  id: string;
  authorId: string;
  title: string;
  content: string;
  createdAt: string;
  editedAt: string | null;
  categoryId: string;
  likes: number;
  likedByMe: boolean;
};

export type CreatePostRequest = {
  title: string;
  content: string;
  categoryId: string;
};
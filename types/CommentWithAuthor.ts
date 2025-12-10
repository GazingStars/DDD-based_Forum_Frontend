import { Comment } from "./comment";
import { PublicUser } from "./PublicUser";
import { User } from "./user";

export type CommentWithAuthor = Comment & {
  author: PublicUser | null;
  avatarUrl: string | null;
};
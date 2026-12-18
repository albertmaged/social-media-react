import type { Comment } from "../Interfaces/comment";
import type { CreatedComment } from "../Interfaces/createdComments";
import type { CreatedPost } from "../Interfaces/createdPost";
import type { Post } from "../Interfaces/post";
import type { CommentsPagination, Pagination } from "./pagination";

export type PostsResponse= {
  success: boolean;
  message: string;
  data: {
    posts: Post[];
  };
  meta: {
    pagination: Pagination;
  };
}

export type SinglePostResponse = {
  success: boolean;
  message: string;
  data: {
    post: Post;
  };
}

export type CommentsResponse = {
  success: boolean;
  message: string;
  data: {
    comments: Comment[];
  };
  meta: {
    pagination: CommentsPagination;
  };
};

export type CreatePostResponse = {
  success: boolean;
  message: string;
  data: {
    post: CreatedPost;
  };
};

export interface CreateCommentResponse {
  success: boolean;
  message: string;
  data: {
    comment: CreatedComment;
  };
}

export type DeletePostResponse = CreatePostResponse




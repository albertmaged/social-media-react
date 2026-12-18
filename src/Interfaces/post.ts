import type { Comment } from "./comment";

export interface Post {
  _id: string;
  body: string;
  image: string;
  
  sharedPost: Post | null;
  user:{
    _id:string;
    name:string;
    username:string;
    photo:string;
  }
  createdAt: string;
  commentsCount: number;
  topComment: Comment | null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
}


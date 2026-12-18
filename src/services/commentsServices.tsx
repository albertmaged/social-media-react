import axios from "axios";
import type { CommentsResponse, CreateCommentResponse } from "../types/responses";

class CommentsService {
  #baseUrl = "https://route-posts.routemisr.com";
  async getPostComments(postId: string): Promise<CommentsResponse> {
    const { data } = await axios.get(
      this.#baseUrl + "/posts/" + postId + "/comments",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );
    return data;
  }

  async createComment(postId: string, commentContent: string): Promise<CreateCommentResponse> {
    const formData = new FormData();
    formData.set("content", commentContent);
    const { data } = await axios.post(
      this.#baseUrl + "/posts/" + postId + "/comments",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );
    return data;
  }

  async deleteComment(postId: string, commentId: string)
  {
    const { data } = await axios.delete(
      this.#baseUrl + "/posts/" + postId + "/comments/"+commentId,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );
    return data;
  }

async editComment(
  postId: string,
  commentId: string,
  content: string,
  image: File | null
) {
  const formData = new FormData();

  formData.set("content", content);

  if (image) {
    formData.set("image", image);
  }

  const { data } = await axios.patch(
    `${this.#baseUrl}/posts/${postId}/comments/${commentId}`,
    formData,
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  return data;
}


}


export const commentsService = new CommentsService();

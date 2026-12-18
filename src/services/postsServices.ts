import axios from "axios";
import type {
  CreatePostResponse,
  DeletePostResponse,
  PostsResponse,
  SinglePostResponse,
} from "../types/responses";

class PostsServices {
  getPosts() {
    throw new Error("Method not implemented.");
  }

  #baseUrl = "https://route-posts.routemisr.com";

  async getAllPosts(): Promise<PostsResponse> {
    const { data } = await axios.get(this.#baseUrl + "/posts", {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  }

  async getPostDetails(postid: string): Promise<SinglePostResponse> {
    const { data } = await axios.get(this.#baseUrl + "/posts" + postid, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  }

  async createPost(
    caption: string,
    file: File | null,
  ): Promise<CreatePostResponse> {
    const formdata = new FormData();

    if (caption) {
      formdata.set("body", caption);
    }
    if (file) {
      formdata.set("image", file);
    }

    const { data } = await axios.post(this.#baseUrl + "/posts", formdata, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  }

  async deletePost(postId: string): Promise<DeletePostResponse> {
    const { data } = await axios.delete(this.#baseUrl + "/posts/" + postId, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  }

  async editPost(postId: string, body: string, image: File | null) {
    const formData = new FormData();

    formData.set("body", body);

    if (image) {
      formData.set("image", image);
    }

    const { data } = await axios.patch(
      `${this.#baseUrl}/posts/${postId}`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );

    return data;
  }
}

export const postService = new PostsServices();

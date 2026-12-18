import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import type { Post } from "../Interfaces/post";
import PostCard from "./PostCard";
import LoadingScreen from "./LoadingScreen";
import { commentsService } from "../services/commentsServices";
import type { Comment } from "../Interfaces/comment";

export default function PostDetails() {
  const { postId } = useParams();

  const [post, setPost] = useState<Post>();
  const [error, setError] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  async function getPostComments() {
    const response = await commentsService.getPostComments(postId!);
    setComments(response.data.comments);
  }

  async function getPostDetails() {
    const token = localStorage.getItem("token");

    if (!postId) {
      setError("Post ID is missing");
      return;
    }

    if (!token) {
      setError("Token is missing");
      return;
    }

    try {
      const response = await axios.get(
        `https://route-posts.routemisr.com/posts/${postId}`,
        {
          headers: {
            token: token,
          },
        },
      );

      console.log("Post ID:", postId);
      console.log("Response:", response.data);

      setPost(response.data.data.post);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("Request URL:", error.config?.url);
        console.log("Server response:", error.response?.data);

        setError(error.response?.data?.message || "Failed to load post");
      } else {
        setError("Failed to load post");
      }
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getPostComments();
    getPostDetails();
  }, []);

  if (error) {
    return <div className="text-center text-red-500 py-10">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      {post ? <PostCard comments={comments}  {...post} /> : <LoadingScreen />}
    </div>
  );
}

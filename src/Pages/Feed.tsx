import { useEffect, useState, type ComponentProps } from "react";
import { postService } from "../services/postsServices";
import PostCard from "../components/PostCard";
import CreatePost from "../components/CreatePost";
import { addToast } from "@heroui/toast";
import { commentsService } from "../services/commentsServices";

type Post = ComponentProps<typeof PostCard>;

export default function Feed() {
  const [posts, setposts] = useState<Post[]>([]);

  async function getPosts() {
    const response = await postService.getAllPosts();

    setposts(response.data.posts);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getPosts();
  }, []);
  async function deletePost(postId: string) {
    const response = await postService.deletePost(postId);

    getPosts();

    addToast({
      title: "Success",
      description: "Post Deleted Successfully",
      color: "success",
    });
  }
  async function deleteComment(postId: string, commentId: string) {
    const response = await commentsService.deleteComment(postId, commentId);
    getPosts();
  }

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        <CreatePost onPostCreated={getPosts} />

        {posts.map((post) => (
          <PostCard
            key={post._id}
            {...post}
            deletePost={deletePost}
            getPosts={getPosts}
            deleteComment={(commentId) => deleteComment(post._id, commentId)}
          />
        ))}
      </div>
    </div>
  );
}

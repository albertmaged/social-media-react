import {
  Avatar,
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Image,
  DropdownMenu,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  Input,
} from "@heroui/react";

import {
  Heart,
  MessageCircle,
  Share2,
  Ellipsis,
  Repeat2,
  Edit2,
  Trash,
} from "lucide-react";

import type { Post } from "../Interfaces/post";
import { timeAgo } from "../helpers/date";
import { Link } from "react-router-dom";
import type { Comment } from "../Interfaces/comment";
import { useContext, useState } from "react";
import { authContext } from "../Contexts/authContext";
import { commentsService } from "../services/commentsServices";

interface PostCardProps extends Post {
  comments?: Comment[];
  deletePost(postId: string): Promise<void>;
  getPosts: () => Promise<void>;
  deleteComment(postId: string, commentId: string): Promise<void>;
}
export default function PostCard({
  _id,
  body,
  image,
  sharedPost,
  user,
  createdAt,
  commentsCount,
  topComment,
  sharesCount,
  likesCount,
  comments,
  getPosts,
  deletePost,
}: PostCardProps) {
  const { user: myUser } = useContext(authContext);
  const [commentContent, setCommentContent] = useState<string>("");

  async function createComment() {
    const response = await commentsService.createComment(_id, commentContent);
    getPosts();
    setCommentContent("");
  }
  async function deleteComment(postId: string, commentId: string)
  {
    const response = await commentsService.deleteComment(_id, commentId);
    getPosts();
  }

  return (
    <Card
      className={
        "w-full max-w-2xl mx-auto bg-white shadow-sm border border-slate-200 rounded-2xl"
      }
    >
      {/* Post Header */}
      <CardHeader className="flex justify-between items-center p-5">
        <div className="flex items-center gap-3">
          <Avatar src={user.photo} name={user.name} className="w-12 h-12" />

          <div className="flex flex-col">
            <h3 className="font-bold text-slate-900">{user.name}</h3>

            <p className="text-sm text-slate-500">@{user.username}</p>

            <span className="text-xs text-slate-400">{timeAgo(createdAt)}</span>
          </div>
        </div>

        {user._id == myUser?._id && (
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Button
                isIconOnly
                variant="light"
                radius="full"
                aria-label="Post options"
              >
                <Ellipsis size={22} />
              </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem
                key="delete"
                color="danger"
                startContent={<Trash size={10} />}
                onPress={() => deletePost(_id)}
              >
                Delete
              </DropdownItem>
              <DropdownItem
                key="edit"
                color="warning"
                startContent={<Edit2 size={10} />}
              >
                edit
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </CardHeader>

      {/* Post Content */}
      <CardBody className="px-5 py-2 gap-4">
        {body && (
          <p className="text-slate-800 text-base leading-relaxed whitespace-pre-wrap break-words">
            {body}
          </p>
        )}

        {image && (
          <Image
            src={image}
            alt="Post image"
            width="100%"
            className={`w-full object-cover rounded-xl ${!comments ? "max-h-[500px]" : ""}`}
            classNames={{
              wrapper: "w-full !max-w-full",
            }}
          />
        )}

        {/* Shared Post */}
        {sharedPost && (
          <div className="border border-slate-200 rounded-xl p-4">
            <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
              <Repeat2 size={18} />
              Shared Post
            </div>

            <div className="flex items-center gap-3 mb-3">
              <Avatar
                src={sharedPost.user.photo}
                name={sharedPost.user.name}
                size="sm"
              />

              <div>
                <h4 className="font-semibold text-slate-900">
                  {sharedPost.user.name}
                </h4>

                <p className="text-xs text-slate-500">
                  @{sharedPost.user.username}
                </p>
              </div>
            </div>

            {sharedPost.body && (
              <p className="mb-3 text-slate-700">{sharedPost.body}</p>
            )}

            {sharedPost.image && (
              <Image
                src={sharedPost.image}
                alt="Shared post"
                width="100%"
                className="rounded-xl object-cover"
              />
            )}
          </div>
        )}

        {/* Engagement Statistics */}
        <div className="flex justify-between items-center text-sm text-slate-500 py-2">
          <div className="flex items-center gap-2">
            <Heart size={17} className="text-red-500 fill-red-500" />

            <span>{likesCount} likes</span>
          </div>

          <div className="flex items-center gap-3">
            <span>{commentsCount} comments</span>
            <span>{sharesCount} shares</span>
          </div>
        </div>
      </CardBody>

      <Divider />

      <CardFooter className="grid grid-cols-3 gap-2 px-4 py-3">
        <Button
          variant="light"
          className="text-slate-600 font-medium hover:text-red-500"
          startContent={<Heart size={20} />}
        >
          Like
        </Button>

        <Button
          as={Link}
          to={`/${_id}`}
          variant="light"
          className="text-slate-600 font-medium hover:text-blue-600"
          startContent={<MessageCircle size={20} />}
        >
          Comment
        </Button>

        <Button
          variant="light"
          className="text-slate-600 font-medium hover:text-green-600"
          startContent={<Share2 size={20} />}
        >
          Share
        </Button>
      </CardFooter>
      {/* Top Comment */}
      {/* Display All Comments */}

      <div>
        <Divider />
        <Input
          className="mt-6 mb-3.5"
          value={commentContent}
          onChange={(e) => setCommentContent(e.target.value)}
          placeholder="Comment ..."
          endContent={
            <Button color="primary" onPress={createComment}>
              Comment
            </Button>
          }
        />
      </div>

      {comments &&
        comments.map((comment) => (
          <div key={comment._id}>
            <Divider />

            <div className="flex items-start gap-3 p-4">
              <Avatar
                src={comment.commentCreator.photo}
                name={comment.commentCreator.name}
                size="sm"
              />

              <div className="flex-1">
                <div className="bg-slate-100 rounded-2xl px-4 py-3 flex justify-between items-start ">
                  <div className="bg-slate-100 rounded-2xl px-4 py-3 flex justify-between items-start">
                    {/* Comment Information */}
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm text-slate-900">
                        {comment.commentCreator.name}
                      </h4>

                      <span className="text-xs text-slate-500">
                        @{comment.commentCreator.username}
                      </span>

                      <p className="text-sm text-slate-700 mt-2">
                        {comment.content}
                      </p>
                    </div>

                    {/* Comment Options */}
                    {comment.commentCreator._id === myUser?._id && (
                      <Dropdown placement="bottom-end">
                        <DropdownTrigger>
                          <Button isIconOnly variant="light" size="sm">
                            <Ellipsis size={18} />
                          </Button>
                        </DropdownTrigger>

                        <DropdownMenu aria-label="Comment actions">
                          <DropdownItem
                            key="edit"
                            startContent={<Edit2 size={14} />}
                          >
                            Edit Comment
                          </DropdownItem>

                          <DropdownItem
                            key="delete"
                            color="danger"
                            startContent={<Trash size={14} />}
                            onPress={() => deleteComment(_id, comment._id)}
                          >
                            Delete
                          </DropdownItem>
                        </DropdownMenu>
                      </Dropdown>
                    )}
                  </div>
                </div>

                <span className="text-xs text-slate-400 ml-3 mt-1 block">
                  {timeAgo(comment.createdAt)}
                </span>
              </div>
            </div>
          </div>
        ))}

      {/* Display Top Comment Only */}
      {topComment && !comments && (
        <>
          <Divider />

          <div className="flex items-start gap-3 p-4">
            <Avatar
              src={topComment.commentCreator.photo}
              name={topComment.commentCreator.name}
              size="sm"
            />

            <div className="flex-1 ">
              <div className="bg-slate-100 rounded-2xl flex justify-between items-start ">
                <div className="bg-slate-100 rounded-2xl px-4 py-3 ">
                  <h4 className="font-semibold text-sm text-slate-900">
                    {topComment.commentCreator.name}
                  </h4>

                  <span className="text-xs text-slate-500">
                    @{topComment.commentCreator.username}
                  </span>

                  <p className="text-sm text-slate-700 mt-2">
                    {topComment.content}
                  </p>

                  <span className="text-xs text-slate-400 ml-3 mt-1 block">
                    {timeAgo(topComment.createdAt)}
                  </span>
                </div>

                <Dropdown placement="bottom-end">
                  <DropdownTrigger>
                    <Button
                      isIconOnly
                      variant="light"
                      radius="full"
                      aria-label="Post options"
                    >
                      <Ellipsis size={22} />
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu aria-label="Comment Actions" variant="flat">
                    <DropdownItem
                      key="delete"
                      color="danger"
                      startContent={<Trash size={10} />}
                      onPress={() => {
                        deleteComment(_id, topComment._id);
                      }}
                    >
                      Delete
                    </DropdownItem>
                    <DropdownItem
                      key="edit"
                      color="warning"
                      startContent={<Edit2 size={10} />}
                    >
                      edit
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}

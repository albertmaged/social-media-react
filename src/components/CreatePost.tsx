import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { Card, CardBody, Button, Textarea, Divider } from "@heroui/react";

import { ImagePlus, X } from "lucide-react";
import axios from "axios";

interface CreatePostProps {
  onPostCreated?: () => void | Promise<void>;
}

export default function CreatePost({ onPostCreated }: CreatePostProps) {
  const [showForm, setShowForm] = useState<boolean>(false);

  const [caption, setCaption] = useState<string>("");

  const [imgPreview, setImgPreview] = useState<string | null>(null);

  const [imgFile, setImgFile] = useState<File | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [error, setError] = useState<string>("");

  // Handle image selection
  function handleImageChange(e: ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return;
    }

    setImgFile(file);

    setImgPreview(URL.createObjectURL(file));

    e.target.value = "";
  }

  // Release unused image preview URLs
  useEffect(() => {
    return () => {
      if (imgPreview) {
        URL.revokeObjectURL(imgPreview);
      }
    };
  }, [imgPreview]);

  // Remove selected image
  function removeImg(): void {
    setImgFile(null);

    setImgPreview(null);
  }

  // Close and reset the form
  function handleCancel(): void {
    setCaption("");

    removeImg();

    setError("");

    setShowForm(false);
  }

  // async function handlePosting() {
  //   const response = await postService.createPost(caption , imgFile)
  //   console.log(response.data.post);

  // }

  // Submit the post
  async function handleCreatePost(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if ((!caption.trim() && !imgFile) || isLoading) return;

    setIsLoading(true);

    setError("");

    const formData = new FormData();

    if (caption.trim()) {
      formData.append("body", caption);
    }

    if (imgFile) {
      formData.append("image", imgFile);
    }

    try {
      const response = await axios.post(
        "https://route-posts.routemisr.com/posts",
        formData,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        },
      );

      console.log(response.data);

      handleCancel();
    } catch (error) {
      console.log(error);

      setError("Failed to create post. Please try again.");

      setIsLoading(false);

      return;
    }

    try {
      await onPostCreated?.();
    } catch (error) {
      console.log("Failed to refresh posts:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm rounded-2xl mb-6">
      <CardBody className="p-5">
        {!showForm ? (
          /* Closed Form */

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="w-full text-left bg-slate-100 hover:bg-slate-200 transition-colors rounded-xl px-4 py-3 text-slate-500"
          >
            What's on your mind? Share a post...
          </button>
        ) : (
          /* Open Form */

          <form onSubmit={handleCreatePost} className="space-y-4">
            {/* Caption Input */}

            <Textarea
              autoFocus
              value={caption}
              onValueChange={setCaption}
              placeholder="What's on your mind? Share a post..."
              minRows={3}
              maxRows={6}
              variant="flat"
              isDisabled={isLoading}
              classNames={{
                inputWrapper: "bg-slate-100 rounded-xl",
                input: "text-sm",
              }}
            />

            {/* Image Preview */}

            {imgPreview && (
              <div className="relative">
                <img
                  src={imgPreview}
                  alt="Post preview"
                  className="w-full max-h-[400px] object-contain rounded-xl bg-slate-100"
                />

                <Button
                  isIconOnly
                  type="button"
                  radius="full"
                  size="sm"
                  isDisabled={isLoading}
                  onPress={removeImg}
                  className="absolute top-2 right-2 bg-black/60 text-white"
                >
                  <X size={18} />
                </Button>
              </div>
            )}

            <Divider />

            {/* Form Actions */}

            <div className="flex justify-between items-center">
              {/* Upload Photo */}

              <label className="flex items-center gap-2 cursor-pointer text-slate-600 hover:text-green-600">
                <ImagePlus size={24} className="text-green-500" />

                <span className="text-sm font-medium">Photo</span>

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                  disabled={isLoading}
                />
              </label>

              {/* Buttons */}

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="flat"
                  color="default"
                  isDisabled={isLoading}
                  onPress={handleCancel}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  color="primary"
                  className="font-semibold px-8"
                  isLoading={isLoading}
                  isDisabled={(!caption.trim() && !imgFile) || isLoading}
                >
                  Post
                </Button>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}
          </form>
        )}
      </CardBody>
    </Card>
  );
}

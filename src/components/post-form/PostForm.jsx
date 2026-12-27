import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, RTE } from "../index";
import appwriteService from "../../appwrite/config";
import {useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control, getValues } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.slug || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const submit = async (data) => {
    if (post) {
      const file = data.image?.[0]
        ? await appwriteService.uploadFile(data.image[0])
        : null;

      const dbPost = await appwriteService.updatePost(post.$id, {
        ...data,
        featuredImage: file ? file.$id : post.featuredImage,
      });
      if (dbPost) {
        if (file && post.featuredImage) {
          await appwriteService.deleteFile(post.featuredImage);
        }
        navigate(`/post/${dbPost.$id}`);
      } else if (file) {
        // if the row update failed, delete the upload
        await appwriteService.deleteFile(file.$id);
      }
    } else {
      const file = data.image?.[0]
        ? await appwriteService.uploadFile(data.image[0])
        : null;
      if (file) {
        const fileId = file.$id;
        data.featuredImage = fileId;
        const dbPost = await appwriteService.createPost({
          ...data,
          userId: userData?.$id
        });
        if (dbPost) {
          navigate(`/post/${dbPost.$id}`);
        } else {
          await appwriteService.deleteFile(fileId);
        }
      }
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim()
        .toLocaleLowerCase()
        .replace(/[^a-zA-Z\d]+/g, "-")
        .replace(/\s/g, "-");
    return "";
  }, []);

  React.useEffect(() => {
    const subscribe = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title, { shouldValidate: true }));
      }
    });

    return () => {
      subscribe.unsubscribe();
    };
  }, [watch, slugTransform, setValue]);

  return (
    <form onSubmit={handleSubmit(submit)} className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
      <div className="space-y-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xl shadow-black/25 sm:p-6 lg:col-span-2">
        <Input
          label="Title: "
          placeholder="Title"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug: "
          placeholder="Slug"
          className="font-mono"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue(
              "slug",
              slugTransform(e.currentTarget.value, { shouldValidate: true }),
            );
          }}
        />
        <RTE
          label="Content: "
          name="content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>
      <div className="space-y-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xl shadow-black/25 sm:p-6 lg:col-span-1">
        <Input
          label="Featured Image: "
          type="file"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          className="file:mr-4 file:rounded-md file:border-0 file:bg-[var(--accent-soft)] file:px-3 file:py-2 file:text-sm file:font-medium file:text-[var(--accent-primary)] hover:file:bg-[rgba(184,90,43,0.2)]"
          {...register("image", { required: !post })}
        />

        {post && (
          <div className="w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <img
              src={appwriteService.getFileUrl(post.featuredImage)}
              alt={post.title}
              className="aspect-video w-full object-cover"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          {...register("status", { required: true })}
        />
        <Button
          type="submit"
          bgColor={post ? "bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)]" : undefined}
          classname="w-full"
        >
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;

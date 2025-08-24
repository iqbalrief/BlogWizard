"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import type { BlogPost } from "@/lib/types";
import { useBlog } from "@/context/blogcontext";
import { formatDate } from "@/lib/formatdate";
import Navbar from "@/components/ui/navbar";
import Link from "next/link";


import Button from "@/components/ui/button";

const STORAGE_KEY = "blog_posts_v1";

export default function PostDetailPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const { posts, deletePost } = useBlog();

  const fromContext = useMemo(
    () => posts.find((p) => p.id === id) || null,
    [posts, id]
  );

  const [post, setPost] = useState<BlogPost | null>(fromContext);
  const [checkedLS, setCheckedLS] = useState(false);

  useEffect(() => {
    if (fromContext) {
      setPost(fromContext);
      return;
    }
    if (!checkedLS) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const arr: BlogPost[] = raw ? JSON.parse(raw) : [];
        setPost(arr.find((p) => p.id === id) || null);
      } finally {
        setCheckedLS(true);
      }
    }
  }, [fromContext, id, checkedLS]);

  if (!post && !checkedLS) {
    return <p className="text-gray-400">Loading post…</p>;
  }

  if (!post) {
    return (
      <div className="card">
        <div className="card-body">
          <p className="text-gray-300">Post not found.</p>
          <div className="mt-3">
            {/* pakai Button variant secondary */}
            <Link href="/">
              <Button variant="secondary">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="space-y-6">
      <Navbar />
      
      {/* header judul + aksi */}
      <div className="flex items-start justify-between">
        <h1 className="h1">{post.title}</h1>
        <div className="flex gap-2">
          {/* Edit pakai Link + Button */}
          <Link href={`/wizard?edit=${post.id}`}>
            <Button variant="secondary">Edit</Button>
          </Link>

          {/* Delete pakai Button biasa */}
          <Button
            className="bg-red-600 hover:bg-red-500"
            onClick={() => {
              if (confirm("Delete this post?")) {
                deletePost(post.id);
                router.push("/");
              }
            }}
          >
            Delete
          </Button>
        </div>
      </div>

      {/* meta */}
      <div className="text-sm text-gray-400">
        By <span className="text-gray-200 font-medium">{post.author}</span> •{" "}
        {formatDate(post.createdAt)} •{" "}
        <span className="badge">{post.category}</span>
      </div>

      {/* summary */}
      {post.summary && (
        <section>
          <h2 className="h2 mb-2">Summary</h2>
          <p className="text-gray-300">{post.summary}</p>
        </section>
      )}

      {/* content */}
      <section>
        <h2 className="h2 mb-2">Content</h2>
        <div className="card">
          <div className="card-body whitespace-pre-wrap leading-7">
            {post.content}
          </div>
        </div>
      </section>

      <div>
        {/* Back to Home pakai Button */}
        <Link href="/">
          <Button variant="secondary">Back to Home</Button>
        </Link>
      </div>
    </article>
  );
}

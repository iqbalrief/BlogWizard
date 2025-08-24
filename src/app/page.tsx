"use client";

import Link from "next/link";
import { useBlog } from "@/context/blogcontext";
import { formatDate } from "@/lib/formatdate";

export default function HomePage() {
  const { posts } = useBlog();

  return (
  <div className="space-y-6">
    
      <div className="flex items-center justify-between mt-3 pr-4">
        <h1 className="h1">All Blog Posts</h1>
        <Link href="/wizard" className="btn">Create New</Link>
      </div>

{/* Kondisi kosong: kalau belum ada post, tampilkan kartu info sederhana */}
      {posts.length === 0 ? (
        <div className="card"><div className="card-body">Belum ada post.</div></div>
      ) : (
        <ul className="grid gap-4">
          {posts.map((p) => (
            <li key={p.id} className="card">
              <div className="card-body space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="h2">{p.title}</h2>
                    <div className="text-xs text-gray-400">
                      By {p.author} • {formatDate(p.createdAt)}
                    </div>
                  </div>
                  <span className="badge self-start">{p.category}</span>
                </div>

                <p className="text-gray-300">{p.summary}</p>

                {/* tombol ke halaman detail */}
                <div className="pt-1">
                  <Link href={`/posts/${p.id}`} className="btn btn-secondary">
                    View details
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
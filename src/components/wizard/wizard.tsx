"use client";
import { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { BlogDraft } from "@/lib/types";
import { useBlog } from "@/context/blogcontext";
import { CATEGORIES } from "@/lib/categories";


import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import Textarea from "@/components/ui/textarea";

const STEP_TITLES = ["Blog Metadata", "Summary & Category", "Content", "Review & Submit"];

type Errors = Partial<Record<keyof BlogDraft, string>>;
const validate = (step: number, d: BlogDraft): Errors => {
  const e: Errors = {};
  if (step === 0) {
    if (!d.title?.trim()) e.title = "Title is required";
    if (!d.author?.trim()) e.author = "Author is required";
  }
  if (step === 1) {
    if (!d.summary?.trim()) e.summary = "Summary is required";
    if (!d.category?.trim()) e.category = "Category is required";
  }
  if (step === 2) {
    if (!d.content?.trim()) e.content = "Content is required";
  }
  return e;
};

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<BlogDraft>({ title: "", author: "", summary: "", category: "", content: "" });
  const [errors, setErrors] = useState<Errors>({});
  const { addPost, posts, updatePost } = useBlog();
  const router = useRouter();
  const search = useSearchParams();
  const editId = search.get("edit");
  const isEdit = !!editId;

  const editingPost = useMemo(() => (isEdit ? posts.find(p => p.id === editId) ?? null : null), [isEdit, editId, posts]);
  // Jika mode edit, isi draft dari data post yang ditemukan
  useEffect(() => {
    if (editingPost) setDraft({
      title: editingPost.title, author: editingPost.author, summary: editingPost.summary,
      category: editingPost.category, content: editingPost.content,
    });
  }, [editingPost]);

  const goNext = () => { const e = validate(step, draft); setErrors(e); if (!Object.keys(e).length) setStep(s => Math.min(3, s + 1)); };
  const goBack = () => { if (step === 0) { router.push("/"); return; } setStep(s => Math.max(0, s - 1)); };

  // Submit akhir:
  // - Validasi konten (step 2)
  // - Jika edit -> update post
  // - Jika create -> tambah post baru
  // - Redirect ke halaman detail post
  const onSubmit = () => {
    const e = validate(2, draft); setErrors(e);
    if (Object.keys(e).length) { setStep(2); return; }
    if (isEdit && editingPost) { updatePost(editingPost.id, draft); router.push(`/posts/${editingPost.id}`); }
    else { const created = addPost(draft); router.push(`/posts/${created.id}?created=1`); }
  };

  return (
    <div className="space-y-6">
      {/* stepper ringkas */}
      <div className="flex flex-wrap gap-3">
        {STEP_TITLES.map((t, i) => {
          const active = i === step, done = i < step;
          return (
            <div key={t} className="flex items-center gap-2">
              <div className={`step-dot ${active ? "step-dot--active" : done ? "step-dot--done" : ""}`}>{i + 1}</div>
              <span className={`${active ? "text-white" : "text-gray-400"} text-sm`}>{t}</span>
              {i < STEP_TITLES.length - 1 && <span className="text-gray-600">›</span>}
            </div>
          );
        })}
      </div>

      <Card className="space-y-4">
        {step === 0 && (
          <div className="grid gap-4">
            <Input
              label="Blog Title" name="title" value={draft.title}
              onChange={(v) => setDraft({ ...draft, title: v })}
              placeholder="e.g., Understanding React Server Components" error={errors.title}
            />
            <Input
              label="Author Name" name="author" value={draft.author}
              onChange={(v) => setDraft({ ...draft, author: v })}
              placeholder="e.g., Jane Doe" error={errors.author}
            />
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-4">
            <Textarea
              label="Blog Summary" name="summary" value={draft.summary}
              onChange={(v) => setDraft({ ...draft, summary: v })}
              placeholder="A short intro or excerpt for the post..." rows={6} error={errors.summary}
            />
            <Select
              label="Blog Category" name="category" value={draft.category}
              onChange={(v) => setDraft({ ...draft, category: v })}
              options={CATEGORIES} placeholder="Choose a category" error={errors.category}
            />
          </div>
        )}

        {step === 2 && (
          <Textarea
            label="Blog Content" name="content" value={draft.content}
            onChange={(v) => setDraft({ ...draft, content: v })}
            placeholder={"Write the full post.\n\nExample:\n1) Intro\n2) Body\n3) Conclusion"} rows={14} error={errors.content}
          />
        )}

        {step === 3 && (
          <div className="space-y-4 text-sm">
            <section>
              <h3 className="h2 mb-2">Overview</h3>
              <ul className="grid gap-1 text-gray-300">
                <li><strong className="text-gray-200">Title:</strong> {draft.title || <em className="text-gray-500">—</em>}</li>
                <li><strong className="text-gray-200">Author:</strong> {draft.author || <em className="text-gray-500">—</em>}</li>
                <li><strong className="text-gray-200">Category:</strong> {draft.category || <em className="text-gray-500">—</em>}</li>
              </ul>
            </section>
            <section>
              <h3 className="h2 mb-2">Summary</h3>
              <p className="text-gray-300 whitespace-pre-wrap">{draft.summary || <em className="text-gray-500">—</em>}</p>
            </section>
            <section>
              <h3 className="h2 mb-2">Content</h3>
              <Card><div className="whitespace-pre-wrap leading-7">{draft.content || <em className="text-gray-500">—</em>}</div></Card>
            </section>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <Button variant="secondary" onClick={goBack} className="cursor-pointer">Back</Button>
          {step < 3 ? (
            <Button onClick={goNext} className="cursor-pointer">Next</Button>
          ) : (
            <Button onClick={onSubmit} className="cursor-pointer">Submit</Button>
          )}
        </div>
      </Card>
    </div>
  );
}

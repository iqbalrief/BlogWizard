"use client";
import Input from "../ui/input";
import type { BlogDraft } from "@/lib/types";


export default function Step1Meta({ value, onChange, errors }: {
value: BlogDraft;
onChange: (v: BlogDraft) => void;
errors: Partial<Record<keyof BlogDraft, string>>;
}) {
return (
<div className="grid gap-4">
<Input
label="Blog Title"
name="title"
value={value.title}
onChange={(v) => onChange({ ...value, title: v })}
placeholder="e.g., Understanding React Server Components"
error={errors.title}
/>
<Input
label="Author Name"
name="author"
value={value.author}
onChange={(v) => onChange({ ...value, author: v })}
placeholder="e.g., Jane Doe"
error={errors.author}
/>
</div>
);
}
"use client";

import type { BlogDraft } from "@/lib/types";
import Textarea from "../ui/textarea";


export default function Content({ value, onChange, errors }: {
value: BlogDraft;
onChange: (v: BlogDraft) => void;
errors: Partial<Record<keyof BlogDraft, string>>;
}) {
return (
<div className="grid gap-4">
<Textarea
label="Blog Content"
name="content"
value={value.content}
onChange={(v) => onChange({ ...value, content: v })}
placeholder={"Write the full post. You can use line breaks.\n\nExample:\n1) Intro\n2) Body\n3) Conclusion"}
rows={14}
error={errors.content}
/>
</div>
);
}
"use client";

import { CATEGORIES } from "@/lib/categories";
import type { BlogDraft } from "@/lib/types";
import Textarea from "../ui/textarea";
import Select from "../ui/select";


export default function SummaryCategory({ value, onChange, errors }: {
    value: BlogDraft;
    onChange: (v: BlogDraft) => void;
    errors: Partial<Record<keyof BlogDraft, string>>;
}) {
    return (
        <div className="grid gap-4">
            <Textarea
                label="Blog Summary"
                name="summary"
                value={value.summary}
                onChange={(v) => onChange({ ...value, summary: v })}
                placeholder="A short intro or excerpt for the post..."
                rows={6}
                error={errors.summary}
            />
            <Select
                label="Blog Category"
                name="category"
                value={value.category}
                onChange={(v) => onChange({ ...value, category: v })}
                options={[...CATEGORIES]}
                placeholder="Choose a category"
                error={errors.category}
            />
        </div>
    );
}
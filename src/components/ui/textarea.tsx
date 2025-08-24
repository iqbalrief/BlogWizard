"use client";

import FieldError from "./fielderror";



type Props = {
    label: string;
    name: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
    rows?: number;
    error?: string;
};


export default function Textarea({ label, name, value, onChange, placeholder, rows = 8, error }: Props) {
    return (
        <label className="block">
            <span className="label">{label}</span>
            <textarea
                className="input min-h-32 whitespace-pre-wrap"
                name={name}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                rows={rows}
            />
            <FieldError message={error} />
        </label>
    );
}
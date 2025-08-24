"use client";
import FieldError from "./fielderror";


type Props = {
label: string;
name: string;
value: string;
onChange: (v: string) => void;
options: readonly string[];
placeholder?: string;
error?: string;
};


export default function Select({ label, name, value, onChange, options, placeholder, error }: Props) {
return (
<label className="block">
<span className="label">{label}</span>
<select
className="input"
name={name}
value={value}
onChange={(e) => onChange(e.target.value)}
>
<option value="">{placeholder ?? "Select..."}</option>
{options.map((opt) => (
<option key={opt} value={opt}>{opt}</option>
))}
</select>
<FieldError message={error} />
</label>
);
}
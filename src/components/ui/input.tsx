"use client";
import FieldError from "./fielderror";


type Props = {
label: string;
name: string;
value: string;
onChange: (v: string) => void;
placeholder?: string;
error?: string;
};


export default function Input({ label, name, value, onChange, placeholder, error }: Props) {
return (
<label className="block">
<span className="label">{label}</span>
<input
className="input"
name={name}
value={value}
onChange={(e) => onChange(e.target.value)}
placeholder={placeholder}
/>
<FieldError message={error} />
</label>
);
}
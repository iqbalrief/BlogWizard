"use client";
import clsx from "clsx";


type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
variant?: "primary" | "secondary";
};


export default function Button({ variant = "primary", className, ...rest }: Props) {
return (
<button
className={clsx(
"btn",
variant === "secondary" && "btn-secondary",
className
)}
{...rest}
/>
);
}
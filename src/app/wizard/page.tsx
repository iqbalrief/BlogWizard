"use client";

import Wizard from "@/components/wizard/wizard";



export default function WizardPage() {
    return (
        <div className="space-y-4">
            <h1 className="h1">Create a Blog Post</h1>
            <p className="text-gray-300">Follow the steps below to create your post. You can go back anytime before submitting.</p>
            <Wizard />
        </div>
    );
}
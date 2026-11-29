"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface Question {
  id: number;
  text: string;
}

export const questions: Question[] = [
  { id: 1, text: "What are the primary causes of climate change and how can we mitigate them?" },
  { id: 2, text: "Explain the importance of biodiversity and ecosystems for maintaining environmental balance." },
  { id: 3, text: "Discuss the impact of plastic pollution on marine life and suggest some ways to reduce it." },
  { id: 4, text: "What is renewable energy and why is it considered important for sustainable development?" },
  { id: 5, text: "How does deforestation affect carbon dioxide levels in the atmosphere?" }
];
const CertificateQuestions: React.FC = () => {
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAnswers((prev) => ({ ...prev, [name]: value }));
  };

  const answered = questions.filter((q) => answers[`q${q.id}`]?.trim()).length;

  const handleSubmit = async () => {
    const email = localStorage.getItem("userEmail"); // Retrieve email
    if (!email) {
      toast.error("User email not found. Please log in.");
      return;
    }
    if (answered < questions.length) {
      toast.error("Please answer all five questions.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/user/api/certificates/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, email }), // Use the answers state
      });

      if (!response.ok) {
        throw new Error(`Failed to submit answers: ${response.statusText}`);
      }

      const result = await response.json();
      console.log("Submission successful:", result);
      toast.success("Your answers have been submitted for review.");
      router.push("/user/certificate/status");
    } catch (error) {
      console.error("Error submitting answers:", error);
      toast.error("Failed to submit answers. Please try again.");
      setLoading(false);
    }
  };

  return (
    <section className="surface p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight">Certificate Questions</h2>
          <p className="mt-1 text-sm text-ink-500">Please answer the questions. Marks will be reviewed by the admin.</p>
        </div>
        <div className="min-w-[12rem]">
          <div className="flex justify-between text-xs font-semibold text-ink-500">
            <span>Progress</span>
            <span>
              {answered}/{questions.length} answered
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink-50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-lime-300 to-lime-600 transition-all duration-500"
              style={{ width: `${(answered / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {questions.map((question) => {
          const value = answers[`q${question.id}`] ?? "";
          return (
            <div key={question.id} className="flex gap-4">
              <span
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-xl font-display text-sm font-bold transition",
                  value.trim() ? "bg-lime-600 text-white" : "bg-lime-600 text-white"
                )}
              >
                {question.id}
              </span>
              <div className="flex-1">
                <label htmlFor={`q${question.id}`} className="block text-[0.9375rem] font-semibold leading-snug text-ink">
                  <span className="sr-only">Question {question.id}: </span>
                  {question.text}
                </label>
                <textarea
                  id={`q${question.id}`}
                  name={`q${question.id}`}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Write your answer in a few sentences…"
                  className="field mt-3 resize-y"
                ></textarea>
                <p className="mt-1 text-right text-xs text-ink-400">{value.trim() ? `${value.trim().split(/\s+/).length} words` : " "}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end border-t border-ink-900/[0.06] pt-6">
        <Button onClick={handleSubmit} size="lg" disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : <Send />}
          {loading ? "Submitting..." : "Submit Answers"}
        </Button>
      </div>
    </section>
  );
};

export default CertificateQuestions;

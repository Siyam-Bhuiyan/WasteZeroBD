"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  preview?: string | null;
  onClear?: () => void;
  title?: string;
  hint?: string;
  className?: string;
};

// A photo picker: click to browse or drop a file. The file input keeps the given id.
export function Dropzone({
  id,
  onChange,
  preview,
  onClear,
  title = "Drop a photo here, or browse",
  hint = "PNG, JPG or WEBP · up to 5 MB",
  className,
}: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) {
      // Same shape the change handlers read: e.target.files
      onChange({ target: { files: e.dataTransfer.files, value: "" } } as unknown as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <label
      htmlFor={id}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={cn(
        "group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed text-center transition duration-300",
        dragging
          ? "border-lime-600 bg-lime-50"
          : "border-ink-900/15 bg-ink-50/60 hover:border-lime-600 hover:bg-lime-50/50",
        preview ? "p-2" : "px-6 py-10",
        className
      )}
    >
      {preview ? (
        <div className="relative w-full">
          <img src={preview} alt="Selected photo" className="max-h-80 w-full rounded-[1.2rem] object-cover" />
          <span className="chip absolute bottom-3 left-3 bg-white/90 text-ink shadow-soft backdrop-blur">
            <ImagePlus className="h-3.5 w-3.5" /> Click to change
          </span>
          {onClear && (
            <button
              type="button"
              aria-label="Remove photo"
              onClick={(e) => {
                e.preventDefault();
                if (input.current) input.current.value = "";
                onClear();
              }}
              className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      ) : (
        <>
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-lime-600 text-white shadow-soft ring-1 ring-ink-900/5 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
            <ImagePlus className="h-6 w-6" />
          </span>
          <p className="mt-4 text-sm font-semibold text-ink">{title}</p>
          <p className="mt-1 text-xs text-ink-400">{hint}</p>
        </>
      )}
      <input ref={input} id={id} name={id} type="file" accept="image/*" className="sr-only" onChange={onChange} />
    </label>
  );
}

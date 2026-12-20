"use client";

import { useEffect, useRef, useState } from "react";
import { FileCheck2, UploadCloud } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { cn } from "@/app/utils";

export function ProofDropzone({
  file,
  onFile,
  required,
  invalid,
}: {
  file: File | null;
  onFile: (file: File | null) => void;
  required: boolean;
  invalid?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function takeFile(next: File | null) {
    onFile(next);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        id="proof"
        name="proof"
        type="file"
        accept="image/png,image/jpeg"
        required={required && !file}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        aria-invalid={invalid}
        onChange={(event) => takeFile(event.target.files?.[0] ?? null)}
      />
      <Button
        type="button"
        variant="outline"
        aria-invalid={invalid}
        className={cn(
          "h-auto min-h-28 w-full flex-col gap-2 whitespace-normal px-4 py-5 text-center",
          dragging && "border-primary bg-secondary",
          file && "border-primary",
        )}
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          takeFile(event.dataTransfer.files?.[0] ?? null);
        }}
      >
        {file ? (
          <>
            {preview ? (
              // Preview uses a blob URL from the selected file.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="Selected cashless payment screenshot"
                className="max-h-36 w-full rounded-lg object-contain"
              />
            ) : (
              <FileCheck2 />
            )}
            <span className="flex items-center gap-2 text-sm font-medium">
              <FileCheck2 />
              <span className="truncate">{file.name}</span>
            </span>
            <span className="text-xs font-normal text-muted-foreground">
              Tap or drop another screenshot to replace this one.
            </span>
          </>
        ) : (
          <>
            <UploadCloud />
            <span className="text-sm font-medium">Drop your cashless payment screenshot here</span>
            <span className="text-xs font-normal text-muted-foreground">
              Or tap to choose a PNG or JPEG from your photos.
            </span>
          </>
        )}
      </Button>
    </div>
  );
}

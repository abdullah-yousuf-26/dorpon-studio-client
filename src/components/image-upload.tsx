"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

const MAX_SIZE = 2 * 1024 * 1024;

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export type ImageSelection = {
  file: File | null;
  remove: boolean;
};

export function fileToDataUrl(
  file: File
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Invalid photo."));
      }
    };

    reader.onerror = () => {
      reject(new Error("Could not read the photo."));
    };

    reader.readAsDataURL(file);
  });
}

type ImageUploadProps = {
  selection: ImageSelection;
  onChange: (value: ImageSelection) => void;
  existingImage?: string;
  required?: boolean;
  disabled?: boolean;
};

export function ImageUpload({
  selection,
  onChange,
  existingImage = "",
  required = false,
  disabled = false,
}: ImageUploadProps) {
  const id = useId();

  const inputRef = useRef<HTMLInputElement>(null);

  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const [preview, setPreview] = useState<{
    file: File;
    url: string;
  } | null>(null);

  const file = selection.file;

  /* Generate local preview */

  useEffect(() => {
    if (!file) return;

    let active = true;

    fileToDataUrl(file)
      .then((url) => {
        if (active) {
          setPreview({ file, url });
        }
      })
      .catch(() => {
        if (active) {
          setError("Could not preview this photo.");
        }
      });

    return () => {
      active = false;
    };
  }, [file]);

  const imageSrc = file
    ? preview?.file === file
      ? preview.url
      : ""
    : selection.remove
      ? ""
      : existingImage.startsWith("https://")
        ? existingImage
        : "";

  /* Validate selected photo */

  function selectFile(nextFile?: File) {
    if (!nextFile || disabled) return;

    setError("");

    if (!ACCEPTED_TYPES.includes(nextFile.type)) {
      setError("Please select a JPG, PNG or WebP photo.");
      return;
    }

    if (
      nextFile.size > MAX_SIZE ||
      nextFile.size === 0
    ) {
      setError("Choose a photo no larger than 2 MB.");
      return;
    }

    onChange({
      file: nextFile,
      remove: false,
    });
  }

  function removePhoto() {
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    onChange({
      file: null,
      remove: Boolean(existingImage),
    });
  }

  function restorePhoto() {
    setError("");

    onChange({
      file: null,
      remove: false,
    });
  }

  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-[#092C21]"
      >
        Profile photo{" "}
        {required ? (
          <span className="text-red-600">*</span>
        ) : (
          <span className="font-normal text-[#4F6055]">
            (optional)
          </span>
        )}
      </label>

      <div
        onDragOver={(event) => {
          event.preventDefault();

          if (!disabled) {
            setDragging(true);
          }
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          selectFile(event.dataTransfer.files[0]);
        }}
        className={`rounded-2xl border-2 border-dashed p-4 text-center transition-colors duration-300 sm:p-5 ${
          dragging
            ? "border-[#005C47] bg-[#E0F354]/20"
            : "border-[#005C47]/25 bg-[#FCF9F2]"
        }`}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={disabled}
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => {
            selectFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />

        {imageSrc ? (
          <div className="mx-auto flex flex-col items-center gap-3">

            <div className="relative size-24 overflow-hidden rounded-full border-4 border-[#005C47]/15 bg-white">
              <Image
                src={imageSrc}
                alt="Profile photo preview"
                fill
                sizes="96px"
                className="object-cover"
                referrerPolicy="no-referrer"
                unoptimized
              />
            </div>

            <p className="max-w-full break-all text-sm font-medium text-[#092C21]">
              {file?.name ?? "Current profile photo"}
            </p>

            {file && (
              <p className="text-xs text-[#4F6055]">
                {(file.size / 1024).toFixed(0)} KB
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center">

            <div className="grid size-14 place-items-center rounded-full bg-[#005C47]/10 text-[#005C47]">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 8 5-5 5 5M12 3v12" />
              </svg>
            </div>

            <p className="mt-3 text-sm font-semibold text-[#092C21]">
              {file
                ? "Preparing preview..."
                : "Upload your photo"}
            </p>

            <p className="mt-1 text-xs leading-relaxed text-[#4F6055]">
              Drag and drop or choose an image
              from your device.
            </p>
          </div>
        )}

        {/* Choose / replace / remove */}

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="cursor-pointer rounded-xl bg-[#005C47] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#E0F354] hover:text-[#092C21] disabled:opacity-50"
          >
            {file || imageSrc
              ? "Replace image"
              : "Choose image"}
          </button>

          {file && (
            <button
              type="button"
              disabled={disabled}
              onClick={restorePhoto}
              className="cursor-pointer rounded-xl border border-[#005C47]/20 px-4 py-2.5 text-sm font-semibold text-[#005C47] hover:bg-[#005C47]/5"
            >
              Undo selection
            </button>
          )}

          {!required &&
            existingImage &&
            !selection.remove && (
              <button
                type="button"
                disabled={disabled}
                onClick={removePhoto}
                className="cursor-pointer rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100"
              >
                Remove
              </button>
            )}

          {selection.remove && (
            <button
              type="button"
              disabled={disabled}
              onClick={restorePhoto}
              className="cursor-pointer rounded-xl border border-[#005C47]/20 px-4 py-2.5 text-sm font-semibold text-[#005C47]"
            >
              Restore photo
            </button>
          )}
        </div>

        <p className="mt-3 text-xs text-[#4F6055]">
          JPG, PNG or WebP · Maximum 2 MB
        </p>

        {selection.remove && (
          <p className="mt-2 text-xs text-amber-700">
            Your photo will be removed when you save.
          </p>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className="mt-2 text-xs font-medium text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}

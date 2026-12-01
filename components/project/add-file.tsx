"use client";

import { usePostFilesUpload } from "@/lib/api/go/endpoints/files/files";
import { useState, FormEvent, ChangeEvent } from "react";
import FilesListWithDownload from "./download-list";

interface UploadedFile {
  id?: string;
  file_name?: string;
  url?: string;
}

export function UploadFileButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);

  const { mutateAsync: upload, isPending } = usePostFilesUpload({
    mutation: {
      onSuccess: (data) => {
        setSelectedFile(null);
        setError(null);
        setUploadedFile(null);
      },
      onError: (error: any) => {
        console.error("Upload failed:", error);
        setError(
          error?.response?.data?.error ||
            "An error occurred while uploading the file.",
        );
      },
    },
  });
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setUploadedFile(null);
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
  };

  const handleClose = () => {
    setIsOpen(false);
    setSelectedFile(null);
    setError(null);
    setUploadedFile(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    upload({
      data: {
        file: selectedFile,
      },
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900"
      >
        Upload File
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Upload File
              </h2>
              <button
                type="button"
                onClick={handleClose}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {uploadedFile && (
              <div className="mb-4 rounded bg-green-50 p-3 text-sm text-green-700">
                <p className="font-medium">File uploaded successfully</p>
                {uploadedFile.file_name && (
                  <p className="mt-0.5 text-xs">
                    Name: {uploadedFile.file_name}
                  </p>
                )}
                {uploadedFile.url && (
                  <a
                    href={uploadedFile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-xs underline"
                  >
                    View file
                  </a>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Choose File
                </label>
                <input
                  type="file"
                  required
                  onChange={handleFileChange}
                  className="block w-full text-sm text-gray-700 file:mr-4 file:rounded file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100"
                />
                {selectedFile && (
                  <p className="mt-1 text-xs text-gray-500">
                    Selected: {selectedFile.name} (
                    {(selectedFile.size / 1024).toFixed(1)} KB)
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={isPending || !selectedFile}
                  className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isPending ? "Uploading..." : "Upload"}
                </button>
              </div>
            </form>
            <FilesListWithDownload />
          </div>
        </div>
      )}
    </>
  );
}

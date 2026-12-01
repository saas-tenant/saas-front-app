"use client";

import {
  getFilesDownload,
  useGetFiles,
  useGetFilesDownload,
} from "@/lib/api/go/endpoints/files/files";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
// Replace with your actual generated Orval imports:
// import { getFilesDownload, postFilesUpload } from "@/api/generated/files";
// import type { FileUploadResponse } from "@/api/generated/models";

export interface UploadedFileItem {
  objectKey: string;
  fileName: string;
  size?: number;
  contentType?: string;
  uploadedAt?: string;
}

interface FilesListWithDownloadProps {}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "—";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  return `${(bytes / Math.pow(1024, idx)).toFixed(1)} ${units[idx]}`;
}

export default function FilesListWithDownload({}: FilesListWithDownloadProps) {
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const { data: files } = useGetFiles({
    query: { select: (data) => (data as any).files as any[] },
  });
  const { mutateAsync } = useMutation({
    mutationFn: (key: string) => getFilesDownload({ object_key: key }),
    onSuccess: (data) => {
      console.log("Download ready:", data);
    },
    onError: (error) => {
      console.error("Download failed:", error);
    },
  });

  async function handleDownload(file: any) {
    setDownloadingKey(file.object_key);
    const fileBlob = await mutateAsync(file.object_key);

    try {
      const url = window.URL.createObjectURL(fileBlob as any as Blob);
      const link = document.createElement("a");
      link.href = url;
      link.download =
        file.fileName || file.object_key.split("/").pop() || "download";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setDownloadingKey(null);
      window.URL.revokeObjectURL(url);
    } catch (err) {}
  }

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm mt-2">
      {files?.length === 0 ? (
        <>
          "No files uploaded yet."
          {/* <button onClick={() => downloadTest()}>Download Test</button> */}
        </>
      ) : (
        <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200">
          {files?.map((file) => {
            const isDownloading = downloadingKey === file.object_key;
            return (
              <li
                key={file.object_key}
                className="flex items-center justify-between gap-4 px-4 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900">
                    {file.filename}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {file.object_key} • {formatBytes(file.size)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(file)}
                  disabled={isDownloading}
                  className="shrink-0 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isDownloading ? "Downloading..." : "Download"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

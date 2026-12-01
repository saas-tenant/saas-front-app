"use client";

import {
  useGetProjects,
  usePostProjects,
} from "@/lib/api/go/endpoints/projects/projects";
import { useState, useEffect, FormEvent } from "react";

interface Project {
  id: string;
  name: string;
  description?: string;
}

interface AddProjectButtonProps {
  token?: string;
  apiBaseUrl?: string;
}

export function AddProjectButton({
  token,
  apiBaseUrl = "/api/v1",
}: AddProjectButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    data: projects,
    refetch,
    isLoading,
  } = useGetProjects({
    query: { enabled: isOpen, select: (data) => data.data },
  });

  const { mutateAsync: postProject, isPending } = usePostProjects({
    mutation: {
      onSuccess: () => refetch(),
    },
  });
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    setError(null);
    postProject({
      data: {
        name: name.trim(),
        description: description.trim(),
      },
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Add Project
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Projects</h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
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

            <form onSubmit={handleSubmit} className="mb-6 space-y-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Project Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter project name"
                  className="w-full rounded text-gray-800 border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Optional description"
                  className="w-full rounded text-gray-800 border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting || !name.trim()}
                  className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isPending ? "Creating..." : "Create Project"}
                </button>
              </div>
            </form>

            <div>
              <h3 className="mb-2 text-sm font-medium text-gray-700">
                All Projects
              </h3>
              {isLoading ? (
                <p className="text-sm text-gray-500">Loading projects...</p>
              ) : (projects as []).length === 0 ? (
                <p className="text-sm text-gray-500">No projects found.</p>
              ) : (
                <ul className="max-h-60 divide-y divide-gray-200 overflow-y-auto rounded border border-gray-200">
                  {(projects as any[])?.map((project) => (
                    <li key={project.id} className="p-3">
                      <p className="font-medium text-gray-900">
                        {project.name}
                      </p>
                      {project.description && (
                        <p className="mt-1 text-sm text-gray-600">
                          {project.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useTransition } from "react";
import { deleteUpload } from "./actions";

export function DeleteButton({ uploadId, clientId, fileName }: { uploadId: string; clientId: string; fileName: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      className="text-sm text-red-600 hover:underline disabled:opacity-50"
      disabled={pending}
      onClick={() => {
        if (!confirm(`Delete "${fileName}"? This cannot be undone.`)) return;
        start(async () => {
          const result = await deleteUpload(uploadId, clientId);
          if (result?.error) alert(result.error);
        });
      }}
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}

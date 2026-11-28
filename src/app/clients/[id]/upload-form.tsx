"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { UPLOAD_KINDS } from "@/lib/uploads";
import { friendlyError } from "@/lib/errors";

const MAX_BYTES = 50 * 1024 * 1024;

function safeName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, "_").slice(-120);
}

export function UploadForm({ clientId }: { clientId: string }) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<string>(UPLOAD_KINDS[0].value);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const files = Array.from(fileInput.current?.files ?? []);
    if (files.length === 0) {
      setError("Choose at least one file.");
      return;
    }
    const tooBig = files.find((f) => f.size > MAX_BYTES);
    if (tooBig) {
      setError(`"${tooBig.name}" is over 50 MB.`);
      return;
    }

    setBusy(true);
    setError(null);
    const supabase = createClient();

    for (const [i, file] of files.entries()) {
      setStatus(`Uploading ${i + 1} of ${files.length}: ${file.name}`);
      const path = `${clientId}/${crypto.randomUUID()}-${safeName(file.name)}`;

      const { error: uploadError } = await supabase.storage
        .from("client-uploads")
        .upload(path, file, { contentType: file.type || undefined });
      if (uploadError) {
        setError(`${file.name}: ${uploadError.message}`);
        break;
      }

      const { error: rowError } = await supabase.from("uploads").insert({
        client_id: clientId,
        kind,
        file_name: file.name,
        file_path: path,
        size_bytes: file.size,
      });
      if (rowError) {
        await supabase.storage.from("client-uploads").remove([path]);
        setError(`${file.name}: ${friendlyError(rowError.message)}`);
        break;
      }
    }

    setBusy(false);
    setStatus(null);
    if (fileInput.current) fileInput.current.value = "";
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-3">
      <h2 className="font-semibold">Upload files</h2>
      <label className="block text-sm">
        What is it?
        <select value={kind} onChange={(e) => setKind(e.target.value)} className="input mt-1">
          {UPLOAD_KINDS.map((k) => (
            <option key={k.value} value={k.value}>
              {k.label}
            </option>
          ))}
        </select>
      </label>
      <input ref={fileInput} type="file" multiple className="block w-full text-sm" />
      {status && <p className="text-sm text-neutral-500">{status}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button className="btn w-full" disabled={busy}>
        {busy ? "Uploading..." : "Upload"}
      </button>
    </form>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatBytes, kindLabel } from "@/lib/uploads";
import { UploadForm } from "./upload-form";
import { DeleteButton } from "./delete-button";

export const dynamic = "force-dynamic";

export default async function ClientPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: client } = await supabase.from("clients").select("*").eq("id", id).maybeSingle();
  if (!client) notFound();

  const { data: uploads } = await supabase
    .from("uploads")
    .select("id, kind, file_name, file_path, size_bytes, created_at")
    .eq("client_id", id)
    .order("created_at", { ascending: false });

  // Links that let the team download a file for the next hour.
  const paths = uploads?.map((u) => u.file_path) ?? [];
  const { data: signed } = paths.length
    ? await supabase.storage.from("client-uploads").createSignedUrls(paths, 3600)
    : { data: [] };
  const linkFor = (path: string) => signed?.find((s) => s.path === path)?.signedUrl;

  const details = [
    ["Site", client.site_url],
    ["GitHub repo", client.repo],
    ["Google Business Profile", client.gbp_url],
  ] as const;

  return (
    <div>
      <Link href="/" className="text-sm text-neutral-500 hover:underline">
        ← All clients
      </Link>
      <h1 className="mt-2 mb-1 text-2xl font-semibold">{client.name}</h1>
      <p className="mb-6 text-sm capitalize text-neutral-500">Status: {client.status}</p>

      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <section className="card">
            <h2 className="mb-3 font-semibold">Details</h2>
            <dl className="space-y-2 text-sm">
              {details.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[160px_1fr] gap-2">
                  <dt className="text-neutral-500">{label}</dt>
                  <dd className="break-all">
                    {value ? (
                      value.startsWith("http") ? (
                        <a href={value} target="_blank" rel="noreferrer" className="underline">
                          {value}
                        </a>
                      ) : (
                        value
                      )
                    ) : (
                      <span className="text-neutral-400">Not added</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="card">
            <h2 className="mb-3 font-semibold">Files ({uploads?.length ?? 0})</h2>
            {!uploads?.length && <p className="text-sm text-neutral-500">No files yet.</p>}
            <ul className="divide-y divide-neutral-100">
              {uploads?.map((u) => (
                <li key={u.id} className="flex items-center justify-between gap-3 py-2">
                  <div className="min-w-0">
                    <a href={linkFor(u.file_path)} target="_blank" rel="noreferrer" className="block truncate text-sm font-medium hover:underline">
                      {u.file_name}
                    </a>
                    <p className="text-xs text-neutral-500">
                      {kindLabel(u.kind)} · {formatBytes(u.size_bytes)} · {new Date(u.created_at).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <DeleteButton uploadId={u.id} clientId={id} fileName={u.file_name} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside>
          <UploadForm clientId={id} />
        </aside>
      </div>
    </div>
  );
}

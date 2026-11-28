import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { NewClientForm } from "./new-client-form";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createClient();
  const { data: clients, error } = await supabase
    .from("clients")
    .select("id, name, site_url, status, created_at, uploads(count)")
    .order("created_at", { ascending: false });

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_320px]">
      <section>
        <h1 className="mb-4 text-2xl font-semibold">Clients</h1>
        {error && <p className="text-sm text-red-600">Could not load clients: {error.message}</p>}
        {clients && clients.length === 0 && (
          <p className="card text-sm text-neutral-500">No clients yet. Add your first one on the right.</p>
        )}
        <ul className="space-y-2">
          {clients?.map((c) => {
            const count = (c.uploads as unknown as { count: number }[])?.[0]?.count ?? 0;
            return (
              <li key={c.id}>
                <Link href={`/clients/${c.id}`} className="card flex items-center justify-between hover:border-neutral-400">
                  <div className="min-w-0">
                    <p className="font-medium">{c.name}</p>
                    {c.site_url && <p className="truncate text-sm text-neutral-500">{c.site_url}</p>}
                  </div>
                  <div className="shrink-0 text-right text-sm text-neutral-500">
                    <p>{count} file{count === 1 ? "" : "s"}</p>
                    <p className="capitalize">{c.status}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <aside>
        <NewClientForm />
      </aside>
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { createClientRecord, type FormState } from "./actions";

export function NewClientForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createClientRecord, {});

  return (
    <form action={action} className="card space-y-3">
      <h2 className="font-semibold">Add a client</h2>
      <input name="name" placeholder="Client name *" required className="input" />
      <input name="site_url" type="url" placeholder="Live site or Vercel preview URL" className="input" />
      <input name="repo" placeholder="GitHub repo (e.g. Pixelizt/doodles-dev)" className="input" />
      <input name="gbp_url" type="url" placeholder="Google Business Profile link" className="input" />
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button className="btn w-full" disabled={pending}>
        {pending ? "Saving..." : "Add client"}
      </button>
    </form>
  );
}

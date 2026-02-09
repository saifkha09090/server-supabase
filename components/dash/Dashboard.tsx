import { redirectIfNotAuthenticated } from "@/utils/redirectIfNotAuth";
import { createClient } from "@/utils/supabase/server";
import LogoutBtn from "@/components/auth/LogoutBtn";
import SubmitBtn from "@/components/btn/SubmitBtn";
import { createNotes, deleteNote } from "@/app/(notes)/actions";
import Link from "next/link";
import ConfirmBtn from "../btn/ConfirmBtn";

const dashboard = async () => {
  const user = await redirectIfNotAuthenticated();
  const supabase = await createClient();
  const { data: notes, error } = await supabase
    .from("notes")
    .select("id, title, content, created_at, updated_at")
    .order("created_at", { ascending: false });
  return (
    <>
  <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-zinc-200">
    <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Your Notes
        </h1>
        <p className="text-sm text-zinc-500">
          Signed in as <span className="font-medium text-blue-600">{user.email}</span>
        </p>
      </div>
      <LogoutBtn />
    </div>
  </header>

  <section className="mx-auto max-w-5xl px-6 py-10 space-y-8">
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-medium text-zinc-900">Create a note</h2>

      <form action={createNotes} className="mt-5 grid gap-4">
        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium text-zinc-600">
            Title
          </label>
          <input
            id="title"
            name="title"
            required
            placeholder="Brief note title"
            className="w-full rounded-xl border border-zinc-300 px-3 py-2.5 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="content" className="mb-1 block text-sm font-medium text-zinc-600">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            rows={4}
            placeholder="Write something…"
            className="w-full resize-y rounded-xl border border-zinc-300 px-3 py-2.5 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="pt-2">
          <SubmitBtn pendingText="Saving…">
            Save note
          </SubmitBtn>
        </div>
      </form>
    </div>

    {error && (
  <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600">
    Failed to load notes.
  </div>
)}

{!notes?.length ? (
  <div
    className="flex flex-col items-center justify-center rounded-2xl
      border border-zinc-200/40
      p-12 text-center"
  >
    <p className="text-sm text-zinc-700">
      You don’t have any notes yet.
    </p>
    <p className="mt-1 text-xs text-zinc-500">
      Create your first one above ✍️
    </p>
  </div>
) : (
  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    {notes.map((n) => (
      <li
        key={n.id}
        className="group rounded-2xl
          border border-zinc-200/40
          p-4
          shadow-sm
          transition hover:shadow-md"
      >
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/notes/${n.id}`}
            className="text-base font-medium text-zinc-900 underline-offset-4 hover:underline"
          >
            {n.title || "Untitled note"}
          </Link>

          <form action={deleteNote}>
            <input type="hidden" name="id" value={n.id} />
            <ConfirmBtn
              confirmText="Delete this note?"
              className="rounded-lg
                border border-red-300/50
                px-2 py-1
                text-xs text-red-600
                transition hover:bg-red-100"
            >
              Delete
            </ConfirmBtn>
          </form>
        </div>

        {n.content && (
          <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm text-zinc-700">
            {n.content}
          </p>
        )}

        <div className="mt-3 text-xs text-zinc-500">
          {new Date(n.updated_at ?? n.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </div>
      </li>
    ))}
  </ul>
)}



  </section>
</>

  );
};

export default dashboard;

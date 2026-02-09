import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { updateNote, deleteNote } from "@/app/(notes)/actions";
import { redirectIfNotAuthenticated } from "@/utils/redirectIfNotAuth";
import SubmitBtn from "@/components/btn/SubmitBtn";
import ConfirmBtn from "@/components/btn/ConfirmBtn";

export default async function NoteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await redirectIfNotAuthenticated();
  const supabase = await createClient();
  const { id } = await params;

  const { data: note } = await supabase
    .from("notes")
    .select("id, title, content, updated_at, created_at, user_id")
    .eq("id", id)
    .single();

  if (!note) return notFound();
  if (note.user_id !== user.id) redirect("/dashboard");

  return (
    <main className="relative min-h-screen bg-white text-black">
      <section className="relative mx-auto max-w-3xl p-6">
        <nav className="mb-6 text-sm text-gray-500">
          <Link className="hover:text-gray-700 transition-colors" href="/dashboard">
            ← Back to Dashboard
          </Link>
        </nav>

        <div className="rounded-2xl border border-gray-200 p-6 shadow-lg transition-shadow hover:shadow-2xl bg-white">
     
          <header className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold">Edit Note</h1>
              <p className="mt-1 text-xs text-gray-500">
                Last updated {new Date(note.updated_at || note.created_at).toLocaleString()}
              </p>
            </div>

            <form action={deleteNote}>
              <input type="hidden" name="id" value={note.id} />
              <ConfirmBtn
                confirmText="Delete note?"
                className="rounded-lg border border-red-300 px-3 py-2 text-sm text-red-600 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-200 transition"
              >
                Delete
              </ConfirmBtn>
            </form>
          </header>

          <form action={updateNote} className="grid gap-5">
            <input type="hidden" name="id" value={note.id} />

            <div>
              <label htmlFor="title" className="mb-1 block text-sm text-gray-700">
                Title
              </label>
              <input
                id="title"
                name="title"
                defaultValue={note.title}
                required
                className="w-full rounded-xl border border-gray-300 px-3 py-3 outline-none transition focus:ring-2 focus:ring-blue-500"
                placeholder="Enter note title"
              />
            </div>

            <div>
              <label htmlFor="content" className="mb-1 block text-sm text-gray-700">
                Content
              </label>
              <textarea
                id="content"
                name="content"
                rows={8}
                defaultValue={note.content || ""}
                className="w-full resize-y rounded-xl border border-gray-300 px-3 py-3 outline-none transition focus:ring-2 focus:ring-blue-500"
                placeholder="Write your note here..."
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <Link
                href="/dashboard"
                className="rounded-xl border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100 transition"
              >
                Cancel
              </Link>
              <div>
              <SubmitBtn pendingText="Saving…">Save changes</SubmitBtn></div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

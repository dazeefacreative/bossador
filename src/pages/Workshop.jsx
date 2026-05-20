import { useState, useEffect, useCallback } from "react";
import { GoTrash } from "react-icons/go";
import { LuNotebookPen, LuChevronDown, LuChevronUp, LuPencil, LuX, LuLoader } from "react-icons/lu";

const API = "https://mumbossador.com/api/notes";

async function apiFetch(path, options = {}) {
  const isPost = options.method === "POST";
  const res = await fetch(`${API}${path}`, {
    ...(isPost ? { headers: { "Content-Type": "application/json" } } : {}),
    ...options,
  });
  return res.json();
}

function NoteCard({ note, onDelete, onEdit, deleting }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = note.content.length > 160;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-2 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h5 className="text-[var(--espresso-brown)] font-semibold truncate">{note.title}</h5>
          <span className="text-xs text-gray-400">{note.created_at}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onEdit(note)}
            className="text-gray-300 hover:text-[var(--cherry-red)] transition-colors duration-150 cursor-pointer"
            aria-label="Edit note"
          >
            <LuPencil size={15} />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            disabled={deleting === note.id}
            className="text-gray-300 hover:text-[var(--cherry-red)] transition-colors duration-150 cursor-pointer disabled:opacity-40"
            aria-label="Delete note"
          >
            {deleting === note.id ? <LuLoader size={15} className="animate-spin" /> : <GoTrash size={15} />}
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap break-words">
        {expanded || !isLong ? note.content : `${note.content.slice(0, 160)}…`}
      </p>

      {isLong && (
        <button
          onClick={() => setExpanded(e => !e)}
          className="flex items-center gap-1 text-xs text-[var(--cherry-red)] hover:underline self-start cursor-pointer"
        >
          {expanded
            ? <><LuChevronUp size={12} /> Show less</>
            : <><LuChevronDown size={12} /> Read more</>}
        </button>
      )}
    </div>
  );
}

export default function Workshop({ user }) {
  const [title, setTitle]       = useState("");
  const [text, setText]         = useState("");
  const [notes, setNotes]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [feedback, setFeedback] = useState(null); // { type: 'ok'|'err', msg }
  const [editingId, setEditingId] = useState(null);

  const flash = (type, msg) => {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback(null), 2800);
  };

  const fetchNotes = useCallback(async () => {
    if (!user?.uid) return;
    setLoading(true);
    try {
      const data = await apiFetch(`/get.php?uid=${user.uid}`);
      if (data.status === "success") setNotes(data.notes);
      else flash("err", "Could not load notes.");
    } catch {
      flash("err", "Network error loading notes.");
    } finally {
      setLoading(false);
    }
  }, [user?.uid]);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const resetForm = () => {
    setTitle("");
    setText("");
    setEditingId(null);
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setText(note.content);
    setEditingId(note.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;
    setSaving(true);
    try {
      const payload = {
        uid:     user.uid,
        id:      editingId ?? null,
        title:   title.trim(),
        content: text.trim(),
      };

      const data = await apiFetch("/save.php", { method: "POST", body: JSON.stringify(payload) });

      if (data.status === "success") {
        if (editingId) {
          setNotes(prev => prev.map(n => n.id === editingId
            ? { ...n, title: payload.title, content: payload.content }
            : n
          ));
        } else {
          setNotes(prev => [{
            id:         data.id,
            title:      payload.title,
            content:    payload.content,
            created_at: data.created_at,
          }, ...prev]);
        }
        resetForm();
        flash("ok", editingId ? "Note updated." : "Note saved.");
      } else {
        flash("err", "Could not save note.");
      }
    } catch {
      flash("err", "Network error saving note.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      const data = await apiFetch("/delete.php", {
        method: "POST",
        body: JSON.stringify({ uid: user.uid, id }),
      });
      if (data.status === "success") {
        setNotes(prev => prev.filter(n => n.id !== id));
        if (editingId === id) resetForm();
      } else {
        flash("err", "Could not delete note.");
      }
    } catch {
      flash("err", "Network error deleting note.");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <main className="bg-[var(--background)] min-h-[100vh]">
      <section className="xl:ml-[260px] py-[50px] px-[5%] xl:px-[100px]">

        {/* Page header */}
        <div className="flex items-center gap-3 mb-1">
          <LuNotebookPen size={22} className="text-[var(--cherry-red)]" />
          <h4 className="text-[var(--espresso-brown)]">Your Savepad</h4>
        </div>
        <p className="text-sm text-gray-500 mb-8">Write notes, capture ideas, track your growth. Saved to your account.</p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Editor */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6 sm:p-8 flex flex-col gap-4">
            <div className="flex items-center justify-between mb-1">
              <h5 className="text-[var(--espresso-brown)] font-semibold">
                {editingId ? "Edit Note" : "New Note"}
              </h5>
              {editingId && (
                <button onClick={resetForm} className="text-gray-400 hover:text-gray-600 cursor-pointer" aria-label="Cancel edit">
                  <LuX size={16} />
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                className="w-full px-4 py-3 bg-[var(--ivory)] border border-gray-200 rounded-xl text-sm text-[var(--espresso-brown)] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--cherry-red)]/30 transition"
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Note title…"
                maxLength={80}
              />
              <textarea
                className="w-full h-52 px-4 py-3 bg-[var(--ivory)] border border-gray-200 rounded-xl text-sm text-[var(--espresso-brown)] placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[var(--cherry-red)]/30 transition"
                placeholder="Write your thoughts here…"
                value={text}
                onChange={e => setText(e.target.value)}
                spellCheck
              />

              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs transition-opacity duration-300 ${feedback ? "opacity-100" : "opacity-0"} ${feedback?.type === "ok" ? "text-green-600" : "text-red-500"}`}>
                  {feedback?.msg ?? ""}
                </span>
                <button
                  type="submit"
                  disabled={!title.trim() || !text.trim() || saving}
                  className="flex items-center gap-2 bg-[var(--cherry-red)] text-white text-sm px-6 py-2 rounded-lg hover:bg-[var(--cherry-red)]/85 active:scale-95 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  {saving && <LuLoader size={13} className="animate-spin" />}
                  {editingId ? "Update Note" : "Save Note"}
                </button>
              </div>
            </form>
          </div>

          {/* Notes list */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {loading ? (
              <div className="bg-white rounded-2xl shadow-md p-10 flex items-center justify-center min-h-[200px]">
                <LuLoader size={28} className="animate-spin text-gray-300" />
              </div>
            ) : notes.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col items-center justify-center text-center gap-3 min-h-[260px]">
                <LuNotebookPen size={36} className="text-gray-200" />
                <p className="text-gray-400 text-sm">No notes yet. Write your first one!</p>
              </div>
            ) : (
              <>
                <span className="text-sm text-gray-500">{notes.length} saved note{notes.length !== 1 ? "s" : ""}</span>
                {notes.map(note => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={handleDelete}
                    onEdit={handleEdit}
                    deleting={deleting}
                  />
                ))}
              </>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}

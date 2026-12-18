const NotesSidebar = ({
    notes,
    activeId,
    onSelect,
    onAdd,
    children,
}: {
    notes: { id: number; title: string }[];
    activeId: number;
    onSelect: (id: number) => void;
    onAdd: () => void;
    children: React.ReactNode;
}) => {
    return (
        <aside className="flex w-64 shrink-0 flex-col border-r border-(--border) bg-(--bg-dark) max-tablet:w-full max-tablet:border-r-0 max-tablet:border-b">
            <div className="no-scrollbar flex flex-1 min-h-0 flex-col overflow-y-auto px-2 pt-3 pb-2">
                <h2 className="label px-2 pb-1">Pages</h2>
                <ul className="flex flex-col gap-0.5">
                    {notes.map((note) => (
                        <li key={note.id}>
                            <button
                                type="button"
                                onClick={() => onSelect(note.id)}
                                className={`flex w-full cursor-pointer items-center gap-2 px-2 py-1 text-left transition-colors hover:bg-(--bg-light) hover:text-(--text) ${
                                    note.id === activeId ? "bg-(--bg-light) text-(--text)" : "text-(--text-muted)"
                                }`}
                            >
                                <svg
                                    viewBox="0 0 16 16"
                                    className="size-4 shrink-0 text-(--text-muted)"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                    aria-hidden="true"
                                >
                                    <path d="M4 1.5h5.5l3 3v10H4zM9.5 1.5v3h3M6 8h4.5M6 10.5h4.5" />
                                </svg>
                                <span className="truncate">{note.title}</span>
                            </button>
                            {note.id === activeId && children}
                        </li>
                    ))}
                </ul>
            </div>
            <button type="button" onClick={onAdd} className="btn justify-start border-t border-(--border) px-4 py-2.5 text-(--text-muted)">
                + New page
            </button>
        </aside>
    );
};

export default NotesSidebar;

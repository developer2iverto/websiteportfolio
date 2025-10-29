export default function Filters({ query, setQuery, tags, setTags, allTags, count }) {
  const toggleTag = (t) => {
    setTags(tags.includes(t) ? tags.filter(x => x !== t) : [...tags, t])
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <input aria-label="Search projects" value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title" className="w-full sm:w-auto flex-1 rounded bg-white border border-slate-300 px-3 py-2" />
      <div className="flex flex-wrap gap-2">
        {allTags.map(t => (
          <button key={t} onClick={() => toggleTag(t)} className={`rounded-full border px-3 py-1 text-sm ${tags.includes(t) ? 'border-accent text-accent' : 'border-slate-300'}`} aria-pressed={tags.includes(t)}>
            {t}
          </button>
        ))}
      </div>
      <span className="text-sm text-slate-500">{count} results</span>
    </div>
  )
}
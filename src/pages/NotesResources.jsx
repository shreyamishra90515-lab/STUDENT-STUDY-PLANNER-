import { useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { useAppContext } from '../context/AppContext'

function NotesResources() {
  const { notes } = useAppContext()
  const [visibleNotes, setVisibleNotes] = useState(notes.slice(0, 8))

  const fetchMore = () => {
    setTimeout(() => {
      setVisibleNotes((prev) => notes.slice(0, prev.length + 4))
    }, 400)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Notes & Resources</h2>
        <p className="text-slate-500 dark:text-slate-400">Infinite scroll for revision resources and notes.</p>
      </div>
      <InfiniteScroll
        dataLength={visibleNotes.length}
        next={fetchMore}
        hasMore={visibleNotes.length < notes.length}
        loader={<p className="text-sm text-slate-500">Loading more resources...</p>}
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleNotes.map((note) => (
            <div key={note.id} className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
              <h3 className="font-semibold">{note.title}</h3>
              <p className="mt-1 text-sm text-teal-600 dark:text-teal-400">{note.category}</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{note.description}</p>
            </div>
          ))}
        </div>
      </InfiniteScroll>
    </div>
  )
}

export default NotesResources

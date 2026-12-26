// HOW THE DRAWER WORKS: the parent keeps the selected item in state and renders
// <Modal> only when there is one. The native <dialog> traps focus and handles Escape.
import { useEffect, useRef } from 'react'
import { btn } from './ui'

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    return () => { dialog.close(); opener?.focus() } // give focus back
  }, [])

  return (
    <dialog ref={ref} aria-labelledby="modal-title"
      onClose={(e) => { if (!e.currentTarget.open) onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }} // backdrop click
      className="no-print my-0 mr-0 ml-auto h-dvh max-h-none w-full max-w-md bg-card text-ink">
      <div className="space-y-4 p-6">
        <button onClick={onClose} className={btn}>Close</button>
        <h2 id="modal-title" className="text-2xl font-bold">{title}</h2>
        {children}
      </div>
    </dialog>
  )
}

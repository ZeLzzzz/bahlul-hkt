'use client'

import { useState } from 'react'
import { PlusIcon } from '@heroicons/react/24/outline'
import UploadModal from './UploadModal'

export default function UploadButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
      >
        <PlusIcon className="w-4 h-4" />
        Upload PDF
      </button>
      {open && <UploadModal onClose={() => setOpen(false)} />}
    </>
  )
}

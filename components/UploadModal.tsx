'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { XMarkIcon, ArrowUpTrayIcon, DocumentTextIcon } from '@heroicons/react/24/outline'

interface Props {
  onClose: () => void
}

export default function UploadModal({ onClose }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const router = useRouter()

  function handleClose() {
    abortRef.current?.abort()
    onClose()
  }

  async function handleSubmit() {
    if (!file) return
    setLoading(true)
    setError(null)

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const formData = new FormData()
      formData.append('pdf', file)

      const res = await fetch('/api/roadmap/create', {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Terjadi kesalahan')
        setLoading(false)
        return
      }

      router.push(`/roadmap/${data.id}`)
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return
      setError('Gagal terhubung ke server')
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-slate-100">Upload PDF</h2>
          <button onClick={handleClose} className="text-slate-400 hover:text-slate-200">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-slate-600 rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer hover:border-indigo-500 transition-colors"
        >
          {file ? (
            <>
              <DocumentTextIcon className="w-10 h-10 text-indigo-400" />
              <p className="text-sm text-slate-200 font-medium text-center">{file.name}</p>
              <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(0)} KB</p>
            </>
          ) : (
            <>
              <ArrowUpTrayIcon className="w-10 h-10 text-slate-500" />
              <p className="text-sm text-slate-400 text-center">
                Klik untuk pilih file PDF
              </p>
            </>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />

        {error && (
          <p className="mt-3 text-xs text-red-400 text-center">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          disabled={!file || loading}
          className="mt-4 w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
        >
          {loading ? 'Membuat roadmap...' : 'Buat Roadmap'}
        </button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Sparkles, Upload, X, CheckCircle2, AlertCircle } from 'lucide-react'
import { parseScenes } from '../utils/parser'
import type { Scene } from '../types/callsheet'

interface Props {
  onImport: (scenes: Scene[]) => void
}

function SmartImport({ onImport }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const [text, setText] = useState('')
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const example = `07:00 - Scene 01 - Opening street sequence
09:30 - Scene 04 - Café conversation
11:30 - Scene 05A - Beachside dialogue
16:00 - Scene 07 - Evening confrontation`

  function handleImport() {
    const { scenes, invalidLines } = parseScenes(text)

    if (scenes.length === 0) {
      setIsError(true)
      setMessage('No valid scenes found. Please check the format.')
      return
    }

    if (invalidLines.length > 0) {
      setIsError(true)
      setMessage(
        `${invalidLines.length} invalid line(s). Please correct them before importing.`
      )
      return
    }

    onImport(scenes)

    setIsError(false)
    setMessage(`${scenes.length} scenes imported successfully!`)
    setText('')
  }

  return (
    <section className="bg-surface border border-border rounded-2xl p-6">

      {/* Section heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-3">

          <div className="bg-accent/10 text-accent p-3 rounded-xl">
            <Sparkles size={22} />
          </div>

          <div>
            <h3 className="text-lg font-semibold">
              Smart Scene Import
            </h3>

            <p className="text-muted text-xs mt-1">
              Less typing. More filmmaking.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 border border-border px-4 py-2 rounded-lg hover:bg-surface-hover transition text-sm"
        >
          {isOpen ? <X size={16} /> : <Upload size={16} />}
          {isOpen ? 'Close' : 'Import'}
        </button>

      </div>

      {isOpen && (

        <div className="mt-6">

          <label
            htmlFor="scene-import"
            className="block text-sm font-medium mb-3"
          >
            Paste your scene schedule
          </label>

          <p className="text-muted text-xs mb-3">
            Format: HH:MM - Scene Number - Description
          </p>

          <textarea
            id="scene-import"
            rows={7}
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setMessage('')
            }}
            placeholder={example}
            className="w-full bg-background border border-border rounded-xl p-4 text-sm outline-none focus:border-accent resize-y"
          />

          <div className="flex flex-wrap gap-3 mt-4">

            <button
              type="button"
              onClick={() => {
                setText(example)
                setMessage('')
              }}
              className="border border-border rounded-lg px-4 py-3 text-sm hover:bg-surface-hover transition"
            >
              Use Example
            </button>

            <button
              type="button"
              onClick={handleImport}
              disabled={!text.trim()}
              className="flex-1 flex items-center justify-center gap-2 bg-accent text-black font-semibold rounded-lg px-4 py-3 hover:bg-yellow-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Sparkles size={18} />
              Import Scenes
            </button>

          </div>

          {message && (
            <div
              role="status"
              className={`flex items-center gap-2 mt-4 p-3 rounded-lg text-sm ${
                isError
                  ? 'bg-red-500/10 text-red-400'
                  : 'bg-green-500/10 text-green-400'
              }`}
            >
              {isError
                ? <AlertCircle size={18} />
                : <CheckCircle2 size={18} />}

              {message}
            </div>
          )}

        </div>

      )}

    </section>
  )
}

export default SmartImport
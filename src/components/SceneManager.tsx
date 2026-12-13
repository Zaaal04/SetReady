import { useState } from 'react'
import { Film, Plus, Pencil, Trash2, Clock, Check, X } from 'lucide-react'
import type { Scene } from '../types/callsheet'
import { sortScenes, formatTime } from '../utils/helpers'

interface Props {
  scenes: Scene[]
  onChange: (scenes: Scene[]) => void
}

function SceneManager({ scenes, onChange }: Props) {
  const [sceneNumber, setSceneNumber] = useState('')
  const [description, setDescription] = useState('')
  const [time, setTime] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const inputStyle =
    'w-full bg-background border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-accent transition'

  // Clear the form
  function resetForm() {
    setSceneNumber('')
    setDescription('')
    setTime('')
    setEditingId(null)
  }

  // Add or update a scene
  function saveScene() {
    if (!sceneNumber.trim() || !description.trim() || !time) {
      return
    }

    const scene: Scene = {
      id: editingId || crypto.randomUUID(),
      sceneNumber: sceneNumber.trim(),
      description: description.trim(),
      time,
    }

    if (editingId) {
      onChange(
        scenes.map((item) =>
          item.id === editingId ? scene : item
        )
      )
    } else {
      onChange([...scenes, scene])
    }

    resetForm()
  }

  // Edit a scene
  function editScene(scene: Scene) {
    setSceneNumber(scene.sceneNumber)
    setDescription(scene.description)
    {formatTime(scene.time)}
    setEditingId(scene.id)
  }

  // Delete a scene
  function deleteScene(id: string) {
    onChange(scenes.filter((scene) => scene.id !== id))

    if (editingId === id) {
      resetForm()
    }
  }

  // Sort scenes by time
const sortedScenes = sortScenes(scenes)

  return (
    <section className="bg-surface border border-border rounded-2xl p-6">

      {/* Section heading */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <Film className="text-accent" size={22} />
          <h3 className="text-xl font-semibold">Scene Schedule</h3>
        </div>

        <span className="bg-accent/10 text-accent text-xs px-3 py-1 rounded-full">
          {scenes.length} Scenes
        </span>
      </div>

      <p className="text-muted text-sm mb-6">
        Plan and organise your shooting schedule.
      </p>

      {/* Scene form */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          saveScene()
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <div>
            <label htmlFor="scene-number" className="block text-sm font-medium mb-2">
              Scene Number
            </label>

            <input
              id="scene-number"
              type="text"
              placeholder="e.g. 12A"
              value={sceneNumber}
              onChange={(e) => setSceneNumber(e.target.value)}
              className={inputStyle}
              required
            />
          </div>

          <div>
            <label htmlFor="scene-time" className="block text-sm font-medium mb-2">
              Scheduled Time
            </label>

            <input
              id="scene-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={inputStyle}
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="scene-description" className="block text-sm font-medium mb-2">
              Scene Description
            </label>

            <textarea
              id="scene-description"
              placeholder="e.g. Opening street sequence"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={`${inputStyle} resize-none`}
              rows={3}
              required
            />
          </div>

        </div>

        {/* Add or update button */}
        <div className="flex gap-3 mt-4">

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-accent text-black font-semibold px-5 py-3 rounded-lg hover:bg-yellow-400 transition flex-1"
          >
            {editingId ? <Check size={18} /> : <Plus size={18} />}

            {editingId ? 'Update Scene' : 'Add Scene'}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="border border-border rounded-lg px-4 hover:bg-surface-hover transition"
              aria-label="Cancel editing"
            >
              <X size={18} />
            </button>
          )}

        </div>
      </form>

      {/* Scene list */}
      <div className="mt-6 space-y-3">

        {sortedScenes.length === 0 ? (

          <div className="border border-dashed border-border rounded-xl p-6 text-center">
            <Film className="text-muted mx-auto mb-2" size={28} />

            <p className="text-muted text-sm">
              No scenes added yet.
            </p>
          </div>

        ) : (

          sortedScenes.map((scene) => (

            <div
              key={scene.id}
              className="flex flex-wrap items-center gap-4 bg-background border border-border rounded-xl p-4"
            >

              <div className="bg-accent/10 text-accent font-bold min-w-12 h-12 px-2 rounded-lg flex items-center justify-center">
                {scene.sceneNumber}
              </div>

              <div className="flex-1 min-w-0">

                <p className="font-medium break-words">
                  {scene.description}
                </p>

                <div className="flex items-center gap-2 text-muted text-xs mt-2">
                  <Clock size={13} />
                  {scene.time}
                </div>

              </div>

              <div className="flex gap-2">

                <button
                  type="button"
                  onClick={() => editScene(scene)}
                  className="p-2 rounded-lg text-muted hover:text-accent hover:bg-surface-hover transition"
                  aria-label={`Edit scene ${scene.sceneNumber}`}
                  title="Edit scene"
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => deleteScene(scene.id)}
                  className="p-2 rounded-lg text-muted hover:text-red-400 hover:bg-red-500/10 transition"
                  aria-label={`Delete scene ${scene.sceneNumber}`}
                  title="Delete scene"
                >
                  <Trash2 size={17} />
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </section>
  )
}

export default SceneManager
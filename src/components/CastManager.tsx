import { useState } from 'react'
import {
  Users, Plus, Pencil, Trash2,
  Clock, Check, X, UserRound
} from 'lucide-react'
import type { CastMember } from '../types/callsheet'
import { sortCast, formatTime } from '../utils/helpers'

interface Props {
  cast: CastMember[]
  onChange: (cast: CastMember[]) => void
}

function CastManager({ cast, onChange }: Props) {
  const [name, setName] = useState('')
  const [character, setCharacter] = useState('')
  const [callTime, setCallTime] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const inputStyle =
    'w-full bg-background border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-accent transition'

  // Reset the form
  function resetForm() {
    setName('')
    setCharacter('')
    setCallTime('')
    setEditingId(null)
  }

  // Add or update a cast member
  function saveCast() {
    if (!name.trim() || !character.trim() || !callTime) {
      return
    }

    const member: CastMember = {
      id: editingId || crypto.randomUUID(),
      name: name.trim(),
      character: character.trim(),
      callTime,
    }

    if (editingId) {
      onChange(
        cast.map((item) =>
          item.id === editingId ? member : item
        )
      )
    } else {
      onChange([...cast, member])
    }

    resetForm()
  }

  // Edit a cast member
  function editCast(member: CastMember) {
    setName(member.name)
    setCharacter(member.character)
    {formatTime(member.callTime)}
    setEditingId(member.id)
  }

  // Delete a cast member
  function deleteCast(id: string) {
    onChange(cast.filter((member) => member.id !== id))

    if (editingId === id) {
      resetForm()
    }
  }

  // Sort cast by call time
const sortedCast = sortCast(cast)

  return (
    <section className="bg-surface border border-border rounded-2xl p-6">

      {/* Section heading */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <Users className="text-accent" size={22} />

          <h3 className="text-xl font-semibold">
            Cast Call Times
          </h3>
        </div>

        <span className="bg-accent/10 text-accent text-xs px-3 py-1 rounded-full">
          {cast.length} Cast
        </span>
      </div>

      <p className="text-muted text-sm mb-6">
        Manage your cast and their arrival times.
      </p>

      {/* Cast form */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          saveCast()
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Actor name */}
          <div>
            <label
              htmlFor="cast-name"
              className="block text-sm font-medium mb-2"
            >
              Actor Name
            </label>

            <input
              id="cast-name"
              type="text"
              placeholder="e.g. Arjun"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyle}
              required
            />
          </div>

          {/* Character name */}
          <div>
            <label
              htmlFor="character-name"
              className="block text-sm font-medium mb-2"
            >
              Character
            </label>

            <input
              id="character-name"
              type="text"
              placeholder="e.g. Rahul"
              value={character}
              onChange={(e) => setCharacter(e.target.value)}
              className={inputStyle}
              required
            />
          </div>

          {/* Call time */}
          <div className="sm:col-span-2">
            <label
              htmlFor="cast-call-time"
              className="block text-sm font-medium mb-2"
            >
              Call Time
            </label>

            <input
              id="cast-call-time"
              type="time"
              value={callTime}
              onChange={(e) => setCallTime(e.target.value)}
              className={inputStyle}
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

            {editingId ? 'Update Cast Member' : 'Add Cast Member'}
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

      {/* Cast list */}
      <div className="mt-6 space-y-3">

        {sortedCast.length === 0 ? (

          <div className="border border-dashed border-border rounded-xl p-6 text-center">
            <Users className="text-muted mx-auto mb-2" size={28} />

            <p className="text-muted text-sm">
              No cast members added yet.
            </p>
          </div>

        ) : (

          sortedCast.map((member) => (

            <div
              key={member.id}
              className="flex flex-wrap items-center gap-4 bg-background border border-border rounded-xl p-4"
            >

              {/* Actor icon */}
              <div className="bg-accent/10 text-accent w-12 h-12 rounded-lg flex items-center justify-center">
                <UserRound size={22} />
              </div>

              {/* Actor details */}
              <div className="flex-1 min-w-0">

                <p className="font-medium break-words">
                  {member.name}
                </p>

                <p className="text-muted text-sm break-words">
                  as {member.character}
                </p>

                <div className="flex items-center gap-2 text-muted text-xs mt-2">
                  <Clock size={13} />
                  {member.callTime}
                </div>

              </div>

              {/* Action buttons */}
              <div className="flex gap-2">

                <button
                  type="button"
                  onClick={() => editCast(member)}
                  className="p-2 rounded-lg text-muted hover:text-accent hover:bg-surface-hover transition"
                  aria-label={`Edit ${member.name}`}
                  title="Edit cast member"
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => deleteCast(member.id)}
                  className="p-2 rounded-lg text-muted hover:text-red-400 hover:bg-red-500/10 transition"
                  aria-label={`Delete ${member.name}`}
                  title="Delete cast member"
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

export default CastManager
import { CalendarDays, MapPin, Clock } from 'lucide-react'
import type { ShootDetails as ShootDetailsType } from '../types/callsheet'

interface Props {
  shoot: ShootDetailsType
  onChange: (shoot: ShootDetailsType) => void
}

function ShootDetails({ shoot, onChange }: Props) {
  const inputStyle =
    'w-full bg-background border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-accent transition'

  return (
    <section className="bg-surface border border-border rounded-2xl p-6">

      <div className="flex items-center gap-3 mb-2">
        <CalendarDays className="text-accent" size={22} />
        <h3 className="text-xl font-semibold">Shoot Details</h3>
      </div>

      <p className="text-muted text-sm mb-6">
        Set the date, location and general call time.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* Shoot Date */}
        <div>
          <label htmlFor="shoot-date"
            className="flex items-center gap-2 text-sm font-medium mb-2">
            <CalendarDays size={16} className="text-muted" />
            Shoot Date
          </label>

          <input
            id="shoot-date"
            type="date"
            value={shoot.date}
            onChange={(e) =>
              onChange({ ...shoot, date: e.target.value })
            }
            className={inputStyle}
          />
        </div>

        {/* General Call Time */}
        <div>
          <label htmlFor="call-time"
            className="flex items-center gap-2 text-sm font-medium mb-2">
            <Clock size={16} className="text-muted" />
            General Call Time
          </label>

          <input
            id="call-time"
            type="time"
            value={shoot.callTime}
            onChange={(e) =>
              onChange({ ...shoot, callTime: e.target.value })
            }
            className={inputStyle}
          />
        </div>

        {/* Shoot Location */}
        <div className="sm:col-span-2">
          <label htmlFor="shoot-location"
            className="flex items-center gap-2 text-sm font-medium mb-2">
            <MapPin size={16} className="text-muted" />
            Shoot Location
          </label>

          <input
            id="shoot-location"
            type="text"
            placeholder="e.g. Fort Kochi, Kerala"
            value={shoot.location}
            onChange={(e) =>
              onChange({ ...shoot, location: e.target.value })
            }
            className={inputStyle}
          />
        </div>

      </div>
    </section>
  )
}

export default ShootDetails
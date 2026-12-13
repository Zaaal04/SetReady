import {
  Clapperboard,
  CalendarDays,
  MapPin,
  Clock,
  Film,
  Users,
  FileText
} from 'lucide-react'

import type { CallSheet } from '../types/callsheet'

import {
  formatTime,
  formatDate,
  sortScenes,
  sortCast
} from '../utils/helpers'

interface Props {
  callSheet: CallSheet
}

function CallSheetPreview({ callSheet }: Props) {
  const { shoot, scenes, cast } = callSheet

  const sortedScenes = sortScenes(scenes)
  const sortedCast = sortCast(cast)

  const isEmpty =
    !shoot.date &&
    !shoot.location &&
    !shoot.callTime &&
    scenes.length === 0 &&
    cast.length === 0

  return (
    <section
      id="call-sheet"
      className="bg-surface border border-border rounded-2xl p-5 sm:p-6"
    >

      {/* Preview heading */}
      <div className="flex items-center justify-between gap-2 mb-6">

        <div className="flex items-center gap-3">
          <FileText className="text-accent" size={22} />

          <h3 className="text-xl font-semibold">
            Live Call Sheet
          </h3>
        </div>

        <span className="flex items-center gap-2 text-green-400 text-xs">
          <span className="w-2 h-2 bg-green-400 rounded-full" />
          Live
        </span>

      </div>

      {isEmpty ? (

        <div className="border border-dashed border-border rounded-xl py-16 px-5 text-center">

          <FileText
            size={42}
            className="text-muted mx-auto mb-4"
          />

          <h4 className="font-semibold mb-2">
            Your call sheet starts here
          </h4>

          <p className="text-muted text-sm">
            Add your shoot details, scenes and cast to
            generate your call sheet.
          </p>

        </div>

      ) : (

        <div className="bg-background border border-border rounded-xl overflow-hidden">

          {/* Call sheet branding */}
          <div className="border-b border-border p-6">

            <div className="flex items-center gap-2 text-accent mb-4">
              <Clapperboard size={20} />

              <span className="font-bold tracking-tight">
                SetReady
              </span>
            </div>

            <p className="text-xs text-muted uppercase tracking-widest">
              Production Schedule
            </p>

            <h2 className="text-3xl font-extrabold mt-2">
              CALL SHEET
            </h2>

            <p className="text-muted text-sm mt-2">
              Ready. Set. Shoot.
            </p>

          </div>

          {/* Shoot information */}
          <div className="p-5 space-y-5">

            <div className="flex items-start gap-3">

              <CalendarDays
                className="text-accent shrink-0"
                size={20}
              />

              <div>
                <p className="text-xs text-muted uppercase tracking-wider">
                  Shoot Date
                </p>

                <p className="font-medium mt-1">
                  {formatDate(shoot.date)}
                </p>
              </div>

            </div>

            <div className="flex items-start gap-3">

              <MapPin
                className="text-accent shrink-0"
                size={20}
              />

              <div className="min-w-0">
                <p className="text-xs text-muted uppercase tracking-wider">
                  Location
                </p>

                <p className="font-medium mt-1 break-words">
                  {shoot.location || 'Location not set'}
                </p>
              </div>

            </div>

            {/* Highlighted general call time */}
            <div className="bg-accent text-black rounded-xl p-5">

              <div className="flex items-center gap-2">
                <Clock size={17} />

                <p className="text-xs font-bold uppercase tracking-widest">
                  General Call Time
                </p>
              </div>

              <h3 className="text-4xl font-extrabold mt-2">
                {formatTime(shoot.callTime)}
              </h3>

            </div>

            {/* Summary counters */}
            <div className="grid grid-cols-2 gap-3">

              <div className="border border-border rounded-xl p-4">
                <Film size={18} className="text-accent mb-2" />

                <p className="text-2xl font-bold">
                  {scenes.length}
                </p>

                <p className="text-muted text-xs">
                  Scheduled Scenes
                </p>
              </div>

              <div className="border border-border rounded-xl p-4">
                <Users size={18} className="text-accent mb-2" />

                <p className="text-2xl font-bold">
                  {cast.length}
                </p>

                <p className="text-muted text-xs">
                  Cast Members
                </p>
              </div>

            </div>

          </div>

          {/* Cast call times */}
          <div className="border-t border-border p-5">

            <div className="flex items-center gap-2 mb-4">
              <Users size={19} className="text-accent" />

              <h3 className="font-semibold">
                Cast Call Times
              </h3>
            </div>

            {sortedCast.length === 0 ? (

              <p className="text-muted text-sm">
                No cast members scheduled.
              </p>

            ) : (

              <div className="divide-y divide-border">

                {sortedCast.map((member) => (

                  <div
                    key={member.id}
                    className="flex items-start justify-between gap-3 py-3"
                  >

                    <div className="min-w-0">
                      <p className="font-medium text-sm break-words">
                        {member.name}
                      </p>

                      <p className="text-muted text-xs mt-1 break-words">
                        as {member.character}
                      </p>
                    </div>

                    <span className="text-accent text-sm font-semibold whitespace-nowrap">
                      {formatTime(member.callTime)}
                    </span>

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* Scene schedule */}
          <div className="border-t border-border p-5">

            <div className="flex items-center gap-2 mb-4">
              <Film size={19} className="text-accent" />

              <h3 className="font-semibold">
                Scene Schedule
              </h3>
            </div>

            {sortedScenes.length === 0 ? (

              <p className="text-muted text-sm">
                No scenes scheduled.
              </p>

            ) : (

              <div className="divide-y divide-border">

                {sortedScenes.map((scene) => (

                  <div
                    key={scene.id}
                    className="flex items-start gap-3 py-4"
                  >

                    <div className="bg-accent/10 text-accent rounded-lg min-w-10 px-2 h-10 flex items-center justify-center text-sm font-bold">
                      {scene.sceneNumber}
                    </div>

                    <div className="flex-1 min-w-0">

                      <p className="font-medium text-sm break-words">
                        {scene.description}
                      </p>

                      <p className="text-accent text-xs mt-2">
                        {formatTime(scene.time)}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* Call sheet footer */}
          <div className="border-t border-border p-5 text-center">

            <p className="text-xs text-muted">
              Created with
              <span className="text-accent font-semibold">
                {' '}SetReady
              </span>
            </p>

            <p className="text-xs text-muted mt-1">
              Ready. Set. Shoot.
            </p>

          </div>

        </div>

      )}

    </section>
  )
}

export default CallSheetPreview
import {
  generateShareLink,
  getSharedCallSheet
} from './utils/share'

import { useState, useEffect } from 'react'
import Header from './components/Header'
import ShootDetails from './components/ShootDetails'
import SceneManager from './components/SceneManager'
import CastManager from './components/CastManager'
import CallSheetPreview from './components/CallSheetPreview'
import SmartImport from './components/SmartImport'
import type { CallSheet } from './types/callsheet'
import { loadCallSheet, saveCallSheet } from './utils/storage'

function App() {

  const [sharedSheet] = useState(getSharedCallSheet)

  // Identify shared call sheets
  const isReadOnly = sharedSheet !== null

  const [callSheet, setCallSheet] =
    useState<CallSheet>(() => sharedSheet ?? loadCallSheet())

  const [previewMode, setPreviewMode] =
    useState(isReadOnly)

  // Save only the creator's call sheet
  useEffect(() => {
    if (!isReadOnly) {
      saveCallSheet(callSheet)
    }
  }, [callSheet, isReadOnly])

  // Toggle preview mode
  function handlePreview() {

    if (isReadOnly) return

    setPreviewMode((previous) => !previous)
    window.scrollTo(0, 0)
  }

  // Print the call sheet
  function handlePrint() {
    window.print()
  }

  // Share the call sheet
  async function handleShare() {

    if (isReadOnly) return

    const { shoot } = callSheet

    if (!shoot.date || !shoot.location.trim() || !shoot.callTime) {
      alert('Please complete the shoot details before sharing.')
      return
    }

    const link = generateShareLink(callSheet)

    try {
      await navigator.clipboard.writeText(link)

      alert('Call sheet link copied! Share it with your crew.')

    } catch {
      window.prompt('Copy your call sheet link:', link)
    }
  }

  return (
    <div className="min-h-screen bg-background">

      <Header
        previewMode={previewMode}
        isReadOnly={isReadOnly}
        onPreview={handlePreview}
        onPrint={handlePrint}
        onShare={handleShare}
      />

      {previewMode || isReadOnly ? (

        <main className="max-w-3xl mx-auto px-5 py-10">

          <div className="text-center mb-8">

            <p className="text-accent text-xs font-semibold uppercase tracking-widest">
              Production Call Sheet
            </p>

            <h2 className="text-3xl font-bold mt-3">
              Ready for the shoot.
            </h2>

            <p className="text-muted text-sm mt-2">
              Everything your cast and crew need to know.
            </p>

            {isReadOnly && (
              <p className="text-muted text-xs mt-3">
                You are viewing a shared, read-only call sheet.
              </p>
            )}

          </div>

          <CallSheetPreview callSheet={callSheet} />

        </main>

      ) : (

        <main className="max-w-7xl mx-auto px-5 py-10">

          {/* Dashboard heading */}
          <section className="mb-10">

            <div className="flex items-center gap-2 mb-3">

              <span className="w-2 h-2 rounded-full bg-accent" />

              <span className="text-accent text-xs font-semibold uppercase tracking-widest">
                Production Workspace
              </span>

            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Your shoot day,
              <br />
              <span className="text-accent">organised.</span>
            </h2>

            <p className="text-muted mt-4 max-w-xl leading-relaxed">
              Create, organise and share your production call sheet.
              Keep your cast and crew in the right place at the right time.
            </p>

          </section>

          {/* Dashboard layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">

            {/* Left section */}
            <div className="lg:col-span-3 space-y-6">

              {/* Shoot Details */}
              <ShootDetails
                shoot={callSheet.shoot}
                onChange={(shoot) =>
                  setCallSheet((previous) => ({
                    ...previous,
                    shoot,
                  }))
                }
              />

              {/* Smart Scene Import */}
              <SmartImport
                onImport={(scenes) =>
                  setCallSheet((previous) => ({
                    ...previous,
                    scenes: [...previous.scenes, ...scenes],
                  }))
                }
              />

              {/* Scene Schedule */}
              <SceneManager
                scenes={callSheet.scenes}
                onChange={(scenes) =>
                  setCallSheet((previous) => ({
                    ...previous,
                    scenes,
                  }))
                }
              />

              {/* Cast Call Times */}
              <CastManager
                cast={callSheet.cast}
                onChange={(cast) =>
                  setCallSheet((previous) => ({
                    ...previous,
                    cast,
                  }))
                }
              />

            </div>

            {/* Right section */}
            <div className="lg:col-span-2">
              <CallSheetPreview callSheet={callSheet} />
            </div>

          </div>

        </main>

      )}

      {/* Footer */}
      <footer className="border-t border-border mt-10 py-6 text-center">

        <p className="text-sm text-muted">
          Set<span className="text-accent font-semibold">Ready</span>
          {' '}— Built for the people behind the camera.
        </p>

      </footer>

    </div>
  )
}

export default App
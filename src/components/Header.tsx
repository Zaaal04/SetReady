import {
  Clapperboard,
  Eye,
  Share2,
  Printer,
  ArrowLeft,
  Lock
} from 'lucide-react'

interface Props {
  previewMode: boolean
  isReadOnly: boolean
  onPreview: () => void
  onPrint: () => void
  onShare: () => void
}

function Header({
  previewMode,
  isReadOnly,
  onPreview,
  onPrint,
  onShare
}: Props) {

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">

      <div className="max-w-7xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-4">

        {/* Brand identity */}
        <div className="flex items-center gap-3">

          <div className="bg-accent text-black p-3 rounded-xl">
            <Clapperboard size={26} strokeWidth={2.2} />
          </div>

          <div>

            <h1 className="text-2xl font-extrabold tracking-tight">
              Set<span className="text-accent">Ready</span>
            </h1>

            <p className="text-xs text-muted tracking-widest uppercase">
              Ready. Set. Shoot.
            </p>

          </div>

        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">

          {/* Read-only badge */}
          {isReadOnly && (

            <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-accent/30 bg-accent/10 text-accent text-sm font-semibold">

              <Lock size={15} />

              <span>Read-only</span>

            </div>

          )}

          {/* Preview / Editor button — Creator only */}
          {!isReadOnly && (

            <button
              onClick={onPreview}
              aria-label={previewMode ? 'Back to editor' : 'Preview'}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-surface-hover transition"
            >

              {previewMode ? (
                <ArrowLeft size={17} />
              ) : (
                <Eye size={17} />
              )}

              <span className="hidden sm:inline">
                {previewMode ? 'Back to Editor' : 'Preview'}
              </span>

            </button>

          )}

          {/* Print button — Available to everyone */}
          <button
            onClick={onPrint}
            aria-label="Print call sheet"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-surface-hover transition"
          >

            <Printer size={17} />

            <span className="hidden sm:inline">
              Print
            </span>

          </button>

          {/* Share button — Creator only */}
          {!isReadOnly && (

            <button
              onClick={onShare}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-black font-semibold hover:bg-yellow-400 transition"
            >

              <Share2 size={17} />

              <span>Share</span>

            </button>

          )}

        </div>

      </div>

    </header>
  )
}

export default Header
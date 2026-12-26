import { useEffect, useRef } from 'react'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import Button from './Button'
import Icon from './Icon'
import PixelAccent from './PixelAccent'

/**
 * Accessible Resume Preview modal built on the native <dialog>.
 * Lets visitors inspect the PDF before downloading, with a direct download CTA
 * and a "Open in new tab" fallback for mobile browsers that do not render inline PDFs.
 */
export default function ResumePreviewModal({ resumeUrl, onClose }) {
  const ref = useRef(null)
  useBodyScrollLock(true)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="resume-modal-title"
      className="m-auto flex max-h-[92vh] w-[min(56rem,94vw)] flex-col overflow-hidden rounded-2xl border border-line/80 bg-surface p-0 text-body shadow-lift backdrop:bg-slate-950/55 backdrop:backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line/80 bg-gradient-to-r from-peri-50/90 via-surface to-sky-50/70 px-4 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <PixelAccent variant="inline" className="shrink-0" />
          <div className="min-w-0">
            <h3 id="resume-modal-title" className="truncate text-base font-bold text-ink sm:text-lg">
              Resume Preview
            </h3>
            <p className="truncate text-xs text-body/80">Lyrika Jewel Hermoso · PDF Document</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => ref.current.close()}
          aria-label="Close resume preview"
          className="btn-press grid h-10 w-10 shrink-0 place-items-center rounded-xl text-ink ring-1 ring-line hover:bg-peri-50"
        >
          <Icon name="X" className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex-1 bg-peri-50/60 p-3 sm:p-4">
        <div className="h-[58vh] w-full overflow-hidden rounded-xl border border-line/80 bg-surface shadow-xs sm:h-[66vh]">
          <iframe
            src={`${resumeUrl}#view=FitH`}
            title="Lyrika Jewel Hermoso Resume PDF Preview"
            className="h-full w-full"
          />
        </div>
        <p className="mt-2.5 text-center text-xs text-body/80">
          On some mobile browsers, inline PDF preview may not display. You can open it in a new tab or download directly below.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line/80 bg-surface px-4 py-3.5 sm:px-6">
        <Button
          href={resumeUrl}
          external
          variant="secondary"
          size="sm"
          icon={<Icon name="ExternalLink" className="h-4 w-4" />}
        >
          Open in New Tab
        </Button>
        <Button
          href={resumeUrl}
          download
          variant="primary"
          size="sm"
          icon={<Icon name="FileDown" className="h-4 w-4" />}
        >
          Download PDF
        </Button>
      </div>
    </dialog>
  )
}

'use client'

import { useEffect } from 'react'
import { Download } from 'lucide-react'

/**
 * Prints the page, which the browser offers to save as a PDF. Whichever theme
 * the page is in, printing (from this button or the browser's own menu)
 * switches to Paper for the print and back afterwards.
 */
export function PrintButton() {
  useEffect(() => {
    const root = document.documentElement
    let previous: string | undefined
    const before = () => {
      previous = root.dataset.theme
      root.dataset.theme = 'light'
    }
    const after = () => {
      if (previous) root.dataset.theme = previous
    }
    window.addEventListener('beforeprint', before)
    window.addEventListener('afterprint', after)
    return () => {
      window.removeEventListener('beforeprint', before)
      window.removeEventListener('afterprint', after)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-hb-line-strong px-4 font-hb text-[14px] font-medium text-hb-ink transition-[border-color,background-color] duration-200 ease-hb hover:border-hb-ink hover:bg-hb-surface"
    >
      <Download className="size-4" />
      Save as PDF
    </button>
  )
}

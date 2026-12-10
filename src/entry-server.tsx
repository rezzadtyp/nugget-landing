import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import DownloadPage from './DownloadPage.tsx'
import GalleryPage from './GalleryPage.tsx'

const PAGES = { main: App, download: DownloadPage, gallery: GalleryPage }

/**
 * Build-time only (see scripts/prerender.mjs): renders each page to HTML so search engines and link previews see the
 * real content instead of an empty <div id="root">. The browser then renders the app fresh on top of it.
 */
export function render(page: keyof typeof PAGES): string {
  const Page = PAGES[page]
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
}

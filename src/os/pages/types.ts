import type { AppId } from '../apps'

export interface PageProps {
  /** Lets a page link to another app, e.g. About → Contact. */
  onOpenApp: (id: AppId) => void
}

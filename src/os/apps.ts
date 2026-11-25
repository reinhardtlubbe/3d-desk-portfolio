/** The CV "apps" shown in the dock. Each opens one CV page as a window (Phase 3). */

export type AppId = 'about' | 'education' | 'skills' | 'experience' | 'projects' | 'certifications' | 'contact'

export type IconName = 'user' | 'cap' | 'code' | 'briefcase' | 'folder' | 'award' | 'mail'

export interface AppDef {
  id: AppId
  label: string
  icon: IconName
  /** Icon tile background. */
  gradient: string
}

export const APPS: AppDef[] = [
  { id: 'about', label: 'About', icon: 'user', gradient: 'linear-gradient(145deg, #7b6bff, #4a3dff)' },
  { id: 'education', label: 'Education', icon: 'cap', gradient: 'linear-gradient(145deg, #ffb547, #ff7a2e)' },
  { id: 'skills', label: 'Skills', icon: 'code', gradient: 'linear-gradient(145deg, #2fd0a0, #13866f)' },
  { id: 'experience', label: 'Experience', icon: 'briefcase', gradient: 'linear-gradient(145deg, #ff6b8b, #d6336c)' },
  { id: 'projects', label: 'Projects', icon: 'folder', gradient: 'linear-gradient(145deg, #4cc9f0, #3a6df0)' },
  {
    id: 'certifications',
    label: 'Certifications',
    icon: 'award',
    gradient: 'linear-gradient(145deg, #c77dff, #8a3cff)',
  },
  { id: 'contact', label: 'Contact', icon: 'mail', gradient: 'linear-gradient(145deg, #f4f4f8, #b9bccb)' },
]

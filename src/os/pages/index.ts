import type { ComponentType } from 'react'
import type { AppId } from '../apps'
import type { PageProps } from './types'
import AboutPage from './AboutPage'
import EducationPage from './EducationPage'
import SkillsPage from './SkillsPage'
import ExperiencePage from './ExperiencePage'
import ProjectsPage from './ProjectsPage'
import CertificationsPage from './CertificationsPage'
import ContactPage from './ContactPage'
import './pages.css'

/** Which page component each dock app opens. */
export const PAGES: Record<AppId, ComponentType<PageProps>> = {
  about: AboutPage,
  education: EducationPage,
  skills: SkillsPage,
  experience: ExperiencePage,
  projects: ProjectsPage,
  certifications: CertificationsPage,
  contact: ContactPage,
}

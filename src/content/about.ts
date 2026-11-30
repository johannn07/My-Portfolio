// Experience, education, certifications and downloadable résumé/CV.
// To add a certification: append { name, issuer, date: 'YYYY-MM' } — the list
// sorts itself newest-first. Download files live in public/files/.
import type { About } from './types'

export const about: About = {
  experience: [
    {
      title: 'IT Intern',
      org: 'Ollopa Corporation',
      period: 'Aug – Sep 2026',
      points: [
        'Audited a client e-commerce website and documented 12 issues ranked by severity (P0–P3) in a QA report — including an exposed API key, layout and header defects, inconsistent brand assets and login-screen UX problems.',
        'Used AI and prompt engineering for daily tasks and web inventory automation.',
        'Managed social media engagement for the company’s e-commerce brand.',
      ],
    },
  ],
  education: [
    {
      name: 'Cebu Institute of Technology – University',
      program: 'BS Information Technology',
      period: '2023 – 2027',
      notes: ['DOST Scholar', 'Academic Achiever, 2024 – 2026'],
    },
    {
      name: 'Asian College of Technology – Main Campus',
      program: 'Senior High School · STEM',
      period: '2021 – 2023',
    },
    {
      name: 'Abellana National School',
      program: 'Junior High School',
      period: '2017 – 2021',
    },
  ],
  certifications: [
    { name: 'AWS Academy Graduate – Generative AI', issuer: 'AWS', date: '2026-11' },
    { name: 'AWS Academy Graduate – Cloud Foundations', issuer: 'AWS', date: '2026-10' },
    { name: 'Cybersecurity Fundamentals', issuer: 'IBM SkillsBuild', date: '2026-10' },
    { name: 'AWS for Beginners', issuer: 'Great Learning Academy', date: '2026-09' },
    { name: 'Artificial Intelligence Fundamentals', issuer: 'IBM SkillsBuild', date: '2026-08' },
    { name: 'PhilNITS Fundamental IT Engineers (FE) Exam', issuer: 'PhilNITS', date: '2026-04' },
    { name: 'ASEAN AI Literacy Training', issuer: 'ASEAN Foundation', date: '2025-11' },
    { name: 'Java Object-Oriented Programming', issuer: 'CodeChum', date: '2025-05' },
    { name: 'HTML', issuer: 'SoloLearn', date: '2025-01' },
    { name: 'C Programming', issuer: 'CodeChum', date: '2024-05' },
  ],
  downloads: [
    { label: 'Résumé', note: '1 page', file: 'files/John-Anthony-Besanez-Resume.pdf' },
    { label: 'Full CV', note: '3 pages', file: 'files/John-Anthony-Besanez-CV.pdf' },
  ],
}

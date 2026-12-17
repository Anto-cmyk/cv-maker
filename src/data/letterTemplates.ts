export interface LetterTemplate {
  id: string
  name: string
  description: string
  category: string
}

export const letterTemplates: LetterTemplate[] = [
  {
    id: 'classic-professional',
    name: 'Classic Professional',
    description:
      'A traditional, formal layout with centered header and clear section structure — ideal for any industry.',
    category: 'Classic',
  },
  {
    id: 'modern-minimalist',
    name: 'Modern Minimalist',
    description:
      'Clean typography, generous whitespace, and understated accents for a distraction-free presentation.',
    category: 'Modern',
  },
  {
    id: 'corporate-executive',
    name: 'Corporate Executive',
    description:
      'Authoritative design with dark header band and strong visual hierarchy for senior leadership roles.',
    category: 'Corporate',
  },
  {
    id: 'elegant-professional',
    name: 'Elegant Professional',
    description:
      'Refined typography, thin rules and subtle accents for a polished, upscale presentation.',
    category: 'Elegant',
  },
  {
    id: 'modern-blue',
    name: 'Modern Blue',
    description:
      'Contemporary design with blue accent color, clean lines and a confident, approachable feel.',
    category: 'Modern',
  },
  {
    id: 'creative-professional',
    name: 'Creative Professional',
    description:
      'Visually distinctive but professional design with colored elements for creative and tech careers.',
    category: 'Creative',
  },
  {
    id: 'software-developer',
    name: 'Software Developer',
    description:
      'Technical-focused layout emphasizing skills, projects and programming languages with code-block styling.',
    category: 'Technical',
  },
  {
    id: 'graduate-entry-level',
    name: 'Graduate / Entry-Level',
    description:
      'Education and skills-focused layout with prominent achievements section for new professionals.',
    category: 'Entry-Level',
  },
  {
    id: 'academic-application',
    name: 'Academic Application',
    description:
      'Formal scholarly structure emphasizing education, research, publications and academic achievements.',
    category: 'Academic',
  },
  {
    id: 'finance-professional',
    name: 'Finance Professional',
    description:
      'Structured and conservative styling with skill bars and certification highlights for banking and finance roles.',
    category: 'Finance',
  },
  {
    id: 'international-business',
    name: 'International Business',
    description:
      'Clean, globally suitable format with conservative structure appropriate for multinational organizations.',
    category: 'International',
  },
  {
    id: 'ats-friendly',
    name: 'ATS-Friendly Standard',
    description:
      'Single-column, highly readable layout without graphics — optimized for applicant tracking systems.',
    category: 'ATS',
  },
]

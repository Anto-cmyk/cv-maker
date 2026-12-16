export interface ResumeTemplate {
  id: string
  name: string
  description: string
  category: string
  popular?: boolean
}

export const templates: ResumeTemplate[] = [
  {
    id: 'modern',
    name: 'Modern',
    description:
      'A clean, contemporary layout designed for technology and modern professional roles.',
    category: 'Professional',
    popular: true,
  },

  {
    id: 'executive',
    name: 'Executive',
    description:
      'A sophisticated and authoritative design for senior professionals and corporate roles.',
    category: 'Corporate',
  },

  {
    id: 'minimal',
    name: 'Minimal',
    description:
      'A simple, elegant layout that focuses attention on your experience and achievements.',
    category: 'Minimal',
  },

  {
    id: 'corporate',
    name: 'Corporate',
    description:
      'A traditional professional design suitable for business, finance and administration roles.',
    category: 'Corporate',
  },

  {
    id: 'creative',
    name: 'Creative',
    description:
      'A visually distinctive but professional design for creative and technology careers.',
    category: 'Creative',
  },

  // --- New templates (12 additional) ---

  {
    id: 'executive-professional',
    name: 'Executive Professional',
    description:
      'Premium corporate design with a dark header band, gold accent and skill bars for senior leaders.',
    category: 'Executive',
    popular: true,
  },

  {
    id: 'modern-minimalist',
    name: 'Modern Minimalist',
    description:
      'Clean typography and generous whitespace for a distraction-free, refined presentation.',
    category: 'Minimalist',
  },

  {
    id: 'ats-optimized',
    name: 'ATS Optimized',
    description:
      'Single-column, highly readable layout without graphics — ideal for applicant tracking systems.',
    category: 'ATS',
  },

  {
    id: 'corporate-two-column',
    name: 'Corporate Two-Column',
    description:
      'Structured professional layout with main content and sidebar for skills, certifications and languages.',
    category: 'Corporate',
  },

  {
    id: 'creative-designer',
    name: 'Creative Designer',
    description:
      'Visually distinctive design with colored header, geometric accents and skill progress bars.',
    category: 'Creative',
  },

  {
    id: 'software-developer',
    name: 'Software Developer',
    description:
      'Technical skills and project-focused layout with technology tags and developer-centric sections.',
    category: 'Technical',
  },

  {
    id: 'academic-cv',
    name: 'Academic CV',
    description:
      'Education, research and publications emphasis with a formal, scholarly structure.',
    category: 'Academic',
  },

  {
    id: 'graduate-entry-level',
    name: 'Graduate / Entry-Level',
    description:
      'Education and skills-focused layout with prominent projects section for new professionals.',
    category: 'Entry-Level',
  },

  {
    id: 'finance-professional',
    name: 'Finance Professional',
    description:
      'Structured and conservative styling with skill bars and certification highlights.',
    category: 'Finance',
  },

  {
    id: 'project-manager',
    name: 'Project Manager',
    description:
      'Achievements, leadership and project emphasis with results-oriented layout.',
    category: 'Management',
  },

  {
    id: 'elegant-professional',
    name: 'Elegant Professional',
    description:
      'Refined typography, thin rules and subtle accents for a polished, upscale presentation.',
    category: 'Elegant',
  },

  {
    id: 'international-professional',
    name: 'International Professional',
    description:
      'Clean, globally suitable CV format with a conservative structure for any industry.',
    category: 'International',
  },
]

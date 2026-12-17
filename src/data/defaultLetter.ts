import type { LetterData } from '../types/letter'

export const defaultLetter: LetterData = {
  applicant: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
  },
  recipient: {
    name: '',
    company: '',
    address: '',
  },
  letter: {
    date: '',
    jobTitle: '',
    subject: '',
    salutation: '',
    paragraphs: [],
    skills: '',
    experience: '',
    reasonForApplying: '',
    closingParagraph: '',
    signOff: 'Sincerely,',
    signatureName: '',
  },
}

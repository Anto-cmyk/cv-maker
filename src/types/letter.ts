export interface LetterContactInfo {
  fullName: string
  jobTitle: string
  email: string
  phone: string
  address: string
  city: string
  country: string
}

export interface LetterRecipientInfo {
  name: string
  company: string
  address: string
}

export interface LetterParagraph {
  id: string
  content: string
}

export interface LetterData {
  applicant: LetterContactInfo
  recipient: LetterRecipientInfo
  letter: {
    date: string
    jobTitle: string
    subject: string
    salutation: string
    paragraphs: LetterParagraph[]
    skills: string
    experience: string
    reasonForApplying: string
    closingParagraph: string
    signOff: string
    signatureName: string
  }
}

export interface LetterTemplate {
  id: string
  name: string
  description: string
  category: string
}

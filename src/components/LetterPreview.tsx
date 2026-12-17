import type { LetterData } from '../types/letter'

import ClassicProfessionalLetter from '../templates/ClassicProfessionalLetter'
import ModernMinimalistLetter from '../templates/ModernMinimalistLetter'
import CorporateExecutiveLetter from '../templates/CorporateExecutiveLetter'
import ElegantProfessionalLetter from '../templates/ElegantProfessionalLetter'
import ModernBlueLetter from '../templates/ModernBlueLetter'
import CreativeProfessionalLetter from '../templates/CreativeProfessionalLetter'
import SoftwareDeveloperLetter from '../templates/SoftwareDeveloperLetter'
import GraduateEntryLevelLetter from '../templates/GraduateEntryLevelLetter'
import AcademicApplicationLetter from '../templates/AcademicApplicationLetter'
import FinanceProfessionalLetter from '../templates/FinanceProfessionalLetter'
import InternationalBusinessLetter from '../templates/InternationalBusinessLetter'
import ATSFriendlyLetter from '../templates/ATSFriendlyLetter'

interface LetterPreviewProps {
  letter: LetterData
  selectedTemplate: string
}

function LetterPreview({
  letter,
  selectedTemplate,
}: LetterPreviewProps) {
  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'classic-professional':
        return <ClassicProfessionalLetter letter={letter} />
      case 'modern-minimalist':
        return <ModernMinimalistLetter letter={letter} />
      case 'corporate-executive':
        return <CorporateExecutiveLetter letter={letter} />
      case 'elegant-professional':
        return <ElegantProfessionalLetter letter={letter} />
      case 'modern-blue':
        return <ModernBlueLetter letter={letter} />
      case 'creative-professional':
        return <CreativeProfessionalLetter letter={letter} />
      case 'software-developer':
        return <SoftwareDeveloperLetter letter={letter} />
      case 'graduate-entry-level':
        return <GraduateEntryLevelLetter letter={letter} />
      case 'academic-application':
        return <AcademicApplicationLetter letter={letter} />
      case 'finance-professional':
        return <FinanceProfessionalLetter letter={letter} />
      case 'international-business':
        return <InternationalBusinessLetter letter={letter} />
      case 'ats-friendly':
        return <ATSFriendlyLetter letter={letter} />
      default:
        return <ClassicProfessionalLetter letter={letter} />
    }
  }

  return (
    <div id="letter-preview" className="min-h-[1123px] w-full max-w-[794px] bg-white p-0 mx-auto">
      {renderTemplate()}
    </div>
  )
}

export default LetterPreview

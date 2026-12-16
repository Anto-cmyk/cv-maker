import { useResume } from '../context/ResumeContext'

import ModernTemplate from '../templates/ModernTemplate'
import ExecutiveTemplate from '../templates/ExecutiveTemplate'
import MinimalTemplate from '../templates/MinimalTemplate'
import CorporateTemplate from '../templates/CorporateTemplate'
import CreativeTemplate from '../templates/CreativeTemplate'
import ExecutiveProfessionalTemplate from '../templates/ExecutiveProfessionalTemplate'
import ModernMinimalistTemplate from '../templates/ModernMinimalistTemplate'
import ATSOptimizedTemplate from '../templates/ATSOptimizedTemplate'
import CorporateTwoColumnTemplate from '../templates/CorporateTwoColumnTemplate'
import CreativeDesignerTemplate from '../templates/CreativeDesignerTemplate'
import SoftwareDeveloperTemplate from '../templates/SoftwareDeveloperTemplate'
import AcademicCVTemplate from '../templates/AcademicCVTemplate'
import GraduateEntryLevelTemplate from '../templates/GraduateEntryLevelTemplate'
import FinanceProfessionalTemplate from '../templates/FinanceProfessionalTemplate'
import ProjectManagerTemplate from '../templates/ProjectManagerTemplate'
import ElegantProfessionalTemplate from '../templates/ElegantProfessionalTemplate'
import InternationalProfessionalTemplate from '../templates/InternationalProfessionalTemplate'

function ResumePreview() {
  const {
    resume,
    selectedTemplate,
  } = useResume()

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'modern':
        return <ModernTemplate resume={resume} />

      case 'executive':
        return <ExecutiveTemplate resume={resume} />

      case 'minimal':
        return <MinimalTemplate resume={resume} />

      case 'corporate':
        return <CorporateTemplate resume={resume} />

      case 'creative':
        return <CreativeTemplate resume={resume} />

      case 'executive-professional':
        return <ExecutiveProfessionalTemplate resume={resume} />

      case 'modern-minimalist':
        return <ModernMinimalistTemplate resume={resume} />

      case 'ats-optimized':
        return <ATSOptimizedTemplate resume={resume} />

      case 'corporate-two-column':
        return <CorporateTwoColumnTemplate resume={resume} />

      case 'creative-designer':
        return <CreativeDesignerTemplate resume={resume} />

      case 'software-developer':
        return <SoftwareDeveloperTemplate resume={resume} />

      case 'academic-cv':
        return <AcademicCVTemplate resume={resume} />

      case 'graduate-entry-level':
        return <GraduateEntryLevelTemplate resume={resume} />

      case 'finance-professional':
        return <FinanceProfessionalTemplate resume={resume} />

      case 'project-manager':
        return <ProjectManagerTemplate resume={resume} />

      case 'elegant-professional':
        return <ElegantProfessionalTemplate resume={resume} />

      case 'international-professional':
        return <InternationalProfessionalTemplate resume={resume} />

      default:
        return <ModernTemplate resume={resume} />
    }
  }

  return (
    <div id="resume-preview">
      {renderTemplate()}
    </div>
  )
}

export default ResumePreview

import {
  ArrowLeft,
  Download,
  Eye,
  FileText,
  Layout,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Button from '../components/Button'
import LetterEditor from '../components/LetterEditor'
import LetterPreview from '../components/LetterPreview'
import { letterTemplates } from '../data/letterTemplates'
import { useLetter } from '../context/LetterContext'

function LetterBuilder() {
  const navigate = useNavigate()
  const {
    letter,
    selectedTemplate,
    currentLetterName,
    saveCurrentLetter,
    setSelectedTemplate,
  } = useLetter()

  const [showPreview, setShowPreview] = useState(false)

  const currentTemplate = letterTemplates.find(
    (t) => t.id === selectedTemplate
  )

  const handleDownload = () => {
    navigate('/letter-preview')
  }

  const handleSave = () => {
    saveCurrentLetter(currentLetterName || 'Untitled Letter')
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">Home</span>
            </Button>
            <div className="hidden h-6 w-px bg-slate-200 sm:block" />
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Application Letter Builder
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                Create your professional cover letter
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button size="sm" onClick={handleSave}>
              <FileText size={14} />
              <span className="hidden sm:inline">Save Draft</span>
            </Button>
            <Button
              size="sm"
              onClick={() => setShowPreview(true)}
            >
              <Eye size={14} />
              <span className="hidden sm:inline">Preview</span>
            </Button>
            <Button size="sm" onClick={handleDownload}>
              <Download size={14} />
              <span className="hidden sm:inline">Download PDF</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_420px]">
          {/* Left: Editor */}
          <section className="min-w-0">
            <LetterEditor onTemplateChange={setSelectedTemplate} />
          </section>

          {/* Right: Live Preview */}
          <section className="min-w-0">
            <div className="flex flex-col h-full">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    Live Preview
                  </h2>
                  <p className="text-xs text-slate-500">
                    {currentTemplate?.name || 'Classic Professional'}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/letter-preview')}
                >
                  <Layout size={14} />
                </Button>
              </div>
              <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center bg-slate-50 p-4">
                  <div className="max-w-[794px] w-full">
                    <LetterPreview
                      letter={letter}
                      selectedTemplate={selectedTemplate}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Full-screen preview modal (mobile) */}
      {showPreview && (
        <div className="fixed inset-0 z-[100] bg-white">
          <div className="flex flex-col h-full">
            <header className="border-b border-slate-200 px-4 py-3 flex items-center justify-between bg-white">
              <button
                onClick={() => setShowPreview(false)}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft size={16} />
                <span>Edit</span>
              </button>
              <Button size="sm" onClick={handleDownload}>
                <Download size={14} />
                Download PDF
              </Button>
            </header>
            <div className="flex-1 overflow-auto bg-slate-50 p-4">
              <div className="max-w-[794px] mx-auto">
                <LetterPreview
                  letter={letter}
                  selectedTemplate={selectedTemplate}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LetterBuilder

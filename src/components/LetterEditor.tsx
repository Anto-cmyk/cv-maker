import {
  Mail,
  Building2,
  Calendar,
  Briefcase,
  FileText,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Copy,
  Users,
  Pencil,
} from 'lucide-react'
import { useState } from 'react'

import Button from './Button'
import { useLetter } from '../context/LetterContext'
import { useResume } from '../context/ResumeContext'
import { letterTemplates } from '../data/letterTemplates'

interface LetterEditorProps {
  onTemplateChange: (templateId: string) => void
}

function LetterEditor({
  onTemplateChange,
}: LetterEditorProps) {
  const {
    letter,
    setLetter,
    selectedTemplate,
    saveCurrentLetter,
    savedLetters,
    loadSavedLetter,
    deleteSavedLetter,
    duplicateSavedLetter,
    createNewLetter,
    renameSavedLetter,
  } = useLetter()

  const { resume } = useResume()

  const [showCVImportModal, setShowCVImportModal] = useState(false)
  const [editingParagraphId, setEditingParagraphId] = useState<string | null>(
    null
  )
  const [paragraphEditValue, setParagraphEditValue] = useState('')

  const applicant = letter.applicant
  const recipient = letter.recipient
  const l = letter.letter

  const handleUseCVDetails = () => {
    setLetter({
      ...letter,
      applicant: {
        fullName: resume.personal.fullName || applicant.fullName,
        jobTitle: resume.personal.jobTitle || applicant.jobTitle,
        email: resume.personal.email || applicant.email,
        phone: resume.personal.phone || applicant.phone,
        address: resume.personal.location || applicant.address,
        city: applicant.city,
        country: applicant.country,
      },
      letter: {
        ...l,
        skills: resume.skills
          .map((s) => s.name)
          .join(', ') || l.skills,
        experience: resume.experience
          .map(
            (e) =>
              `${e.position} at ${e.company} (${e.startDate} - ${
                e.current ? 'Present' : e.endDate
              })`
          )
          .join('. ') || l.experience,
      },
    })
    setShowCVImportModal(false)
  }

  const addParagraph = () => {
    const newParagraph = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      content: '',
    }
    setLetter({
      ...letter,
      letter: {
        ...l,
        paragraphs: [...l.paragraphs, newParagraph],
      },
    })
  }

  const removeParagraph = (id: string) => {
    setLetter({
      ...letter,
      letter: {
        ...l,
        paragraphs: l.paragraphs.filter((p) => p.id !== id),
      },
    })
  }

  const moveParagraph = (id: string, direction: 'up' | 'down') => {
    const paragraphs = [...l.paragraphs]
    const index = paragraphs.findIndex((p) => p.id === id)
    if (direction === 'up' && index > 0) {
      ;[paragraphs[index], paragraphs[index - 1]] = [
        paragraphs[index - 1],
        paragraphs[index],
      ]
    } else if (direction === 'down' && index < paragraphs.length - 1) {
      ;[paragraphs[index], paragraphs[index + 1]] = [
        paragraphs[index + 1],
        paragraphs[index],
      ]
    }
    setLetter({
      ...letter,
      letter: {
        ...l,
        paragraphs,
      },
    })
  }

  const updateParagraph = (id: string, content: string) => {
    setLetter({
      ...letter,
      letter: {
        ...l,
        paragraphs: l.paragraphs.map((p) =>
          p.id === id ? { ...p, content } : p
        ),
      },
    })
  }

  const startEditingParagraph = (id: string, content: string) => {
    setEditingParagraphId(id)
    setParagraphEditValue(content)
  }

  const saveParagraphEdit = () => {
    if (editingParagraphId) {
      updateParagraph(editingParagraphId, paragraphEditValue)
    }
    setEditingParagraphId(null)
    setParagraphEditValue('')
  }

  const cancelParagraphEdit = () => {
    setEditingParagraphId(null)
    setParagraphEditValue('')
  }

  const currentTemplate = letterTemplates.find(
    (t) => t.id === selectedTemplate
  )

  return (
    <div className="flex-1 min-w-0 bg-slate-50 p-6 sm:p-8 overflow-y-auto">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Application Letter Builder
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create and edit your cover letter
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCVImportModal(true)}
          >
            <Users size={14} />
            <span className="hidden sm:inline">Use My CV Details</span>
          </Button>
          <Button size="sm" onClick={createNewLetter}>
            <FileText size={14} />
            <span className="hidden sm:inline">New Letter</span>
          </Button>
          <Button
            size="sm"
            onClick={() => saveCurrentLetter()}
          >
            <Calendar size={14} />
            <span className="hidden sm:inline">Save</span>
          </Button>
        </div>
      </div>

      {/* Template Selector */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Template
          </label>
          <span className="text-xs text-slate-500">
            {currentTemplate?.name || 'Classic Professional'}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {letterTemplates.map((template) => {
            const isSelected = selectedTemplate === template.id
            return (
              <button
                key={template.id}
                type="button"
                onClick={() => onTemplateChange(template.id)}
                className={`h-10 rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-100'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                {template.name}
              </button>
            )
          })}
        </div>
      </section>

      {/* Applicant Information */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-5 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">
            <Mail size={14} />
          </div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Applicant Information
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Full Name
            </label>
            <input
              value={applicant.fullName}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  applicant: { ...applicant, fullName: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Email
            </label>
            <input
              value={applicant.email}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  applicant: { ...applicant, email: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Phone
            </label>
            <input
              value={applicant.phone}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  applicant: { ...applicant, phone: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="+1 234 567 8900"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Address
            </label>
            <input
              value={applicant.address}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  applicant: { ...applicant, address: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="123 Main Street"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              City and Country
            </label>
            <div className="flex gap-2">
              <input
                value={applicant.city}
                onChange={(e) =>
                  setLetter({
                    ...letter,
                    applicant: { ...applicant, city: e.target.value },
                  })
                }
                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="City"
              />
              <input
                value={applicant.country}
                onChange={(e) =>
                  setLetter({
                    ...letter,
                    applicant: { ...applicant, country: e.target.value },
                  })
                }
                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Country"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Recipient Information */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-5 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs">
            <Building2 size={14} />
          </div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Recipient Information
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Recipient Name
            </label>
            <input
              value={recipient.name}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  recipient: { ...recipient, name: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Hiring Manager"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Company
            </label>
            <input
              value={recipient.company}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  recipient: { ...recipient, company: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Company Name"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Company Address
            </label>
            <input
              value={recipient.address}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  recipient: { ...recipient, address: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Company Address"
            />
          </div>
        </div>
      </section>

      {/* Letter Details */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-5 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs">
            <FileText size={14} />
          </div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Letter Details
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Date
            </label>
            <input
              type="date"
              value={l.date}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, date: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Job Title
            </label>
            <input
              value={l.jobTitle}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, jobTitle: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Software Engineer"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Subject
            </label>
            <input
              value={l.subject}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, subject: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Application for ... Position"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Salutation
            </label>
            <input
              value={l.salutation}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, salutation: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Dear Hiring Manager,"
            />
          </div>
        </div>
      </section>

      {/* Body Paragraphs */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs">
              <Briefcase size={14} />
            </div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Body Paragraphs
            </h2>
          </div>
          <Button variant="outline" size="sm" onClick={addParagraph}>
            <Plus size={14} />
            Add Paragraph
          </Button>
        </div>
        <div className="space-y-3">
          {l.paragraphs.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-2 border rounded-lg p-3 bg-white"
            >
              <div className="flex items-center gap-1 text-slate-400 text-xs">
                <ArrowUp size={12} />
                <ArrowDown size={12} />
              </div>
              {editingParagraphId === p.id ? (
                <div className="flex-1">
                  <textarea
                    value={paragraphEditValue}
                    onChange={(e) => setParagraphEditValue(e.target.value)}
                    onBlur={saveParagraphEdit}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        saveParagraphEdit()
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-blue-500 bg-white text-sm text-slate-900 focus:outline-none"
                    rows={3}
                  />
                </div>
              ) : (
                <p className="flex-1 text-sm text-slate-700 leading-relaxed" onClick={() => startEditingParagraph(p.id, p.content)}>
                  {p.content || 'Enter paragraph content...'}
                </p>
              )}
              <button
                type="button"
                onClick={() =>
                  editingParagraphId === p.id
                    ? cancelParagraphEdit()
                    : moveParagraph(p.id, 'up')
                }
                className="p-1.5 text-slate-400 hover:text-slate-600 disabled:opacity-50 disabled:pointer-events-none"
                disabled={editingParagraphId !== null}
              >
                <ArrowUp size={14} />
              </button>
              <button
                type="button"
                onClick={() =>
                  editingParagraphId === p.id
                    ? cancelParagraphEdit()
                    : moveParagraph(p.id, 'down')
                }
                className="p-1.5 text-slate-400 hover:text-slate-600 disabled:opacity-50 disabled:pointer-events-none"
                disabled={editingParagraphId !== null}
              >
                <ArrowDown size={14} />
              </button>
              <button
                type="button"
                onClick={() => removeParagraph(p.id)}
                className="p-1.5 text-red-500 hover:bg-red-50 disabled:opacity-50 disabled:pointer-events-none"
                disabled={editingParagraphId !== null}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {l.paragraphs.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-sm">
              No paragraphs yet. Click "Add Paragraph" to start.
            </div>
          )}
        </div>
      </section>

      {/* Skills, Experience, Reason */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-5 rounded-full bg-amber-600 flex items-center justify-center text-white text-xs">
            <Briefcase size={14} />
          </div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Skills & Experience
          </h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Skills and Qualifications
            </label>
            <textarea
              value={l.skills}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, skills: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              rows={3}
              placeholder="List your key skills and qualifications..."
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Relevant Experience
            </label>
            <textarea
              value={l.experience}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, experience: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              rows={3}
              placeholder="Describe your relevant work experience..."
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Reason for Applying
            </label>
            <textarea
              value={l.reasonForApplying}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, reasonForApplying: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              rows={3}
              placeholder="Why are you applying for this position..."
            />
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-5 w-5 rounded-full bg-rose-600 flex items-center justify-center text-white text-xs">
            <FileText size={14} />
          </div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Closing
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Closing Paragraph
            </label>
            <textarea
              value={l.closingParagraph}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, closingParagraph: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              rows={3}
              placeholder="Thank you for your consideration..."
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Sign-off
            </label>
            <input
              value={l.signOff}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, signOff: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Sincerely,"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Signature Name
            </label>
            <input
              value={l.signatureName || applicant.fullName}
              onChange={(e) =>
                setLetter({
                  ...letter,
                  letter: { ...l, signatureName: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Your Name"
            />
          </div>
        </div>
      </section>

      {/* Saved Letters Management */}
      {savedLetters.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full bg-slate-600 flex items-center justify-center text-white text-xs">
                <Copy size={14} />
              </div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Saved Letters
              </h2>
            </div>
          </div>
          <div className="space-y-2">
            {savedLetters.map((saved) => (
              <div
                key={saved.id}
                className="flex items-center justify-between border rounded-lg p-3 bg-white hover:shadow-sm"
              >
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => loadSavedLetter(saved.id)}>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {saved.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {saved.updatedAt.slice(0, 10)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      const newName = prompt(
                        'Enter new name:',
                        saved.name
                      )
                      if (newName) {
                        renameSavedLetter(saved.id, newName)
                      }
                    }}
                    className="p-1 text-slate-400 hover:text-slate-600"
                    title="Rename"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      const newName = prompt(
                        'Enter duplicate name:',
                        `${saved.name} (Copy)`
                      )
                      if (newName) {
                        duplicateSavedLetter(saved.id, newName)
                      }
                    }}
                    className="p-1 text-slate-400 hover:text-slate-600"
                    title="Duplicate"
                  >
                    <Copy size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (
                        window.confirm(
                          'Delete this letter? This cannot be undone.'
                        )
                      ) {
                        deleteSavedLetter(saved.id)
                      }
                    }}
                    className="p-1 text-red-500 hover:bg-red-50"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CV Import Modal */}
      {showCVImportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="border-b border-slate-200 px-6 py-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Users size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Import CV Details
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    This will populate your name, email, phone,
                    address, skills and experience from your saved
                    CV. You can review and edit before saving.
                  </p>
                </div>
              </div>
            </div>
            <div className="px-6 py-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs">
                      <Mail size={12} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-700">
                        Name & Contact
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">
                        From CV personal info
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs">
                      <Briefcase size={12} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-700">
                        Skills & Experience
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase">
                        From CV skills and work history
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-wider">
                  Note: Letter body paragraphs are not generated
                  automatically — please write them yourself.
                </p>
              </div>
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 flex justify-end gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCVImportModal(false)}
              >
                Cancel
              </Button>
              <Button size="sm" onClick={handleUseCVDetails}>
                Import Details
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LetterEditor

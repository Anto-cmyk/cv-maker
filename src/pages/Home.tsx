import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import Button from '../components/Button'
import Navbar from '../components/Navbar'

function Home() {
  const navigate = useNavigate()

  const handleCreateResume = () => {
    navigate('/builder')
  }

  return (
    <div className="min-h-screen bg-white">

      {/* NAVBAR */}
      <Navbar onCreateResume={handleCreateResume} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950">

        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

          {/* HERO CONTENT */}
          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
              <ArrowRight size={15} className="text-blue-400" />
              Professional resumes, made simple
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Build a resume that gets you{' '}
              <span className="text-blue-400">noticed.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Create a clean, professional resume in minutes. Choose a
              template, enter your details, preview instantly, and download
              as a PDF.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={handleCreateResume}>
                Create My Resume
                <ArrowRight size={18} />
              </Button>
              <a
                href="#templates"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
              >
                Explore Templates
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                No account required
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                Free to create
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                Download as PDF
              </div>
            </div>

          </div>

          {/* HERO RESUME PREVIEW */}
          <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
            <div className="absolute -inset-6 rounded-[2rem] bg-blue-600/10 blur-2xl" />
            <div className="relative rotate-1 rounded-2xl border border-white/10 bg-white p-5 shadow-2xl">
              <div className="rounded-xl bg-white p-7 text-slate-900">
                <div className="border-b border-slate-200 pb-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="h-6 w-44 rounded bg-slate-900" />
                      <div className="mt-2 h-3 w-28 rounded bg-blue-500" />
                    </div>
                    <div className="h-12 w-12 rounded-full bg-slate-100" />
                  </div>
                  <div className="mt-4 flex gap-4">
                    <div className="h-2 w-24 rounded bg-slate-200" />
                    <div className="h-2 w-20 rounded bg-slate-200" />
                    <div className="h-2 w-28 rounded bg-slate-200" />
                  </div>
                </div>
                <div className="mt-6 space-y-6">
                  <div>
                    <div className="mb-3 h-3 w-24 rounded bg-slate-800" />
                    <div className="space-y-2">
                      <div className="h-2 w-full rounded bg-slate-100" />
                      <div className="h-2 w-11/12 rounded bg-slate-100" />
                      <div className="h-2 w-10/12 rounded bg-slate-100" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-3 h-3 w-32 rounded bg-slate-800" />
                    <div className="space-y-4">
                      <div>
                        <div className="h-2.5 w-36 rounded bg-slate-700" />
                        <div className="mt-2 h-2 w-24 rounded bg-blue-200" />
                        <div className="mt-2 space-y-1.5">
                          <div className="h-1.5 w-full rounded bg-slate-100" />
                          <div className="h-1.5 w-10/12 rounded bg-slate-100" />
                        </div>
                      </div>
                      <div>
                        <div className="h-2.5 w-40 rounded bg-slate-700" />
                        <div className="mt-2 h-2 w-20 rounded bg-blue-200" />
                        <div className="mt-2 h-1.5 w-11/12 rounded bg-slate-100" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="mb-3 h-3 w-20 rounded bg-slate-800" />
                    <div className="flex flex-wrap gap-2">
                      <div className="h-6 w-16 rounded bg-slate-100" />
                      <div className="h-6 w-20 rounded bg-slate-100" />
                      <div className="h-6 w-14 rounded bg-slate-100" />
                      <div className="h-6 w-16 rounded bg-slate-100" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-blue-600 px-8 py-14 text-center shadow-2xl shadow-blue-600/20 sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to build your resume?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
            Create a professional resume in minutes and take the next step
            toward your career.
          </p>
          <div className="mt-8">
            <Button size="lg" variant="secondary" onClick={handleCreateResume}>
              Start Building
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-6 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            </div>
            <span className="font-bold text-slate-900">
              Resume<span className="text-blue-600">Builder</span>
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Build better. Apply with confidence.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default Home

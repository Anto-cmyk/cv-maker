import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { LetterProvider } from './context/LetterContext'
import { ResumeProvider } from './context/ResumeContext'

import Home from './pages/Home'
import Templates from './pages/Templates'
import Builder from './pages/Builder'
import Preview from './pages/Preview'
import LetterBuilder from './pages/LetterBuilder'
import LetterPreviewPage from './pages/LetterPreview'

function App() {
  return (
    <BrowserRouter>
      <ResumeProvider>
        <LetterProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/letter-builder" element={<LetterBuilder />} />
            <Route path="/letter-preview" element={<LetterPreviewPage />} />
          </Routes>
        </LetterProvider>
      </ResumeProvider>
    </BrowserRouter>
  )
}

export default App

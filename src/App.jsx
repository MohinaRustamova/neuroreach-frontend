import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Alzheimer from './pages/Alzheimer'
import ASD from './pages/ASD'
import Assistive from './pages/Assistive'

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Navbar />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/alzheimer" element={<Alzheimer />} />
            <Route path="/asd" element={<ASD />} />
            <Route path="/assistive" element={<Assistive />} />
          </Routes>
        </main>
      </BrowserRouter>
    </LanguageProvider>
  )
}

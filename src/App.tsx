import React, { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { OffCanvasMenu } from './components/OffCanvasMenu'
import { ThemeToggle } from './components/ThemeToggle'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { BlogPage } from './pages/BlogPage'
import { ContactPage } from './pages/ContactPage'
import { InquiryPopupModal } from './components/inquiries/InquiryPopupModal'
import { InquiriesModal } from './components/inquiries/InquiriesModal'

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home')
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false)
  const [isDark, setIsDark] = useState<boolean>(false)
  const [isInquiryPopupOpen, setIsInquiryPopupOpen] = useState<boolean>(false)
  const [isInquiriesViewerOpen, setIsInquiriesViewerOpen] = useState<boolean>(false)

  // 10-second automatic popup inquiry form after visiting the website
  useEffect(() => {
    // Check if visitor has already dismissed or completed the inquiry popup during this session
    const hasDismissed = sessionStorage.getItem('bytebly_inquiry_popup_dismissed')
    if (hasDismissed === 'true') {
      return
    }

    const timer = setTimeout(() => {
      const currentlyDismissed = sessionStorage.getItem('bytebly_inquiry_popup_dismissed')
      if (currentlyDismissed !== 'true') {
        setIsInquiryPopupOpen(true)
      }
    }, 10000) // 10 seconds of visiting website

    return () => clearTimeout(timer)
  }, [])

  // Global listeners for opening inquiry popup or admin inquiries viewer
  useEffect(() => {
    const handleOpenInquiry = () => setIsInquiryPopupOpen(true)
    const handleOpenViewer = () => setIsInquiriesViewerOpen(true)

    window.addEventListener('bytebly:open-inquiry', handleOpenInquiry)
    window.addEventListener('bytebly:open-inquiries-viewer', handleOpenViewer)

    // Admin shortcut: Ctrl + Shift + I to view saved inquiries table
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
        e.preventDefault()
        setIsInquiriesViewerOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('bytebly:open-inquiry', handleOpenInquiry)
      window.removeEventListener('bytebly:open-inquiries-viewer', handleOpenViewer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleCloseInquiryPopup = () => {
    setIsInquiryPopupOpen(false)
    sessionStorage.setItem('bytebly_inquiry_popup_dismissed', 'true')
  }

  // Handle dark mode toggle
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    const setFavicon = (window as unknown as { __setAppFaviconTheme?: (dark: boolean) => void }).__setAppFaviconTheme
    if (typeof setFavicon === 'function') {
      setFavicon(isDark)
    }
  }, [isDark])

  const [selectedProjectTitle, setSelectedProjectTitle] = useState<string | null>(null)
  const [selectedBlogCategory, setSelectedBlogCategory] = useState<string | null>(null)

  const handleNavigate = (page: string, extraParam?: string) => {
    setCurrentPage(page)
    if (page === 'projects') {
      setSelectedProjectTitle(extraParam || null)
    } else {
      setSelectedProjectTitle(null)
    }

    if (page === 'blog') {
      setSelectedBlogCategory(extraParam || null)
    } else {
      setSelectedBlogCategory(null)
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0E0F11] text-[#04000B] dark:text-white transition-colors duration-300 flex flex-col justify-between selection:bg-[#C9F31D] selection:text-[#04000B]">
      <div>
        {/* Header - includes Get in touch button */}
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenDrawer={() => setIsDrawerOpen(true)}
          variant="with-button"
        />

        {/* Page Content */}
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'projects' && (
          <ProjectsPage
            initialProjectTitle={selectedProjectTitle}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'blog' && (
          <BlogPage
            initialCategory={selectedBlogCategory}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
      </div>

      {/* Shared Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenInquiryPopup={() => setIsInquiryPopupOpen(true)}
        onOpenInquiriesViewer={() => setIsInquiriesViewerOpen(true)}
      />

      {/* Off-canvas Navigation Drawer */}
      <OffCanvasMenu
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Floating Theme Switcher Pill */}
      <ThemeToggle
        isDark={isDark}
        onToggle={() => setIsDark(!isDark)}
      />

      {/* 10-Second Timed Inquiry Popup Modal for Website Visitors */}
      <InquiryPopupModal
        isOpen={isInquiryPopupOpen}
        onClose={handleCloseInquiryPopup}
      />

      {/* Admin Inquiries & Google Sheet Manager Modal */}
      <InquiriesModal
        isOpen={isInquiriesViewerOpen}
        onClose={() => setIsInquiriesViewerOpen(false)}
      />
    </div>
  )
}

export default App

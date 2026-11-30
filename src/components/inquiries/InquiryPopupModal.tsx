import React, { useState, useEffect } from 'react'

export interface InquiryPopupModalProps {
  isOpen: boolean
  onClose: () => void
}

const SERVICES_LIST = [
  'Web Development',
  'Mobile App',
  'UI/UX Design',
  'E-Commerce',
  'Custom Software',
  'SEO & Growth',
]

export const InquiryPopupModal: React.FC<InquiryPopupModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Web Development',
    project: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Lock body scroll and listen for Escape key
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          handleDismiss()
        }
      }
      window.addEventListener('keydown', handleKeyDown)

      return () => {
        document.body.style.overflow = originalOverflow
        window.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleDismiss = () => {
    onClose()
  }

  const buildWhatsAppUrl = (data = formData) => {
    const lines = [
      '👋 Hello Bytebly Team,',
      '',
      'I would like to inquire about a project:',
      `• *Name:* ${data.name || 'Not provided'}`,
      `• *Email:* ${data.email || 'Not provided'}`,
      `• *Phone:* ${data.phone || 'Not provided'}`,
      `• *Service:* ${data.service || 'Web Development'}`,
      `• *Project Details:* ${data.project || 'I would like to discuss a new digital solution.'}`,
    ]
    return `https://wa.me/917567551327?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.project.trim()
    ) {
      return
    }

    setIsSubmitting(true)

    const submission = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      project: `[${formData.service}] ${formData.project.trim()}`,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }

    // 1. Store locally in localStorage (unified with InquiriesModal)
    try {
      const existing = JSON.parse(localStorage.getItem('bytebly_inquiries') || '[]')
      existing.unshift(submission)
      localStorage.setItem('bytebly_inquiries', JSON.stringify(existing))
    } catch (err) {
      console.warn('LocalStorage save failed:', err)
    }

    // 2. Dispatch to email endpoint (Web3Forms API)
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '29de6979-d510-47b8-80e3-e88383a152fb',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: submission.project,
          subject: `⚡ Popup Inquiry [${formData.service}] from ${formData.name}`,
          from_name: 'Bytebly Website Popup Inquiry',
        }),
      })
    } catch (err) {
      console.warn('Email dispatch failed:', err)
    }

    // 3. Dispatch to Google Sheets if configured
    const googleSheetUrl =
      import.meta.env.VITE_GOOGLE_SHEETS_URL ||
      localStorage.getItem('bytebly_gsheet_webhook')
    if (googleSheetUrl) {
      try {
        const sheetParams = new URLSearchParams()
        sheetParams.append('Timestamp', submission.timestamp)
        sheetParams.append('Name', submission.name)
        sheetParams.append('Email', submission.email)
        sheetParams.append('Phone', submission.phone)
        sheetParams.append('Project', submission.project)

        await fetch(googleSheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: sheetParams.toString(),
        })
      } catch (err) {
        console.warn('Google Sheets dispatch failed:', err)
      }
    }

    setIsSubmitting(false)
    setSubmitted(true)
    sessionStorage.setItem('bytebly_inquiry_popup_dismissed', 'true')
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      {/* Clickable Backdrop */}
      <div
        className="fixed inset-0 -z-10"
        onClick={handleDismiss}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-[620px] bg-white dark:bg-[#15161A] rounded-[24px] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.45)] dark:shadow-[0_25px_70px_-15px_rgba(201,243,29,0.12)] border border-black/10 dark:border-white/10 overflow-hidden font-barlow my-auto">
        
        {/* Top Gradient Accent Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#ADD40C] via-[#C9F31D] to-[#25D366]" />

        {/* Modal Header */}
        <div className="pt-6 sm:pt-7 px-6 sm:px-8 pb-3 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 py-1 px-3.5 rounded-full bg-[#C9F31D]/20 text-[#04000B] dark:text-[#C9F31D] border border-[#C9F31D]/40 text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-[#C9F31D] animate-ping" />
              <span>Free Consultation</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#04000B] dark:text-white tracking-tight">
              Let's Build Something Great!
            </h3>
            <p className="text-sm sm:text-[15px] text-[#666666] dark:text-gray-300 mt-1 leading-snug">
              Share your project vision with Bytebly. Get a free estimate & expert technical roadmap within 24 hours.
            </p>
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close inquiry popup"
            className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-[#C9F31D] hover:text-[#04000B] text-gray-700 dark:text-white flex items-center justify-center font-bold text-base transition-all shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-6 sm:px-8 pb-7 pt-2">
          {submitted ? (
            /* Success State */
            <div className="py-8 text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#C9F31D] text-[#04000B] flex items-center justify-center text-3xl font-extrabold shadow-lg">
                ✓
              </div>

              <div>
                <h4 className="text-2xl font-bold text-[#04000B] dark:text-white">
                  Thank You, {formData.name || 'there'}!
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md mx-auto mt-2 leading-relaxed">
                  Your inquiry has been received and routed to our technical team in Ahmedabad. We will get in touch shortly via email or phone.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(formData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#20ba5a] transition-all shadow-md transform hover:scale-[1.02]"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>Chat on WhatsApp Directly</span>
                </a>

                <button
                  type="button"
                  onClick={handleDismiss}
                  className="w-full sm:w-auto py-3.5 px-6 rounded-xl border border-gray-300 dark:border-gray-700 font-semibold text-sm text-[#04000B] dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            /* The Inquiry Form */
            <form onSubmit={handleSubmit} className="space-y-4 pt-1">
              {/* Service Selection Chips */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                  I'm interested in:
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICES_LIST.map((srv) => {
                    const isSelected = formData.service === srv
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => setFormData({ ...formData, service: srv })}
                        className={`text-xs py-1.5 px-3 rounded-lg font-semibold transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#C9F31D] text-[#04000B] border-[#C9F31D] shadow-sm'
                            : 'bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-[#C9F31D]'
                        }`}
                      >
                        {srv}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-[#1B1C22] text-[#04000B] dark:text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#C9F31D] focus:ring-1 focus:ring-[#C9F31D] transition-colors"
                />
              </div>

              {/* Email & Phone in 2 columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-[#1B1C22] text-[#04000B] dark:text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#C9F31D] focus:ring-1 focus:ring-[#C9F31D] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 75675 51327"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-[#1B1C22] text-[#04000B] dark:text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#C9F31D] focus:ring-1 focus:ring-[#C9F31D] transition-colors"
                  />
                </div>
              </div>

              {/* Project Requirements / Message */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Project Details or Requirements <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us briefly about your goals, features, or timeline..."
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-[#1B1C22] text-[#04000B] dark:text-white text-sm placeholder-gray-400 focus:outline-none focus:border-[#C9F31D] focus:ring-1 focus:ring-[#C9F31D] transition-colors resize-none"
                />
              </div>

              {/* Actions & Buttons */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#C9F31D] text-[#04000B] font-bold text-base hover:bg-[#ADD40C] transition-all transform active:scale-[0.99] shadow-md flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin inline-block w-4 h-4 border-2 border-[#04000B] border-t-transparent rounded-full" />
                      <span>Sending Your Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>⚡</span>
                      <span>Send Inquiry & Get Free Proposal</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between text-xs pt-1 px-1">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#25D366] hover:underline font-semibold"
                  >
                    <span>💬</span>
                    <span>Or chat on WhatsApp now</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 underline cursor-pointer"
                  >
                    Maybe later
                  </button>
                </div>
              </div>

              <div className="pt-2 text-center">
                <p className="text-[11px] text-gray-400 dark:text-gray-500">
                  🔒 We respect your privacy. No spam. You will only receive a response regarding your inquiry.
                </p>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  )
}

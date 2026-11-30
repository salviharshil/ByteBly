import React, { useState, useEffect } from 'react'
import { ScrollRevealBox } from '../common/ScrollRevealTitle'
import { ArrowRight } from 'lucide-react'
import sanderiHeroImage from '../../assets/sanderi-hero.png'
import gajanandHeroImage from '../../assets/gajanand-hero.png'

interface RecentWorkSectionProps {
  onSeeDetails?: (projectTitle: string) => void
}

export const RecentWorkSection: React.FC<RecentWorkSectionProps> = ({ onSeeDetails }) => {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const slides = [
    {
      date: 'September 2026',
      title: 'Sanderi Exporters',
      image: sanderiHeroImage,
      category: 'Web Platform & Export Desk',
      website: 'https://sanderiexporters.com/',
    },
    {
      date: 'October 2026',
      title: 'Gajanand Packaging Solutions',
      image: gajanandHeroImage,
      category: 'Industrial Machinery & Packaging',
      website: 'https://www.gajanandpakagingsolution.com/',
    },
  ]

  // Automatic slider interval with pause on hover
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 4500)

    return () => clearInterval(timer)
  }, [isPaused, slides.length])

  const current = slides[activeSlide]

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden bg-white dark:bg-[#0E0F11] transition-colors duration-300">
      {/* Blurred lime accent glow in bottom-left */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#C9F31D]/20 dark:bg-[#C9F31D]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 relative z-10 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Recent Work Info */}
          <div className="lg:col-span-5 xl:col-span-5 lg:pr-6 xl:pr-10">
            {/* Pill badge */}
            <ScrollRevealBox delay={50} yOffset={20}>
              <div className="inline-block mb-6 sm:mb-8 py-2 px-6 rounded-full border border-black/15 dark:border-white/20 bg-transparent">
                <span className="text-[13px] sm:text-[14px] leading-none uppercase font-barlow font-bold tracking-wider text-[#04000B] dark:text-white">
                  RECENT WORK
                </span>
              </div>
            </ScrollRevealBox>

            {/* Mobile View (< lg): Quote heading on upper side of description */}
            <div className="lg:hidden">
              <ScrollRevealBox delay={100} yOffset={20}>
                <h3 className="text-[22px] sm:text-[25px] leading-[130%] font-barlow font-medium text-[#04000B] dark:text-white max-w-xs mb-6">
                  Experience the perfect blend of creativity and functionality
                </h3>
              </ScrollRevealBox>

              <div className="border-t border-black/10 dark:border-white/10 my-6 max-w-sm" />

              <ScrollRevealBox delay={150} yOffset={20}>
                <p className="text-[14px] sm:text-[15px] leading-[175%] font-barlow text-[#666666] dark:text-gray-400 mb-8 max-w-sm">
                  Explore our latest creative triumphs, strategic brand transformations, and high-impact digital experiences engineered for ambitious global brands.
                </p>
              </ScrollRevealBox>
            </div>

            {/* Desktop View (lg+) */}
            <div className="hidden lg:block">
              <ScrollRevealBox delay={100} yOffset={20}>
                <p className="text-[14px] sm:text-[15px] leading-[175%] font-barlow text-[#666666] dark:text-gray-400 mb-8 max-w-sm">
                  Explore our latest creative triumphs, strategic brand transformations, and high-impact digital experiences engineered for ambitious global brands.
                </p>
              </ScrollRevealBox>

              <div className="border-t border-black/10 dark:border-white/10 my-7 sm:my-8 max-w-sm" />

              <ScrollRevealBox delay={150} yOffset={20}>
                <h3 className="text-[22px] sm:text-[25px] lg:text-[27px] leading-[130%] font-barlow font-medium text-[#04000B] dark:text-white max-w-xs">
                  Experience the perfect blend of creativity and functionality
                </h3>
              </ScrollRevealBox>
            </div>
          </div>

          {/* Right Area: Clean Featured Work Card Showcase with Automatic Sliding */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-7 xl:col-span-7 relative"
          >
            <ScrollRevealBox delay={150} yOffset={25}>
              {/* Outer Slider Viewport with smooth horizontal sliding track */}
              <div className="overflow-hidden p-2 -m-2 max-w-[596px] lg:ml-auto">
                <div
                  className="flex transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                >
                  {slides.map((project, idx) => (
                    <div key={idx} className="w-full shrink-0">
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => onSeeDetails?.(project.title)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            onSeeDetails?.(project.title)
                          }
                        }}
                        className="group p-5 sm:p-8 lg:p-10 rounded-[28px] sm:rounded-[32px] bg-white dark:bg-[#1A1A1A] shadow-[0px_15px_60px_-10px_rgba(109,117,143,0.30)] dark:shadow-[0px_15px_60px_-10px_rgba(0,0,0,0.5)] border-2 border-white dark:border-white/5 hover:border-black/10 dark:hover:border-white/20 transition-all duration-300 hover:shadow-2xl overflow-hidden cursor-pointer select-none"
                      >
                        {/* Project Cover Image Box */}
                        <div className="rounded-[18px] sm:rounded-[20px] overflow-hidden aspect-[16/10] shadow-md bg-[#F4F5F1] dark:bg-[#16171B] mb-6 sm:mb-7 group/img">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>

                        {/* Content Below Image */}
                        <div>
                          {/* Date with underline */}
                          <div className="inline-block mb-3 pb-1 border-b-2 border-[#04000B] dark:border-white">
                            <span className="text-[13px] sm:text-[15px] uppercase font-barlow font-bold text-[#04000B] dark:text-white tracking-wider">
                              {project.date}
                            </span>
                          </div>

                          {/* Project Title */}
                          <h3 className="text-2xl sm:text-3xl lg:text-[34px] leading-[115%] font-barlow font-bold text-[#04000B] dark:text-white mb-6 sm:mb-8 tracking-tight group-hover:text-[#88A60A] dark:group-hover:text-[#C9F31D] transition-colors">
                            {project.title}
                          </h3>

                          {/* Actions: SEE DETAILS & Live Website */}
                          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                            <div className="inline-flex items-center gap-3.5 group/btn">
                              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0E0F11] dark:bg-white text-white dark:text-[#0E0F11] flex items-center justify-center font-bold shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-[#C9F31D] group-hover:text-[#04000B] dark:group-hover:bg-[#C9F31D] shrink-0">
                                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 stroke-[2.5]" />
                              </div>
                              <span className="text-[13px] sm:text-[14px] uppercase font-barlow font-extrabold tracking-wider text-[#04000B] dark:text-white group-hover:text-[#88A60A] dark:group-hover:text-[#C9F31D] transition-colors">
                                SEE DETAILS
                              </span>
                            </div>

                            {project.website && (
                              <a
                                href={project.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 py-1.5 px-3.5 rounded-full border border-gray-300 dark:border-white/20 text-xs font-barlow font-semibold text-[#04000B] dark:text-gray-200 hover:border-[#04000B] dark:hover:border-[#C9F31D] hover:bg-[#04000B] hover:text-white dark:hover:bg-[#C9F31D] dark:hover:text-[#04000B] transition-all duration-200 shadow-xs"
                              >
                                <span>Live Website</span>
                                <span className="text-xs">↗</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Navigation Controls */}
              <div className="flex items-center justify-between sm:justify-end gap-3 mt-5 max-w-[580px] lg:ml-auto pr-3">
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                  aria-label="Previous project"
                  className="w-8 h-8 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center text-xs text-[#04000B] dark:text-white hover:bg-[#C9F31D] hover:text-[#04000B] hover:border-[#C9F31D] transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  ←
                </button>

                <div className="flex items-center gap-2">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        activeSlide === idx
                          ? 'w-8 bg-[#C9F31D]'
                          : 'w-2 bg-gray-300 dark:bg-white/20 hover:bg-gray-400 dark:hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                  aria-label="Next project"
                  className="w-8 h-8 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center text-xs text-[#04000B] dark:text-white hover:bg-[#C9F31D] hover:text-[#04000B] hover:border-[#C9F31D] transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  →
                </button>
              </div>
            </ScrollRevealBox>
          </div>

        </div>
      </div>
    </section>
  )
}


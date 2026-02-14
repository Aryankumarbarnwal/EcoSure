"use client"

import { useEffect, useState } from "react"
import { ChevronDown, Globe } from "lucide-react"

const LanguageSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [pendingLang, setPendingLang] = useState(null)

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "hi", name: "Hindi", flag: "🇮🇳" },
    { code: "fr", name: "French", flag: "🇫🇷" },
    { code: "ar", name: "Arabic", flag: "🇸🇦" },
    { code: "ta", name: "Tamil", flag: "🇮🇳" },
    { code: "es", name: "Spanish", flag: "🇪🇸" }
  ]

  useEffect(() => {
    if (!pendingLang) return

    const domain = window.location.hostname

    if (pendingLang.code === "en") {
      document.cookie = `googtrans=/en/en; path=/; domain=${domain}`
    } else {
      document.cookie = `googtrans=/en/${pendingLang.code}; path=/; domain=${domain}`
    }

    window.location.reload()
  }, [pendingLang])

  return (
    <div className="language-switcher fixed right-8 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-lg"
      >
        <Globe size={18} />
        <span>Language</span>
        <ChevronDown size={16} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 bg-white shadow-xl rounded-lg w-56">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setPendingLang(lang)
                setIsOpen(false)
              }}
              className="w-full text-left px-4 py-3 hover:bg-gray-100 flex items-center gap-3"
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSwitcher

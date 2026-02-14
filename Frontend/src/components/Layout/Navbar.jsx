"use client"

import { useEffect, useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import LanguageSwitcher from "./LanguageSwitcher"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Google Translate init
  useEffect(() => {
    if (window.googleTranslateElementInit) return

    window.googleTranslateElementInit = () => {
      if (window.google?.translate) {
        new window.google.translate.TranslateElement(
          { pageLanguage: "en", autoDisplay: false },
          "google_translate_element"
        )
      }
    }

    const script = document.createElement("script")
    script.src =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    script.async = true
    document.body.appendChild(script)
  }, [])

  useEffect(() => {
    const killTranslateBar = () => {
      const frame = document.querySelector(".goog-te-banner-frame")
      if (frame) frame.remove()
      document.body.style.top = "0px"
    }
    killTranslateBar()
    const i = setInterval(killTranslateBar, 100)
    return () => clearInterval(i)
  }, [])

  const navItems = [
    { title: "How It Works", path: "/how-it-works" },
    { title: "Standards", path: "/standards" },
    { title: "Accreditations", path: "/accreditations" },
    { title: "Policies", path: "/policies-and-procedures" },
    { title: "Careers", path: "/careers" },
    { title: "Training", path: "/training" },
    {
      title: "About",
      dropdown: [
        { title: "Management Services", path: "/mss" },
        { title: "Sustainability", path: "/sustainability-services" },
        { title: "CSR", path: "/corporate-social-responsibility" },
        { title: "About Us", path: "/about" },
        { title: "Conflict of Interest", path: "/about#conflict-interest" },
        { title: "Fees", path: "/fees" }
      ]
    },
    { title: "Clients", path: "/list-of-clients" },
    { title: "Projects", path: "/npop-project-list" },
    { title: "Contact", path: "/contact" }
  ]

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-lg shadow-md"
            : "bg-white border-b"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Text Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-green-600 text-white flex items-center justify-center font-bold">
              E
            </div>
            <span className="text-xl font-semibold tracking-wide text-gray-800">
              Eco<span className="text-green-600">Sure</span>
            </span>
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => {
              setIsOpen(!isOpen)
              setDropdownOpen(null)
            }}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* Desktop Menu */}
          <ul className="hidden md:flex ml-auto items-center gap-6 text-sm font-medium">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="relative group"
                onMouseEnter={() => item.dropdown && setDropdownOpen(index)}
                onMouseLeave={() => setDropdownOpen(null)}
              >
                <a
                  href={item.path || "#"}
                  className="flex items-center gap-1 text-gray-700 hover:text-green-700 transition"
                >
                  {item.title}
                  {item.dropdown && <ChevronDown size={14} className="opacity-70" />}
                </a>

                {/* underline */}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-green-600 group-hover:w-full transition-all duration-300" />

                {/* Dropdown */}
                {item.dropdown && dropdownOpen === index && (
                  <ul className="absolute top-full left-0 mt-3 w-56 rounded-lg bg-white border shadow-lg py-1">
                    {item.dropdown.map((d, i) => (
                      <li key={i}>
                        <a
                          href={d.path}
                          className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-700 transition"
                        >
                          {d.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <ul className="px-4 py-4 space-y-2">
              {navItems.map((item, index) => (
                <li key={index}>
                  <button
                    className="w-full flex justify-between items-center py-3 font-medium text-gray-700"
                    onClick={() =>
                      setDropdownOpen(dropdownOpen === index ? null : index)
                    }
                  >
                    {item.title}
                    {item.dropdown && <ChevronDown size={16} />}
                  </button>

                  {item.dropdown && dropdownOpen === index && (
                    <ul className="pl-4 space-y-1">
                      {item.dropdown.map((d, i) => (
                        <li key={i}>
                          <a
                            href={d.path}
                            className="block py-2 text-sm text-gray-600 hover:text-green-600"
                            onClick={() => setIsOpen(false)}
                          >
                            {d.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div id="google_translate_element" className="hidden" />
        <LanguageSwitcher />
      </nav>
    </>
  )
}

export default Navbar

"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import NavLinks, { type NavLink } from "../components/NavLinks"

const navLinks: NavLink[] = [
  { title: "Home", path: "/" },
  { title: "About", path: "/about" },
  { title: "Contact", path: "/contact" },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // the mobile menu is styled from classes on <html> and <body>
  useEffect(() => {
    document.documentElement.classList.toggle("no-scroll", menuOpen)
    document.body.classList.toggle("nav-mobile-show", menuOpen)
  }, [menuOpen])

  // close the mobile menu when the window gets wide enough for the desktop nav
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 640) closeMenu()
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [closeMenu])

  return (
    <>
      <div
        id="nav-mobile"
        className="nav-mobile fixed right-0 top-0 hidden h-full bg-primary p-5"
      >
        <NavLinks navLinks={navLinks} onNavigate={closeMenu} />
      </div>

      <header className="fixed z-50 h-18 w-full border-b-2 border-secondary bg-light px-4">
        <div className="flex h-full items-center justify-between">
          <div>
            <Link href="/">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export can't optimise images */}
              <img
                src="/fangshi_logo.png"
                alt="FangShi logo header"
                className="h-12 max-w-none"
              />
            </Link>
          </div>
          <div className="flex items-center">
            <nav className="nav-desktop max-sm:hidden">
              <NavLinks navLinks={navLinks} />
            </nav>
            <button
              className={`hamburger hamburger--collapse-r sm:hidden ${menuOpen ? "is-active" : ""}`}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="nav-mobile"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="hamburger-box">
                <span className="hamburger-inner"></span>
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

import Link from "next/link"
import { usePathname } from "next/navigation"

export type NavLink = { title: string; path: string }

type Props = { navLinks: NavLink[]; onNavigate?: () => void }

export default function NavLinks({ navLinks, onNavigate }: Props) {
  const pathname = usePathname()

  return (
    <>
      {navLinks.map((link) => (
        <Link
          href={link.path}
          key={link.title}
          className={pathname === link.path ? "nav-active" : ""}
          aria-current={pathname === link.path ? "page" : undefined}
          onClick={onNavigate}
        >
          {link.title}
        </Link>
      ))}
    </>
  )
}

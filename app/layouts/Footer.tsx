import CurrentYear from "../components/CurrentYear"

export default function Footer() {
  return (
    <footer className="bg-light px-4 py-2">
      <div className="sm:flex sm:flex-row-reverse sm:items-center sm:justify-between">
        <div className="max-sm:pb-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export can't optimise images */}
          <img
            src="/fangshi_icon.png"
            alt="FangShi logo footer"
            className="mx-auto h-7 max-w-none"
          />
        </div>
        <div className="whitespace-nowrap text-center text-xs">
          &copy; Copyright <CurrentYear />. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

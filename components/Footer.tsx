export default function Footer() {
  return (
    <footer id="footer" className="border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-8 text-white/80">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="mb-4 md:mb-0">
            <div className="text-white font-semibold">Youtori Media</div>
            <div className="text-sm mt-2">Contact: contact@youtorimedia.com</div>
          </div>

          <div className="flex items-center space-x-4">
            <a href="#" className="text-white/80 hover:text-white">Twitter</a>
            <a href="#" className="text-white/80 hover:text-white">Instagram</a>
            <a href="#" className="text-white/80 hover:text-white">LinkedIn</a>
          </div>
        </div>

        <div className="mt-6 text-sm text-white/60">© {new Date().getFullYear()} Youtori Media — All rights reserved.</div>
      </div>
    </footer>
  )
}

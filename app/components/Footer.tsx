export function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 mt-16">
      <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} Lukas Sandborgh</p>
        <div className="flex gap-5">
          <a
            href="https://github.com/LSandborgh"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/lukas-sandborgh"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

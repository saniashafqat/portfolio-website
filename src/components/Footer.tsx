export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 px-6 text-sm">
        
        <p>© 2026 Sania Shafqat. All rights reserved.</p>

        <div className="flex gap-5">
          <a href="https://wa.me/03163949678" target="_blank" className="hover:text-white">WhatsApp</a>
          <a href="https://web.facebook.com/profile.php?id=61580537311415&_rdc=1&_rdr#" target="_blank" className="hover:text-white">Facebook</a>
          <a href="https://github.com/saniashafqat" target="_blank" className="hover:text-white">GitHub</a>
          <a href="https://vercel.com/saniashafqat" target="_blank" className="hover:text-white">Vercel</a>
        </div>

      </div>
    </footer>
  );
}

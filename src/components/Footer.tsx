export default function Footer() {
  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-white/10 pt-20 pb-10 px-6 md:px-12">
      <div className="container mx-auto flex flex-col items-center justify-center">
        <a href="#" className="text-3xl font-serif tracking-widest text-white mb-10 hover:opacity-80 transition-opacity">
          רפאל
        </a>
        
        <ul className="flex flex-wrap items-center justify-center gap-8 mb-16 text-sm tracking-widest uppercase text-white/50">
          <li>
            <a href="https://instagram.com" className="hover:text-white transition-colors">אינסטגרם</a>
          </li>
          <li>
            <a href="https://facebook.com" className="hover:text-white transition-colors">פייסבוק</a>
          </li>
          <li>
            <a href="#" className="hover:text-white transition-colors">פרטיות</a>
          </li>
        </ul>

        <div className="text-white/30 text-xs font-light tracking-wide text-center">
          &copy; {new Date().getFullYear()} רפאל — פיסול שיער. כל הזכויות שמורות. עיצוב ופיתוח.
        </div>
      </div>
    </footer>
  );
}

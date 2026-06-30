export default function Footer() {
  return (
    <footer
      className="h-7 flex items-center justify-between px-4 border-t border-[#1E2329] shrink-0"
      style={{ background: '#0B0E11' }}
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#3DDBB3' }} />
          <span className="text-[11px] text-[#6B7280]">Online</span>
        </div>
        <a href="#" className="text-[11px] text-[#6B7280] hover:text-[#9CA3AF] transition-colors duration-150">Docs</a>
        <a href="#" className="text-[11px] text-[#6B7280] hover:text-[#9CA3AF] transition-colors duration-150">Support</a>
      </div>
      <div className="flex items-center gap-4">
        <a href="#" className="text-[11px] text-[#6B7280] hover:text-[#9CA3AF] transition-colors duration-150">Terms</a>
        <a href="#" className="text-[11px] text-[#6B7280] hover:text-[#9CA3AF] transition-colors duration-150">Privacy Policy</a>
      </div>
    </footer>
  );
}

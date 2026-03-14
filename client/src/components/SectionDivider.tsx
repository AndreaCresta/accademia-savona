/*
 * SectionDivider — L'Accademia di Savona
 * Design: Linea oro sottile con ornamento centrale (◆)
 */
export default function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <div
        className="flex-1 max-w-[120px] h-px"
        style={{ background: 'linear-gradient(to right, transparent, #C9A065)' }}
      />
      <span className="text-[#C9A065] text-xs">◆</span>
      <div
        className="flex-1 max-w-[120px] h-px"
        style={{ background: 'linear-gradient(to left, transparent, #C9A065)' }}
      />
    </div>
  );
}

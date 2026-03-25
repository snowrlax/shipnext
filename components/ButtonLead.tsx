export default function ButtonLead({ className }: { className?: string }) {
  return (
    <button className={`btn btn-primary btn-wide rounded-xl px-6 py-3 shadow-sm transition-all duration-300 ease-in-out hover:scale-[1.02] active:scale-[0.98] ${className}`}>
      Get Started
    </button>
  );
}

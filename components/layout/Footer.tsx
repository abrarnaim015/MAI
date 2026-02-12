export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-3xl px-4 py-6 text-xs text-slate-500 sm:px-6">
        <p>&copy; {new Date().getFullYear()} MAI. All rights reserved.</p>
      </div>
    </footer>
  );
}


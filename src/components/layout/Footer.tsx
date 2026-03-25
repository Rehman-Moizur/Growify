import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-green-50/50 border-t border-green-100 py-12 mt-20 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-green-800 font-bold mb-4">WheatGuard AI</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Advanced computer vision system for early detection of wheat plant diseases.
              Helping farmers protect yields and reduce crop loss.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/" className="hover:text-green-600 transition-colors">Home</Link></li>
              <li><Link href="/detect" className="hover:text-green-600 transition-colors">Analyzer</Link></li>
              <li><Link href="/research" className="hover:text-green-600 transition-colors">Research</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-green-600 transition-colors">User Guide</Link></li>
              <li><Link href="#" className="hover:text-green-600 transition-colors">API Docs</Link></li>
              <li><Link href="#" className="hover:text-green-600 transition-colors">GitHub Repo</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Project Supervisor: Dr. X</li>
              <li>Student: Muhammad Moiz</li>
              <li>Status: Testing Phase (Mar 2026)</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-green-200 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} WheatGuard AI. Final Year Project.
        </div>
      </div>
    </footer>
  );
}

export default function DashboardHeader() {
    return (
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold text-gray-900">smart tourist</h1>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                  HOME
                </a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                  LIVE DASHBOARD
                </a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                  APP SIMULATOR
                </a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                  ABOUT
                </a>
              </nav>
            </div>
            <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </header>
    )
  }
  
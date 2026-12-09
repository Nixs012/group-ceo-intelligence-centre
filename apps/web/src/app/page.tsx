import ApiConnectivity from './api-connectivity'

export const metadata = {
  title: 'Group CEO Intelligence Centre',
  description: 'Multi-company business management and intelligence platform',
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="flex items-center justify-between py-4 px-6 border-b border-gray-800">
        <div className="text-2xl font-bold text-teal-400">
          GCIC Intelligence Centre
        </div>
        <div className="flex items-center gap-4">
          {/* Notification bell */}
          <button
            aria-label="Notifications"
            className="relative p-2 hover:bg-gray-800 rounded"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-400"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M18 8A2 2 0 0 0 .805 4a2 2 0 0 0-1.395 1.19l-2.057 5.965a2 2 0 0 0 .6 2.363l5.168 1.05a2 2 0 0 0 1.805-.6L18 8Zm-5.45 3.337a.75.75 0 0 0-1.06 1.04l-.295.05L7.5 14.23a.75.75 0 0 0 .218 1.25l2.323 1.365a.75.75 0 0 0 .857-.23l3.094-4.95a.75.75 0 0 0-.526-1.25l-2.597-1.067a.75.75 0 0 0-.58-.07L14.06 9.687l-.567-3.088Zm-3.05-2.2l-2.167-.95a.75.75 0 0 0-.87.25l-.95 2.167a.75.75 0 0 0-.04.828l2.087 1.286a.75.75 0 0 0 .608-.56l1.194-2.318a.75.75 0 0 0-.36-1.01l-.837-.36a.75.75 0 0 0-.78-.18l-.837-.358Zm5.778 6.838a.75.75 0 0 0 1.06-1.04l.295-.05L12.5 15.77a.75.75 0 0 0-.218 1.25l-2.323 1.365a.75.75 0 0 0-.857.23l-3.094-4.95a.75.75 0 0 0.526-1.25l2.597-1.067a.75.75 0 0 0.58-.07L5.94 9.687l.567-3.088Z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              3
            </span>
          </button>
          {/* User avatar */}
          <div className="relative p-2 hover:bg-gray-800 rounded">
            <button aria-label="User menu" className="flex items-center gap-2">
              <img
                src="/placeholder-avatar.svg"
                alt="User"
                className="h-8 w-8 rounded-full object-cover"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-400 rotate-180"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9.06 13.83l-2.47 1.018L5.22 9.5c-.313-.312-.132-1.04.409-1.3l.818-.595 1.678.075c.546.025.767.317.62 1.054l-.371 1.805L10.77 16.07a.75.75 0 0 0 .698.428l1.859-.05c.561.013.788.253.723.873l-.529 1.787 1.625-1.076a.5.5 0 0 0-.15-.576l-1.859.05L9.06 13.83ZM12 6.25l2.105 1.355c.528.34.69 1.21.425 1.83l-.847.838.862 2.27a.5.5 0 0 1-.378.83l-2.09-.95a.5.5 0 0 1-.598-.47l-1.968-.595L12 6.25Zm0 4.3l1.86 1.095a.5.5 0 0 1-.15.576l-2.087.848a.5.5 0 0 1-.598-.47l-1.01-2.09-1.01.208a.5.5 0 0 1-.497-.178l-1.968.594L12 10.55Z" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <main className="py-8 px-6">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">
            Executive Dashboard
          </h1>
          <p className="text-gray-400">
            Consolidated overview of group performance
          </p>
          <ApiConnectivity />
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Company Overview Cards */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:shadow-lg hover:shadow-gray-800/20 transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Company 01</p>
                <p className="text-2xl font-bold">$2.4M Revenue</p>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-teal-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 19c.57 0 1.085-.22 1.464-.64l2.358-3.028A15.33 15.33 0 0 1 18 9.5 1.5 1.5 0 0 1 16.5 8hv1.5a1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5hv1.5a1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5v-1.5c0-2.083-1.737-3.8-3.8-3.8-1.057 0-1.863.128-2.532.382l-3.668 1.475-1.977-3.105a.5.5 0 0 0-.53-.19l-1.329.635a7.137 7.137 0 0 0 .7-2.311l1.681-3.028A5.416 5.416 0 0 1 2 5.25a.75.75 0 0 1 .375-.65L9 3.5a.75.75 0 0 1 .864.438l.697 3.118a.5.5 0 0 0 .428.29l1.528 2.167a.5.5 0 0 0 .374-.19l.678-3.105c.688-.465 1.42-1.083 1.997-1.55l2.358 3.028A15.33 15.33 0 0 1 9 19Zm-5.36-7.75A5.57 5.57 0 0 1 3.5 7.5c0 1.555.36 2.9.645 4.08l1.528 3.105a.5.5 0 0 1-.138.865l-3.051.624c-.438.09-1.13.15-1.95.128l-.655-3.088A5.51 5.51 0 0 1 1.45 7.5c0-2.16.835-3.68 1.875-4.41l1.528-3.105Z" />
              </svg>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 mt-4">
              <p className="text-sm text-gray-400">Growth: +12.5%</p>
            </div>
          </div>

          {/* Revenue Card */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:shadow-lg hover:shadow-gray-800/20 transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Revenue</p>
                <p className="text-3xl font-bold text-teal-400">$12.4M</p>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-teal-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 19c.57 0 1.085-.22 1.464-.64l2.358-3.028A15.33 15.33 0 0 1 18 9.5 1.5 1.5 0 0 1 16.5 8hv1.5a1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5hv1.5a1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5v-1.5c0-2.083-1.737-3.8-3.8-3.8-1.057 0-1.863.128-2.532.382l-3.668 1.475-1.977-3.105a.5.5 0 0 0-.53-.19l-1.329.635a7.137 7.137 0 0 0 .7-2.311l1.681-3.028A5.416 5.416 0 0 1 2 5.25a.75.75 0 0 1 .375-.65L9 3.5a.75.75 0 0 1 .864.438l.697 3.118a.5.5 0 0 0 .428.29l1.528 2.167a.5.5 0 0 0 .374-.19l.678-3.105c.688-.465 1.42-1.083 1.997-1.55l2.358 3.028A15.33 15.33 0 0 1 9 19Zm-5.36-7.75A5.57 5.57 0 0 1 3.5 7.5c0 1.555.36 2.9.645 4.08l1.528 3.105a.5.5 0 0 1-.138.865l-3.051.624c-.438.09-1.13.15-1.95.128l-.655-3.088A5.51 5.51 0 0 1 1.45 7.5c0-2.16.835-3.68 1.875-4.41l1.528-3.105Z" />
              </svg>
            </div>
          </div>

          {/* Profit Card */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:shadow-lg hover:shadow-gray-800/20 transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Profit</p>
                <p className="text-2xl font-bold text-green-400">$3.2M</p>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-green-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 19c.57 0 1.085-.22 1.464-.64l2.358-3.028A15.33 15.33 0 0 1 18 9.5 1.5 1.5 0 0 1 16.5 8hv1.5a1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5hv1.5a1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5v-1.5c0-2.083-1.737-3.8-3.8-3.8-1.057 0-1.863.128-2.532.382l-3.668 1.475-1.977-3.105a.5.5 0 0 0-.53-.19l-1.329.635a7.137 7.137 0 0 0 .7-2.311l1.681-3.028A5.416 5.416 0 0 1 2 5.25a.75.75 0 0 1 .375-.65L9 3.5a.75.75 0 0 1 .864.438l.697 3.118a.5.5 0 0 0 .428.29l1.528 2.167a.5.5 0 0 0 .374-.19l.678-3.105c.688-.465 1.42-1.083 1.997-1.55l2.358 3.028A15.33 15.33 0 0 1 9 19Zm-5.36-7.75A5.57 5.57 0 0 1 3.5 7.5c0 1.555.36 2.9.645 4.08l1.528 3.105a.5.5 0 0 1-.138.865l-3.051.624c-.438.09-1.13.15-1.95.128l-.655-3.088A5.51 5.51 0 0 1 1.45 7.5c0-2.16.835-3.68 1.875-4.41l1.528-3.105Z" />
              </svg>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 mt-4">
              <p className="text-sm text-gray-400">Margin: 25.8%</p>
            </div>
          </div>

          {/* Cash Flow Card */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:shadow-lg hover:shadow-gray-800/20 transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Cash Flow</p>
                <p className="text-2xl font-bold text-blue-400">$5.6M</p>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-blue-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 19c.57 0 1.085-.22 1.464-.64l2.358-3.028A15.33 15.33 0 0 1 18 9.5 1.5 1.5 0 0 1 16.5 8hv1.5a1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5hv1.5a1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5v-1.5c0-2.083-1.737-3.8-3.8-3.8-1.057 0-1.863.128-2.532.382l-3.668 1.475-1.977-3.105a.5.5 0 0 0-.53-.19l-1.329.635a7.137 7.137 0 0 0 .7-2.311l1.681-3.028A5.416 5.416 0 0 1 2 5.25a.75.75 0 0 1 .375-.65L9 3.5a.75.75 0 0 1 .864.438l.697 3.118a.5.5 0 0 0 .428.29l1.528 2.167a.5.5 0 0 0 .374-.19l.678-3.105c.688-.465 1.42-1.083 1.997-1.55l2.358 3.028A15.33 15.33 0 0 1 9 19Zm-5.36-7.75A5.57 5.57 0 0 1 3.5 7.5c0 1.555.36 2.9.645 4.08l1.528 3.105a.5.5 0 0 1-.138.865l-3.051.624c-.438.09-1.13.15-1.95.128l-.655-3.088A5.51 5.51 0 0 1 1.45 7.5c0-2.16.835-3.68 1.875-4.41l1.528-3.105Z" />
              </svg>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 mt-4">
              <p className="text-sm text-gray-400">Change: +8.3%</p>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mt-8 bg-gray-900 rounded-xl p-6 border border-gray-800">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-teal-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M13.59 2.38a.75.75 0 0 0-.66 0L7.23 7.75H4.5a.75.75 0 0 0-.52.44l-1.5 3.35c-.16.35-.06.63.26.78l2.7 1.23 1.56-3.65a.5.5 0 0 1 .58-.1Zm0 0 1.1 4.13 3.98 1.06L15.5 15.05l-.75 3.15a.75.75 0 0 0 .66 0l-5.35-1.8a.75.75 0 0 0-.66 0l-1.1-4.13-3.98 1.06L4.5 7.75l1.5-3.35a.5.5 0 0 1 .26-.78l2.7-1.23ZM8.75 5.25a.75.75 0 0 1 .43-.28l.546 1.45c.178.477.38 1.14.52 1.83l-.35 1.876L8.75 11.5v3.75a.75.75 0 0 1-1.5 0V5.25Zm-.1 7.75l2.5 2.205a.75.75 0 0 1-.66.18L8.2 13.54l-2.35-2.05a.75.75 0 0 1-.66-.18Zm0 0 1.1 4.13 3.98 1.06L13 16.05l-.75 3.15a.75.75 0 0 0 .66 0l-5.35-1.8a.75.75 0 0 0-.66 0L8.85 13.02Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 flex-1">
                  Company 03 added new initiative
                </p>
                <p className="text-xs text-gray-400">2h ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-teal-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M13.59 2.38a.75.75 0 0 0-.66 0L7.23 7.75H4.5a.75.75 0 0 0-.52.44l-1.5 3.35c-.16.35-.06.63.26.78l2.7 1.23 1.56-3.65a.5.5 0 0 1 .58-.1Zm0 0 1.1 4.13 3.98 1.06L15.5 15.05l-.75 3.15a.75.75 0 0 0 .66 0l-5.35-1.8a.75.75 0 0 0-.66 0l-1.1-4.13-3.98 1.06L4.5 7.75l1.5-3.35a.5.5 0 0 1 .26-.78l2.7-1.23ZM8.75 5.25a.75.75 0 0 1 .43-.28l.546 1.45c.178.477.38 1.14.52 1.83l-.35 1.876L8.75 11.5v3.75a.75.75 0 0 1-1.5 0V5.25Zm-.1 7.75l2.5 2.205a.75.75 0 0 1-.66.18L8.2 13.54l-2.35-2.05a.75.75 0 0 1-.66-.18Zm0 0 1.1 4.13 3.98 1.06L13 16.05l-.75 3.15a.75.75 0 0 0 .66 0l-5.35-1.8a.75.75 0 0 0-.66 0L8.85 13.02Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 flex-1">
                  Company 05 updated financials
                </p>
                <p className="text-xs text-gray-400">4h ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-teal-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M13.59 2.38a.75.75 0 0 0-.66 0L7.23 7.75H4.5a.75.75 0 0 0-.52.44l-1.5 3.35c-.16.35-.06.63.26.78l2.7 1.23 1.56-3.65a.5.5 0 0 1 .58-.1Zm0 0 1.1 4.13 3.98 1.06L15.5 15.05l-.75 3.15a.75.75 0 0 0 .66 0l-5.35-1.8a.75.75 0 0 0-.66 0l-1.1-4.13-3.98 1.06L4.5 7.75l1.5-3.35a.5.5 0 0 1 .26-.78l2.7-1.23ZM8.75 5.25a.75.75 0 0 1 .43-.28l.546 1.45c.178.477.38 1.14.52 1.83l-.35 1.876L8.75 11.5v3.75a.75.75 0 0 1-1.5 0V5.25Zm-.1 7.75l2.5 2.205a.75.75 0 0 1-.66.18L8.2 13.54l-2.35-2.05a.75.75 0 0 1-.66-.18Zm0 0 1.1 4.13 3.98 1.06L13 16.05l-.75 3.15a.75.75 0 0 0 .66 0l-5.35-1.8a.75.75 0 0 0-.66 0L8.85 13.02Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 flex-1">
                  New market report published
                </p>
                <p className="text-xs text-gray-400">6h ago</p>
              </div>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="mt-8 bg-gray-900 rounded-xl p-6 border border-gray-800">
          <h2 className="text-xl font-bold mb-4">Notifications</h2>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            <div className="flex items-start gap-3 px-2 py-1 bg-gray-800 rounded">
              <div className="w-8 h-8 bg-teal-600 rounded flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10 9a.75.75 0 0 1 .75.75H12.25a.25.25 0 0 1 0 .5h-1.5a.75.75 0 0 1-.75-.75H9.75a.25.25 0 0 1 0-.5h1.5Zm.75 1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM9 12.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm4.5-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-400 flex-1">
                  New financial report available
                </p>
                <p className="text-xs text-gray-500">Just now</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-2 py-1 bg-gray-800 rounded">
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10 9a.75.75 0 0 1 .75.75H12.25a.25.25 0 0 1 0 .5h-1.5a.75.75 0 0 1-.75-.75H9.75a.25.25 0 0 1 0-.5h1.5Zm.75 1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM9 12.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm4.5-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-400 flex-1">
                  System update required
                </p>
                <p className="text-xs text-gray-500">2h ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 px-2 py-1 bg-gray-800 rounded">
              <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10 9a.75.75 0 0 1 .75.75H12.25a.25.25 0 0 1 0 .5h-1.5a.75.75 0 0 1-.75-.75H9.75a.25.25 0 0 1 0-.5h1.5Zm.75 1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM9 12.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm4.5-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-400 flex-1">
                  Backup completed successfully
                </p>
                <p className="text-xs text-gray-500">Yesterday</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
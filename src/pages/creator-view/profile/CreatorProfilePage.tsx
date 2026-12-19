import { useCreatorProfileTab } from '../../../context/creator-view-context/profile/CreatorProfileTabContext.js'
import CreatorProjectsPage from './CreatorProjectsPage.js'
import CreatorLinksPage from './CreatorLinksPage.js'
import CreatorPlatformsPage from './CreatorPlatformsPage.js'

const profileTabs = [
  { id: 'links', label: 'Links' },
  { id: 'projects', label: 'Projects' },
  { id: 'platforms', label: 'Platforms' },
] as const

function CreatorProfilePage() {
  const { activeProfileTab, setActiveProfileTab } = useCreatorProfileTab()

  const renderTab = () => {
    switch (activeProfileTab) {
      case 'projects':
        return <CreatorProjectsPage />
      case 'platforms':
        return <CreatorPlatformsPage />
      case 'links':
      default:
        return <CreatorLinksPage />
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 pb-12">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1F7F5C]">Creator workspace</p>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Your creator profile</h1>
        <p className="max-w-2xl text-sm leading-6 text-gray-600">
          Manage the links, projects and platforms that make up your creator presence.
        </p>
      </header>

      <div className="border-b border-gray-200">
        <nav aria-label="Creator profile sections" className="flex gap-6 overflow-x-auto">
          {profileTabs.map((tab) => {
            const isActive = activeProfileTab === tab.id

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveProfileTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-[#1F7F5C] text-[#1F7F5C]'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>

      {renderTab()}
    </div>
  )
}

export default CreatorProfilePage

import React from 'react'
import { useCreatorProfileTab } from '../../../context/creator-view-context/profile/CreatorProfileTabContext.js'
import Projects from '../../../features/creators/cards/profile/Projects.js'
import Platforms from '../../../features/creators/cards/profile/Platforms.js'
import Links from '../../../features/creators/cards/profile/Links.js'
import CreatorProjectsPage from './CreatorProjectsPage.js'
import CreatorLinksPage from './CreatorLinksPage.js'
import CreatorPlatformsPage from './CreatorPlatformsPage.js'
// The "My Profile" Editor (Bio, Links)
function CreatorProfilePage() {
  const { activeProfileTab, setActiveProfileTab } = useCreatorProfileTab()

  const renderTab = () => {
    switch (activeProfileTab) {
      case "platforms": 
          return <CreatorPlatformsPage />

      case "projects":
          return <CreatorProjectsPage />

      case "links":
        return <CreatorLinksPage/>

      default: 

      return <h1>TabNotFound</h1>
    }
  }

  return (
    <div>{renderTab()}</div>
  )
}
export default CreatorProfilePage
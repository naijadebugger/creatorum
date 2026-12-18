// src/layouts/AudienceLayout.tsx
import { Outlet } from 'react-router-dom';
import Header from '../components/ui/Header.js';
import UserProfileCard from '../components/ui/UserProfileCard.js';
import ProfileSection from '../components/ui/ProfileSection.js';

export default function AudienceLayout() {
  return (
    <div>
      {/* <AudienceHeader /> This header has the Cart and Search bar */}
      {/* <Header variant='app' /> */}
      <Header isShareButtonVisible={false}/>
      {/* <UserProfileCard /> */}

      <ProfileSection 
        slogan='“One for all”' 
        title='Welcome to Gadgets and Things!'
      />
      
      <main className="p-4">
        <Outlet />
      </main>
      {/* Maybe no footer here to keep it clean */}
    </div>
  );
}
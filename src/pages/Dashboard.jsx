import React, { useState } from 'react';
import Header from '../components/shared/Header';
import OnboardingCard from '../components/dashboard/OnboardingCard';
import OnboardingSteps from '../components/dashboard/OnboardingSteps';
import DashboardTabs from '../components/dashboard/DashboardTabs';
import MyPostedProjects from '../components/dashboard/MyPostedProjects';
import MyParticipations from '../components/dashboard/MyParticipations';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState(() => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('tab') || 'onboarding';
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'posted-projects':
        return <MyPostedProjects />;
      case 'my-projects':
        return <MyParticipations />;
      case 'onboarding':
      default:
        return (
          <>
            <OnboardingCard />
            <OnboardingSteps />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <Header />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <DashboardTabs activeTab={activeTab} onTabChange={setActiveTab} />
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
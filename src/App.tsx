/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ViewTab, Vessel, PortFacility, OperationalAlert, OperationalReport } from './types';
import { GLOBAL_PORTS, INITIAL_VESSELS, BERTHS_DATA, CRANES_DATA, OPERATIONAL_ALERTS, INITIAL_REPORTS } from './data/mockMaritimeData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VesselTracker } from './components/VesselTracker';
import { BerthOptimizer } from './components/BerthOptimizer';
import { YardOperations } from './components/YardOperations';
import { CapacityAnalytics } from './components/CapacityAnalytics';
import { AlertsCenter } from './components/AlertsCenter';
import { OperationalReports } from './components/OperationalReports';
import { RoiCalculator } from './components/RoiCalculator';
import { ArchitectureHub } from './components/ArchitectureHub';
import { BehanceCaseStudy } from './components/BehanceCaseStudy';
import { BrandIdentityBoard } from './components/BrandIdentityBoard';
import { UXStrategy } from './components/UXStrategy';
import { SitemapHub } from './components/SitemapHub';
import { LiveConsoleModal } from './components/LiveConsoleModal';
import { DemoRequestModal } from './components/DemoRequestModal';
import { HomePage } from './components/HomePage';
import { PlatformPage } from './components/PlatformPage';
import { SolutionsPage } from './components/SolutionsPage';
import { EnterpriseDashboard } from './components/EnterpriseDashboard';
import { CargoTracking } from './components/CargoTracking';
import { AboutPage } from './components/AboutPage';
import { RequestDemoPage } from './components/RequestDemoPage';
import { Footer } from './components/Footer';
import { 
  Ship, 
  Layers, 
  Grid3X3, 
  BarChart3, 
  Bell, 
  Calculator, 
  Cpu, 
  Eye, 
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Anchor,
  Play,
  Palette,
  Compass,
  Target,
  Network
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ViewTab>('overview');
  const [selectedPort, setSelectedPort] = useState<PortFacility>(GLOBAL_PORTS[0]);
  const [vessels, setVessels] = useState<Vessel[]>(INITIAL_VESSELS);
  const [selectedVessel, setSelectedVessel] = useState<Vessel | null>(INITIAL_VESSELS[0]);
  const [alerts, setAlerts] = useState<OperationalAlert[]>(OPERATIONAL_ALERTS);
  const [reports, setReports] = useState<OperationalReport[]>(INITIAL_REPORTS);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleAddReport = (newReport: OperationalReport) => {
    setReports((prev) => [newReport, ...prev]);
  };

  const handleDeleteReport = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAcknowledgeAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a))
    );
  };

  const handleResolveAlert = (id: string, resolutionNote?: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              severity: 'Resolved',
              acknowledged: true,
              resolvedAt: 'Just now (14:35 UTC)',
              resolvedBy: 'Duty Operations Lead',
              auditLog: [
                ...(a.auditLog || []),
                {
                  time: 'Just now',
                  actor: 'Duty Operations Lead',
                  event: resolutionNote || 'Marked as Resolved with operational signoff',
                },
              ],
            }
          : a
      )
    );
  };

  const handleAddAlert = (newAlert: OperationalAlert) => {
    setAlerts((prev) => [newAlert, ...prev]);
  };

  const unreadAlertsCount = alerts.filter((a) => !a.acknowledged).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#07141F] text-[#F4F6F3]">
      
      {/* Primary Global Navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        selectedPort={selectedPort}
        setSelectedPort={setSelectedPort}
        onOpenConsole={() => setIsConsoleOpen(true)}
        unreadAlertsCount={unreadAlertsCount}
        onRequestDemo={() => setCurrentTab('demo')}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* Complete PORTFLOW Homepage */}
        {currentTab === 'overview' && (
          <HomePage
            selectedPort={selectedPort}
            vessels={vessels}
            setCurrentTab={setCurrentTab}
            onOpenConsole={() => setIsConsoleOpen(true)}
            onSelectVessel={(v) => {
              setSelectedVessel(v);
              setCurrentTab('vessels');
            }}
            onRequestDemo={() => setIsDemoModalOpen(true)}
          />
        )}

        {/* Dedicated Sub-Pages */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {currentTab === 'operations' && (
            <EnterpriseDashboard
              setCurrentTab={setCurrentTab}
              selectedPort={selectedPort}
              vessels={vessels}
              onOpenConsole={() => setIsConsoleOpen(true)}
              onRequestDemo={() => setIsDemoModalOpen(true)}
            />
          )}

          {currentTab === 'platform' && (
            <PlatformPage
              setCurrentTab={setCurrentTab}
              selectedPort={selectedPort}
              vessels={vessels}
              onOpenConsole={() => setIsConsoleOpen(true)}
              onRequestDemo={() => setIsDemoModalOpen(true)}
            />
          )}

          {currentTab === 'solutions' && (
            <SolutionsPage
              setCurrentTab={setCurrentTab}
              selectedPort={selectedPort}
              vessels={vessels}
              onOpenConsole={() => setIsConsoleOpen(true)}
              onRequestDemo={() => setIsDemoModalOpen(true)}
            />
          )}

          {currentTab === 'vessels' && (
            <VesselTracker
              vessels={vessels}
              selectedVessel={selectedVessel}
              onSelectVessel={setSelectedVessel}
              onUpdateVesselStatus={(id, status) => {
                setVessels((prev) =>
                  prev.map((v) => (v.id === id ? { ...v, status } : v))
                );
              }}
            />
          )}

          {currentTab === 'cargo' && (
            <CargoTracking
              onSelectVesselNavigate={(vesselId) => {
                const found = vessels.find((v) => v.id === vesselId);
                if (found) {
                  setSelectedVessel(found);
                  setCurrentTab('vessels');
                }
              }}
            />
          )}

          {currentTab === 'berths' && (
            <BerthOptimizer
              vessels={vessels}
              onSelectVessel={(v) => {
                setSelectedVessel(v);
                setCurrentTab('vessels');
              }}
            />
          )}

          {currentTab === 'yard' && <YardOperations />}

          {currentTab === 'analytics' && <CapacityAnalytics />}

          {currentTab === 'reports' && (
            <OperationalReports
              reports={reports}
              vessels={vessels}
              onAddReport={handleAddReport}
              onDeleteReport={handleDeleteReport}
            />
          )}

          {currentTab === 'alerts' && (
            <AlertsCenter
              alerts={alerts}
              onAcknowledgeAlert={handleAcknowledgeAlert}
              onResolveAlert={handleResolveAlert}
              onAddAlert={handleAddAlert}
            />
          )}

          {currentTab === 'calculator' && <RoiCalculator />}

          {currentTab === 'strategy' && <UXStrategy setCurrentTab={setCurrentTab} onOpenConsole={() => setIsConsoleOpen(true)} />}

          {currentTab === 'sitemap' && <SitemapHub setCurrentTab={setCurrentTab} onOpenConsole={() => setIsConsoleOpen(true)} />}

          {currentTab === 'brand' && <BrandIdentityBoard />}

          {currentTab === 'architecture' && <ArchitectureHub />}

          {currentTab === 'casestudy' && <BehanceCaseStudy />}

          {currentTab === 'about' && (
            <AboutPage
              setCurrentTab={setCurrentTab}
              onOpenDemo={() => setCurrentTab('demo')}
            />
          )}

          {currentTab === 'demo' && (
            <RequestDemoPage
              setCurrentTab={setCurrentTab}
              onOpenConsole={() => setIsConsoleOpen(true)}
            />
          )}
        </div>

      </main>

      {/* Interactive Fullscreen Command Center Modal */}
      <LiveConsoleModal
        isOpen={isConsoleOpen}
        onClose={() => setIsConsoleOpen(false)}
        selectedPort={selectedPort}
        vessels={vessels}
        berths={BERTHS_DATA}
        cranes={CRANES_DATA}
        alerts={alerts}
        onSelectVessel={(v) => {
          setSelectedVessel(v);
          setIsConsoleOpen(false);
          setCurrentTab('vessels');
        }}
      />

      {/* Enterprise Demo Request Modal */}
      <DemoRequestModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        setCurrentTab={setCurrentTab}
      />

      {/* Global Enterprise Footer */}
      <Footer
        setCurrentTab={setCurrentTab}
        onOpenConsole={() => setIsConsoleOpen(true)}
      />

    </div>
  );
}

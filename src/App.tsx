import React, { useState, useEffect } from 'react';
import { BootScreen } from './components/desktop/BootScreen';
import { BootMenu } from './components/desktop/BootMenu';
import { SetupWizard } from './components/desktop/SetupWizard';
import { LoginScreen } from './components/desktop/LoginScreen';
import { Desktop } from './components/desktop/Desktop';
import { CORE_APPS, INITIAL_INDUSTRY_PACKS } from './data/industryPacks';
import { OSBootState, OSTheme, UserProfile, IndustryPack, AppDefinition, OSInstance } from './types/os';
import { apiService } from './services/api';
import { db, collection, onSnapshot, query, doc, setDoc } from './lib/firebase';

export default function App() {
  const [bootState, setBootState] = useState<OSBootState>('BOOTING');
  const [theme, setTheme] = useState<OSTheme>('dark');
  const [wallpaper, setWallpaper] = useState<string>(
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=80'
  );

  const [user, setUser] = useState<UserProfile>({
    id: 'usr-101',
    name: 'Alexander Pierce',
    email: 'alexander.p@synexos.internal',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'SuperAdmin',
    organization: 'Synex Global Enterprise Inc.',
    department: 'Chief Architecture & OS Command',
  });

  const [packs, setPacks] = useState<IndustryPack[]>(INITIAL_INDUSTRY_PACKS);
  const [instances, setInstances] = useState<OSInstance[]>([]);
  const [activeInstance, setActiveInstance] = useState<OSInstance | null>(null);
  const [isLoadingInstances, setIsLoadingInstances] = useState(true);
  const [firestoreError, setFirestoreError] = useState<string | null>(null);

  useEffect(() => {
    // Load instances from Firestore
    console.log("Setting up Firestore listener...");
    const q = query(collection(db, 'instances'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedInstances = snapshot.docs.map(doc => doc.data() as OSInstance);
      console.log(`Loaded ${loadedInstances.length} instances from Firestore`);
      setInstances(loadedInstances);
      setIsLoadingInstances(false);
      setFirestoreError(null);
      
      // Auto-select active instance if not set
      const activeId = localStorage.getItem('synexos_active_instance_id');
      if (activeId && !activeInstance) {
        const found = loadedInstances.find(i => i.id === activeId);
        if (found) {
          console.log("Auto-selecting active instance:", found.id);
          setActiveInstance(found);
        }
      }
    }, (error) => {
      console.error("Firestore onSnapshot error:", error);
      setFirestoreError(error.message);
      setIsLoadingInstances(false); // Stop loading even on error
    });

    const safetyTimer = setTimeout(() => {
      console.log("Safety timer triggered - forcing loading end");
      setIsLoadingInstances(false);
    }, 8000); // Increased slightly for slower connections

    return () => {
      unsubscribe();
      clearTimeout(safetyTimer);
    };
  }, []); // Empty dependency array - run once on mount

  const handleActiveInstanceChange = (instance: OSInstance) => {
    localStorage.setItem('synexos_active_instance_id', instance.id);
    setActiveInstance(instance);
    setInstances(prev => {
      const exists = prev.find(i => i.id === instance.id);
      if (exists) return prev;
      return [...prev, instance];
    });
  };

  useEffect(() => {
    if (!activeInstance) return;

    // Load instance settings from Firestore
    const docRef = doc(db, 'settings', activeInstance.id);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.theme) setTheme(data.theme);
        if (data.wallpaper) setWallpaper(data.wallpaper);
        if (data.installedPacks) {
          setPacks((prevPacks) =>
            prevPacks.map((p) => ({
              ...p,
              installed: data.installedPacks.includes(p.id),
            }))
          );
        }
      }
    });

    return () => unsubscribe();
  }, [activeInstance]);

  const handleSetTheme = async (newTheme: OSTheme) => {
    setTheme(newTheme);
    if (activeInstance) {
      await setDoc(doc(db, 'settings', activeInstance.id), { theme: newTheme }, { merge: true });
    }
  };

  const handleSetWallpaper = async (newWallpaper: string) => {
    setWallpaper(newWallpaper);
    if (activeInstance) {
      await setDoc(doc(db, 'settings', activeInstance.id), { wallpaper: newWallpaper }, { merge: true });
    }
  };

  const handleTogglePack = async (packId: string, action: 'install' | 'uninstall') => {
    if (!activeInstance) return;

    const currentInstalled = packs.filter(p => p.installed).map(p => p.id);
    let newInstalled = [...currentInstalled];

    if (action === 'install') {
      if (!newInstalled.includes(packId)) newInstalled.push(packId);
    } else {
      newInstalled = newInstalled.filter(id => id !== packId);
    }

    try {
      await setDoc(doc(db, 'settings', activeInstance.id), {
        instanceId: activeInstance.id,
        installedPacks: newInstalled
      }, { merge: true });
    } catch (e) {
      console.error(e);
    }
  };

  // Derive dynamic registered apps from core apps + installed industry pack apps
  const installedPacks = packs.filter((p) => p.installed);
  const installedPackApps = installedPacks.flatMap((p) => p.apps);
  const allRegisteredApps: AppDefinition[] = [...CORE_APPS, ...installedPackApps];

  return (
    <div className="w-screen h-screen overflow-hidden bg-slate-950 font-sans select-none">
      {/* Boot Experience Screen */}
      <BootScreen 
        bootState={bootState} 
        setBootState={setBootState} 
        instances={instances}
        isLoadingInstances={isLoadingInstances}
        firestoreError={firestoreError}
      />

      {/* OS Boot Menu */}
      {bootState === 'BOOT_MENU' && (
        <BootMenu 
          instances={instances}
          onSelect={(instance) => {
            setActiveInstance(instance);
            setBootState('LOGIN');
          }}
          onNewInstall={() => setBootState('SETUP')}
        />
      )}

      {/* OS Setup Wizard */}
      <SetupWizard 
        bootState={bootState} 
        setBootState={setBootState} 
        onActiveInstanceChange={handleActiveInstanceChange}
      />

      {/* Login & Lock Screen */}
      <LoginScreen
        user={user}
        bootState={bootState}
        onLoginSuccess={() => setBootState('DESKTOP')}
        setBootState={setBootState}
        activeInstance={activeInstance}
      />

      {/* Main Desktop Operating System */}
      {bootState === 'DESKTOP' && (
        <Desktop
          user={user}
          apps={allRegisteredApps}
          packs={packs}
          wallpaper={wallpaper}
          setWallpaper={handleSetWallpaper}
          theme={theme}
          setTheme={handleSetTheme}
          setBootState={setBootState}
          onTogglePack={handleTogglePack}
          activeInstance={activeInstance}
        />
      )}
    </div>
  );
};

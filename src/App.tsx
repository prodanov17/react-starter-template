import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import AppRouter from './router';
import { MainLayout } from './components/layouts/MainLayout';
import { SidebarLayout } from './components/layouts/SidebarLayout';
import { Toaster } from 'sonner';

type LayoutType = 'main' | 'sidebar';

function App() {
    // You can toggle this state to switch between layouts
    const [layout] = useState<LayoutType>('sidebar');

    const CurrentLayout = layout === 'main' ? MainLayout : SidebarLayout;

    return (
        <AuthProvider>
            <AppRouter layout={CurrentLayout} />
            <Toaster />
        </AuthProvider>
    );
}

export default App;

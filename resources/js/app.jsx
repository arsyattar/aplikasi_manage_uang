import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import HomeDashboard from './components/HomeDashboard';

const rootElement = document.getElementById('root');
if (rootElement) {
    const root = createRoot(rootElement);
    root.render(
        <React.StrictMode>
            <HomeDashboard />
        </React.StrictMode>
    );
}

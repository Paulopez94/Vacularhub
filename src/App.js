import React, { useState } from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import HomePage from './components/HomePage';
import ArticulosPage from './components/ArticulosPage';
import EvidenciaPage from './components/EvidenciaPage';
import EditorPage from './components/EditorPage';

const PAGE_TITLES = {
  home: 'Inicio',
  articulos: 'Artículos',
  evidencia: 'Repositorio de evidencia',
  editor: 'Nuevo artículo',
};

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const pages = {
    home: <HomePage onNavigate={setActivePage} />,
    articulos: <ArticulosPage />,
    evidencia: <EvidenciaPage />,
    editor: <EditorPage />,
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Topbar title={PAGE_TITLES[activePage]} onNewArticle={() => setActivePage('editor')} />
        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', background: 'var(--surface)' }}>
          {pages[activePage]}
        </div>
      </div>
    </div>
  );
}

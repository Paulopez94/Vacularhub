import React from 'react';

const navItems = [
  {
    section: 'Principal',
    items: [
      { id: 'home', label: 'Inicio', icon: <HomeIcon /> },
      { id: 'articulos', label: 'Artículos', icon: <DocIcon /> },
      { id: 'evidencia', label: 'Evidencia científica', icon: <FlaskIcon /> },
    ],
  },
  {
    section: 'Contenido',
    items: [
      { id: 'editor', label: 'Nuevo artículo', icon: <EditIcon /> },
    ],
  },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <nav style={styles.sidebar}>
      <div style={styles.logo}>
        <div style={styles.logoMark}>The Vascular Access Corner</div>
        <div style={styles.logoSub}>Acceso Vascular</div>
      </div>

      <div style={styles.nav}>
        {navItems.map(group => (
          <div key={group.section}>
            <div style={styles.sectionLabel}>{group.section}</div>
            {group.items.map(item => (
              <div
                key={item.id}
                style={{
                  ...styles.navItem,
                  ...(activePage === item.id ? styles.navItemActive : {}),
                }}
                onClick={() => onNavigate(item.id)}
              >
                <span style={styles.navIcon}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={styles.footer}>
        <div style={styles.userBadge}>
          <div style={styles.avatar}>Dr</div>
          <div style={styles.userName}>Dr. García López</div>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  sidebar: { width: 220, minWidth: 220, background: 'var(--navy)', color: 'white', display: 'flex', flexDirection: 'column', height: '100vh' },
  logo: { padding: '1.5rem 1.25rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.08)' },
  logoMark: { fontFamily: 'Lora, serif', fontSize: 18, fontWeight: 600, color: 'white' },
  logoSub: { fontSize: 11, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 3 },
  nav: { padding: '1rem 0', flex: 1 },
  sectionLabel: { fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', padding: '0.75rem 1.25rem 0.25rem' },
  navItem: { display: 'flex', alignItems: 'center', gap: 10, padding: '0.6rem 1.25rem', fontSize: 13.5, color: 'rgba(255,255,255,0.65)', cursor: 'pointer', borderLeft: '3px solid transparent', transition: 'all 0.15s' },
  navItemActive: { color: 'white', borderLeftColor: 'var(--accent)', background: 'rgba(200,169,110,0.1)' },
  navIcon: { width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  footer: { padding: '1rem 1.25rem', borderTop: '1px solid rgba(255,255,255,0.08)' },
  userBadge: { display: 'flex', alignItems: 'center', gap: 8 },
  avatar: { width: 30, height: 30, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 500, color: 'var(--navy)' },
  userName: { fontSize: 12, color: 'rgba(255,255,255,0.7)' },
};

function HomeIcon() {
  return <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
}
function DocIcon() {
  return <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
}
function FlaskIcon() {
  return <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>;
}
function EditIcon() {
  return <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>;
}

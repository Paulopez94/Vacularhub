import React from 'react';

export default function Topbar({ title, onNewArticle }) {
  return (
    <div style={styles.topbar}>
      <div style={styles.title}>{title}</div>
      <div style={styles.actions}>
        <button style={styles.btnGhost}>Buscar</button>
        <button style={styles.btnPrimary} onClick={onNewArticle}>+ Nuevo artículo</button>
      </div>
    </div>
  );
}

const styles = {
  topbar: { background: 'white', borderBottom: '1px solid var(--border)', padding: '0 2rem', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 },
  title: { fontFamily: 'Lora, serif', fontSize: 17, fontWeight: 500, color: 'var(--text)' },
  actions: { display: 'flex', gap: 8 },
  btnGhost: { padding: '7px 14px', borderRadius: 6, fontSize: 13, background: 'none', border: '1px solid var(--border)', color: 'var(--text-muted)' },
  btnPrimary: { padding: '7px 14px', borderRadius: 6, fontSize: 13, background: 'var(--teal)', border: 'none', color: 'white' },
};

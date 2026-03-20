import React from 'react';

const recentArticles = [
  { tag: 'PICC', title: 'Inserción ecoguiada de PICC: protocolo de seguridad actualizado', author: 'Dr. García', date: '14 mar 2026', excerpt: 'Revisión del protocolo de inserción con guía ecográfica en tiempo real para reducir complicaciones mecánicas...' },
  { tag: 'Catéter venoso central', title: 'Prevención de bacteriemia asociada a catéter: evidencia 2025', author: 'Dr. Martínez', date: '2 mar 2026', excerpt: 'Análisis de las medidas de bundle de inserción y mantenimiento con mayor nivel de evidencia disponible...' },
  { tag: 'Port-a-cath', title: 'Manejo de complicaciones tardías del reservorio subcutáneo', author: 'Dra. Romero', date: '20 feb 2026', excerpt: 'Guía práctica para el diagnóstico y manejo de trombosis, infección y disfunción del puerto implantado...' },
  { tag: 'Técnica', title: 'Técnica de Seldinger modificada: puntos clave y errores frecuentes', author: 'Dr. López', date: '8 feb 2026', excerpt: 'Descripción paso a paso con análisis de los errores más comunes en la inserción de catéteres vasculares...' },
];

export default function HomePage({ onNavigate }) {
  return (
    <div>
      <div style={styles.hero}>
        <div style={styles.eyebrow}>Plataforma de conocimiento clínico</div>
        <div style={styles.heroTitle}>Acceso Vascular<br />basado en evidencia</div>
        <div style={styles.heroSub}>Repositorio de conocimiento especializado: catéteres venosos, PICC, acceso arterial, dispositivos implantables y complicaciones.</div>
      </div>

      <div style={styles.statsRow}>
        {[['24', 'Artículos publicados'], ['87', 'Estudios en repositorio'], ['6', 'Categorías clínicas']].map(([num, label]) => (
          <div key={label} style={styles.statCard}>
            <div style={styles.statNum}>{num}</div>
            <div style={styles.statLabel}>{label}</div>
          </div>
        ))}
      </div>

      <div style={styles.sectionHeader}>
        <div style={styles.sectionTitle}>Artículos recientes</div>
        <button style={styles.btnSmall} onClick={() => onNavigate('articulos')}>Ver todos →</button>
      </div>

      <div style={styles.grid}>
        {recentArticles.map((a, i) => (
          <div key={i} style={styles.card}>
            <div style={styles.tag}>{a.tag}</div>
            <div style={styles.cardTitle}>{a.title}</div>
            <div style={styles.cardMeta}>{a.author} · {a.date}</div>
            <div style={styles.cardExcerpt}>{a.excerpt}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  hero: { background: 'var(--navy)', borderRadius: 12, padding: '2.5rem', marginBottom: '2rem' },
  eyebrow: { fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.75rem' },
  heroTitle: { fontFamily: 'Lora, serif', fontSize: 26, fontWeight: 600, color: 'white', lineHeight: 1.3, marginBottom: '0.75rem' },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.6)', maxWidth: 480, lineHeight: 1.6 },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' },
  statCard: { background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: '1.25rem' },
  statNum: { fontSize: 28, fontWeight: 500, color: 'var(--teal)', fontFamily: 'Lora, serif' },
  statLabel: { fontSize: 12, color: 'var(--text-muted)', marginTop: 2 },
  sectionHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' },
  sectionTitle: { fontFamily: 'Lora, serif', fontSize: 16, fontWeight: 500 },
  btnSmall: { fontSize: 12, background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 10px', color: 'var(--text-muted)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' },
  card: { background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: '1.25rem', cursor: 'pointer' },
  tag: { display: 'inline-block', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 4, background: 'var(--teal-light)', color: 'var(--teal)', marginBottom: '0.5rem' },
  cardTitle: { fontFamily: 'Lora, serif', fontSize: 14.5, fontWeight: 500, lineHeight: 1.4, marginBottom: '0.5rem' },
  cardMeta: { fontSize: 12, color: 'var(--text-muted)' },
  cardExcerpt: { fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, marginTop: '0.5rem' },
};

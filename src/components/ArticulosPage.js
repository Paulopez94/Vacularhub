import React, { useState } from 'react';

const allArticles = [
  { tag: 'PICC', title: 'Inserción ecoguiada de PICC: protocolo de seguridad actualizado', author: 'Dr. García', date: '14 mar 2026', time: '8 min lectura', excerpt: 'Revisión del protocolo de inserción con guía ecográfica en tiempo real para reducir complicaciones mecánicas y optimizar la posición de la punta del catéter.' },
  { tag: 'CVC', title: 'Prevención de bacteriemia asociada a catéter: evidencia 2025', author: 'Dr. Martínez', date: '2 mar 2026', time: '12 min lectura', excerpt: 'Análisis de las medidas de bundle de inserción y mantenimiento con mayor nivel de evidencia disponible según revisiones sistemáticas recientes.' },
  { tag: 'Port-a-cath', title: 'Manejo de complicaciones tardías del reservorio subcutáneo', author: 'Dra. Romero', date: '20 feb 2026', time: '10 min lectura', excerpt: 'Guía práctica para el diagnóstico y manejo de trombosis, infección y disfunción del puerto implantado en pacientes oncológicos.' },
  { tag: 'Técnica', title: 'Técnica de Seldinger modificada: puntos clave y errores frecuentes', author: 'Dr. López', date: '8 feb 2026', time: '6 min lectura', excerpt: 'Descripción paso a paso con análisis de los errores más comunes en la inserción de catéteres vasculares centrales.' },
  { tag: 'Arterial', title: 'Catéter arterial radial: indicaciones y técnica de inserción', author: 'Dra. Sanz', date: '1 feb 2026', time: '7 min lectura', excerpt: 'Revisión de las indicaciones clínicas, técnica de inserción y cuidados del catéter arterial radial en UCI.' },
  { tag: 'Complicaciones', title: 'Neumotórax por catéter central: diagnóstico y manejo', author: 'Dr. Vidal', date: '15 ene 2026', time: '9 min lectura', excerpt: 'Protocolo de actuación ante la sospecha y confirmación de neumotórax como complicación de la inserción de catéter venoso central.' },
];

const categories = ['Todos', 'PICC', 'CVC', 'Port-a-cath', 'Arterial', 'Complicaciones', 'Técnica'];

export default function ArticulosPage() {
  const [active, setActive] = useState('Todos');
  const [search, setSearch] = useState('');

  const filtered = allArticles.filter(a => {
    const matchCat = active === 'Todos' || a.tag === active;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <div style={styles.searchBar}>
        <span style={styles.searchIcon}>⌕</span>
        <input style={styles.searchInput} type="text" placeholder="Buscar artículos..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div style={styles.filters}>
        {categories.map(cat => (
          <div key={cat} style={{ ...styles.chip, ...(active === cat ? styles.chipActive : {}) }} onClick={() => setActive(cat)}>
            {cat}
          </div>
        ))}
      </div>

      <div style={styles.list}>
        {filtered.map((a, i) => (
          <div key={i} style={styles.card}>
            <div style={styles.tag}>{a.tag}</div>
            <div style={styles.cardTitle}>{a.title}</div>
            <div style={styles.cardMeta}>{a.author} · {a.date} · {a.time}</div>
            <div style={styles.cardExcerpt}>{a.excerpt}</div>
          </div>
        ))}
        {filtered.length === 0 && <div style={styles.empty}>No se encontraron artículos.</div>}
      </div>
    </div>
  );
}

const styles = {
  searchBar: { display: 'flex', alignItems: 'center', background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '0 12px', gap: 8, marginBottom: '1.5rem' },
  searchIcon: { color: 'var(--text-muted)', fontSize: 16 },
  searchInput: { flex: 1, border: 'none', outline: 'none', fontSize: 13.5, padding: '10px 0', background: 'transparent', color: 'var(--text)' },
  filters: { display: 'flex', gap: 8, marginBottom: '1.5rem', flexWrap: 'wrap' },
  chip: { padding: '5px 12px', borderRadius: 20, fontSize: 12, border: '1px solid var(--border)', background: 'white', color: 'var(--text-muted)', cursor: 'pointer' },
  chipActive: { background: 'var(--teal)', borderColor: 'var(--teal)', color: 'white' },
  list: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  card: { background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: '1.25rem', cursor: 'pointer' },
  tag: { display: 'inline-block', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 4, background: 'var(--teal-light)', color: 'var(--teal)', marginBottom: '0.5rem' },
  cardTitle: { fontFamily: 'Lora, serif', fontSize: 15, fontWeight: 500, lineHeight: 1.4, marginBottom: '0.5rem' },
  cardMeta: { fontSize: 12, color: 'var(--text-muted)' },
  cardExcerpt: { fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, marginTop: '0.5rem' },
  empty: { textAlign: 'center', color: 'var(--text-muted)', padding: '2rem', fontSize: 14 },
};

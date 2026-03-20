import React, { useState } from 'react';

const studies = [
  { level: '1a', levelClass: 'meta', title: 'Ultrasound guidance versus anatomical landmarks for subclavian or femoral vein catheterisation: a meta-analysis', authors: 'Brass P, Hellmich M, Kolodziej L, et al.', year: 2025, journal: 'Cochrane Database of Systematic Reviews', type: 'Meta-análisis' },
  { level: '1b', levelClass: 'eca', title: 'Bundle interventions to prevent central line–associated bloodstream infections: a systematic review', authors: 'Ista E, van der Hoven B, Kornelisse RF, et al.', year: 2024, journal: 'Critical Care Medicine', type: 'Revisión sistemática' },
  { level: '1a', levelClass: 'meta', title: 'PICC versus CVC for long-term venous access: systematic review and meta-analysis of complications', authors: 'Chopra V, Anand S, Hickner A, et al.', year: 2025, journal: 'The Lancet', type: 'Meta-análisis' },
  { level: '2b', levelClass: 'cohort', title: 'Risk factors for catheter-related thrombosis in oncology patients with implanted ports', authors: 'Saber W, Moua T, Williams EC, et al.', year: 2024, journal: 'Journal of Clinical Oncology', type: 'Cohorte' },
  { level: '1b', levelClass: 'eca', title: 'Chlorhexidine-impregnated dressings and prevention of catheter-related bloodstream infections', authors: 'Timsit JF, Schwebel C, Bouadma L, et al.', year: 2024, journal: 'JAMA Internal Medicine', type: 'ECA' },
  { level: '3', levelClass: 'obs', title: 'Complications of peripheral arterial catheters: observational cohort study in ICU patients', authors: 'Nuttall G, Burckhardt J, Hadley A, et al.', year: 2024, journal: 'Intensive Care Medicine', type: 'Cohorte' },
  { level: '1b', levelClass: 'eca', title: 'Real-time versus static ultrasound guidance for central venous catheter placement: randomized controlled trial', authors: 'Fragou M, Gravvanis A, Dimitriou V, et al.', year: 2024, journal: 'Chest', type: 'ECA' },
  { level: '5', levelClass: 'guide', title: 'Clinical practice guidelines for the management of intravascular catheter-related infections', authors: 'Mermel LA, Allon M, Bouza E, et al.', year: 2025, journal: 'Clinical Infectious Diseases', type: 'Guía clínica' },
];

const levelColors = {
  meta: { bg: '#e0f7e9', color: '#1a7a3c' },
  eca: { bg: '#e0f4f7', color: '#1a8fa0' },
  cohort: { bg: '#fff8e0', color: '#8a6a00' },
  obs: { bg: '#f7e0e0', color: '#8a1a1a' },
  guide: { bg: '#ede0f7', color: '#5a1a8a' },
};

const types = ['Todos', 'Meta-análisis', 'ECA', 'Revisión sistemática', 'Cohorte', 'Guía clínica'];

export default function EvidenciaPage() {
  const [active, setActive] = useState('Todos');
  const [search, setSearch] = useState('');

  const filtered = studies.filter(s => {
    const matchType = active === 'Todos' || s.type === active;
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.authors.toLowerCase().includes(search.toLowerCase()) || s.journal.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div>
      <div style={styles.searchBar}>
        <span style={styles.searchIcon}>⌕</span>
        <input style={styles.searchInput} type="text" placeholder="Buscar en el repositorio de evidencia..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div style={styles.filters}>
        {types.map(t => (
          <div key={t} style={{ ...styles.chip, ...(active === t ? styles.chipActive : {}) }} onClick={() => setActive(t)}>
            {t}
          </div>
        ))}
      </div>

      <div style={styles.legendRow}>
        {[['1a', 'meta', 'Meta-análisis'], ['1b', 'eca', 'ECA / RS'], ['2b', 'cohort', 'Cohorte'], ['3', 'obs', 'Observacional'], ['5', 'guide', 'Guía clínica']].map(([lvl, cls, lbl]) => (
          <div key={lvl} style={styles.legendItem}>
            <div style={{ ...styles.levelBadge, background: levelColors[cls].bg, color: levelColors[cls].color }}>{lvl}</div>
            <span style={styles.legendLabel}>{lbl}</span>
          </div>
        ))}
      </div>

      <div style={styles.list}>
        {filtered.map((s, i) => {
          const lc = levelColors[s.levelClass] || levelColors.obs;
          return (
            <div key={i} style={styles.item}>
              <div style={{ ...styles.levelBadge, background: lc.bg, color: lc.color, minWidth: 40, height: 40, borderRadius: 8 }}>{s.level}</div>
              <div style={styles.body}>
                <div style={styles.itemTitle}>{s.title}</div>
                <div style={styles.itemAuthors}>{s.authors} · {s.year}</div>
                <div style={styles.itemJournal}>{s.journal}</div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && <div style={styles.empty}>No se encontraron estudios.</div>}
      </div>
    </div>
  );
}

const styles = {
  searchBar: { display: 'flex', alignItems: 'center', background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '0 12px', gap: 8, marginBottom: '1.5rem' },
  searchIcon: { color: 'var(--text-muted)', fontSize: 16 },
  searchInput: { flex: 1, border: 'none', outline: 'none', fontSize: 13.5, padding: '10px 0', background: 'transparent', color: 'var(--text)' },
  filters: { display: 'flex', gap: 8, marginBottom: '1rem', flexWrap: 'wrap' },
  chip: { padding: '5px 12px', borderRadius: 20, fontSize: 12, border: '1px solid var(--border)', background: 'white', color: 'var(--text-muted)', cursor: 'pointer' },
  chipActive: { background: 'var(--teal)', borderColor: 'var(--teal)', color: 'white' },
  legendRow: { display: 'flex', gap: 12, marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' },
  legendItem: { display: 'flex', alignItems: 'center', gap: 6 },
  legendLabel: { fontSize: 11, color: 'var(--text-muted)' },
  levelBadge: { display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500, padding: '0 8px', borderRadius: 4, height: 24 },
  list: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  item: { background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', cursor: 'pointer' },
  body: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: 500, color: 'var(--text)', marginBottom: 4, lineHeight: 1.4 },
  itemAuthors: { fontSize: 12, color: 'var(--text-muted)' },
  itemJournal: { fontSize: 12, color: 'var(--teal)', marginTop: 2 },
  empty: { textAlign: 'center', color: 'var(--text-muted)', padding: '2rem', fontSize: 14 },
};

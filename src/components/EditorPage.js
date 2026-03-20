import React, { useState, useRef } from 'react';

export default function EditorPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState('');
  const [saved, setSaved] = useState(false);
  const editorRef = useRef(null);

  const execCmd = (cmd) => {
    document.execCommand(cmd, false, null);
    editorRef.current?.focus();
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={styles.container}>
      <div style={styles.toolbar}>
        {[['B', 'bold', 'Negrita'], ['I', 'italic', 'Cursiva'], ['U', 'underline', 'Subrayado']].map(([label, cmd, title]) => (
          <button key={cmd} title={title} onMouseDown={e => { e.preventDefault(); execCmd(cmd); }}
            style={{ ...styles.toolBtn, fontWeight: cmd === 'bold' ? 700 : 400, fontStyle: cmd === 'italic' ? 'italic' : 'normal', textDecoration: cmd === 'underline' ? 'underline' : 'none' }}>
            {label}
          </button>
        ))}
        <div style={styles.sep} />
        {[['H1', () => document.execCommand('formatBlock', false, 'h2')], ['H2', () => document.execCommand('formatBlock', false, 'h3')], ['Lista', () => document.execCommand('insertUnorderedList')]].map(([label, action]) => (
          <button key={label} onMouseDown={e => { e.preventDefault(); action(); editorRef.current?.focus(); }} style={styles.toolBtn}>{label}</button>
        ))}
        <div style={styles.sep} />
        <button style={styles.toolBtn} title="Cita" onMouseDown={e => { e.preventDefault(); document.execCommand('formatBlock', false, 'blockquote'); editorRef.current?.focus(); }}>"</button>
      </div>

      <div style={styles.meta}>
        <input
          type="text"
          placeholder="Título del artículo..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={styles.titleInput}
        />
        <div style={styles.metaRow}>
          <select value={category} onChange={e => setCategory(e.target.value)} style={styles.select}>
            <option value="">Categoría...</option>
            {['PICC', 'Catéter venoso central', 'Port-a-cath', 'Arterial', 'Técnica', 'Complicaciones'].map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={type} onChange={e => setType(e.target.value)} style={styles.select}>
            <option value="">Tipo...</option>
            {['Artículo clínico', 'Caso clínico', 'Protocolo', 'Revisión'].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div style={styles.editorBody}>
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          data-placeholder="Escribe aquí el contenido del artículo..."
          style={styles.editor}
          onInput={() => setSaved(false)}
        />
      </div>

      <div style={styles.footer}>
        {saved && <span style={styles.savedMsg}>✓ Borrador guardado</span>}
        <button style={styles.btnGhost} onClick={handleSave}>Guardar borrador</button>
        <button style={styles.btnPrimary}>Publicar artículo</button>
      </div>
    </div>
  );
}

const styles = {
  container: { background: 'white', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' },
  toolbar: { padding: '0.75rem 1rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' },
  toolBtn: { width: 30, height: 30, border: 'none', background: 'none', borderRadius: 5, cursor: 'pointer', color: 'var(--text-muted)', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans, sans-serif' },
  sep: { width: 1, height: 20, background: 'var(--border)', margin: '0 4px' },
  meta: { padding: '1.5rem 1.5rem 0' },
  titleInput: { width: '100%', fontFamily: 'Lora, serif', fontSize: 22, border: 'none', outline: 'none', color: 'var(--text)', fontWeight: 500, marginBottom: '0.75rem', background: 'transparent' },
  metaRow: { display: 'flex', gap: 8, marginBottom: '1rem' },
  select: { padding: '5px 10px', borderRadius: 6, fontSize: 12, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-muted)', cursor: 'pointer' },
  editorBody: { padding: '0 1.5rem 1.5rem', minHeight: 280 },
  editor: { minHeight: 260, outline: 'none', fontSize: 14.5, lineHeight: 1.8, color: 'var(--text)', fontFamily: 'DM Sans, sans-serif' },
  footer: { padding: '0.75rem 1.5rem', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, justifyContent: 'flex-end', alignItems: 'center' },
  savedMsg: { fontSize: 12, color: 'var(--teal)', marginRight: 'auto' },
  btnGhost: { padding: '7px 14px', borderRadius: 6, fontSize: 13, background: 'none', border: '1px solid var(--border)', color: 'var(--text-muted)', cursor: 'pointer' },
  btnPrimary: { padding: '7px 14px', borderRadius: 6, fontSize: 13, background: 'var(--teal)', border: 'none', color: 'white', cursor: 'pointer' },
};

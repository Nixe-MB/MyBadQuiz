/* ============================================================
   YEAR / SEMESTER SETUP
   - TERMS    : the tabs shown on the Subjects page. Add a row here for a new semester.
   - SUBJECT_META : which semester + stage each subject belongs to.
       stage "pre" = Prefinals, stage "fin" = Finals
   You can also put   term: "3-2", stage: "pre"   directly inside a subject file in /data
   (that overrides this table), so adding a card later is just: copy data/_template.js, edit, add one <script> line.
   ============================================================ */
window.TERMS = [
  { id: '3-1', label: '3rd Year · 1st Sem', icon: '📘' },
  { id: '3-2', label: '3rd Year · 2nd Sem', icon: '📗' },
  { id: '4-1', label: '4th Year · 1st Sem', icon: '📙' },
  { id: '4-2', label: '4th Year · 2nd Sem', icon: '📕' }
];
window.SUBJECT_META = {
  /* 3rd Year 1st Sem – Prefinals */
  csa: { term: '3-1', stage: 'pre' }, lcd: { term: '3-1', stage: 'pre' }, ddc: { term: '3-1', stage: 'pre' },
  fmss: { term: '3-1', stage: 'pre' }, econ: { term: '3-1', stage: 'pre' }, fcs: { term: '3-1', stage: 'pre' },
  /* 3rd Year 1st Sem – Finals (the Solid Edge CAD certification is a Finals exam too) */
  'csa-finals': { term: '3-1', stage: 'fin' }, 'lcd-finals': { term: '3-1', stage: 'fin' }, 'ddc-finals': { term: '3-1', stage: 'fin' },
  'fmss-finals': { term: '3-1', stage: 'fin' }, 'econ-finals': { term: '3-1', stage: 'fin' }, 'fcs-finals': { term: '3-1', stage: 'fin' },
  /* Computer-Aided Drafting and the Solid Edge CAD certification are both Finals */
  cad: { term: '3-1', stage: 'fin' }, solidedge: { term: '3-1', stage: 'fin' }
};

/* Sasonsa · şablonlar
   Her şablon: CSS değişkenleri (vars), Google Fonts bağlantısı ve PPTX dışa aktarımı
   için düz renkler (ppt). Yeni şablon eklemek için bu listeye bir nesne ekleyin. */
window.SASONSA_THEMES = [
  {
    id: 'premium',
    name: 'Premium Kurumsal',
    desc: 'Krem zemin, lacivert ve altın; ince çizgili üst ve alt bilgi. Her slayt için tasarım seçenekleri.',
    fonts: 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap',
    starter: 'premium',
    vars: {
      '--f-head': '"Lato", "Segoe UI", sans-serif', '--f-body': '"Lato", "Segoe UI", sans-serif',
      '--bg': '#f5f6f0', '--bg-rgb': '245, 246, 240', '--bg-2': '#e9ebe3',
      '--ink': '#12232f', '--ink-2': '#2c3b46', '--muted': '#55636e', '--faint': 'rgba(18,35,47,.45)', '--ghost': 'rgba(18,35,47,.06)',
      '--accent': '#d4a64e', '--accent-rgb': '212, 166, 78', '--accent-2': '#e8c47c', '--accent-3': '#a87d2a', '--on-accent': '#12232f',
      '--glow-rgb': '212, 166, 78', '--glow-a': '.08', '--glow-text': '#8a6420',
      '--line': 'rgba(18,35,47,.12)', '--line-2': 'rgba(18,35,47,.22)', '--card': '#ffffff', '--card-2': '#ffffff',
      '--glass': 'rgba(255,255,255,.75)', '--grid-c': 'rgba(18,35,47,.04)', '--grid-op': '.5', '--radius': '0px',
      '--rule': '#d9dcd5', '--label': '#55636e', '--panel': '#11212e', '--panel-ink': '#ffffff', '--panel-muted': '#c9d2d9', '--foot': '#55636e'
    },
    alt: { '--bg': '#11212e', '--bg-rgb': '17, 33, 46', '--bg-2': '#1a2e3e', '--ink': '#ffffff', '--ink-2': '#e3e8ec', '--muted': '#c9d2d9', '--faint': 'rgba(255,255,255,.45)', '--ghost': 'rgba(255,255,255,.06)',
      '--line': 'rgba(255,255,255,.14)', '--line-2': 'rgba(255,255,255,.25)', '--card': 'rgba(255,255,255,.06)', '--card-2': 'rgba(255,255,255,.1)', '--glass': 'rgba(17,33,46,.6)', '--grid-c': 'rgba(255,255,255,.03)',
      '--rule': '#d4a64e', '--label': '#d4a64e', '--panel': '#1d3446', '--panel-ink': '#ffffff', '--panel-muted': '#c9d2d9', '--foot': '#ffffff' },
    ppt: { head: 'Lato', body: 'Lato', bg: 'F5F6F0', bg2: 'E9EBE3', ink: '12232F', ink2: '2C3B46', muted: '55636E', faint: '8A949B', accent: 'D4A64E', onAccent: '12232F', card: 'FFFFFF', line: 'D9DCD5', glow: 'F3E6CB', glowText: '8A6420',
      rule: 'D9DCD5', label: '55636E', panel: '11212E', panelInk: 'FFFFFF', panelMuted: 'C9D2D9', foot: '55636E' },
    pptAlt: { bg: '11212E', bg2: '1A2E3E', ink: 'FFFFFF', ink2: 'E3E8EC', muted: 'C9D2D9', faint: '8C99A4', accent: 'D4A64E', card: '1B2C3A', line: '2E4252', rule: 'D4A64E', label: 'D4A64E', panel: '1D3446', panelInk: 'FFFFFF', panelMuted: 'C9D2D9', foot: 'FFFFFF' }
  },
  {
    id: 'anka',
    name: 'Anka Lacivert',
    desc: 'Lacivert zemin, altın vurgu. Kurumsal ve teknik sunumlar için.',
    fonts: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600&display=swap',
    vars: {
      '--f-head': '"Barlow Condensed", "Arial Narrow", sans-serif', '--f-body': '"Inter", system-ui, "Segoe UI", sans-serif',
      '--bg': '#0b1826', '--bg-rgb': '11, 24, 38', '--bg-2': '#12263b',
      '--ink': '#eef3f8', '--ink-2': '#c8d5e2', '--muted': '#9db0c4', '--faint': 'rgba(255,255,255,.4)', '--ghost': 'rgba(255,255,255,.07)',
      '--accent': '#d8a94e', '--accent-rgb': '216, 169, 78', '--accent-2': '#f0cd84', '--accent-3': '#a77a2c', '--on-accent': '#0b1826',
      '--glow-rgb': '42, 99, 168', '--glow-a': '.28', '--glow-text': '#a9c8ee',
      '--line': 'rgba(255,255,255,.12)', '--line-2': 'rgba(255,255,255,.22)', '--card': 'rgba(255,255,255,.045)', '--card-2': 'rgba(255,255,255,.09)',
      '--glass': 'rgba(8,18,30,.45)', '--grid-c': 'rgba(255,255,255,.035)', '--grid-op': '.5', '--radius': '22px'
    },
    ppt: { head: 'Barlow Condensed', body: 'Inter', bg: '0B1826', bg2: '12263B', ink: 'EEF3F8', ink2: 'C8D5E2', muted: '9DB0C4', faint: '6F8294', accent: 'D8A94E', onAccent: '0B1826', card: '16232F', line: '2B3846', glow: '1B3A5E', glowText: 'A9C8EE' },
    alt: { '--bg': '#f4f6f8', '--bg-rgb': '244, 246, 248', '--bg-2': '#e6ebf0', '--ink': '#0b1826', '--ink-2': '#2a3a4b', '--muted': '#5a6b7d', '--faint': 'rgba(11,24,38,.45)', '--ghost': 'rgba(11,24,38,.06)',
      '--accent': '#b8862e', '--accent-rgb': '184, 134, 46', '--line': 'rgba(11,24,38,.12)', '--line-2': 'rgba(11,24,38,.22)', '--card': '#ffffff', '--card-2': '#ffffff', '--glass': 'rgba(255,255,255,.7)', '--grid-c': 'rgba(11,24,38,.05)',
      '--rule': 'rgba(11,24,38,.15)', '--label': '#a77a2c', '--panel': '#0b1826', '--panel-ink': '#eef3f8', '--panel-muted': '#9db0c4', '--foot': '#5a6b7d' },
    pptAlt: { bg: 'F4F6F8', bg2: 'E6EBF0', ink: '0B1826', ink2: '2A3A4B', muted: '5A6B7D', faint: '8A97A5', accent: 'B8862E', card: 'FFFFFF', line: 'D5DCE3', rule: 'D5DCE3', label: 'A77A2C', panel: '0B1826', panelInk: 'EEF3F8', panelMuted: '9DB0C4', foot: '5A6B7D' }
  },
  {
    id: 'kagit',
    name: 'Kâğıt',
    desc: 'Açık krem zemin, kiremit vurgu, serif başlıklar. Sade ve sıcak.',
    fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap',
    vars: {
      '--f-head': '"Fraunces", Georgia, serif', '--f-body': '"Inter", system-ui, "Segoe UI", sans-serif',
      '--bg': '#f5f1e8', '--bg-rgb': '245, 241, 232', '--bg-2': '#ebe4d6',
      '--ink': '#1f1b16', '--ink-2': '#3d362e', '--muted': '#6b6156', '--faint': 'rgba(31,27,22,.45)', '--ghost': 'rgba(31,27,22,.07)',
      '--accent': '#c0502e', '--accent-rgb': '192, 80, 46', '--accent-2': '#e0835f', '--accent-3': '#8f3519', '--on-accent': '#fff8f0',
      '--glow-rgb': '192, 80, 46', '--glow-a': '.10', '--glow-text': '#8f3519',
      '--line': 'rgba(31,27,22,.13)', '--line-2': 'rgba(31,27,22,.25)', '--card': 'rgba(255,255,255,.6)', '--card-2': 'rgba(255,255,255,.9)',
      '--glass': 'rgba(255,250,242,.75)', '--grid-c': 'rgba(31,27,22,.05)', '--grid-op': '.6', '--radius': '14px'
    },
    ppt: { head: 'Georgia', body: 'Inter', bg: 'F5F1E8', bg2: 'EBE4D6', ink: '1F1B16', ink2: '3D362E', muted: '6B6156', faint: '9A9086', accent: 'C0502E', onAccent: 'FFF8F0', card: 'FBF9F4', line: 'D9D2C5', glow: 'F2DCD2', glowText: '8F3519' },
    alt: { '--bg': '#1f1b16', '--bg-rgb': '31, 27, 22', '--bg-2': '#2a251f', '--ink': '#f5f1e8', '--ink-2': '#ddd5c7', '--muted': '#b0a594', '--faint': 'rgba(255,255,255,.4)', '--ghost': 'rgba(255,255,255,.06)',
      '--accent': '#e0835f', '--accent-rgb': '224, 131, 95', '--line': 'rgba(255,255,255,.12)', '--line-2': 'rgba(255,255,255,.22)', '--card': 'rgba(255,255,255,.05)', '--card-2': 'rgba(255,255,255,.09)', '--glass': 'rgba(31,27,22,.5)', '--grid-c': 'rgba(255,255,255,.035)',
      '--rule': '#e0835f', '--label': '#e0835f', '--panel': '#2f2923', '--panel-ink': '#f5f1e8', '--panel-muted': '#b0a594', '--foot': '#b0a594' },
    pptAlt: { bg: '1F1B16', bg2: '2A251F', ink: 'F5F1E8', ink2: 'DDD5C7', muted: 'B0A594', faint: '847A6D', accent: 'E0835F', card: '29241E', line: '3A342D', rule: 'E0835F', label: 'E0835F', panel: '2F2923', panelInk: 'F5F1E8', panelMuted: 'B0A594', foot: 'B0A594' }
  },
  {
    id: 'orman',
    name: 'Orman',
    desc: 'Koyu yeşil zemin, limon vurgu. Tarım, çevre ve enerji konuları için.',
    fonts: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap',
    vars: {
      '--f-head': '"Space Grotesk", "Segoe UI", sans-serif', '--f-body': '"Inter", system-ui, "Segoe UI", sans-serif',
      '--bg': '#0e1d16', '--bg-rgb': '14, 29, 22', '--bg-2': '#15291f',
      '--ink': '#eef5ef', '--ink-2': '#cfdfd3', '--muted': '#97ad9e', '--faint': 'rgba(255,255,255,.4)', '--ghost': 'rgba(255,255,255,.07)',
      '--accent': '#b9dc6a', '--accent-rgb': '185, 220, 106', '--accent-2': '#dcf2a6', '--accent-3': '#7fa33a', '--on-accent': '#0e1d16',
      '--glow-rgb': '46, 140, 100', '--glow-a': '.26', '--glow-text': '#a6dcc2',
      '--line': 'rgba(255,255,255,.12)', '--line-2': 'rgba(255,255,255,.22)', '--card': 'rgba(255,255,255,.045)', '--card-2': 'rgba(255,255,255,.09)',
      '--glass': 'rgba(10,22,16,.5)', '--grid-c': 'rgba(255,255,255,.035)', '--grid-op': '.5', '--radius': '26px'
    },
    ppt: { head: 'Space Grotesk', body: 'Inter', bg: '0E1D16', bg2: '15291F', ink: 'EEF5EF', ink2: 'CFDFD3', muted: '97AD9E', faint: '6E8276', accent: 'B9DC6A', onAccent: '0E1D16', card: '19281F', line: '2C3B32', glow: '1C4A36', glowText: 'A6DCC2' },
    alt: { '--bg': '#f1f5ef', '--bg-rgb': '241, 245, 239', '--bg-2': '#e2eadf', '--ink': '#0e1d16', '--ink-2': '#2b3d33', '--muted': '#5b6f62', '--faint': 'rgba(14,29,22,.45)', '--ghost': 'rgba(14,29,22,.06)',
      '--accent': '#5f8a22', '--accent-rgb': '95, 138, 34', '--line': 'rgba(14,29,22,.12)', '--line-2': 'rgba(14,29,22,.22)', '--card': '#ffffff', '--card-2': '#ffffff', '--glass': 'rgba(255,255,255,.7)', '--grid-c': 'rgba(14,29,22,.05)',
      '--rule': 'rgba(14,29,22,.15)', '--label': '#5f8a22', '--panel': '#0e1d16', '--panel-ink': '#eef5ef', '--panel-muted': '#97ad9e', '--foot': '#5b6f62' },
    pptAlt: { bg: 'F1F5EF', bg2: 'E2EADF', ink: '0E1D16', ink2: '2B3D33', muted: '5B6F62', faint: '8C9A90', accent: '5F8A22', card: 'FFFFFF', line: 'D3DCD0', rule: 'D3DCD0', label: '5F8A22', panel: '0E1D16', panelInk: 'EEF5EF', panelMuted: '97AD9E', foot: '5B6F62' }
  },
  {
    id: 'grafit',
    name: 'Grafit',
    desc: 'Grafit siyah zemin, elektrik mavisi. Teknoloji ve ürün tanıtımları için.',
    fonts: 'https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Inter:wght@400;500;600&display=swap',
    vars: {
      '--f-head': '"Sora", "Segoe UI", sans-serif', '--f-body': '"Inter", system-ui, "Segoe UI", sans-serif',
      '--bg': '#111316', '--bg-rgb': '17, 19, 22', '--bg-2': '#1a1d22',
      '--ink': '#f2f4f7', '--ink-2': '#cdd3db', '--muted': '#959ead', '--faint': 'rgba(255,255,255,.4)', '--ghost': 'rgba(255,255,255,.06)',
      '--accent': '#4da3ff', '--accent-rgb': '77, 163, 255', '--accent-2': '#9ccbff', '--accent-3': '#2161b8', '--on-accent': '#0b1220',
      '--glow-rgb': '120, 80, 220', '--glow-a': '.22', '--glow-text': '#c4b3f5',
      '--line': 'rgba(255,255,255,.11)', '--line-2': 'rgba(255,255,255,.2)', '--card': 'rgba(255,255,255,.04)', '--card-2': 'rgba(255,255,255,.08)',
      '--glass': 'rgba(12,14,18,.5)', '--grid-c': 'rgba(255,255,255,.03)', '--grid-op': '.5', '--radius': '16px'
    },
    ppt: { head: 'Sora', body: 'Inter', bg: '111316', bg2: '1A1D22', ink: 'F2F4F7', ink2: 'CDD3DB', muted: '959EAD', faint: '6A717C', accent: '4DA3FF', onAccent: '0B1220', card: '1A1C20', line: '2D3036', glow: '2A2347', glowText: 'C4B3F5' },
    alt: { '--bg': '#f3f4f6', '--bg-rgb': '243, 244, 246', '--bg-2': '#e5e7eb', '--ink': '#111316', '--ink-2': '#2c3036', '--muted': '#5d6470', '--faint': 'rgba(17,19,22,.45)', '--ghost': 'rgba(17,19,22,.06)',
      '--accent': '#2161b8', '--accent-rgb': '33, 97, 184', '--line': 'rgba(17,19,22,.12)', '--line-2': 'rgba(17,19,22,.22)', '--card': '#ffffff', '--card-2': '#ffffff', '--glass': 'rgba(255,255,255,.7)', '--grid-c': 'rgba(17,19,22,.05)',
      '--rule': 'rgba(17,19,22,.15)', '--label': '#2161b8', '--panel': '#111316', '--panel-ink': '#f2f4f7', '--panel-muted': '#959ead', '--foot': '#5d6470' },
    pptAlt: { bg: 'F3F4F6', bg2: 'E5E7EB', ink: '111316', ink2: '2C3036', muted: '5D6470', faint: '8B9099', accent: '2161B8', card: 'FFFFFF', line: 'D6D9DE', rule: 'D6D9DE', label: '2161B8', panel: '111316', panelInk: 'F2F4F7', panelMuted: '959EAD', foot: '5D6470' }
  }
];

/* Slayt bazında "koyu/açık zemin" (tone-alt): her şablonun alt renkleri --alt-* olarak eklenir;
   slides-css'teki .tone-alt kuralı bunları asıl değişkenlerin yerine koyar. */
window.SASONSA_ALT_KEYS = ['bg', 'bg-rgb', 'bg-2', 'ink', 'ink-2', 'muted', 'faint', 'ghost', 'accent', 'accent-rgb', 'line', 'line-2', 'card', 'card-2', 'glass', 'grid-c', 'rule', 'label', 'panel', 'panel-ink', 'panel-muted', 'foot'];
window.SASONSA_THEMES.forEach(t => {
  const v = t.vars, base = { '--rule': v['--line-2'], '--label': v['--accent'], '--panel': v['--bg-2'], '--panel-ink': v['--ink'], '--panel-muted': v['--muted'], '--foot': v['--muted'] };
  Object.entries(base).forEach(([k, x]) => { if (!(k in v)) v[k] = x; });
  const a = t.alt || {};
  window.SASONSA_ALT_KEYS.forEach(k => { v['--alt-' + k] = a['--' + k] != null ? a['--' + k] : v['--' + k]; });
  const p = t.ppt, pb = { rule: p.line, label: p.accent, panel: p.bg2, panelInk: p.ink, panelMuted: p.muted, foot: p.muted };
  Object.entries(pb).forEach(([k, x]) => { if (!(k in p)) p[k] = x; });
  t.pptAlt = Object.assign({}, p, t.pptAlt || {});
});

window.SASONSA_THEME = id => window.SASONSA_THEMES.find(t => t.id === id) || window.SASONSA_THEMES.find(t => t.id === 'anka');
window.SASONSA_THEME_STYLE = t => '.deck{' + Object.entries(t.vars).map(([k, v]) => k + ':' + v).join(';') + '}';

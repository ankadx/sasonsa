/* Sasonsa · şablonlar
   Her şablon: CSS değişkenleri (vars), Google Fonts bağlantısı ve PPTX dışa aktarımı
   için düz renkler (ppt). Yeni şablon eklemek için bu listeye bir nesne ekleyin. */
window.SASONSA_THEMES = [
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
    ppt: { head: 'Barlow Condensed', body: 'Inter', bg: '0B1826', bg2: '12263B', ink: 'EEF3F8', ink2: 'C8D5E2', muted: '9DB0C4', faint: '6F8294', accent: 'D8A94E', onAccent: '0B1826', card: '16232F', line: '2B3846', glow: '1B3A5E', glowText: 'A9C8EE' }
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
    ppt: { head: 'Georgia', body: 'Inter', bg: 'F5F1E8', bg2: 'EBE4D6', ink: '1F1B16', ink2: '3D362E', muted: '6B6156', faint: '9A9086', accent: 'C0502E', onAccent: 'FFF8F0', card: 'FBF9F4', line: 'D9D2C5', glow: 'F2DCD2', glowText: '8F3519' }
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
    ppt: { head: 'Space Grotesk', body: 'Inter', bg: '0E1D16', bg2: '15291F', ink: 'EEF5EF', ink2: 'CFDFD3', muted: '97AD9E', faint: '6E8276', accent: 'B9DC6A', onAccent: '0E1D16', card: '19281F', line: '2C3B32', glow: '1C4A36', glowText: 'A6DCC2' }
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
    ppt: { head: 'Sora', body: 'Inter', bg: '111316', bg2: '1A1D22', ink: 'F2F4F7', ink2: 'CDD3DB', muted: '959EAD', faint: '6A717C', accent: '4DA3FF', onAccent: '0B1220', card: '1A1C20', line: '2D3036', glow: '2A2347', glowText: 'C4B3F5' }
  }
];

window.SASONSA_THEME = id => window.SASONSA_THEMES.find(t => t.id === id) || window.SASONSA_THEMES[0];
window.SASONSA_THEME_STYLE = t => '.deck{' + Object.entries(t.vars).map(([k, v]) => k + ':' + v).join(';') + '}';

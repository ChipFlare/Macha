// Autofill helper injected into web pages. Saved details are fetched only when the user clicks the bubble.
const { ipcRenderer } = require('electron');
const AC = { email: 'email', tel: 'tel', 'postal-code': 'zip', 'address-level2': 'city', 'address-level1': 'region', country: 'country', 'country-name': 'country', 'street-address': 'address', 'address-line1': 'address', organization: 'org', name: 'name', 'given-name': 'first', 'family-name': 'last' };
const MAP = [['email', /e-?mail/i], ['tel', /phone|tel|mobile/i], ['zip', /zip|postal|postcode/i], ['city', /city|town/i], ['region', /state|province|region/i], ['country', /country/i], ['address', /address|street|addr/i], ['org', /company|organi[sz]ation/i], ['first', /first|given/i], ['last', /last|family|surname/i], ['name', /name/i]];
const kind = el => { if (!el || el.tagName !== 'INPUT' || /^(password|hidden|checkbox|radio|file|submit|button|number|date)$/.test(el.type) || el.readOnly || el.disabled) return null;
  const ac = (el.getAttribute('autocomplete') || '').split(' ').pop(); if (AC[ac]) return AC[ac]; if (el.type === 'email') return 'email'; if (el.type === 'tel') return 'tel';
  const s = [el.name, el.id, el.placeholder, el.getAttribute('aria-label')].join(' '); for (const [k, r] of MAP) if (r.test(s)) return k; return null; };
const setVal = (el, v) => { const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); d.set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
let host = null; const drop = () => { host?.remove(); host = null; };
addEventListener('focusin', async e => {
  const el = e.target; drop(); if (!/^https?:$/.test(location.protocol) || !kind(el)) return; if (!(await ipcRenderer.invoke('autofill-has'))) return;
  host = document.createElement('div'); const r = el.getBoundingClientRect(), sh = host.attachShadow({ mode: 'closed' });
  host.style.cssText = `position:fixed;z-index:2147483647;left:${Math.max(4, r.left)}px;top:${r.bottom + 4}px`;
  sh.innerHTML = '<style>button{font:13px system-ui;padding:8px 12px;border:0;border-radius:10px;background:#2f7d4f;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.25);cursor:pointer}</style><button>Fill saved details</button>';
  sh.querySelector('button').onmousedown = async ev => { ev.preventDefault(); const d = await ipcRenderer.invoke('autofill-get'); if (!d) return; const fn = (d.name || '').split(' ');
    const val = { ...d, first: fn[0] || '', last: fn.slice(1).join(' ') }; const scope = el.form || document;
    scope.querySelectorAll('input').forEach(i => { const k = kind(i); if (k && val[k] && !i.value) setVal(i, val[k]); }); if (!el.value && val[kind(el)]) setVal(el, val[kind(el)]); drop(); };
  document.documentElement.append(host);
}, true);
addEventListener('scroll', drop, true); addEventListener('keydown', e => { if (e.key === 'Escape') drop(); }, true);

/* Roborock Cleaning Manager - MIT License */
const RRC_VERSION = "0.1.1";

const RRC_T = {
  en: {
    start: "Start", pause: "Pause", resume: "Resume", home: "Dock", rooms: "Rooms",
    whole: "No room selected = whole home", fan: "Suction", passes: "Passes",
    battery: "Battery", unavailable: "Unavailable",
    e_vacuum: "Vacuum", e_rooms: "Rooms", e_load: "Load rooms from vacuum",
    e_loading: "Loading\u2026", e_loaded: "rooms loaded", e_fail: "Could not load rooms. Add them manually below.",
    e_show: "show", e_pre: "pre-selected", e_add: "Add room manually", e_id: "Segment ID", e_name: "Name",
    e_fan: "Suction levels", e_default: "Default", e_none: "\u2013 current \u2013",
    e_selects: "Additional settings of this device", e_noselects: "No select entities found for this device.",
    e_opts: "Display", e_img: "Show status picture", e_rep: "Show passes", e_step: "Step",
    e_hint: "Rooms are read with roborock.get_maps. The robot must have a saved map."
  },
  de: {
    start: "Start", pause: "Pause", resume: "Fortsetzen", home: "Zur Station", rooms: "R\u00e4ume",
    whole: "Kein Raum gew\u00e4hlt = ganze Wohnung", fan: "Saugstufe", passes: "Durchg\u00e4nge",
    battery: "Akku", unavailable: "Nicht verf\u00fcgbar",
    e_vacuum: "Saugroboter", e_rooms: "R\u00e4ume", e_load: "R\u00e4ume vom Roboter laden",
    e_loading: "Lade\u2026", e_loaded: "R\u00e4ume geladen", e_fail: "R\u00e4ume konnten nicht geladen werden. Unten manuell hinzuf\u00fcgen.",
    e_show: "anzeigen", e_pre: "vorausgew\u00e4hlt", e_add: "Raum manuell hinzuf\u00fcgen", e_id: "Segment-ID", e_name: "Name",
    e_fan: "Saugstufen", e_default: "Standard", e_none: "\u2013 aktuell \u2013",
    e_selects: "Weitere Einstellungen dieses Ger\u00e4ts", e_noselects: "Keine Auswahl-Entit\u00e4ten f\u00fcr dieses Ger\u00e4t gefunden.",
    e_opts: "Anzeige", e_img: "Statusbild anzeigen", e_rep: "Durchg\u00e4nge anzeigen", e_step: "Schritt",
    e_hint: "Die R\u00e4ume kommen \u00fcber roborock.get_maps. Der Roboter braucht eine gespeicherte Karte."
  }
};
const rrcT = (h, k) => {
  const l = (h && h.language || "en").slice(0, 2);
  return (RRC_T[l] || RRC_T.en)[k] || RRC_T.en[k] || k;
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- built-in status pictures (original artwork) ---------- */
const RRC_ART = (() => {
  const defs = (glow) => `<defs>
<linearGradient id="top" x1="0" y1="-1" x2="0" y2="1"><stop stop-color="#3b3f47"/><stop offset="1" stop-color="#1c1e22"/></linearGradient>
<linearGradient id="side" x1="-1" x2="1"><stop stop-color="#55595f"/><stop offset=".5" stop-color="#8a8f96"/><stop offset="1" stop-color="#43464c"/></linearGradient>
<linearGradient id="dock" x1="0" x2="1"><stop stop-color="#44474e"/><stop offset=".5" stop-color="#2c2e33"/><stop offset="1" stop-color="#1d1f23"/></linearGradient>
<radialGradient id="glow"><stop stop-color="${glow}" stop-opacity=".45"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
<radialGradient id="sh"><stop stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>`;
  const robot = (brush = "") => `<ellipse cy="24" rx="82" ry="14" fill="url(#sh)"/>${brush}
<path d="M-70 0v16a70 16 0 0 0 140 0V0Z" fill="url(#side)"/>
<ellipse rx="70" ry="16" fill="url(#top)"/>
<path d="M-70 0a70 16 0 0 0 140 0" fill="none" stroke="#9aa0a8" stroke-width="1" opacity=".6"/>
<rect x="-15" y="-13" width="30" height="8" fill="#2a2d32"/><ellipse cy="-13" rx="15" ry="4.5" fill="#4b4f57"/>
<rect x="-17" y="7" width="34" height="9" rx="3.5" fill="#15171a"/><circle cx="-6" cy="11.5" r="1.8" fill="#6ad1ff"/><circle cx="6" cy="11.5" r="1.8" fill="#6ad1ff"/>`;
  const brush = `<g transform="translate(-60 20) scale(1 .35)"><g class="br"><path d="M0 0L30 4M0 0L-18 26M0 0L-12 -28" stroke="#111" stroke-width="3.5" stroke-linecap="round"/></g></g>`;
  const dock = (empty) => `<ellipse cx="200" cy="208" rx="105" ry="12" fill="url(#sh)"/>
<path d="M118 196h164l12 14H106Z" fill="#2a2c31"/>
<rect x="140" y="24" width="120" height="150" rx="9" fill="url(#dock)"/>
<path d="M146 22h52v6h-52zM202 22h52v6h-52z" fill="#202227"/>
<path d="M140 104h120" stroke="#15161a" stroke-width="2"/>
${[160, 180, 200, 220, 240].map((x) => `<path d="M${x} 30v140" stroke="#fff" opacity=".04" stroke-width="8"/>`).join("")}
<rect x="140" y="150" width="120" height="50" fill="${empty ? "#121316" : "#17181b"}"/>`;
  const wrap = (css, body, glow = "#4a86e8") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250">${defs(glow)}<style>.br{animation:r .6s linear infinite}@keyframes r{to{transform:rotate(-360deg)}}@keyframes p{50%{opacity:.35}}${css}</style><ellipse class="g" cx="200" cy="130" rx="190" ry="125" fill="url(#glow)"/>${body}</svg>`;
  const at = (x, y, s, inner, cls = "") => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${inner}</g></g>`;
  const dust = [...Array(7)].map((_, i) => `<circle class="d" style="animation-delay:-${(i * 0.27).toFixed(2)}s" cx="${-80 - (i * 11) % 30}" cy="${8 + (i * 7) % 18}" r="${1.5 + (i % 3)}" fill="#cfd8e8"/>`).join("");
  const lines = [[20, 215, 60], [170, 232, 50], [300, 210, 70], [80, 244, 90], [250, 247, 80]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="2" rx="1" fill="#9fb3d6" opacity=".35"/>`).join("");
  return {
    docked: wrap(".g,.l{animation:p 3s ease-in-out infinite}", dock() + at(200, 180, 0.85, robot()) + `<circle class="l" cx="200" cy="40" r="3" fill="#4ce68a"/>`),
    cleaning: wrap(`.mv{animation:mv 6s ease-in-out infinite alternate}@keyframes mv{from{transform:translateX(-70px)}to{transform:translateX(70px)}}
.fl{animation:fl 2.5s linear infinite}@keyframes fl{to{transform:translateX(-400px)}}
.d{animation:d 1.8s linear infinite}@keyframes d{0%{opacity:0;transform:translate(0,0)}30%{opacity:.9}100%{opacity:0;transform:translate(70px,-4px)}}
.bob{animation:b .5s ease-in-out infinite alternate}@keyframes b{to{transform:translateY(-1.5px)}}`,
      `<g class="fl">${lines}<g transform="translate(400)">${lines}</g></g><g class="mv">${at(200, 185, 1.15, robot(brush) + dust, "bob")}</g>`),
    returning: wrap(`.in{animation:in 4.5s ease-in-out infinite}@keyframes in{0%{transform:translate(0,45px) scale(1.35);opacity:0}15%{opacity:1}75%,94%{transform:none;opacity:1}100%{transform:none;opacity:0}}`,
      dock(true) + `<g transform="translate(200 180)"><g class="in">${at(0, 0, 0.85, robot())}</g></g>`),
    paused: wrap(".pb{animation:p 2s ease-in-out infinite}", at(200, 190, 1.15, robot()) + `<g class="pb" fill="#fff" opacity=".9"><rect x="184" y="70" width="11" height="44" rx="4"/><rect x="205" y="70" width="11" height="44" rx="4"/></g>`),
    idle: wrap("", at(200, 190, 1.15, robot())),
    error: wrap(".g,.w{animation:p 1.2s ease-in-out infinite}", at(200, 190, 1.15, robot()) + `<g class="w"><path d="M200 62l34 60h-68z" fill="#ff5a4f" stroke="#ff5a4f" stroke-width="8" stroke-linejoin="round"/><path d="M200 80v20M200 111v.5" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`, "#e0483f"),
  };
})();
const RRC_STATE_ART = { docked: "docked", cleaning: "cleaning", returning: "returning", paused: "paused", idle: "idle", error: "error" };

const rrcDeviceEntities = (hass, entity) => {
  const dev = hass.entities && hass.entities[entity] && hass.entities[entity].device_id;
  if (!dev) return [];
  return Object.values(hass.entities).filter((e) => e.device_id === dev).map((e) => e.entity_id);
};
const rrcOptLabel = (hass, st, opt) => {
  try { if (hass.formatEntityState) return hass.formatEntityState(st, opt); } catch (e) { /* ignore */ }
  return String(opt).replace(/_/g, " ");
};
const rrcAttrLabel = (hass, st, attr, val) => {
  try { if (hass.formatEntityAttributeValue) return hass.formatEntityAttributeValue(st, attr, val); } catch (e) { /* ignore */ }
  return String(val).replace(/_/g, " ");
};
const rrcName = (hass, eid) => {
  const st = hass.states[eid];
  let n = (st && st.attributes.friendly_name) || eid;
  const dev = hass.entities && hass.entities[eid] && hass.devices && hass.devices[hass.entities[eid].device_id];
  const dn = dev && (dev.name_by_user || dev.name);
  if (dn && n.startsWith(dn + " ")) n = n.slice(dn.length + 1);
  return n;
};

/* ---------- card ---------- */
class RcmCard extends HTMLElement {
  static getConfigElement() { return document.createElement("roborock-cleaning-manager-editor"); }
  static getStubConfig(hass) {
    return { entity: Object.keys(hass.states).find((e) => e.startsWith("vacuum.")) || "", rooms: [] };
  }
  setConfig(c) {
    if (!c || !c.entity) throw new Error("entity is required");
    this._c = { show_image: true, show_repeat: true, rooms: [], selects: [], defaults: {}, ...c };
    this._sel = new Set((this._c.rooms || []).filter((r) => r.preselect && !r.hide).map((r) => String(r.id)));
    this._choice = { ...(this._c.defaults || {}) };
    this._repeat = this._c.defaults && this._c.defaults.repeat ? Number(this._c.defaults.repeat) : 1;
    this._built = false;
    if (this._h) this._build();
  }
  set hass(h) { this._h = h; if (!this._built) this._build(); else this._update(); }
  getCardSize() { return 7; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }

  _build() {
    if (!this._c || !this._h) return;
    const h = this._h, c = this._c, st = h.states[c.entity];
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (!st) { this.shadowRoot.innerHTML = `<ha-card><div style="padding:16px">${esc(c.entity)}: ${rrcT(h, "unavailable")}</div></ha-card>`; return; }
    if (this._choice.fan_speed === undefined) this._choice.fan_speed = st.attributes.fan_speed;
    const fans = c.fan_speeds && c.fan_speeds.length ? c.fan_speeds : st.attributes.fan_speed_list || [];
    const selects = (c.selects || []).filter((s) => h.states[s]);
    selects.forEach((s) => { if (this._choice[s] === undefined) this._choice[s] = h.states[s].state; });
    const rooms = (c.rooms || []).filter((r) => !r.hide);
    const dd = (key, label, opts, cur, fmt) => `<label class="dd"><span>${esc(label)}</span><select data-k="${esc(key)}">${opts.map((o) => `<option value="${esc(o)}"${o === cur ? " selected" : ""}>${esc(fmt(o))}</option>`).join("")}</select></label>`;
    this.shadowRoot.innerHTML = `<style>
ha-card{overflow:hidden}
.img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;background:var(--secondary-background-color)}
.body{padding:12px 16px 16px;display:flex;flex-direction:column;gap:12px}
.head{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.name{font-size:1.15em;font-weight:500}.stat{color:var(--secondary-text-color)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
.dd{display:flex;flex-direction:column;gap:4px;font-size:.85em;color:var(--secondary-text-color)}
select{font:inherit;font-size:1rem;padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)}
.rooms{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}
.room{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;border:1px solid var(--divider-color);cursor:pointer;user-select:none}
.room.on{border-color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 14%,transparent)}
.box{width:18px;height:18px;border-radius:4px;border:2px solid var(--secondary-text-color);display:grid;place-items:center;flex:none}
.on .box{background:var(--primary-color);border-color:var(--primary-color)}
.on .box:after{content:"";width:5px;height:9px;border:solid var(--text-primary-color,#fff);border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg)}
.hint{font-size:.8em;color:var(--secondary-text-color)}
.rep{display:flex;gap:6px;align-items:center}.rep span{font-size:.85em;color:var(--secondary-text-color);margin-right:4px}
.chip{padding:6px 12px;border-radius:16px;border:1px solid var(--divider-color);cursor:pointer}.chip.on{background:var(--primary-color);color:var(--text-primary-color,#fff);border-color:var(--primary-color)}
.btns{display:flex;gap:8px}
button{flex:1;font:inherit;padding:10px;border-radius:10px;border:none;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color)}
button.go{background:var(--primary-color);color:var(--text-primary-color,#fff);font-weight:500}
button:disabled{opacity:.45;cursor:default}
</style><ha-card>
${c.show_image ? `<img class="img" alt="">` : ""}
<div class="body">
<div class="head"><span class="name">${esc(c.name || st.attributes.friendly_name || c.entity)}</span><span class="stat"></span></div>
${fans.length || selects.length ? `<div class="grid">${fans.length ? dd("fan_speed", rrcT(h, "fan"), fans, this._choice.fan_speed, (o) => rrcAttrLabel(h, st, "fan_speed", o)) : ""}${selects.map((s) => dd(s, rrcName(h, s), h.states[s].attributes.options || [], this._choice[s], (o) => rrcOptLabel(h, h.states[s], o))).join("")}</div>` : ""}
${rooms.length ? `<div><div class="rooms">${rooms.map((r) => `<div class="room${this._sel.has(String(r.id)) ? " on" : ""}" data-r="${esc(r.id)}"><span class="box"></span>${esc(r.name || r.id)}</div>`).join("")}</div><div class="hint">${rrcT(h, "whole")}</div></div>` : ""}
${c.show_repeat ? `<div class="rep"><span>${rrcT(h, "passes")}</span>${[1, 2, 3].map((n) => `<span class="chip${n === this._repeat ? " on" : ""}" data-n="${n}">${n}\u00d7</span>`).join("")}</div>` : ""}
<div class="btns"><button class="go" data-a="start">${rrcT(h, "start")}</button><button data-a="pause"></button><button data-a="home">${rrcT(h, "home")}</button></div>
</div></ha-card>`;
    const R = this.shadowRoot;
    R.querySelectorAll("select").forEach((s) => s.addEventListener("change", () => { this._choice[s.dataset.k] = s.value; }));
    R.querySelectorAll(".room").forEach((el) => el.addEventListener("click", () => {
      const id = el.dataset.r;
      this._sel.has(id) ? this._sel.delete(id) : this._sel.add(id);
      el.classList.toggle("on", this._sel.has(id));
    }));
    R.querySelectorAll(".chip").forEach((el) => el.addEventListener("click", () => {
      this._repeat = Number(el.dataset.n);
      R.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === el));
    }));
    R.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => this._action(b.dataset.a)));
    this._built = true; this._lastState = undefined;
    this._update();
  }

  _battery() {
    const h = this._h, e = this._c.entity;
    const b = rrcDeviceEntities(h, e).find((x) => h.states[x] && h.states[x].attributes.device_class === "battery" && x.startsWith("sensor."));
    if (b) return h.states[b].state;
    return h.states[e].attributes.battery_level;
  }

  _update() {
    const h = this._h, st = h.states[this._c.entity], R = this.shadowRoot;
    if (!st || !R) return;
    const s = st.state;
    const bat = this._battery();
    let label = s;
    try { if (h.formatEntityState) label = h.formatEntityState(st); } catch (e) { /* ignore */ }
    R.querySelector(".stat").textContent = label + (bat !== undefined && bat !== null && bat !== "unknown" ? ` \u00b7 ${rrcT(h, "battery")} ${Math.round(bat)} %` : "");
    if (s !== this._lastState) {
      this._lastState = s;
      const img = R.querySelector(".img");
      if (img) {
        const own = this._c.images || {};
        const key = RRC_STATE_ART[s] || (s === "unavailable" ? "error" : "idle");
        img.src = own[s] || own[key] || "data:image/svg+xml;charset=utf-8," + encodeURIComponent(RRC_ART[key]);
      }
      const p = R.querySelector('[data-a="pause"]');
      p.textContent = rrcT(h, s === "paused" ? "resume" : "pause");
      p.disabled = !["cleaning", "paused", "returning"].includes(s);
      R.querySelector('[data-a="start"]').disabled = s === "cleaning" || s === "unavailable";
      R.querySelector('[data-a="home"]').disabled = s === "docked" || s === "unavailable";
    }
  }

  async _action(a) {
    const h = this._h, e = this._c.entity, st = h.states[e];
    try {
      if (a === "home") return await h.callService("vacuum", "return_to_base", { entity_id: e });
      if (a === "pause") return await h.callService("vacuum", st.state === "paused" ? "start" : "pause", { entity_id: e });
      const fan = this._choice.fan_speed;
      if (fan && fan !== st.attributes.fan_speed) await h.callService("vacuum", "set_fan_speed", { entity_id: e, fan_speed: fan });
      for (const s of this._c.selects || []) {
        const v = this._choice[s];
        if (v && h.states[s] && v !== h.states[s].state) await h.callService("select", "select_option", { entity_id: s, option: v });
      }
      const seg = (this._c.rooms || []).filter((r) => !r.hide && this._sel.has(String(r.id))).map((r) => Number(r.id));
      if (seg.length) {
        await h.callService("vacuum", "send_command", { entity_id: e, command: "app_segment_clean", params: [{ segments: seg, repeat: this._repeat }] });
      } else {
        await h.callService("vacuum", "start", { entity_id: e });
      }
    } catch (err) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: String(err.message || err) }, bubbles: true, composed: true }));
    }
  }
}

/* ---------- editor / setup assistant ---------- */
class RcmEditor extends HTMLElement {
  setConfig(c) {
    const j = JSON.stringify(c);
    if (j === this._sent) return;
    this._c = JSON.parse(j); this._render();
  }
  set hass(h) { const first = !this._h; this._h = h; if (first) this._render(); }
  _set(patch) {
    this._c = { ...this._c, ...patch };
    for (const k of Object.keys(this._c)) if (this._c[k] === undefined) delete this._c[k];
    this._sent = JSON.stringify(this._c);
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._c }, bubbles: true, composed: true }));
    this._render();
  }

  async _loadRooms() {
    const h = this._h, e = this._c.entity;
    this._msg = rrcT(h, "e_loading"); this._render();
    let rooms = [];
    try {
      const res = await h.callWS({ type: "call_service", domain: "roborock", service: "get_maps", target: { entity_id: e }, return_response: true });
      rooms = RcmEditor.parseMaps(res && res.response !== undefined ? res.response : res);
    } catch (err) { console.warn("roborock-cleaning-manager: get_maps failed", err); }
    if (!rooms.length) { this._msg = rrcT(h, "e_fail"); this._render(); return; }
    const old = new Map((this._c.rooms || []).map((r) => [String(r.id), r]));
    const merged = rooms.map((r) => ({ ...r, ...(old.get(String(r.id)) || {}) }));
    (this._c.rooms || []).forEach((r) => { if (!merged.find((m) => String(m.id) === String(r.id))) merged.push(r); });
    this._msg = `${rooms.length} ${rrcT(h, "e_loaded")}`;
    this._set({ rooms: merged });
  }

  static parseMaps(resp) {
    const out = [];
    const walk = (o, mapName, multi) => {
      if (!o || typeof o !== "object") return;
      if (Array.isArray(o.maps)) { o.maps.forEach((m) => walk(m, m.name, o.maps.length > 1)); return; }
      if (o.rooms) {
        const add = (id, name) => out.push({ id: Number(id), name: multi && mapName ? `${name} (${mapName})` : String(name || id) });
        if (Array.isArray(o.rooms)) o.rooms.forEach((r) => add(r.id ?? r.segment_id ?? r.segmentId, r.name ?? r.iot_name));
        else Object.entries(o.rooms).forEach(([id, n]) => add(id, typeof n === "object" ? n.name : n));
        return;
      }
      Object.values(o).forEach((v) => walk(v, mapName, multi));
    };
    walk(resp);
    const seen = new Set();
    return out.filter((r) => !Number.isNaN(r.id) && !seen.has(r.id) && seen.add(r.id));
  }

  _render() {
    const h = this._h, c = this._c;
    if (!h || !c) return;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const T = (k) => rrcT(h, k);
    const vacs = Object.keys(h.states).filter((e) => e.startsWith("vacuum."));
    const st = h.states[c.entity];
    const fanList = (st && st.attributes.fan_speed_list) || [];
    const fans = c.fan_speeds || fanList;
    const devSel = st ? rrcDeviceEntities(h, c.entity).filter((x) => x.startsWith("select.") && h.states[x]) : [];
    const defs = c.defaults || {};
    const rooms = c.rooms || [];
    const opt = (v, cur, label) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
    this.shadowRoot.innerHTML = `<style>
:host{display:block}
section{border:1px solid var(--divider-color);border-radius:12px;padding:12px;margin-bottom:12px}
h3{margin:0 0 8px;font-size:1em;font-weight:500}h3 small{color:var(--secondary-text-color);font-weight:400;margin-right:6px}
.row{display:flex;gap:8px;align-items:center;padding:4px 0;flex-wrap:wrap}
.row input[type=text],.row input[type=number]{flex:1;min-width:80px}
input,select,button{font:inherit;padding:6px 8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)}
button{cursor:pointer}button.p{background:var(--primary-color);color:var(--text-primary-color,#fff);border:none}
.id{font-family:monospace;color:var(--secondary-text-color);width:3em}
.hint,.msg{font-size:.85em;color:var(--secondary-text-color);margin:4px 0}
label{display:flex;gap:4px;align-items:center}
</style>
<section><h3><small>${T("e_step")} 1</small>${T("e_vacuum")}</h3>
<select id="ent" style="width:100%">${vacs.map((v) => opt(v, c.entity, `${h.states[v].attributes.friendly_name || v} (${v})`)).join("")}</select></section>

<section><h3><small>${T("e_step")} 2</small>${T("e_rooms")}</h3>
<button class="p" id="load">${T("e_load")}</button>
<div class="msg">${esc(this._msg || "")}</div><div class="hint">${T("e_hint")}</div>
${rooms.map((r, i) => `<div class="row" data-i="${i}">
<span class="id">${esc(r.id)}</span><input type="text" class="rn" value="${esc(r.name)}">
<label><input type="checkbox" class="rs"${r.hide ? "" : " checked"}>${T("e_show")}</label>
<label><input type="checkbox" class="rp"${r.preselect ? " checked" : ""}>${T("e_pre")}</label>
<button class="up"${i ? "" : " disabled"}>\u2191</button><button class="del">\u2715</button></div>`).join("")}
<div class="row"><input type="number" id="nid" placeholder="${T("e_id")}"><input type="text" id="nname" placeholder="${T("e_name")}"><button id="add">${T("e_add")}</button></div></section>

<section><h3><small>${T("e_step")} 3</small>${T("e_fan")}</h3>
${fanList.map((f) => `<div class="row"><label><input type="checkbox" class="fan" data-f="${esc(f)}"${fans.includes(f) ? " checked" : ""}>${esc(st ? rrcAttrLabel(h, st, "fan_speed", f) : f)}</label></div>`).join("")}
${fanList.length ? `<div class="row">${T("e_default")}: <select id="dfan">${opt("", defs.fan_speed || "", T("e_none"))}${fans.map((f) => opt(f, defs.fan_speed, st ? rrcAttrLabel(h, st, "fan_speed", f) : f)).join("")}</select></div>` : ""}</section>

<section><h3><small>${T("e_step")} 4</small>${T("e_selects")}</h3>
${devSel.length ? devSel.map((s) => {
      const sst = h.states[s], on = (c.selects || []).includes(s);
      return `<div class="row"><label style="flex:1"><input type="checkbox" class="sel" data-s="${esc(s)}"${on ? " checked" : ""}>${esc(rrcName(h, s))}</label>
${on ? `${T("e_default")}: <select class="dsel" data-s="${esc(s)}">${opt("", defs[s] || "", T("e_none"))}${(sst.attributes.options || []).map((o) => opt(o, defs[s], rrcOptLabel(h, sst, o))).join("")}</select>` : ""}</div>`;
    }).join("") : `<div class="hint">${T("e_noselects")}</div>`}</section>

<section><h3><small>${T("e_step")} 5</small>${T("e_opts")}</h3>
<div class="row"><label><input type="checkbox" id="img"${c.show_image === false ? "" : " checked"}>${T("e_img")}</label></div>
<div class="row"><label><input type="checkbox" id="rep"${c.show_repeat === false ? "" : " checked"}>${T("e_rep")}</label></div></section>`;

    const R = this.shadowRoot, $ = (s) => R.querySelector(s);
    const setRooms = (fn) => { const r = (this._c.rooms || []).map((x) => ({ ...x })); fn(r); this._set({ rooms: r }); };
    const setDef = (k, v) => { const d = { ...(this._c.defaults || {}) }; if (v) d[k] = v; else delete d[k]; this._set({ defaults: Object.keys(d).length ? d : undefined }); };
    $("#ent").addEventListener("change", (ev) => { this._msg = ""; this._set({ entity: ev.target.value, rooms: [], selects: [], defaults: undefined, fan_speeds: undefined }); });
    $("#load").addEventListener("click", () => this._loadRooms());
    R.querySelectorAll(".row[data-i]").forEach((row) => {
      const i = Number(row.dataset.i);
      row.querySelector(".rn").addEventListener("change", (ev) => setRooms((r) => { r[i].name = ev.target.value; }));
      row.querySelector(".rs").addEventListener("change", (ev) => setRooms((r) => { if (ev.target.checked) delete r[i].hide; else r[i].hide = true; }));
      row.querySelector(".rp").addEventListener("change", (ev) => setRooms((r) => { if (ev.target.checked) r[i].preselect = true; else delete r[i].preselect; }));
      row.querySelector(".up").addEventListener("click", () => setRooms((r) => { [r[i - 1], r[i]] = [r[i], r[i - 1]]; }));
      row.querySelector(".del").addEventListener("click", () => setRooms((r) => { r.splice(i, 1); }));
    });
    $("#add").addEventListener("click", () => {
      const id = Number($("#nid").value), name = $("#nname").value.trim();
      if (!id) return;
      setRooms((r) => { if (!r.find((x) => Number(x.id) === id)) r.push({ id, name: name || String(id) }); });
    });
    R.querySelectorAll(".fan").forEach((cb) => cb.addEventListener("change", () => {
      const list = [...R.querySelectorAll(".fan")].filter((x) => x.checked).map((x) => x.dataset.f);
      this._set({ fan_speeds: list.length === fanList.length ? undefined : list });
    }));
    const df = $("#dfan"); if (df) df.addEventListener("change", (ev) => setDef("fan_speed", ev.target.value));
    R.querySelectorAll(".sel").forEach((cb) => cb.addEventListener("change", () => {
      const list = [...R.querySelectorAll(".sel")].filter((x) => x.checked).map((x) => x.dataset.s);
      this._set({ selects: list });
    }));
    R.querySelectorAll(".dsel").forEach((s) => s.addEventListener("change", (ev) => setDef(s.dataset.s, ev.target.value)));
    $("#img").addEventListener("change", (ev) => this._set({ show_image: ev.target.checked ? undefined : false }));
    $("#rep").addEventListener("change", (ev) => this._set({ show_repeat: ev.target.checked ? undefined : false }));
  }
}

if (!customElements.get("roborock-cleaning-manager")) customElements.define("roborock-cleaning-manager", RcmCard);
if (!customElements.get("roborock-cleaning-manager-editor")) customElements.define("roborock-cleaning-manager-editor", RcmEditor);
window.customCards = window.customCards || [];
if (!window.customCards.find((c) => c.type === "roborock-cleaning-manager")) {
  window.customCards.push({ type: "roborock-cleaning-manager", name: "Roborock Cleaning Manager (RCM)", description: "Dashboard card for Roborock vacuums: rooms, settings, status picture and setup assistant", preview: true, documentationURL: "https://github.com/freudanderror/roborock-cleaning-manager" });
}
console.info(`%c RCM %c v${RRC_VERSION} `, "background:#3a7bd5;color:#fff;border-radius:3px 0 0 3px", "background:#555;color:#fff;border-radius:0 3px 3px 0");

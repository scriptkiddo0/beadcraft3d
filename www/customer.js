import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const $ = (id) => document.getElementById(id);
const money = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(n) || 0);
let currentUser = null;
let currentTab = 'designs';

function addCustomerStyles() {
  const style = document.createElement('style');
  style.textContent = `
  #customerEntry{border:0;border-radius:14px;background:linear-gradient(120deg,#eaa9cb,#a9d4ee);color:#fff;padding:11px 16px;font-weight:800}
  #customerPanel{position:fixed;inset:0;z-index:1000;background:#fff8fcf2;backdrop-filter:blur(12px);display:none;overflow:auto;padding:18px}
  #customerPanel.open{display:block}
  .customer-shell{max-width:900px;margin:20px auto;background:#fff;border:1px solid #f0dfea;border-radius:22px;padding:clamp(18px,4vw,32px);box-shadow:0 18px 60px #a87c9824}
  .customer-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
  .customer-title{font-size:24px;font-weight:900;color:#765d7d;margin:0}
  .customer-sub{color:#9a91a7;font-size:13px;margin:6px 0 20px}
  .customer-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}
  .customer-tabs button.active{background:#fceaf3;border-color:#e6a8ca;color:#a85f87}
  .customer-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
  .customer-card{border:1px solid #f0dfea;border-radius:15px;padding:12px;background:#fff}
  .customer-card img{width:100%;aspect-ratio:1.5;object-fit:contain;background:#fff8fc;border-radius:10px}
  .customer-card h3{font-size:14px;margin:9px 0 4px;color:#66536f}
  .customer-card p{font-size:12px;color:#94899d;margin:4px 0}
  .customer-form{display:grid;gap:11px;max-width:480px}
  .customer-form input,.customer-form textarea{width:100%;border:1px solid #eadce9;border-radius:11px;padding:12px;font:inherit;background:#fff}
  .customer-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
  .customer-status{padding:11px 13px;background:#f5f8ff;border:1px solid #e4eafa;border-radius:11px;color:#6c7893;font-size:12px;margin:12px 0}
  .customer-empty{padding:28px;text-align:center;border:1px dashed #eadce9;border-radius:15px;color:#9a91a7;font-size:13px}
  .customer-danger{color:#b76b82}
  @media(max-width:520px){#customerPanel{padding:8px}.customer-shell{margin:8px auto;padding:16px}.customer-title{font-size:20px}}
  `;
  document.head.appendChild(style);
}

function mountCustomerUI() {
  addCustomerStyles();
  const header = document.querySelector('header');
  if (header && !$('customerEntry')) {
    const entry = document.createElement('button');
    entry.id = 'customerEntry';
    entry.type = 'button';
    entry.textContent = 'Akun pelanggan';
    entry.addEventListener('click', openPanel);
    header.appendChild(entry);
  }
  const panel = document.createElement('section');
  panel.id = 'customerPanel';
  panel.innerHTML = `
    <div class="customer-shell">
      <div class="customer-top"><div><p class="eyebrow">HAYLO CUSTOMER STUDIO</p><h2 class="customer-title">Akun pelanggan</h2></div><button id="customerClose" type="button">Tutup ✕</button></div>
      <p class="customer-sub">Simpan desain gelang ke akunmu dan pesan hasil rancanganmu.</p>
      <div id="customerSetup" class="customer-status" hidden>Hubungkan Supabase terlebih dahulu. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY di file .env.local, lalu jalankan ulang build.</div>
      <div id="customerAuth">
        <form id="customerAuthForm" class="customer-form">
          <label>Email<input id="customerEmail" type="email" autocomplete="email" required placeholder="nama@email.com"></label>
          <label>Password<input id="customerPassword" type="password" autocomplete="current-password" minlength="8" required placeholder="Minimal 8 karakter"></label>
          <div class="customer-actions"><button class="primary" type="submit" id="customerSignIn">Masuk</button><button type="button" id="customerSignUp">Buat akun</button><button type="button" id="customerReset">Lupa password</button></div>
        </form>
        <div id="customerAuthStatus" class="customer-status" aria-live="polite">Masuk atau buat akun menggunakan email.</div>
      </div>
      <div id="customerAccount" hidden>
        <div class="customer-status" id="customerWelcome"></div>
        <div class="customer-tabs"><button type="button" data-customer-tab="designs" class="active">Desain saya</button><button type="button" data-customer-tab="orders">Pesanan saya</button><button type="button" id="customerSaveCurrent" class="primary">Simpan desain sekarang</button><button type="button" id="customerSignOut">Keluar</button></div>
        <div id="customerContent"></div>
      </div>
    </div>`;
  document.body.appendChild(panel);
  $('customerClose').addEventListener('click', closePanel);
  panel.addEventListener('click', e => { if (e.target === panel) closePanel(); });
  $('customerAuthForm').addEventListener('submit', signIn);
  $('customerSignUp').addEventListener('click', signUp);
  $('customerReset').addEventListener('click', resetPassword);
  $('customerSignOut').addEventListener('click', signOut);
  $('customerSaveCurrent').addEventListener('click', saveCurrentDesign);
  panel.querySelectorAll('[data-customer-tab]').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.customerTab)));
  if (!supabase) $('customerSetup').hidden = false;
}

function openPanel() {
  $('customerPanel').classList.add('open');
  document.body.style.overflow = 'hidden';
  if (!supabase) $('customerSetup').hidden = false;
}
function closePanel() {
  $('customerPanel').classList.remove('open');
  document.body.style.overflow = '';
}
function setAuthMessage(message, isError = false) {
  const el = $('customerAuthStatus');
  el.textContent = message;
  el.style.color = isError ? '#b45f76' : '#6c7893';
}
function showAccount(user) {
  currentUser = user || null;
  $('customerAuth').hidden = !!user;
  $('customerAccount').hidden = !user;
  $('customerEntry').textContent = user ? 'Akun saya' : 'Akun pelanggan';
  if (user) {
    $('customerWelcome').textContent = 'Masuk sebagai ' + user.email;
    loadDesigns();
  }
}
async function signUp() {
  if (!supabase) return setAuthMessage('Konfigurasi Supabase belum diisi.', true);
  const email = $('customerEmail').value.trim();
  const password = $('customerPassword').value;
  if (!email || password.length < 8) return setAuthMessage('Masukkan email yang valid dan password minimal 8 karakter.', true);
  const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin, data: { display_name: email.split('@')[0] } } });
  if (error) return setAuthMessage(error.message, true);
  if (data.session) showAccount(data.user);
  else setAuthMessage('Akun dibuat. Periksa email untuk konfirmasi, lalu masuk kembali.');
}
async function signIn(event) {
  event.preventDefault();
  if (!supabase) return setAuthMessage('Konfigurasi Supabase belum diisi.', true);
  const { data, error } = await supabase.auth.signInWithPassword({
    email: $('customerEmail').value.trim(),
    password: $('customerPassword').value
  });
  if (error) return setAuthMessage(error.message, true);
  showAccount(data.user);
}
async function resetPassword() {
  if (!supabase) return setAuthMessage('Konfigurasi Supabase belum diisi.', true);
  const email = $('customerEmail').value.trim();
  if (!email) return setAuthMessage('Isi email terlebih dahulu.', true);
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
  setAuthMessage(error ? error.message : 'Tautan reset password dikirim jika email terdaftar.', !!error);
}
async function signOut() {
  if (supabase) await supabase.auth.signOut();
  showAccount(null);
}
function getDesignState() {
  if (!window.HayloDesigner) throw new Error('Mesin desain belum siap. Muat ulang aplikasi.');
  return window.HayloDesigner.getState();
}
function estimateDesign(state) {
  const base = Math.max(0, Number(document.getElementById('price')?.value) || 500);
  return Math.round((state.beads || []).reduce((sum, bead) => {
    const explicit = Number(bead.unitPrice);
    return sum + (Number.isFinite(explicit) && explicit >= 0 ? explicit : base);
  }, 0));
}
async function saveCurrentDesign() {
  if (!currentUser) return;
  let state;
  try { state = getDesignState(); } catch (e) { return alert(e.message); }
  if (!state.beads.length) return alert('Tambahkan manik ke gelang sebelum menyimpan desain.');
  const name = prompt('Beri nama desain gelang:', 'Desain gelang saya');
  if (name === null) return;
  const amount = estimateDesign(state);
  const preview = document.querySelector('#stage canvas')?.toDataURL('image/jpeg', 0.72) || null;
  const payload = {
    user_id: currentUser.id,
    name: name.trim().slice(0, 80) || 'Desain gelang saya',
    design_data: state,
    preview_data_url: preview,
    estimated_total: amount,
    bracelet_size_cm: Number(state.size) || 17,
    bead_count: state.beads.length
  };
  const { error } = await supabase.from('customer_designs').insert(payload);
  if (error) return alert('Desain belum tersimpan: ' + error.message);
  alert('Desain berhasil disimpan ke akunmu.');
  switchTab('designs');
}
async function loadDesigns() {
  const host = $('customerContent');
  host.innerHTML = '<div class="customer-empty">Memuat desain…</div>';
  const { data, error } = await supabase.from('customer_designs')
    .select('id,name,preview_data_url,estimated_total,bracelet_size_cm,bead_count,updated_at')
    .order('updated_at', { ascending: false });
  if (error) { host.textContent = 'Gagal memuat desain: ' + error.message; return; }
  if (!data.length) { host.innerHTML = '<div class="customer-empty">Belum ada desain tersimpan. Buat gelang lalu tekan “Simpan desain sekarang”.</div>'; return; }
  host.innerHTML = '<div class="customer-grid">' + data.map(d => `
    <article class="customer-card">
      ${safePreview(d.preview_data_url)}
      <h3>${escapeHtml(d.name)}</h3>
      <p>${d.bead_count} komponen · ${d.bracelet_size_cm || 17} cm</p>
      <p><b>${money(d.estimated_total)}</b> · estimasi</p>
      <div class="customer-actions"><button type="button" data-load-design="${d.id}">Buka desain</button><button type="button" data-order-design="${d.id}" class="primary">Pesan</button></div>
    </article>`).join('') + '</div>';
  host.querySelectorAll('[data-load-design]').forEach(btn => btn.addEventListener('click', () => loadDesign(btn.dataset.loadDesign)));
  host.querySelectorAll('[data-order-design]').forEach(btn => btn.addEventListener('click', () => createOrder(btn.dataset.orderDesign)));
}
function safePreview(value) {\n  if (typeof value !== 'string' || !/^data:image\\/(png|jpeg|webp);base64,/i.test(value)) return '<div class="customer-empty">Pratinjau belum tersedia</div>';\n  return '<img src="' + escapeHtml(value) + '" alt="Pratinjau desain">';\n}\nfunction escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
async function loadDesign(id) {
  const { data, error } = await supabase.from('customer_designs').select('design_data').eq('id', id).single();
  if (error) return alert('Gagal membuka desain: ' + error.message);
  window.HayloDesigner.loadState(data.design_data);
  closePanel();
}
async function createOrder(id) {
  const { data: design, error } = await supabase.from('customer_designs').select('*').eq('id', id).single();
  if (error) return alert('Desain tidak ditemukan: ' + error.message);
  const customerName = prompt('Nama penerima:');
  if (!customerName) return;
  const phone = prompt('Nomor WhatsApp/telepon:');
  if (!phone) return;
  const address = prompt('Alamat lengkap pengiriman:');
  if (!address) return;
  const note = prompt('Catatan untuk pembuat gelang (opsional):') || '';
  const { error: orderError } = await supabase.from('customer_orders').insert({
    user_id: currentUser.id,
    design_id: design.id,
    design_snapshot: design.design_data,
    amount: design.estimated_total,
    customer_name: customerName.trim(),
    phone: phone.trim(),
    shipping_address: address.trim(),
    customer_note: note.trim()
  });
  if (orderError) return alert('Pesanan belum berhasil dibuat: ' + orderError.message);
  alert('Pesanan berhasil dibuat. Admin akan menghubungi untuk konfirmasi pembayaran.');
  switchTab('orders');
}
async function loadOrders() {
  const host = $('customerContent');
  host.innerHTML = '<div class="customer-empty">Memuat pesanan…</div>';
  const { data, error } = await supabase.from('customer_orders')
    .select('id,amount,status,created_at,customer_name')
    .order('created_at', { ascending: false });
  if (error) { host.textContent = 'Gagal memuat pesanan: ' + error.message; return; }
  if (!data.length) { host.innerHTML = '<div class="customer-empty">Belum ada pesanan.</div>'; return; }
  const labels = { pending_payment:'Menunggu pembayaran', paid:'Dibayar', in_production:'Sedang dibuat', ready_to_ship:'Siap dikirim', shipped:'Dikirim', completed:'Selesai', cancelled:'Dibatalkan' };
  host.innerHTML = '<div class="customer-grid">' + data.map(o => `
    <article class="customer-card"><h3>Pesanan #${o.id.slice(0,8).toUpperCase()}</h3>
    <p>${new Date(o.created_at).toLocaleString('id-ID')}</p><p>Status: <b>${labels[o.status] || o.status}</b></p>
    <p><b>${money(o.amount)}</b></p></article>`).join('') + '</div>';
}
function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('[data-customer-tab]').forEach(btn => btn.classList.toggle('active', btn.dataset.customerTab === tab));
  if (tab === 'orders') loadOrders(); else loadDesigns();
}
document.addEventListener('DOMContentLoaded', async () => {
  mountCustomerUI();
  if (!supabase) return;
  const { data: { session } } = await supabase.auth.getSession();
  showAccount(session?.user || null);
  supabase.auth.onAuthStateChange(async (event, sessionNow) => {
    showAccount(sessionNow?.user || null);
    if (event === 'PASSWORD_RECOVERY') {
      const nextPassword = prompt('Masukkan password baru (minimal 8 karakter):');
      if (nextPassword && nextPassword.length >= 8) {
        const { error } = await supabase.auth.updateUser({ password: nextPassword });
        alert(error ? 'Password belum berhasil diubah: ' + error.message : 'Password berhasil diperbarui.');
      } else if (nextPassword !== null) alert('Password minimal 8 karakter.');
    }
  });
});

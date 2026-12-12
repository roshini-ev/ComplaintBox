import { getCurrentUser, isDemoMode, logout } from './store.js';

export const LOGO_SVG = `
<svg class="brand-logo" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="4" y="4" width="40" height="40" rx="10" fill="#1E497F" stroke="#F97316" stroke-width="2.5"/>
  <path d="M15 13H29L34 18V34C34 35.1046 33.1046 36 32 36H15C13.8954 36 13 35.1046 13 34V15C13 13.8954 13.8954 13 15 13Z" fill="#FFFFFF"/>
  <path d="M29 13V18H34" fill="#FED7AA"/>
  <line x1="17" y1="21" x2="25" y2="21" stroke="#0F294A" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="17" y1="26" x2="22" y2="26" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="30.5" cy="30.5" r="7.5" fill="#EA580C" stroke="#FFFFFF" stroke-width="2"/>
  <path d="M27.3 30.5L29.5 32.7L33.8 28.4" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function statusBadge(status) {
  const slug = String(status || 'Submitted').toLowerCase().replace(/\s+/g, '-');
  return `<span class="badge badge-${escapeHtml(slug)}">${escapeHtml(status || 'Submitted')}</span>`;
}

export function priorityBadge(priority) {
  const slug = String(priority || 'Medium').toLowerCase();
  return `<span class="badge badge-${escapeHtml(slug)}">${escapeHtml(priority || 'Medium')}</span>`;
}

export function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 4000);
}

export function renderProgressTracker(currentStatus) {
  const steps = ['Submitted', 'Under Review', 'Assigned', 'In Progress', 'Resolved'];
  const isRejected = currentStatus === 'Rejected';
  const currentIdx = steps.indexOf(currentStatus);

  const itemsHtml = steps
    .map((step, idx) => {
      let cls = '';
      let icon = idx + 1;
      if (isRejected) {
        if (idx === 0) {
          cls = 'completed';
          icon = '✓';
        }
      } else if (idx < currentIdx || (currentStatus === 'Resolved' && idx === 4)) {
        cls = 'completed';
        icon = '✓';
      } else if (idx === currentIdx) {
        cls = 'active';
      }
      return `
        <div class="tracker-step ${cls}">
          <div class="tracker-dot">${icon}</div>
          <div class="tracker-label">${escapeHtml(step)}</div>
        </div>`;
    })
    .join('');

  const rejectedHtml = isRejected
    ? `<div class="tracker-step rejected active">
         <div class="tracker-dot">✕</div>
         <div class="tracker-label">Rejected</div>
       </div>`
    : '';

  return `<div class="progress-tracker" aria-label="Complaint status progress">${itemsHtml}${rejectedHtml}</div>`;
}

export function confirmDialog({ title = 'Confirm Action', message, confirmText = 'Confirm', danger = false }) {
  return new Promise((resolve) => {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop open';
    backdrop.innerHTML = `
      <div class="modal modal-sm" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3>${escapeHtml(title)}</h3>
          <button type="button" class="modal-close" aria-label="Close">&times;</button>
        </div>
        <div class="modal-body">
          <p style="margin:0;color:var(--text-secondary)">${escapeHtml(message)}</p>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" data-cancel>Cancel</button>
          <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-confirm>${escapeHtml(confirmText)}</button>
        </div>
      </div>`;
    document.body.appendChild(backdrop);

    const cleanup = (val) => {
      backdrop.remove();
      resolve(val);
    };
    backdrop.querySelector('.modal-close').addEventListener('click', () => cleanup(false));
    backdrop.querySelector('[data-cancel]').addEventListener('click', () => cleanup(false));
    backdrop.querySelector('[data-confirm]').addEventListener('click', () => cleanup(true));
  });
}

export function downloadComplaintPDF(complaint) {
  const win = window.open('', '_blank', 'width=850,height=700');
  if (!win) {
    showToast('Please allow pop-ups to export the complaint receipt PDF.', 'error');
    return;
  }
  win.document.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>ComplaintBox Receipt - ${escapeHtml(complaint.complaintId)}</title>
      <style>
        body { font-family: Arial, sans-serif; color: #0f172a; margin: 32px; line-height: 1.5; }
        .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #0f294a; padding-bottom: 12px; margin-bottom: 20px; }
        .title { font-size: 22px; font-weight: 800; color: #0f294a; }
        .sub { font-size: 12px; color: #475569; }
        .id-box { background: #f3f7fc; border: 1px solid #cbd5e1; padding: 10px 14px; border-radius: 8px; font-weight: 700; color: #0f294a; }
        table { width: 100%; border-collapse: collapse; margin-top: 14px; }
        th, td { border: 1px solid #e2e8f0; padding: 10px 12px; text-align: left; font-size: 13px; }
        th { background: #f8fafc; width: 28%; color: #0f294a; }
        .footer { margin-top: 28px; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="title">ComplaintBox – Official Grievance Receipt</div>
          <div class="sub">Your Voice. Our Responsibility. | Digital Public Grievance Management System</div>
        </div>
        <div class="id-box">${escapeHtml(complaint.complaintId)}</div>
      </div>
      <table>
        <tr><th>Complaint Title</th><td>${escapeHtml(complaint.title)}</td></tr>
        <tr><th>Status</th><td><strong>${escapeHtml(complaint.status)}</strong></td></tr>
        <tr><th>Category</th><td>${escapeHtml(complaint.category)}</td></tr>
        <tr><th>Priority</th><td>${escapeHtml(complaint.priority)}</td></tr>
        <tr><th>Citizen Name</th><td>${escapeHtml(complaint.citizenName)}</td></tr>
        <tr><th>Contact</th><td>${escapeHtml(complaint.email)} | ${escapeHtml(complaint.mobile)}</td></tr>
        <tr><th>Location</th><td>${escapeHtml(complaint.address)}, ${escapeHtml(complaint.city)}, ${escapeHtml(complaint.district)}, ${escapeHtml(complaint.state)}</td></tr>
        <tr><th>Assigned Department</th><td>${escapeHtml(complaint.department || 'Pending Assignment')}</td></tr>
        <tr><th>Submitted On</th><td>${escapeHtml(formatDate(complaint.createdAt))}</td></tr>
        <tr><th>Last Updated</th><td>${escapeHtml(formatDate(complaint.updatedAt))}</td></tr>
        <tr><th>Description</th><td>${escapeHtml(complaint.description)}</td></tr>
        <tr><th>Administrator Remarks</th><td>${escapeHtml(complaint.adminRemarks || 'No remarks yet')}</td></tr>
      </table>
      <div class="footer">Generated on ${escapeHtml(new Date().toLocaleString())} via ComplaintBox Portal. Use your browser's "Save as PDF" destination to save this receipt.</div>
      <script>window.onload = () => { window.print(); };</script>
    </body>
    </html>
  `);
  win.document.close();
}

export async function initLayout(activePage = '') {
  const demo = isDemoMode();
  const user = await getCurrentUser();

  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    const dashboardHref = user?.role === 'admin' ? './admin.html' : './dashboard.html';
    const dashboardLabel = user?.role === 'admin' ? 'Admin Panel' : 'Dashboard';

    headerMount.innerHTML = `
      ${demo ? `
        <div class="demo-banner">
          <span class="demo-badge">Demo Mode</span>
          <span>Running with local browser storage (<code>localStorage</code>). Data is stored on this device only and is not shared across users.</span>
        </div>` : ''}
      <header class="site-header">
        <div class="container navbar">
          <a href="./index.html" class="brand">
            ${LOGO_SVG}
            <span class="brand-text">
              <span class="brand-name">ComplaintBox</span>
              <span class="brand-tagline">Your Voice. Our Responsibility.</span>
            </span>
          </a>

          <button type="button" class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>

          <div class="nav-menu" id="nav-menu" style="display:flex;align-items:center;gap:1rem;">
            <ul class="nav-links">
              <li><a href="./index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a></li>
              <li><a href="./submit.html" class="nav-link ${activePage === 'submit' ? 'active' : ''}">Submit Complaint</a></li>
              <li><a href="./track.html" class="nav-link ${activePage === 'track' ? 'active' : ''}">Track Complaint</a></li>
              <li><a href="./index.html#about" class="nav-link">About</a></li>
              ${user ? `<li><a href="${dashboardHref}" class="nav-link ${activePage === 'dashboard' || activePage === 'admin' ? 'active' : ''}">${dashboardLabel}</a></li>` : ''}
            </ul>
            <div class="nav-actions">
              ${
                user
                  ? `<span class="nav-user-pill">👤 ${escapeHtml(user.name)}</span>
                     <button type="button" class="btn btn-outline-light btn-sm" id="nav-logout-btn">Logout</button>`
                  : `<a href="./login.html" class="btn btn-primary btn-sm ${activePage === 'login' ? 'active' : ''}">Login</a>`
              }
            </div>
          </div>
        </div>
      </header>
    `;

    const toggleBtn = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (toggleBtn && navMenu) {
      // Remove inline display on mobile/tablet so CSS media query controls it
      if (window.innerWidth <= 980) navMenu.style.display = '';
      window.addEventListener('resize', () => {
        navMenu.style.display = window.innerWidth <= 980 ? '' : 'flex';
      });
      toggleBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    const logoutBtn = document.getElementById('nav-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        await logout();
        showToast('You have been logged out.', 'success');
        setTimeout(() => {
          window.location.href = './index.html';
        }, 400);
      });
    }
  }

  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand" style="margin-bottom:0.75rem;">
                ${LOGO_SVG}
                <span class="brand-text">
                  <span class="brand-name">ComplaintBox</span>
                  <span class="brand-tagline">Your Voice. Our Responsibility.</span>
                </span>
              </div>
              <p style="margin:0;font-size:0.9rem;max-width:360px;">
                A transparent digital public grievance portal empowering citizens to report civic issues and track municipal resolution in real time.
              </p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul class="footer-links">
                <li><a href="./index.html">Home</a></li>
                <li><a href="./submit.html">Submit Complaint</a></li>
                <li><a href="./track.html">Track Complaint</a></li>
                <li><a href="./login.html">Citizen &amp; Admin Login</a></li>
              </ul>
            </div>
            <div>
              <h4>Citizen Support</h4>
              <ul class="footer-links">
                <li>Helpline: 1800-11-2233 (Toll-Free)</li>
                <li>Email: support@complaintbox.gov.example</li>
                <li>Hours: Mon–Sat, 9:00 AM – 6:00 PM</li>
                <li>Mode: ${demo ? 'Demo Mode (Local Storage)' : 'Firebase Cloud Connected'}</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} ComplaintBox – Digital Public Grievance Management System.</span>
            <span>Built for transparent civic governance.</span>
          </div>
        </div>
      </footer>
    `;
  }

  return user;
}

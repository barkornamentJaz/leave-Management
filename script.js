/* ============================================================
   Bark Ornament Pvt Ltd — Leave Management System
   script.js  ←  All UI logic. No need to edit this normally.
   ============================================================ */

// ──────────────────────────────────────────
// INIT
// ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  var now = new Date();
  document.getElementById('currentDate').textContent =
    now.toLocaleDateString('en-LK', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

  populateEmployeeDropdown();
  renderTable();
  renderStats();
  renderBalance();
  renderActivity();
  renderEmpTable();
});

// ──────────────────────────────────────────
// TABS
// ──────────────────────────────────────────
function showTab(id, btn) {
  document.querySelectorAll('.tab-content').forEach(function (t) { t.classList.remove('active'); });
  document.querySelectorAll('.tab').forEach(function (t) { t.classList.remove('active'); });
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}

// ──────────────────────────────────────────
// RENDER LEAVE TABLE
// ──────────────────────────────────────────
function renderTable() {
  var search = document.getElementById('searchInput').value.toLowerCase();
  var status = document.getElementById('filterStatus').value;
  var type   = document.getElementById('filterType').value;
  var monthV = document.getElementById('filterMonth').value;
  var dept   = document.getElementById('filterDept').value;

  var filtered = leaves.filter(function (l) {
    var emp = employees.find(function (e) { return e.id === l.empId; });
    if (!emp) return false;
    if (search && !emp.name.toLowerCase().includes(search) && !l.empId.toLowerCase().includes(search)) return false;
    if (status && l.status !== status) return false;
    if (type && l.type !== type) return false;
    if (monthV !== '' && new Date(l.start).getMonth() !== parseInt(monthV)) return false;
    if (dept && emp.dept !== dept) return false;
    return true;
  });

  document.getElementById('recordCount').textContent =
    filtered.length + ' record' + (filtered.length !== 1 ? 's' : '');

  var tbody = document.getElementById('leaveTableBody');
  tbody.innerHTML = filtered.map(function (l) {
    var emp = employees.find(function (e) { return e.id === l.empId; });
    var idx = leaves.indexOf(l);
    var st  = l.status.toLowerCase();
    return '<tr>' +
      '<td><strong>' + (emp ? emp.name : l.empId) + '</strong><br><span style="font-size:11px;color:#aaa;">' + l.empId + '</span></td>' +
      '<td>' + (emp ? emp.dept : '—') + '</td>' +
      '<td><span class="leave-type">' + l.type + '</span></td>' +
      '<td>' + fmtDate(l.start) + '</td>' +
      '<td>' + fmtDate(l.end) + '</td>' +
      '<td><strong>' + l.days + '</strong></td>' +
      '<td>' + fmtDate(l.applied) + '</td>' +
      '<td><span class="badge badge-' + st + '">' + l.status + '</span></td>' +
      '<td><div class="action-btns">' +
        (l.status === 'Pending'
          ? '<button class="btn btn-sm btn-approve" onclick="updateStatus(' + idx + ',\'Approved\')">✓</button>' +
            '<button class="btn btn-sm btn-reject"  onclick="updateStatus(' + idx + ',\'Rejected\')">✕</button>'
          : '<span style="font-size:12px;color:#bbb;">—</span>') +
      '</div></td>' +
      '</tr>';
  }).join('');

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:32px;color:#bbb;">No records match your filters.</td></tr>';
  }

  renderStats();
  renderBalance();
}

// ──────────────────────────────────────────
// STATS
// ──────────────────────────────────────────
function renderStats() {
  document.getElementById('statTotal').textContent    = leaves.length;
  document.getElementById('statPending').textContent  = leaves.filter(function (l) { return l.status === 'Pending'; }).length;
  document.getElementById('statApproved').textContent = leaves.filter(function (l) { return l.status === 'Approved'; }).length;
  document.getElementById('statRejected').textContent = leaves.filter(function (l) { return l.status === 'Rejected'; }).length;

  var used = employees.map(function (emp) {
    var taken = leaves.filter(function (l) { return l.empId === emp.id && l.status === 'Approved'; })
                      .reduce(function (s, l) { return s + l.days; }, 0);
    return emp.balance - taken;
  });
  var avg = used.length ? Math.round(used.reduce(function (a, b) { return a + b; }, 0) / used.length) : 0;
  document.getElementById('statBalance').textContent = avg;
}

// ──────────────────────────────────────────
// BALANCE SIDEBAR
// ──────────────────────────────────────────
function renderBalance() {
  var list = document.getElementById('balanceList');
  list.innerHTML = employees.map(function (emp) {
    var taken = leaves.filter(function (l) { return l.empId === emp.id && l.status === 'Approved'; })
                      .reduce(function (s, l) { return s + l.days; }, 0);
    var rem = emp.balance - taken;
    return '<div class="emp-card">' +
      '<div>' +
        '<div class="emp-name">' + emp.name.split(' ')[0] + '</div>' +
        '<div class="emp-dept">' + emp.dept + '</div>' +
      '</div>' +
      '<div class="emp-leaves">' +
        '<div class="leaves-num">' + rem + '</div>' +
        '<div class="leaves-label">days left</div>' +
      '</div>' +
      '</div>';
  }).join('');
}

// ──────────────────────────────────────────
// RECENT ACTIVITY
// ──────────────────────────────────────────
function renderActivity() {
  var recent = leaves.slice().reverse().slice(0, 6);
  var feed = document.getElementById('activityFeed');
  feed.innerHTML = recent.map(function (l) {
    var emp = employees.find(function (e) { return e.id === l.empId; });
    var st  = l.status.toLowerCase();
    return '<div class="activity-item">' +
      '<div class="activity-dot dot-' + st + '"></div>' +
      '<div>' +
        '<div class="activity-text"><strong>' + (emp ? emp.name.split(' ')[0] : l.empId) + '</strong> applied for ' + l.days + '-day ' + l.type + ' leave</div>' +
        '<div class="activity-time">' + l.status + ' · ' + fmtDate(l.applied) + '</div>' +
      '</div>' +
      '</div>';
  }).join('');
}

// ──────────────────────────────────────────
// EMPLOYEE TABLE
// ──────────────────────────────────────────
function renderEmpTable() {
  var tbody = document.getElementById('empTableBody');
  tbody.innerHTML = employees.map(function (emp) {
    var taken = leaves.filter(function (l) { return l.empId === emp.id && l.status === 'Approved'; })
                      .reduce(function (s, l) { return s + l.days; }, 0);
    var rem = emp.balance - taken;
    var pct = Math.round((taken / emp.balance) * 100);
    var cls = pct > 70 ? 'danger' : pct > 40 ? 'warn' : '';
    return '<tr>' +
      '<td><code style="background:var(--parchment);padding:2px 7px;border-radius:5px;font-size:12px;">' + emp.id + '</code></td>' +
      '<td><strong>' + emp.name + '</strong></td>' +
      '<td>' + emp.dept + '</td>' +
      '<td style="font-size:12.5px;">' + emp.email + '</td>' +
      '<td>' + emp.balance + '</td>' +
      '<td>' + taken + '</td>' +
      '<td><strong>' + rem + '</strong></td>' +
      '<td>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<div class="progress-bar"><div class="progress-fill ' + cls + '" style="width:' + pct + '%"></div></div>' +
          '<span style="font-size:11.5px;color:#888;">' + pct + '%</span>' +
        '</div>' +
      '</td>' +
      '</tr>';
  }).join('');
}

// ──────────────────────────────────────────
// STATUS UPDATE (Approve / Reject)
// ──────────────────────────────────────────
function updateStatus(idx, status) {
  leaves[idx].status = status;
  renderTable();
  renderActivity();
  renderEmpTable();
  showToast(
    status === 'Approved' ? '✓' : '✕',
    'Leave ' + status.toLowerCase() + ' successfully'
  );
}

// ──────────────────────────────────────────
// ADD LEAVE MODAL
// ──────────────────────────────────────────
function openModal()  { document.getElementById('addLeaveModal').classList.add('active'); }
function closeModal() { document.getElementById('addLeaveModal').classList.remove('active'); }

function populateEmployeeDropdown() {
  var sel = document.getElementById('fEmployee');
  employees.forEach(function (e) {
    var opt = document.createElement('option');
    opt.value = e.id;
    opt.textContent = e.name + ' (' + e.id + ')';
    sel.appendChild(opt);
  });
}

function submitLeave() {
  var empId  = document.getElementById('fEmployee').value;
  var type   = document.getElementById('fType').value;
  var start  = document.getElementById('fStart').value;
  var end    = document.getElementById('fEnd').value;
  var reason = document.getElementById('fReason').value;

  if (!empId || !start || !end) { showToast('⚠', 'Please fill all required fields'); return; }
  if (new Date(end) < new Date(start)) { showToast('⚠', 'End date cannot be before start date'); return; }

  var days  = Math.round((new Date(end) - new Date(start)) / 86400000) + 1;
  var today = new Date().toISOString().split('T')[0];
  leaves.push({ empId: empId, type: type, start: start, end: end, days: days, reason: reason, status: 'Pending', applied: today, comment: '' });

  closeModal();
  document.getElementById('fEmployee').value = '';
  document.getElementById('fStart').value = '';
  document.getElementById('fEnd').value = '';
  document.getElementById('fReason').value = '';

  renderTable();
  renderActivity();
  renderEmpTable();
  showToast('✓', 'Leave application submitted');
}

// ──────────────────────────────────────────
// ADD EMPLOYEE MODAL
// ──────────────────────────────────────────
function openEmpModal()  { document.getElementById('addEmpModal').classList.add('active'); }
function closeEmpModal() { document.getElementById('addEmpModal').classList.remove('active'); }

function addEmployee() {
  var name  = document.getElementById('eName').value.trim();
  var id    = document.getElementById('eId').value.trim();
  var dept  = document.getElementById('eDept').value;
  var email = document.getElementById('eEmail').value.trim();

  if (!name || !id || !email) { showToast('⚠', 'Fill all fields'); return; }
  if (employees.find(function (e) { return e.id === id; })) { showToast('⚠', 'Employee ID already exists'); return; }

  employees.push({ id: id, name: name, dept: dept, email: email, balance: 21 });

  var sel = document.getElementById('fEmployee');
  var opt = document.createElement('option');
  opt.value = id;
  opt.textContent = name + ' (' + id + ')';
  sel.appendChild(opt);

  closeEmpModal();
  document.getElementById('eName').value  = '';
  document.getElementById('eId').value   = '';
  document.getElementById('eEmail').value = '';

  renderEmpTable();
  renderBalance();
  showToast('✓', name + ' added to directory');
}

// ──────────────────────────────────────────
// EXPORT CSV
// ──────────────────────────────────────────
function exportCSV() {
  var headers = ['Employee Name','Employee ID','Department','Leave Type','Start Date','End Date','Days','Reason','Status','Applied Date'];
  var rows = leaves.map(function (l) {
    var emp = employees.find(function (e) { return e.id === l.empId; });
    return [emp ? emp.name : '', l.empId, emp ? emp.dept : '', l.type, l.start, l.end, l.days, l.reason || '', l.status, l.applied];
  });
  var csv = [headers].concat(rows).map(function (r) { return r.map(function (v) { return '"' + v + '"'; }).join(','); }).join('\n');
  var a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
  a.download = 'bark_ornament_leave_ledger.csv';
  a.click();
  showToast('⬇', 'CSV exported successfully');
}

// ──────────────────────────────────────────
// TOAST NOTIFICATION
// ──────────────────────────────────────────
function showToast(icon, msg) {
  var t = document.getElementById('toast');
  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastMsg').textContent  = msg;
  t.classList.add('show');
  setTimeout(function () { t.classList.remove('show'); }, 3200);
}

// ──────────────────────────────────────────
// COPY SCRIPT (Setup Guide tab)
// ──────────────────────────────────────────
function copyScript(idx) {
  var boxes = document.querySelectorAll('.script-box');
  var text  = boxes[idx].innerText.replace('Copy\n', '').trim();
  navigator.clipboard.writeText(text).then(function () { showToast('📋', 'Copied to clipboard!'); });
}

// ──────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────
function fmtDate(d) {
  if (!d) return '—';
  var dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('en-LK', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Close modal when clicking outside
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('modal-overlay')) {
    closeModal();
    closeEmpModal();
  }
});


// ===== Hamburger / mobile sidebar toggle =====
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
const hamburgerBtn = document.getElementById('hamburgerBtn');

function openSidebar() {
    sidebar.classList.add('show');
    overlay.classList.add('show');
}
function closeSidebar() {
    sidebar.classList.remove('show');
    overlay.classList.remove('show');
}
hamburgerBtn.addEventListener('click', () => {
    sidebar.classList.contains('show') ? closeSidebar() : openSidebar();
});
overlay.addEventListener('click', closeSidebar);

// Close sidebar on link click (mobile UX)
document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992) closeSidebar();
    });
});

// ===== Leave table data =====
const leaveData = [
    { name: "Kristin Watson", id: "435540099", avatar: "https://i.pravatar.cc/40?img=5", type: "Annual Leave", start: "12 Aug 2026", end: "14 Aug 2026", days: 3, applied: "05 Aug 2026", status: "pending" },
    { name: "Jacob Jones", id: "009918765", avatar: "https://i.pravatar.cc/40?img=12", type: "Sick Leave", start: "08 Aug 2026", end: "08 Aug 2026", days: 1, applied: "07 Aug 2026", status: "pending" },
    { name: "Savannah Nguyen", id: "453677881", avatar: "https://i.pravatar.cc/40?img=32", type: "Casual Leave", start: "01 Aug 2026", end: "02 Aug 2026", days: 2, applied: "28 Jul 2026", status: "approved" },
    { name: "Marvin McKinney", id: "238870122", avatar: "https://i.pravatar.cc/40?img=15", type: "Annual Leave", start: "20 Jul 2026", end: "25 Jul 2026", days: 6, applied: "10 Jul 2026", status: "approved" },
    { name: "Brooklyn Simmons", id: "124335111", avatar: "https://i.pravatar.cc/40?img=45", type: "Sick Leave", start: "15 Jul 2026", end: "16 Jul 2026", days: 2, applied: "14 Jul 2026", status: "rejected" },
    { name: "Kathryn Murphy", id: "009812890", avatar: "https://i.pravatar.cc/40?img=25", type: "Casual Leave", start: "09 Aug 2026", end: "09 Aug 2026", days: 1, applied: "06 Aug 2026", status: "pending" },
    { name: "Arlene McCoy", id: "671190345", avatar: "https://i.pravatar.cc/40?img=8", type: "Annual Leave", start: "02 Jul 2026", end: "05 Jul 2026", days: 4, applied: "20 Jun 2026", status: "cancelled" },
    { name: "Devon Lane", id: "091233412", avatar: "https://i.pravatar.cc/40?img=51", type: "Sick Leave", start: "11 Aug 2026", end: "11 Aug 2026", days: 1, applied: "09 Aug 2026", status: "pending" },
];

const statusMap = {
    pending: { label: "Pending", class: "status-pending" },
    approved: { label: "Approved", class: "status-approved" },
    rejected: { label: "Rejected", class: "status-rejected" },
    cancelled: { label: "Cancelled", class: "status-cancelled" },
};
const CANCELABLE_STATUSES = ["pending"];

const tbody = document.getElementById('leaveTableBody');
let cancelTargetIndex = null;
const cancelModal = new bootstrap.Modal(document.getElementById('cancelModal'));

function renderTable() {
    tbody.innerHTML = '';
    leaveData.forEach((row, index) => {
        const st = statusMap[row.status];
        const canCancel = CANCELABLE_STATUSES.includes(row.status);
        const tr = document.createElement('tr');
        tr.innerHTML = `
        <td>
          <div class="emp-cell">
            <img src="${row.avatar}" class="emp-avatar" alt="${row.name}">
            <div>
              <div class="emp-name">${row.name}</div>
              <div class="emp-id">${row.id}</div>
            </div>
          </div>
        </td>
        <td>${row.type}</td>
        <td>${row.start}</td>
        <td>${row.end}</td>
        <td>${row.days}</td>
        <td>${row.applied}</td>
        <td><span class="status-badge ${st.class}">${st.label}</span></td>
        <td>
          ${canCancel
                ? `<button class="btn-cancel" data-index="${index}"><i class="fa-solid fa-xmark me-1"></i>Cancel</button>`
                : `<span class="no-action">—</span>`}
        </td>
      `;
        tbody.appendChild(tr);
    });

    document.querySelectorAll('.btn-cancel').forEach(btn => {
        btn.addEventListener('click', () => {
            cancelTargetIndex = parseInt(btn.getAttribute('data-index'));
            cancelModal.show();
        });
    });
}

document.getElementById('confirmCancelBtn').addEventListener('click', () => {
    if (cancelTargetIndex !== null) {
        leaveData[cancelTargetIndex].status = 'cancelled';
        renderTable();
        cancelTargetIndex = null;
    }
    cancelModal.hide();
});

renderTable();
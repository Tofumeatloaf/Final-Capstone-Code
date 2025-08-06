document.getElementById('searchInput').addEventListener('keyup', function () {
  let value = this.value.toLowerCase();

  // Automatically finds the only tbody in the data-table on this page
  let tbody = document.querySelector('table.data-table tbody');
  if (!tbody) return;

  let rows = tbody.querySelectorAll('tr');
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(value) ? '' : 'none';
  });
});

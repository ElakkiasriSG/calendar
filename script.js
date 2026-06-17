const tableBody = document.getElementById('daysTableBody');
const rows = Array.from(tableBody.querySelectorAll('tr'));
const buttons = Array.from(tableBody.querySelectorAll('.calendar-btn'));

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedRow = button.closest('tr');
    const alreadyActive = selectedRow.classList.contains('active');

    rows.forEach((row) => row.classList.remove('active'));

    if (alreadyActive) {
      tableBody.classList.remove('has-selection');
      return;
    }

    selectedRow.classList.add('active');
    tableBody.classList.add('has-selection');
  });
});
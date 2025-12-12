(function () {
  const toastEl = document.getElementById('appToast');
  const toastBody = document.getElementById('toastBody');
  const toast = toastEl ? new bootstrap.Toast(toastEl) : null;

  function showToast(msg) {
    if (!toast) return;
    toastBody.textContent = msg;
    toast.show();
  }

  const btnExport = document.getElementById('btnExportMock');
  if (btnExport) {
    btnExport.addEventListener('click', () => {
      showToast('Експорт (пример): тук после ще има PDF/Excel/CSV.');
    });
  }

  const period = document.getElementById('periodSelect');
  if (period) {
    period.addEventListener('change', () => {
      showToast('Смяна на период: ' + period.value + ' (пример).');
    });
  }
})();

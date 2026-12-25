// Pages are built once per deploy, so without this the year would stay behind after New Year
document.querySelectorAll('[data-current-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear())
})

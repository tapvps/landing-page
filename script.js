document.getElementById('year').textContent = new Date().getFullYear()

// GitHub Pages is static, so the form composes an email instead of posting.
document.getElementById('tell-us').addEventListener('submit', (event) => {
  event.preventDefault()
  const want = document.getElementById('want').value.trim()
  if (!want) return
  const query = 'subject=' + encodeURIComponent('TapVPS: what I want to run') +
    '&body=' + encodeURIComponent('I want to run: ' + want)
  window.location.href = 'mailto:hello@pixlotech.com?' + query
})

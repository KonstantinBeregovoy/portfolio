// The only JS in the demo: pass slider values into CSS custom properties.
// Max, sum, shares and sort are all computed by layout.
for (const root of document.querySelectorAll('.lc')) {
  for (const input of root.querySelectorAll('input[type=range][data-var]')) {
    input.addEventListener('input', () => root.style.setProperty(input.dataset.var, input.value));
  }
}

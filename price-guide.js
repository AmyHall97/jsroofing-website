// Page 2: remember which guide-price tier the visitor picked.
// The CTA buttons are plain anchors (#calendar), so scrolling works without this script.
document.querySelectorAll('[data-tier]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tier = btn.getAttribute('data-tier')
    try { sessionStorage.setItem('jsr_selected_tier', tier) } catch (e) { /* storage unavailable */ }
    // TODO: pass selected tier into the GHL calendar embed (e.g. a hidden/custom field
    // or URL parameter on the booking widget) once configured in GoHighLevel.
  })
})

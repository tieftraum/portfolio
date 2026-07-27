document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     TAB NAVIGATION PANEL SWITCHING
     ========================================================================== */
  const navLinks = document.querySelectorAll('.nav-link');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const mainContentPanel = document.querySelector('.main-content-panel');

  if (navLinks.length > 0 && tabPanels.length > 0) {
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();

        // 1. Get Target Tab Id from data-tab attribute
        const targetTabId = link.getAttribute('data-tab');
        const targetPanel = document.getElementById(targetTabId);

        if (!targetPanel) return;

        // 2. Remove active class from all links and add to clicked one
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');

        // 3. Remove active class from all panels
        tabPanels.forEach(panel => {
          panel.classList.remove('active');
          // Reset child anim classes to trigger entrance again if desired
          panel.querySelectorAll('.glass-card').forEach(card => {
            card.classList.remove('appear');
          });
        });

        // 4. Activate target panel
        targetPanel.classList.add('active');

        // 5. Scroll the panel back to top on desktop
        if (mainContentPanel) {
          mainContentPanel.scrollTop = 0;
        }

        // 6. Instantly trigger entrance reveals for the active tab's card contents
        triggerEntranceReveals(targetPanel);
        
        // 7. Update browser history hash without jumping the page
        history.pushState(null, null, `#${targetTabId}`);
      });
    });

    // Handle initial hash routing if page loaded with e.g. #skills
    const currentHash = window.location.hash.replace('#', '');
    if (currentHash) {
      const activeLink = document.querySelector(`.nav-link[data-tab="${currentHash}"]`);
      if (activeLink) {
        activeLink.click();
      }
    }
  }

  /* ==========================================================================
     ENTRANCE ANIMATIONS FOR ACTIVE TAB CARDS
     ========================================================================== */
  function triggerEntranceReveals(panel) {
    const cards = panel.querySelectorAll('.glass-card, .panel-header');
    cards.forEach((card, index) => {
      // Add staggered delays for a premium dashboard loading experience
      card.style.transitionDelay = `${index * 0.08}s`;
      card.classList.add('animate-on-scroll');
      
      // RequestAnimationFrame to ensure classes apply cleanly for CSS transitions
      requestAnimationFrame(() => {
        card.classList.add('appear');
      });
    });
  }

  // Trigger entrance reveals on initial page load for the active tab
  const activePanel = document.querySelector('.tab-panel.active');
  if (activePanel) {
    triggerEntranceReveals(activePanel);
  }
});

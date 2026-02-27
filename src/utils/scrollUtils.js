// Utility functions for scroll management

export const forceScrollToTop = () => {
  // Disable smooth scrolling temporarily
  const html = document.documentElement;
  const body = document.body;

  const originalHtmlBehavior = html.style.scrollBehavior;
  const originalBodyBehavior = body.style.scrollBehavior;

  html.style.scrollBehavior = 'auto';
  body.style.scrollBehavior = 'auto';

  // Multiple aggressive scroll methods
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  body.scrollTop = 0;
  window.pageYOffset = 0;

  // Force with object notation
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

  // Additional fallback
  if (window.pageYOffset > 0 || html.scrollTop > 0 || body.scrollTop > 0) {
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    body.scrollTop = 0;
  }

  // Restore smooth scrolling after a delay
  setTimeout(() => {
    html.style.scrollBehavior = originalHtmlBehavior || 'smooth';
    body.style.scrollBehavior = originalBodyBehavior || 'smooth';
  }, 100);
};

export const disableScrollRestoration = () => {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
};

// Initialize scroll management
export const initializeScrollManagement = () => {
  disableScrollRestoration();

  // Override any browser scroll restoration attempts
  window.addEventListener('beforeunload', forceScrollToTop);
  window.addEventListener('pagehide', forceScrollToTop);

  // Force scroll to top on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', forceScrollToTop);
  } else {
    forceScrollToTop();
  }
};
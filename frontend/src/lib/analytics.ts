// Simple analytics tracking for conversion optimization
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  // In a real implementation, this would send to Google Analytics, Mixpanel, etc.
  console.log('Analytics Event:', eventName, properties);
  
  // Track to localStorage for demo purposes
  const events = JSON.parse(localStorage.getItem('preto_analytics') || '[]');
  events.push({
    event: eventName,
    properties,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('preto_analytics', JSON.stringify(events));
};

export const trackWaitlistSignup = (source: string) => {
  trackEvent('waitlist_signup', { source });
};

export const trackButtonClick = (buttonName: string, location: string) => {
  trackEvent('button_click', { buttonName, location });
};

export const trackScrollDepth = (depth: number) => {
  trackEvent('scroll_depth', { depth });
};

export const trackPageView = (page: string) => {
  trackEvent('page_view', { page });
};

// Track scroll depth
export const initScrollTracking = () => {
  let maxScrollDepth = 0;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight;
    const winHeight = window.innerHeight;
    const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
    
    if (scrollPercent > maxScrollDepth) {
      maxScrollDepth = scrollPercent;
      if (maxScrollDepth % 25 === 0) { // Track at 25%, 50%, 75%, 100%
        trackScrollDepth(Math.floor(maxScrollDepth));
      }
    }
  });
}; 
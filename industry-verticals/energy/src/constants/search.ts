// Change if you choose to use a custom highlighted articles widget
export const HIGHLIGHTED_ARTICLES_RFKID = 'formalux_search_home_highlight_articles';

// Change if you want a different image to display if the index does not contain an image. Default is https://placehold.co/500x300?text=No Image
export const DEFAULT_IMG_URL = 'https://placehold.co/500x300?text=No Image';

// Search widget IDs
export const PREVIEW_WIDGET_ID = 'formalux_preview_search';
export const SEARCH_WIDGET_ID = 'formalux_search_results';
export const HOMEHIGHLIGHTED_WIDGET_ID = 'formalux_search_home_highlight_articles';

export const SEARCH_CONFIG = {
  env: process.env.NEXT_PUBLIC_SEARCH_ENV,
  customerKey: process.env.NEXT_PUBLIC_SEARCH_CUSTOMER_KEY,
  apiKey: process.env.NEXT_PUBLIC_SEARCH_API_KEY,
};

export const isSearchConfigured = Boolean(SEARCH_CONFIG.customerKey && SEARCH_CONFIG.apiKey);

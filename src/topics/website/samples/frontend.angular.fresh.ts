import { RenderMode, ServerRoute } from '@angular/ssr';

// This file is app.routes.server.ts
export const serverRoutes: ServerRoute[] = [
  // The price list is the same for everyone.
  // Make it once, when the website is built.
  { path: '', renderMode: RenderMode.Prerender },

  // Each order is different.
  // Make the page on the server, for every visit.
  { path: 'order/:id', renderMode: RenderMode.Server },
];

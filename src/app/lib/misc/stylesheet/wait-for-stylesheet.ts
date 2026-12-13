import { DOCUMENT, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// WebKit can run the app before the stylesheet has loaded
// (https://bugs.webkit.org/show_bug.cgi?id=261655), but components read colors
// and layout from it when they start. If the stylesheet fails to load, the app
// starts with the load event of the window
export function waitForStylesheet(): Promise<void> | void {
  const angularDocument = inject(DOCUMENT);
  if (!isPlatformBrowser(inject(PLATFORM_ID))) {
    return;
  }

  const stylesheet = angularDocument.querySelector<HTMLLinkElement>(
    'link[rel="stylesheet"]',
  );
  if (!stylesheet || stylesheet.sheet) {
    return;
  }

  return new Promise((resolve) => {
    stylesheet.addEventListener('load', () => resolve(), { once: true });
    window.addEventListener('load', () => resolve(), { once: true });
  });
}

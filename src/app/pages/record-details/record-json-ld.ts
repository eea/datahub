import { httpResource } from '@angular/common/http';
import { DOCUMENT, effect, inject, Signal } from '@angular/core';
import { BASE_PATH } from '@geocat/frontend-api-client';

import { jsonLdUrl } from './gn4-links';

export function addRecordJsonLd(uuid: Signal<string>): void {
  const document = inject(DOCUMENT);
  const basePath = inject(BASE_PATH);
  const jsonLd = httpResource<unknown>(() => (uuid() ? jsonLdUrl(basePath, uuid()) : undefined));

  effect((onCleanup) => {
    if (!jsonLd.hasValue()) return;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd.value());
    document.head.appendChild(script);
    onCleanup(() => script.remove());
  });
}

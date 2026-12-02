import { Location, PlatformLocation } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { MockPlatformLocation } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { routes } from './app.routes';
import { Footer } from './footer/footer';

describe('routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTranslateService(),
        { provide: PlatformLocation, useClass: MockPlatformLocation },
      ],
    });
  });

  async function loadPage(url: string): Promise<HTMLElement> {
    TestBed.inject(PlatformLocation).replaceState(null, '', url);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(TestBed.inject(Location).path());
    return harness.routeNativeElement as HTMLElement;
  }

  function footerHref(label: string): string {
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
    const links: HTMLAnchorElement[] = Array.from(fixture.nativeElement.querySelectorAll('a'));
    return links.find((link) => link.textContent?.trim() === label)?.getAttribute('href') ?? '';
  }

  it.each([
    ['/en/privacy/', 'Privacy statement', 'What personal data do we collect and for what purpose'],
    ['/en/accessibility', 'Accessibility statement', 'Non-accessible content'],
  ])('shows %s with the header, its title, its text and the footer', async (url, title, h2) => {
    const page = await loadPage(url);

    expect(page.querySelector('app-header')).not.toBeNull();
    expect(page.querySelector('h1')?.textContent?.trim()).toBe(title);
    expect([...page.querySelectorAll('h2')].map((h) => h.textContent?.trim())).toContain(h2);
    expect(page.querySelector('app-footer')).not.toBeNull();
  });

  it.each([
    ['Privacy statement', '/en/privacy', 'Privacy statement'],
    ['Accessibility', '/en/accessibility', 'Accessibility statement'],
  ])('opens the page behind the footer link %s instead of home', async (label, path, title) => {
    const page = await loadPage(footerHref(label));

    expect(TestBed.inject(Router).url).toBe(path);
    expect(page.querySelector('h1')?.textContent?.trim()).toBe(title);
  });
});

import { Location, PlatformLocation, ViewportScroller } from '@angular/common';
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
    const harness = await openPage(url);
    return harness.routeNativeElement as HTMLElement;
  }

  async function openPage(url: string): Promise<RouterTestingHarness> {
    TestBed.inject(PlatformLocation).replaceState(null, '', url);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(TestBed.inject(Location).path());
    return harness;
  }

  async function click(harness: RouterTestingHarness, link: HTMLAnchorElement | undefined) {
    link?.click();
    await harness.fixture.whenStable();
  }

  function linkByText(page: HTMLElement, text: string): HTMLAnchorElement | undefined {
    const links: HTMLAnchorElement[] = Array.from(page.querySelectorAll('a'));
    return links.find((link) => link.textContent?.trim() === text);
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

  it('opens the other page from the footer without reloading the app, at the top', async () => {
    const harness = await openPage('/en/accessibility');
    const scrollToPosition = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');

    await click(
      harness,
      linkByText(harness.routeNativeElement as HTMLElement, 'Privacy statement'),
    );

    expect(TestBed.inject(Router).url).toBe('/en/privacy');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe(
      'Privacy statement',
    );
    expect(scrollToPosition).toHaveBeenLastCalledWith([0, 0]);
  });

  it.each([
    ['/en/privacy/', '2', '/en/privacy#fn2', 'fn2'],
    ['/en/privacy/', '3', '/en/privacy#fn3', 'fn3'],
    [
      '/en/accessibility',
      'Non-accessible content',
      '/en/accessibility#non-accessible-content',
      'non-accessible-content',
    ],
  ])('on %s, the link %s goes to its anchor on the same page', async (url, text, target, id) => {
    const harness = await openPage(url);
    const scrollToAnchor = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor');

    await click(harness, linkByText(harness.routeNativeElement as HTMLElement, text));

    expect(TestBed.inject(Router).url).toBe(target);
    expect(scrollToAnchor).toHaveBeenLastCalledWith(id);
  });
});

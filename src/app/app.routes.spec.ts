import { Location, PlatformLocation, ViewportScroller } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { MockPlatformLocation } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  COLLECTION_ID,
  SEARCH_FILTERS,
  SEARCH_SCOPE,
  SearchStateService,
} from '@geocat/frontend-library';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import en from '../../i18n/en.json';
import { routes } from './app.routes';
import { Footer } from './footer/footer';
import { SEARCH_FILTERS_LIST } from './search-filters';

describe('routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTranslateService(),
        { provide: PlatformLocation, useClass: MockPlatformLocation },
        { provide: COLLECTION_ID, useValue: 'main' },
        { provide: SEARCH_SCOPE, useValue: { resourceType: ['series'] } },
        { provide: SEARCH_FILTERS, useValue: SEARCH_FILTERS_LIST },
      ],
    });
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', en);
    translate.use('en');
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

  it('leaves the scroll position to the browser on Back to the other page', async () => {
    const harness = await openPage('/en/accessibility');
    await click(
      harness,
      linkByText(harness.routeNativeElement as HTMLElement, 'Privacy statement'),
    );
    TestBed.inject(Router).setUpLocationChangeListener();
    const scrollToPosition = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');

    TestBed.inject(Location).back();
    await new Promise((resolve) => setTimeout(resolve));
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/en/accessibility');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe(
      'Accessibility statement',
    );
    expect(scrollToPosition).not.toHaveBeenCalled();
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

  function searchRequests(): { collection: string; filter: string | null }[] {
    return TestBed.inject(HttpTestingController)
      .match((request) => request.url.endsWith('/items'))
      .map(({ request }) => ({
        collection: request.url.split('/collections/')[1].replace('/items', ''),
        filter: request.params.get('filter'),
      }));
  }

  it.each([
    [
      '/featured-data/copernicus-data',
      'Copernicus data',
      "Copernicus is the European Union's Earth observation programme",
    ],
    [
      '/featured-data/statistical-data',
      'Statistical data',
      'Statistical data includes sustainable development goal indicators',
    ],
  ])(
    'shows %s with the header, its title, its description and the footer',
    async (url, title, text) => {
      const page = await loadPage(url);

      expect(TestBed.inject(Router).url).toBe(url);
      expect(page.querySelector('app-header')).not.toBeNull();
      expect(page.querySelector('h1')?.textContent?.trim()).toBe(title);
      expect(page.querySelector('h1 + p')?.textContent).toContain(text);
      expect(page.querySelector('app-footer')).not.toBeNull();
    },
  );

  it.each([
    ['/featured-data/copernicus-data', 'main', 32],
    ['/featured-data/statistical-data', 'eea-statistical-data', 0],
    ['/search', 'main', 0],
  ])(
    'lists the series of %s from the collection %s, narrowed to %i records',
    async (url, collection, records) => {
      await loadPage(url);

      const requests = searchRequests();

      expect(requests.length).toBeGreaterThan(0);
      expect(requests.map((request) => request.collection)).toEqual(requests.map(() => collection));
      expect(requests.map((request) => request.filter)).toEqual(
        requests.map(() => expect.stringContaining("resourceType = 'series'")),
      );
      expect(requests.map((request) => request.filter?.match(/\bid = '/g)?.length ?? 0)).toEqual(
        requests.map(() => records),
      );
    },
  );

  it("leaves the search page's filters off a featured data page", async () => {
    TestBed.inject(SearchStateService).setFilter('eeaTopics', {
      included: ['Water'],
      excluded: [],
    });

    const harness = await openPage('/search');
    const onSearchPage = searchRequests();
    await harness.navigateByUrl('/featured-data/statistical-data');
    const onFeaturedPage = searchRequests();

    expect(onSearchPage.map((request) => request.filter)).toContainEqual(
      expect.stringContaining("eeaTopics = 'Water'"),
    );
    expect(onFeaturedPage.length).toBeGreaterThan(0);
    expect(onFeaturedPage.map((request) => request.filter)).not.toContainEqual(
      expect.stringContaining('Water'),
    );
  });
});

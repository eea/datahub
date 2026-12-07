import { ViewportScroller } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, RouterLink } from '@angular/router';
import { SearchResult, SearchService } from '@geocat/frontend-library';
import { provideTranslateService, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Message } from '@openng/optimus-ui/message';
import { NEVER, Observable, of, Subject } from 'rxjs';

import en from '../../../../i18n/en.json';
import fr from '../../../../i18n/fr.json';
import nl from '../../../../i18n/nl.json';
import { FEATURED_DATA, STATISTICAL_DATA } from '../../featured-data';
import { SearchResults } from './search-results';

describe('SearchResults', () => {
  const result = (total: number, failed = false): SearchResult => ({
    records: [],
    total,
    facets: {},
    failed,
  });
  const search = vi.fn((): Observable<SearchResult> => of(result(322)));

  const backLink = (fixture: ComponentFixture<SearchResults>): HTMLAnchorElement =>
    fixture.nativeElement.querySelector('[data-testid="back-to-search-home"]');
  const count = (fixture: ComponentFixture<SearchResults>): HTMLElement =>
    fixture.nativeElement.querySelector('[data-testid="results-count"]');

  const render = (): ComponentFixture<SearchResults> => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', en);
    translate.use('en');
    const fixture = TestBed.createComponent(SearchResults);
    fixture.detectChanges();
    return fixture;
  };

  beforeEach(async () => {
    search.mockReset();
    search.mockReturnValue(of(result(322)));

    await TestBed.configureTestingModule({
      imports: [SearchResults],
      providers: [
        provideRouter([]),
        provideTranslateService(),
        { provide: SearchService, useValue: { search } },
      ],
    })
      .overrideComponent(SearchResults, {
        set: { imports: [TranslatePipe, RouterLink, Message], schemas: [NO_ERRORS_SCHEMA] },
      })
      .compileComponents();
  });

  it('puts the back link and the result count on one line above the search panel', () => {
    const fixture = render();
    const row = backLink(fixture).parentElement;
    const panel: HTMLElement = fixture.nativeElement.querySelector('app-search-panel');

    expect(backLink(fixture).textContent?.trim()).toBe('Back to search home');
    expect(count(fixture).textContent?.replace(/\s+/g, ' ').trim()).toBe('Results: 322');
    expect(count(fixture).parentElement).toBe(row);
    expect(row?.compareDocumentPosition(panel)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(panel.textContent?.trim()).toBe('');
  });

  it('announces the result count to screen readers', () => {
    const fixture = render();

    expect(count(fixture).getAttribute('aria-live')).toBe('polite');
  });

  it('says it is searching while the request runs', () => {
    search.mockReturnValue(NEVER);
    const fixture = render();

    expect(count(fixture).textContent?.trim()).toBe('Searching…');
  });

  it('leaves the count out when the request fails', () => {
    search.mockReturnValue(of(result(0, true)));
    const fixture = render();

    expect(count(fixture).textContent?.trim()).toBe('');
    expect(fixture.nativeElement.querySelector('p-message')).not.toBeNull();
  });

  it('shows the newest search when an older one answers last', () => {
    const responses: Subject<SearchResult>[] = [];
    search.mockImplementation(() => {
      const response = new Subject<SearchResult>();
      responses.push(response);
      return response;
    });
    const fixture = render();
    const page = fixture.componentInstance as unknown as { onSearchChange(): void };

    page.onSearchChange();
    expect(responses[0].observed).toBe(false);
    responses[1].next(result(206));
    responses[0].next(result(284));
    fixture.detectChanges();

    expect(count(fixture).textContent?.replace(/\s+/g, ' ').trim()).toBe('Results: 206');
  });

  it('links back to the landing page', () => {
    const fixture = render();

    expect(backLink(fixture).getAttribute('href')).toBe('/home');
  });

  it.each([
    ['en', en],
    ['fr', fr],
    ['nl', nl],
  ])('names the back link in %s', (lang, translations) => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation(lang, translations);
    translate.use(lang);
    const fixture = TestBed.createComponent(SearchResults);
    fixture.detectChanges();

    expect(backLink(fixture).textContent?.trim()).toBe(
      translations.find.searchResults.backToSearchHome,
    );
  });

  it('opens at the top, wherever the page before it was scrolled to', () => {
    const scrollToPosition = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');

    render();

    expect(scrollToPosition).toHaveBeenCalledExactlyOnceWith([0, 0]);
  });

  it.each([
    ['Next', 'Next'],
    ['a page number', '4'],
  ])('opens the page of results that %s leads to at the top', (_name, label) => {
    const fixture = render();
    const scrollToPosition = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');
    const button = [...fixture.nativeElement.querySelectorAll('button')].find(
      (candidate: HTMLButtonElement) => candidate.textContent?.trim() === label,
    );

    button.click();

    expect(scrollToPosition).toHaveBeenCalledExactlyOnceWith([0, 0]);
  });

  it('opens the previous page of results at the top', () => {
    const fixture = render();
    const buttons = (): HTMLButtonElement[] => [
      ...fixture.nativeElement.querySelectorAll('button'),
    ];
    buttons()
      .find((candidate) => candidate.textContent?.trim() === 'Next')
      ?.click();
    fixture.detectChanges();
    const scrollToPosition = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');

    buttons()
      .find((candidate) => candidate.textContent?.trim() === 'Previous')
      ?.click();

    expect(scrollToPosition).toHaveBeenCalledExactlyOnceWith([0, 0]);
  });

  it('stays where it is when the current page is clicked', () => {
    const fixture = render();
    const scrollToPosition = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');
    const button = [...fixture.nativeElement.querySelectorAll('button')].find(
      (candidate: HTMLButtonElement) => candidate.textContent?.trim() === '1',
    );

    button.click();

    expect(scrollToPosition).not.toHaveBeenCalled();
  });

  it('names the page after the Datahub, with no page title, when it lists every series', () => {
    const page: HTMLElement = render().nativeElement;

    expect(page.querySelector('h1')).toBeNull();
    expect(page.textContent).toContain(en.find.appName);
  });

  it('titles a featured data page with its name and description', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: FEATURED_DATA, useValue: STATISTICAL_DATA }],
    });

    const page: HTMLElement = render().nativeElement;

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Statistical data');
    expect(page.querySelector('h1 + p')?.textContent?.trim()).toBe(
      'Statistical data includes sustainable development goal indicators.',
    );
    expect(page.textContent).not.toContain(en.find.appName);
  });
});

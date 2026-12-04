import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { EEA_WEBSITE_NAVIGATION, EeaWebsiteLinks } from '../eea-website/eea-website-links';
import { Header } from './header';

describe('Header', () => {
  const header = signal(EEA_WEBSITE_NAVIGATION);

  function render(): ComponentFixture<Header> {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    return fixture;
  }

  function navigationTexts(fixture: ComponentFixture<Header>): string[] {
    return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('nav li')).map(
      (item) => item.textContent?.trim() ?? '',
    );
  }

  function menuLinks(fixture: ComponentFixture<Header>): string[] {
    return Array.from<HTMLAnchorElement>(
      fixture.nativeElement.querySelectorAll('#header-menu a'),
    ).map((link) => link.getAttribute('href') ?? '');
  }

  function featuredDataButton(fixture: ComponentFixture<Header>): HTMLElement {
    return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('nav button')).find(
      (button) => button.textContent?.trim() === 'Our featured data',
    )!;
  }

  function tabletMenuButton(fixture: ComponentFixture<Header>): HTMLButtonElement {
    return fixture.nativeElement.querySelector('button[aria-controls="header-tablet-menu"]');
  }

  function tabletMenuLinks(fixture: ComponentFixture<Header>): string[] {
    return Array.from<HTMLAnchorElement>(
      fixture.nativeElement.querySelectorAll('#header-tablet-menu a'),
    ).map((link) => `${link.textContent?.trim()} ${link.getAttribute('href')}`);
  }

  async function click(fixture: ComponentFixture<Header>, element: HTMLElement): Promise<void> {
    element.click();
    fixture.detectChanges();
    await fixture.whenStable();
  }

  beforeEach(async () => {
    header.set(EEA_WEBSITE_NAVIGATION);
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([]),
        provideTranslateService(),
        { provide: EeaWebsiteLinks, useValue: { header } },
      ],
    }).compileComponents();
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      find: {
        header: {
          navigation: {
            'featured-data': 'Our featured data',
            'eea-data-policy': 'Our data policy',
          },
        },
      },
    });
    translate.use('en');
  });

  it("labels the EEA website's navigation with our own translation, without About", () => {
    expect(navigationTexts(render())).toEqual(['Our featured data', 'Our data policy']);
  });

  it("shows the EEA website's name for a page we have no translation for", () => {
    header.set([
      ...EEA_WEBSITE_NAVIGATION,
      { '@id': 'https://www.eea.europa.eu/en/datahub/news', title: 'News' },
    ]);

    expect(navigationTexts(render())).toEqual(['Our featured data', 'Our data policy', 'News']);
  });

  it('labels a page added to the navigation once it has a translation', () => {
    TestBed.inject(TranslateService).setTranslation(
      'en',
      { find: { header: { navigation: { news: 'Our news' } } } },
      true,
    );
    header.set([
      ...EEA_WEBSITE_NAVIGATION,
      { '@id': 'https://www.eea.europa.eu/en/datahub/news', title: 'News' },
    ]);

    expect(navigationTexts(render())).toEqual(['Our featured data', 'Our data policy', 'Our news']);
  });

  it('opens a panel with the Featured data overview and the Datahub pages for its data', async () => {
    const fixture = render();

    await click(fixture, featuredDataButton(fixture));

    expect(menuLinks(fixture)).toEqual([
      'https://www.eea.europa.eu/en/datahub/featured-data',
      '/featured-data/copernicus-data',
      '/featured-data/statistical-data',
    ]);
  });

  it.each([
    ['the Featured data panel', featuredDataButton, '#header-menu'],
    ['the tablet menu', tabletMenuButton, '#header-tablet-menu'],
  ])(
    'opens Copernicus data and Statistical data from %s without reloading the app',
    async (_, button, menu) => {
      const fixture = render();
      const navigateByUrl = vi
        .spyOn(TestBed.inject(Router), 'navigateByUrl')
        .mockResolvedValue(true);
      await click(fixture, button(fixture));
      const links = Array.from<HTMLAnchorElement>(
        fixture.nativeElement.querySelectorAll(`${menu} a`),
      ).filter((link) =>
        ['Copernicus data', 'Statistical data'].includes(link.textContent!.trim()),
      );

      const events = links.map((link) => {
        const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
        link.dispatchEvent(event);
        return event;
      });

      expect(events.map((event) => event.defaultPrevented)).toEqual([true, true]);
      expect(navigateByUrl.mock.calls.map(([url]) => url.toString())).toEqual([
        '/featured-data/copernicus-data',
        '/featured-data/statistical-data',
      ]);
    },
  );

  it('closes the Featured data panel on Escape', async () => {
    const fixture = render();
    await click(fixture, featuredDataButton(fixture));

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(menuLinks(fixture)).toEqual([]);
  });

  it('opens the whole navigation from the menu button, the way tablets show it', async () => {
    const fixture = render();
    const button = tabletMenuButton(fixture);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.getAttribute('aria-label')).toBe('find.header.menu');

    await click(fixture, button);

    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(tabletMenuLinks(fixture)).toEqual([
      'Our featured data https://www.eea.europa.eu/en/datahub/featured-data',
      'Copernicus data /featured-data/copernicus-data',
      'Statistical data /featured-data/statistical-data',
      'Our data policy https://www.eea.europa.eu/en/datahub/eea-data-policy',
    ]);
  });

  it('closes the tablet menu from its button, on Escape and on a click outside', async () => {
    const fixture = render();
    const button = tabletMenuButton(fixture);

    await click(fixture, button);
    await click(fixture, button);
    expect(tabletMenuLinks(fixture)).toEqual([]);

    await click(fixture, button);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(tabletMenuLinks(fixture)).toEqual([]);

    await click(fixture, button);
    await click(fixture, document.body);
    expect(tabletMenuLinks(fixture)).toEqual([]);
  });

  it('puts focus back on the menu button when Escape closes the tablet menu', async () => {
    const fixture = render();
    const button = tabletMenuButton(fixture);
    await click(fixture, button);
    fixture.nativeElement.querySelector('#header-tablet-menu a').focus();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(document.activeElement).toBe(button);
  });

  it('leaves focus alone when Escape is pressed outside the tablet menu', async () => {
    const fixture = render();
    await click(fixture, tabletMenuButton(fixture));
    const systemsButton = fixture.nativeElement.querySelector('button[aria-haspopup="menu"]');
    systemsButton.focus();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(document.activeElement).toBe(systemsButton);
  });

  it('closes the Featured data panel when the tablet menu opens', async () => {
    const fixture = render();
    await click(fixture, featuredDataButton(fixture));

    await click(fixture, tabletMenuButton(fixture));

    expect(menuLinks(fixture)).toEqual([]);
  });

  it('closes the tablet menu when the Featured data panel opens', async () => {
    const fixture = render();
    await click(fixture, tabletMenuButton(fixture));

    await click(fixture, featuredDataButton(fixture));

    expect(tabletMenuLinks(fixture)).toEqual([]);
  });

  it('hides the Featured data panel at the tablet widths that hide its button', async () => {
    const fixture = render();
    await click(fixture, featuredDataButton(fixture));

    expect(fixture.nativeElement.querySelector('nav').classList).toContain('md:max-lg:hidden');
    expect(fixture.nativeElement.querySelector('#header-menu').classList).toContain(
      'md:max-lg:hidden',
    );
  });

  it('links the search button to the search page', () => {
    const search = render().nativeElement.querySelector('a[aria-label="find.common.search"]');

    expect(search.getAttribute('href')).toBe('/search');
  });

  it('explains how to recognise an official EU website', async () => {
    const fixture = render();
    const button = fixture.nativeElement.querySelector('button[aria-haspopup="dialog"]');

    expect(button.getAttribute('aria-expanded')).toBe('false');

    await click(fixture, button);

    expect(button.getAttribute('aria-expanded')).toBe('true');
    const popover = document.querySelector('.p-popover');
    expect(popover?.textContent).toContain('find.header.official.domain');
    expect(popover?.classList).toContain('text-header-top');
  });

  it('lists the information systems in the top bar size', async () => {
    const fixture = render();
    const button = fixture.nativeElement.querySelector('button[aria-haspopup="menu"]');

    expect(button.getAttribute('aria-expanded')).toBe('false');

    await click(fixture, button);

    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(document.querySelector('.p-menu')?.classList).toContain('text-header-top');
  });
});

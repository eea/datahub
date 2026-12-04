import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { MenuItem } from '@openng/optimus-ui/api';
import { Menu } from '@openng/optimus-ui/menu';
import { Popover } from '@openng/optimus-ui/popover';

import { EeaWebsiteLinks, EeaWebsiteNavigationItem } from '../eea-website/eea-website-links';
import { translatedLabels } from '../eea-website/translated-labels';

const INFORMATION_SYSTEMS = [
  { id: 'eea', url: 'https://www.eea.europa.eu' },
  { id: 'wiseMarine', url: 'https://water.europa.eu/marine' },
  { id: 'wiseFreshwater', url: 'https://water.europa.eu/freshwater' },
  { id: 'bise', url: 'https://biodiversity.europa.eu' },
  { id: 'fise', url: 'https://forest.eea.europa.eu/' },
  { id: 'climateHealth', url: 'https://climate-adapt.eea.europa.eu/en/observatory' },
  { id: 'climateAdapt', url: 'https://climate-adapt.eea.europa.eu/' },
  { id: 'industrialEmissions', url: 'https://industry.eea.europa.eu' },
  { id: 'climateEnergy', url: 'https://climate-energy.eea.europa.eu' },
  { id: 'copernicusLand', url: 'https://land.copernicus.eu/en' },
  { id: 'copernicusInSitu', url: 'https://insitu.copernicus.eu' },
  { id: 'circularity', url: 'https://www.eea.europa.eu/en/circularity' },
];

const HIDDEN_NAVIGATION = new Set(['about']);

function slug(item: EeaWebsiteNavigationItem): string {
  return item['@id'].split('/').filter(Boolean).at(-1) ?? '';
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslatePipe, Menu, Popover],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'closeMenuOnOutsideClick($event)',
    '(document:keydown.escape)': 'closeOnEscape()',
  },
})
export class Header {
  private readonly links = inject(EeaWebsiteLinks).header;
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly document = inject(DOCUMENT);
  private readonly tabletMenuButton =
    viewChild.required<ElementRef<HTMLButtonElement>>('tabletMenuButton');
  private readonly tabletMenu = viewChild<ElementRef<HTMLElement>>('tabletMenu');

  private readonly systemLabels = translatedLabels('find.header.informationSystems');
  private readonly navigationLabels = translatedLabels('find.header.navigation');

  protected readonly openMenu = signal<string | null>(null);
  protected readonly tabletMenuOpen = signal(false);

  protected readonly informationSystems = computed<MenuItem[]>(() =>
    INFORMATION_SYSTEMS.map(({ id, url }) => ({
      label: this.systemLabels()[id],
      url,
      target: '_blank',
    })),
  );

  protected readonly navigation = computed(() =>
    this.links()
      .filter((item) => !HIDDEN_NAVIGATION.has(slug(item)))
      .map((item) => ({
        label: this.label(item),
        url: item['@id'],
        items: (item.items ?? []).map((child) => ({
          label: this.label(child),
          url: child['@id'],
          inApp: child['@id'].startsWith('/'),
        })),
      })),
  );

  protected readonly openItem = computed(() =>
    this.navigation().find((item) => item.url === this.openMenu()),
  );

  protected toggleMenu(url: string): void {
    this.tabletMenuOpen.set(false);
    this.openMenu.update((open) => (open === url ? null : url));
  }

  protected toggleTabletMenu(): void {
    this.openMenu.set(null);
    this.tabletMenuOpen.update((open) => !open);
  }

  private closeMenus(): void {
    this.openMenu.set(null);
    this.tabletMenuOpen.set(false);
  }

  protected closeOnEscape(): void {
    if (this.tabletMenu()?.nativeElement.contains(this.document.activeElement)) {
      this.tabletMenuButton().nativeElement.focus();
    }
    this.closeMenus();
  }

  protected closeMenuOnOutsideClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.closeMenus();
    }
  }

  private label(item: EeaWebsiteNavigationItem): string {
    return this.navigationLabels()[slug(item)] ?? item.title;
  }
}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ImageTile } from '@geocat/frontend-library';
import { TranslatePipe } from '@ngx-translate/core';

import { EeaTopicsSearch } from '../eea-topics-search';
import { COPERNICUS_DATA, featuredDataUrl, STATISTICAL_DATA } from '../featured-data';
import { opensInPlace } from '../opens-in-place';

interface TopicTile {
  key: string;
  url: string;
  image: string;
  eeaTopics?: readonly string[];
}

const AT_A_GLANCE = 'https://www.eea.europa.eu/en/topics/at-a-glance';

const tileImage = (name: string) => `images/at-a-glance/${name}.jpg`;

const topic = (slug: string, key: string, eeaTopics: readonly string[]): TopicTile => ({
  key: `find.landing.atAGlance.topics.${key}`,
  url: `${AT_A_GLANCE}/${slug}`,
  image: tileImage(slug),
  eeaTopics,
});

const TOPIC_TILES: readonly TopicTile[] = [
  topic('nature', 'nature', [
    'Agriculture and food system',
    'Bathing water quality',
    'Biodiversity: state of habitats and species',
    'Forests and forestry',
    'Land use',
    'Nature protection and restoration',
    'Production and consumption',
    'Seas and coasts',
    'Soil',
    'Water',
  ]),
  topic('health', 'health', [
    'Air pollution',
    'Bathing water quality',
    'Chemicals',
    'Climate change impacts, risks and adaptation',
    'Environmental health impacts',
    'Environmental inequalities',
    'Noise',
    'Plastics',
    'Pollution',
  ]),
  topic('climate', 'climate', [
    'Agriculture and food system',
    'Buildings and construction',
    'Climate change impacts, risks and adaptation',
    'Climate change mitigation: reducing emissions',
    'Electric vehicles',
    'Energy',
    'Energy efficiency',
    'Environmental inequalities',
    'Extreme weather: floods, droughts, heatwaves',
    'Forests and forestry',
    'Land use',
    'Renewable energy',
    'Road transport',
    'Transport and mobility',
  ]),
  topic('economy-and-resources', 'economyAndResources', [
    'Circular economy',
    'Fisheries and aquaculture',
    'Industry',
    'Plastics',
    'Production and consumption',
    'Resource use and materials',
    'Textiles',
    'Waste and recycling',
  ]),
  topic('sustainability', 'sustainability', [
    'Agriculture and food system',
    'Sustainability challenges',
    'Sustainability solutions',
    'Sustainable finance',
    'Transport and mobility',
    'Urban sustainability',
  ]),
  {
    key: 'find.landing.atAGlance.topics.copernicus',
    url: featuredDataUrl(COPERNICUS_DATA),
    image: tileImage('copernicus-data'),
  },
  {
    key: 'find.landing.atAGlance.topics.statisticalData',
    url: featuredDataUrl(STATISTICAL_DATA),
    image: tileImage('statistical-data'),
  },
];

@Component({
  selector: 'app-topic-tiles',
  imports: [ImageTile, TranslatePipe],
  templateUrl: './topic-tiles.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopicTiles {
  private readonly eeaTopicsSearch = inject(EeaTopicsSearch);
  private readonly router = inject(Router);

  protected readonly tiles = TOPIC_TILES;

  protected open(event: MouseEvent, tile: TopicTile): void {
    if (tile.eeaTopics) {
      this.eeaTopicsSearch.open(event, tile.eeaTopics);
    } else if (opensInPlace(event)) {
      event.preventDefault();
      this.router.navigateByUrl(tile.url);
    }
  }
}

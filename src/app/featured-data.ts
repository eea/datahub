import { inject, InjectionToken, Provider } from '@angular/core';
import { Route } from '@angular/router';
import {
  COLLECTION_ID,
  SEARCH_SCOPE,
  SearchService,
  SearchStateService,
} from '@geocat/frontend-library';

import { COPERNICUS_SERIES } from './copernicus-series';

export interface FeaturedData {
  readonly slug: string;
  readonly records: Provider;
  readonly titleKey: string;
  readonly descriptionKey: string;
}

export const FEATURED_DATA = new InjectionToken<FeaturedData>('featuredData');

const FEATURED_DATA_PATH = 'featured-data';

export const COPERNICUS_DATA: FeaturedData = {
  slug: 'copernicus-data',
  records: {
    provide: SEARCH_SCOPE,
    useFactory: () => ({ ...inject(SEARCH_SCOPE, { skipSelf: true }), id: COPERNICUS_SERIES }),
  },
  titleKey: 'find.featuredData.copernicusData.title',
  descriptionKey: 'find.featuredData.copernicusData.description',
};

export const STATISTICAL_DATA: FeaturedData = {
  slug: 'statistical-data',
  records: { provide: COLLECTION_ID, useValue: 'eea-statistical-data' },
  titleKey: 'find.featuredData.statisticalData.title',
  descriptionKey: 'find.featuredData.statisticalData.description',
};

export const featuredDataUrl = ({ slug }: FeaturedData): string => `/${FEATURED_DATA_PATH}/${slug}`;

export const featuredDataRoute = (featured: FeaturedData): Route => ({
  path: `${FEATURED_DATA_PATH}/${featured.slug}`,
  loadComponent: () => import('./pages/search-results/search-results').then((m) => m.SearchResults),
  providers: [
    { provide: FEATURED_DATA, useValue: featured },
    featured.records,
    SearchService,
    SearchStateService,
  ],
});

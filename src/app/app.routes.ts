import { Routes } from '@angular/router';
import { RECORD_SLUG } from '@geocat/frontend-library';
import { COPERNICUS_DATA, featuredDataRoute, STATISTICAL_DATA } from './featured-data';
import { Landing } from './pages/landing/landing';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    component: Landing,
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./pages/search-results/search-results').then((m) => m.SearchResults),
  },
  {
    path: `${RECORD_SLUG}/:uuid`,
    loadComponent: () =>
      import('./pages/record-details/record-details').then((m) => m.RecordDetails),
  },
  {
    path: 'en/privacy',
    loadComponent: () =>
      import('./pages/privacy-statement/privacy-statement').then((m) => m.PrivacyStatement),
  },
  {
    path: 'en/accessibility',
    loadComponent: () =>
      import('./pages/accessibility-statement/accessibility-statement').then(
        (m) => m.AccessibilityStatement,
      ),
  },
  featuredDataRoute(COPERNICUS_DATA),
  featuredDataRoute(STATISTICAL_DATA),
  {
    path: '**',
    redirectTo: 'home',
  },
];

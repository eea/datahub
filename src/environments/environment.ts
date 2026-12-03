import { HttpInterceptorFn } from '@angular/common/http';

import { mockCopernicusSeries } from '../app/featured-data.mock';

export const environment = {
  production: false,
  geonetworkApiUrl: '/geonetwork',
  collectionId: '3bef299d-cf82-4033-871b-875f6936b2e2',
  httpInterceptors: [mockCopernicusSeries] as HttpInterceptorFn[],
};

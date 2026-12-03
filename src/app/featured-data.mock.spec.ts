import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { COLLECTION_ID } from '@geocat/frontend-library';

import { mockCopernicusSeries } from './featured-data.mock';

describe('mockCopernicusSeries', () => {
  const send = (url: string, filter: string) => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([mockCopernicusSeries])),
        provideHttpClientTesting(),
        { provide: COLLECTION_ID, useValue: 'main' },
      ],
    });
    TestBed.inject(HttpClient)
      .get(url, { params: { filter, limit: '10' } })
      .subscribe();
    return TestBed.inject(HttpTestingController).expectOne(() => true).request;
  };

  it('asks the main collection for the 32 Copernicus series on 01dev', () => {
    const request = send(
      '/catalogue/ogcapi-records/collections/copernicus-series/items',
      "resourceType = 'series'",
    );

    expect(request.url).toBe('/catalogue/ogcapi-records/collections/main/items');
    expect(request.params.get('limit')).toBe('10');
    expect(request.params.get('filter')).toMatch(/^\(resourceType = 'series'\) AND \(id = '/);
    expect(request.params.get('filter')?.match(/id = '/g)).toHaveLength(32);
  });

  it('leaves the requests for other collections alone', () => {
    const request = send(
      '/catalogue/ogcapi-records/collections/eea-statistical-data/items',
      "resourceType = 'series'",
    );

    expect(request.url).toBe('/catalogue/ogcapi-records/collections/eea-statistical-data/items');
    expect(request.params.get('filter')).toBe("resourceType = 'series'");
  });
});

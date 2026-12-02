import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { EEA_WEBSITE_ACTIONS, EEA_WEBSITE_NAVIGATION, EeaWebsiteLinks } from './eea-website-links';

describe('EeaWebsiteLinks', () => {
  it('serves the links kept in the app without calling the EEA website', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const links = TestBed.inject(EeaWebsiteLinks);
    TestBed.tick();

    const requests = TestBed.inject(HttpTestingController).match(() => true);

    expect(requests.map(({ request }) => request.urlWithParams)).toEqual([]);
    expect(links.footer()).toBe(EEA_WEBSITE_ACTIONS);
    expect(links.header()).toBe(EEA_WEBSITE_NAVIGATION);
  });
});

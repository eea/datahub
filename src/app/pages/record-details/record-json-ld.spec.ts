import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
  TestRequest,
} from '@angular/common/http/testing';
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BASE_PATH } from '@geocat/frontend-api-client';

import { addRecordJsonLd } from './record-json-ld';

@Component({ template: '' })
class RecordPage {
  readonly uuid = signal('urban-atlas');

  constructor() {
    addRecordJsonLd(this.uuid);
  }
}

describe('addRecordJsonLd', () => {
  const urbanAtlas = {
    '@context': 'http://schema.org/',
    '@type': 'schema:Dataset',
    name: 'Urban Atlas',
  };
  const corine = {
    '@context': 'http://schema.org/',
    '@type': 'schema:Dataset',
    name: 'CORINE Land Cover',
  };

  function jsonLdInHead(): unknown[] {
    return Array.from(
      document.head.querySelectorAll('script[type="application/ld+json"]'),
      (script) => JSON.parse(script.textContent),
    );
  }

  function jsonLdRequest(uuid: string): TestRequest {
    return TestBed.inject(HttpTestingController).expectOne(
      `/catalogue/srv/api/records/${uuid}/formatters/jsonld`,
    );
  }

  async function open(
    fixture: ComponentFixture<RecordPage>,
    uuid: string,
    jsonLd: object,
  ): Promise<void> {
    fixture.componentInstance.uuid.set(uuid);
    TestBed.tick();
    jsonLdRequest(uuid).flush(jsonLd);
    await fixture.whenStable();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: BASE_PATH, useValue: '/catalogue' },
      ],
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it("adds the record's JSON-LD from the catalogue to the head", async () => {
    const fixture = TestBed.createComponent(RecordPage);

    await open(fixture, 'urban-atlas', urbanAtlas);

    expect(jsonLdInHead()).toEqual([urbanAtlas]);
  });

  it('replaces the JSON-LD when another record opens', async () => {
    const fixture = TestBed.createComponent(RecordPage);
    await open(fixture, 'urban-atlas', urbanAtlas);

    await open(fixture, 'corine', corine);

    expect(jsonLdInHead()).toEqual([corine]);
  });

  it('removes the JSON-LD when the record page closes', async () => {
    const fixture = TestBed.createComponent(RecordPage);
    await open(fixture, 'urban-atlas', urbanAtlas);

    fixture.destroy();

    expect(jsonLdInHead()).toEqual([]);
  });

  it('adds no JSON-LD when the call fails', async () => {
    const fixture = TestBed.createComponent(RecordPage);
    TestBed.tick();

    jsonLdRequest('urban-atlas').flush('Not found', { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();

    expect(jsonLdInHead()).toEqual([]);
  });
});

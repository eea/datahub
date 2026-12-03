import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { COLLECTION_ID } from '@geocat/frontend-library';

import { COPERNICUS_DATA } from './featured-data';

const COPERNICUS_SERIES = [
  '09eac45f-6ce0-49de-bc24-4f7b48f8397a',
  '0ab52ae4-eeb5-47b8-9ac3-ad518cbef455',
  '224d8866-50cd-4931-bd32-7fd665599523',
  '25c2a639-60c9-48f9-a1dd-6fca56eb5c21',
  '2ab2ccc4-4a75-4780-9817-9ce001f98bde',
  '2e782ca5-c7b2-4b48-8928-03031b642176',
  '3c73f63b-fc23-4c87-be10-3aeceb870971',
  '45e60a9f-f08b-47a9-97b6-21805cf22940',
  '46fccbdc-d848-47a7-a58d-2aabc21c07cf',
  '5283d0e5-222b-42bf-9a1f-23205bef6060',
  '603f419b-f9ca-4642-b043-4a333cc91b02',
  '69a59cd8-d22f-4b76-a672-867ce92e1855',
  '7e5a685c-7890-47da-910b-2942f06a287a',
  '82d8f687-3ef1-4b84-89ef-5a1e646137f8',
  '85448806-1cd8-4fdf-95f5-fe13e1371943',
  '88cc412e-3012-42ff-93df-9f3bd3a8bebe',
  '8a575e54-c51c-430b-99ba-3ba809f6b949',
  '8da5d056-287c-4f2a-8168-03df3a94e427',
  'a3bb6014-54a8-4bd4-871e-e6718e8f2726',
  'a5144888-ee2a-4e5d-a7b0-2bbf21656348',
  'b373dc38-325f-483d-9c6c-efb0d50b2ddb',
  'b5c68a06-5dcf-42e5-baad-94f861189f91',
  'b67d6289-bc0b-486b-b4ce-d08eb397d337',
  'b6cc3b37-0686-4bb1-b8c3-3c08520743c3',
  'b7a037c5-4c0a-47df-8d5d-17d0ce8e1fee',
  'b8a5a51f-0c8e-44bc-bac2-2afa6b9444da',
  'b967dae7-783b-44eb-a3eb-727e3b8fc060',
  'e006507d-15c8-49e6-959c-53b61facd873',
  'e613abf4-c655-4bd2-a5d4-7770dc32da9c',
  'f7b7e895-16ce-4653-8689-db901741c441',
  'fb798311-a581-4437-bae2-16d503677f02',
  'fc62ff38-d77b-452e-9878-acdd14f91b3b',
];

const SERIES_FILTER = `(${COPERNICUS_SERIES.map((id) => `id = '${id}'`).join(' OR ')})`;

export const mockCopernicusSeries: HttpInterceptorFn = (request, next) => {
  const collection = `/collections/${COPERNICUS_DATA.collection}/`;
  if (!request.url.includes(collection)) return next(request);
  const filter = request.params.get('filter');
  return next(
    request.clone({
      url: request.url.replace(collection, `/collections/${inject(COLLECTION_ID)}/`),
      params: request.params.set(
        'filter',
        filter ? `(${filter}) AND ${SERIES_FILTER}` : SERIES_FILTER,
      ),
    }),
  );
};

import { attachmentsUrl, catalogueRecordUrl, factsheetUrl, jsonLdUrl } from './gn4-links';

describe('gn4-links', () => {
  const builders = { factsheetUrl, catalogueRecordUrl, attachmentsUrl, jsonLdUrl };

  it.each(Object.entries(builders))(
    '%s keeps a crafted id inside its own path segment',
    (_name, build) => {
      const url = build('/catalogue', '../../me?x=1#y');

      expect(url).toContain('/..%2F..%2Fme%3Fx%3D1%23y');
      expect(url).not.toContain('../');
    },
  );

  it.each(Object.entries(builders))('%s leaves a normal id unchanged', (_name, build) => {
    const id = '0f6b8a3e-1c2d-4e5f-8a9b-0c1d2e3f4a5b';

    expect(build('/catalogue', id)).toContain(`/${id}`);
  });
});

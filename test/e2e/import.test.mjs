import { test, strict } from 'poku';
import awsCaBundle, { proxyBundle, govcloudBundle } from '../../lib/index.js';

test('Testing import (ESM)', () => {
  strict(typeof awsCaBundle?.ca?.length === 'number', 'Default import');
  strict(typeof proxyBundle?.ca?.length === 'number', '"proxyBundle" import');
  strict(
    typeof awsCaBundle.proxyBundle?.ca?.length === 'number',
    '"proxyBundle" from default import'
  );
  strict(
    typeof govcloudBundle?.ca?.length === 'number',
    '"govcloudBundle" import'
  );
  strict(
    typeof awsCaBundle.govcloudBundle?.ca?.length === 'number',
    '"govcloudBundle" from default import'
  );
});

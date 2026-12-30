import type { Profiles } from './@types/profiles.js';
import { defaults } from './profiles/ca/defaults.js';
import { proxies } from './profiles/ca/proxies.js';
import { govcloud } from './profiles/ca/govcloud.js';

const proxyBundle: Profiles = {
  ca: proxies,
};

const govcloudBundle: Profiles = {
  ca: govcloud,
};

const profiles: Profiles = {
  ca: [...defaults, ...proxies, ...govcloud],
};

module.exports = profiles;
module.exports.proxyBundle = proxyBundle;
module.exports.govcloudBundle = govcloudBundle;
module.exports.default = profiles;

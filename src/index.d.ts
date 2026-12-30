import type { Profiles } from "./@types/profiles.js";
export declare const proxyBundle: Profiles;
export declare const govcloudBundle: Profiles;
declare const profiles: Profiles;
declare module "aws-ssl-profiles" {
    const profiles: Profiles & {
        proxyBundle: Profiles;
        govcloudBundle: Profiles;
    };
    export = profiles;
}
export default profiles;

import type { NextConfig } from "next";
import { withRemoteComponentsConfig } from "remote-components/config/nextjs";

const nextConfig: NextConfig = {};

// This project is not part of the MFE Lite microfrontends group: no microfrontends.json, no asset prefix.
// It lives on its own domain, and the shell embeds the pages under app/components by absolute URL.
export default withRemoteComponentsConfig(nextConfig);

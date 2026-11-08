// Single source of truth for the server address and domain.
// Update SERVER_IP and DOMAIN here to change them across the project.

export const SERVER_IP = '192.168.1.179';
export const DOMAIN = 'mycodevault.space';

export const SERVER_ORIGIN = `http://${SERVER_IP}`;
export const SITE_HOST = `astro.${DOMAIN}`;
export const SITE_URL = `https://${SITE_HOST}`;
export const LOCAL_NETWORK_CIDR = `${SERVER_IP.split('.').slice(0, 3).join('.')}.0/24`;

export function serviceDomain(subdomain) {
  return `${subdomain}.${DOMAIN}`;
}

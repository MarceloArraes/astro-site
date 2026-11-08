// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import sanity from '@sanity/astro';
import react from '@astrojs/react';
import { LOCAL_NETWORK_CIDR, SITE_HOST, SITE_URL } from './site.config.mjs';

// https://astro.build/config
export default defineConfig({
    vite: {preview:{
      allowedHosts: [SITE_HOST, LOCAL_NETWORK_CIDR]
    }},
    site: SITE_URL,
    integrations: [mdx(), sitemap(), sanity({
         projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
      dataset: 'production',
      
      // Set useCdn to false if you're building statically.
      useCdn: false,
    //   apiVersion: '2025-16-10'
    }), react()],
    
});
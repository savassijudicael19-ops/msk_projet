
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 9066, hash: 'adc3656791011412e37ebf87b62b61c3b2eec4eb39a315a6519cd79d603b94e6', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1653, hash: 'c9ca36f8bc0e41e677978e465975992dc7098b4bd20ccbf9f66aa3a929546d35', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 46951, hash: '222ee4aeed8eabe93c2bc28dfacbb9dfc88f53e7c3b694fe1a0a6e31fd046220', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-6RVIR5US.css': {size: 158933, hash: '6Sjw8pq2gdk', text: () => import('./assets-chunks/styles-6RVIR5US_css.mjs').then(m => m.default)}
  },
};

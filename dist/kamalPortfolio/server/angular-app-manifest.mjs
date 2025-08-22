
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/projects"
  },
  {
    "renderMode": 2,
    "route": "/skills"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/certificates"
  },
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 388, hash: '25ee52b6835bd67f7f07666a8c24ae26b88f10ccd672d3ae8e4b0a57a9c33dcc', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 928, hash: 'c2e19491f2639ac072d415bde50ec25b54ac175c34fe75aaadb263e73375abc1', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'projects/index.html': {size: 18709, hash: '50ce78d3ae46ce7f104ba58522266b7c3eb3f0e1a877adddff47d5fa274c24ed', text: () => import('./assets-chunks/projects_index_html.mjs').then(m => m.default)},
    'skills/index.html': {size: 17086, hash: 'cc67301e11ef17d64a5427fdc5b01d75bc667cd0b96b0716d452736e5f6d091f', text: () => import('./assets-chunks/skills_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 17680, hash: '1972d7004a4142eaee255c3d561293d84049a36c4e49df48a454838a9d97802f', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 17624, hash: '60ee8ead5809a65513f3df0138bbc01786347795f7adc330541997885a84e344', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'certificates/index.html': {size: 18797, hash: '05bbd1a1076ca56d859001aa9499224f935af7f1b036963f8a0b291bc230f307', text: () => import('./assets-chunks/certificates_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};

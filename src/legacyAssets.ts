// Files in `public/` and CDNs that both the site and Storybook load. The order matters in both lists.

export const LEGACY_STYLESHEETS = [
  '/modules/mod_icemegamenu/themes/css3/css/css3_icemegamenu.css?v1',
  '/assets/pib/css/base.css?v8',
  '/assets/pib/css/other.css?v8',
  '/assets/pib/css/joomla.css?v1',
  '/assets/pib/css/ptsans.css',
  '/assets/pib/css/main.css?v2',
]

/** MooTools owns `$`, so jQuery has to load after it and give `$` back with `noConflict` */
export const LEGACY_SCRIPTS = [
  '/media/system/js/mootools-core.js',
  '/media/system/js/mootools-more.js',
  '/modules/mod_icetabs/assets/script_16.js',
  'https://ajax.googleapis.com/ajax/libs/jquery/1.6.4/jquery.min.js',
  '/assets/pib/js/showHide.js',
]

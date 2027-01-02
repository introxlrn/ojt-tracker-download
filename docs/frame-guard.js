'use strict';
// Defense in depth for GitHub Pages; server frame-ancestors cannot be set here.
if(window.self===window.top)document.documentElement.dataset.tanawFrameGuard='safe';
else document.documentElement.dataset.tanawFrameGuard='blocked';

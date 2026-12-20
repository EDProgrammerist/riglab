# Motion observations

ArrowRight changed the first step, metrics, guide and SVG together. From CSS keyframes and Chromium animation effects, guide-out fades and translates horizontally for 150ms. Guide-in runs 360ms at delays 130/160/190/220ms. Chip-in runs 360ms after 80ms. Chip-flash lifts 2px at 15% and spreads a shadow over 1500ms. Effect timing reported linear for named animations. Timeline width transitions for 700ms cubic-bezier(.65,0,.35,1), while color and scale (1.08) transition for 300ms ease. Drawer transform is 340ms cubic-bezier(.2,.7,.2,1).

SVG camera x/y changed from −473.34/−132.46 to −390.44/−168.87 with unchanged dimensions. CSS animations and transitions are verified. The entry contains requestAnimationFrame references. Which updates use that API, direct Web Animations calls, springs, transform origins and path interpolation remain unresolved. Reduced motion emulation still exposed guide and chip animations on step change.

## Camera timing study

Playwright sampled the opening lesson at 1440×900 after Right, Right, Left. On the first move the reference viewBox x position measured −473.41 at entry, −460.01 at 265ms, −425.79 at 411ms, −398.62 at 563ms and −390.44 at 906ms. Width stayed 583.13. The return movement settled between 919 and 1162ms. These samples show an eased pan. They do not establish the implementation or a universal zoom curve.

RigLab previously kept the same 960×600 frame. Its new compositions combine modest zoom with translation over 780ms, with slower starts and finishes. Explicit zoom takes 420ms to open and 360ms to return. Both labs share the same transition and native scrolling as lessons. Step changes retarget the current transform and keep the player clock independent.

## RigLab behavior

Step selection changes the note and active number immediately. The 220ms note entrance and 500ms timeline connector settle independently. An 820ms pulse follows the same SVG path as each static arrow. The second CPU transfer starts 550ms after the first. Raster rows appear at 42ms intervals, and front fan rotation lasts 850ms on intake. Reduced motion leaves the final diagram, connector and labels visible.

Keep RigLab’s reducer in charge. Use 500ms for component arrivals and 460ms for the assembly comparison, with instant text changes. Skip movement under reduced motion. Pause controls govern lesson progression independently of one-shot diagram changes.

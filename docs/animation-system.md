# Motion observations

ArrowRight changed the first step, metrics, guide and SVG together. From CSS keyframes and Chromium animation effects, guide-out fades and translates horizontally for 150ms. Guide-in runs 360ms at delays 130/160/190/220ms. Chip-in runs 360ms after 80ms. Chip-flash lifts 2px at 15% and spreads a shadow over 1500ms. Effect timing reported linear for named animations. Timeline width transitions for 700ms cubic-bezier(.65,0,.35,1), while color and scale (1.08) transition for 300ms ease. Drawer transform is 340ms cubic-bezier(.2,.7,.2,1).

SVG camera x/y changed from −473.34/−132.46 to −390.44/−168.87 with unchanged dimensions. CSS animations and transitions are verified. The entry contains requestAnimationFrame references. Which updates use that API, direct Web Animations calls, springs, transform origins and path interpolation remain unresolved. Reduced motion emulation still exposed guide and chip animations on step change.

## RigLab behavior

Step selection changes the note and active number immediately. The 220ms note entrance and 500ms timeline connector settle independently. An 820ms pulse follows the same SVG path as each static arrow. The second CPU transfer starts 520ms after the first. Raster rows appear at 42ms intervals, and front fan rotation lasts 850ms on intake. Reduced motion leaves the final diagram, connector and labels visible.

Keep RigLab’s reducer in charge. Use 460ms placement and instant text changes. Skip movement under reduced motion. Pause controls govern lesson progression independently of one-shot diagram changes.

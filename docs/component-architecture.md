# Measured layout and interactions

Rounded rendered rectangles in Chromium, including desktop scaling

| Viewport | Header height | Course       | Notes         |
| -------- | ------------- | ------------ | ------------- |
| 1440×900 | 47            | 255px left   | 324px right   |
| 1024×800 | 54            | 330px drawer | 340px right   |
| 768×800  | 54            | 330px drawer | 753px stacked |
| 360×800  | 54            | 317px drawer | 345px stacked |

The desktop SVG measured 804×536. CSSOM top-level rules include widths ≤639 and ≤380 plus hover:none. The samples bracket column changes without proving exact logic.

Header exposes section buttons, search, language and theme. Chapter controls and progress sit left. Center holds metadata, metric chips, replay, traffic pause, fullscreen and ten named step buttons. The right guide pairs an idea panel with previous/next actions and objectives. ArrowRight advanced the highlighted node. R and Space appear in shortcut help. Focus, tooltip timing and replay semantics were not independently established.

## Touch comparison

Playwright Chromium with touch emulation showed a persistent step bar at 360×800 and 768×1024 on the reference. RigLab’s previous 768px next action started around y=1150, outside the initial viewport. Reference phone playback buttons measured 33×30px. Keep the bar available across stacked widths and allow at least 44×44px per primary touch action. At 1024×768 preserve the side notebook. The two labs share the inspection controls with lessons.

RigLab should keep search local, preserve native buttons, stack notes when space is tight and expose diagram changes through the same named timeline. Keep independent lab models and explicit completion.

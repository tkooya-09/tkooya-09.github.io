# Korean world and Koriyo driving

`index.html` loads `world-expansion.js` before starting the bundled game. Deploy both files together.

## Map

The national map uses Natural Earth 1:50m Admin 0 country outlines for South and North Korea, including Jeju. Ulleungdo and Dokdo are symbolic island markers at geographic coordinates. Natural Earth data is public domain: https://www.naturalearthdata.com/about/terms-of-use/

Local Hwaseong scenery and roads use the existing game scale, not navigation-grade geographic geometry. Twenty connected road corridors follow regional connections and are routed around the existing collision map at initialization. The national projection is anchored at Hwaseong; the local scene is deliberately enlarged for playability.

The country view pauses gameplay. Suwon, Yongin and Ansan have geographic pins and expansion cards; they are not yet playable. Add future regions to the `regions` registry and implement their terrain, collisions, persistence and transition before changing their status to active.

## Car

- V or the vehicle button: board/exit while stopped.
- Arrow keys, WASD or the mobile joystick: steer and accelerate.
- Space or the brake button: brake. Releasing directional input also slows down.
- Buildings require exiting the vehicle. Parked car coordinates are saved with the hero.
- Full vehicle footprint checks and movement substeps prevent crossing blocked terrain.

## Verification

Verified in Chromium with desktop and mobile viewports: initialization, boarding, movement, braking, exit, parked-position reload, country/capital views and return to play. Sampled every four map units along all road centerlines with the car footprint; no blocked samples remained. Geographic precision is limited by the Natural Earth source scale and the local game's compressed layout.

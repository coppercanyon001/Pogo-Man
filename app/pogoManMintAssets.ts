export const POGO_MAN_MINT_ASSETS = {
  hero: {
    integrated: "/models/pogo-man/pogo-man-integrated.glb",
  },
  world: {
    buildings: "/models/pogo-man/tall-buildings-v4.glb",
    road: "/models/pogo-man/continuous-road-v4.glb",
    clouds: "/models/pogo-man/cloud-family-v4.glb",
  },
  traffic: {
    taxi: "/models/pogo-man/taxi.glb",
    sedan: "/models/pogo-man/sedan.glb",
    bus: "/models/pogo-man/bus.glb",
  },
  audio: {
    music: "/audio/pogo-man/downtown-loop.mp3",
    boing: "/audio/pogo-man/pogo-boing.mp3",
    crash: "/audio/pogo-man/traffic-crash.mp3",
    clear: "/audio/pogo-man/perfect-clear.mp3",
  },
} as const;

import type { PacketWaypoint } from '@/types'

export const packetWaypoints: PacketWaypoint[] = [
  // Hero — browser, center left
  { scrollFraction: 0, x: '15vw', y: '50vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.04, x: '50vw', y: '40vh', rotation: 45, scale: 1.2 },

  // DNS — moving up to resolver
  { scrollFraction: 0.07, x: '30vw', y: '25vh', rotation: 90, scale: 1 },
  { scrollFraction: 0.1, x: '70vw', y: '20vh', rotation: 180, scale: 1 },
  { scrollFraction: 0.13, x: '80vw', y: '50vh', rotation: 270, scale: 1 },

  // Routing — across the routing table
  { scrollFraction: 0.16, x: '20vw', y: '60vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.2, x: '75vw', y: '55vh', rotation: 45, scale: 1 },

  // ARP — broadcast and return
  { scrollFraction: 0.22, x: '50vw', y: '30vh', rotation: 0, scale: 1.3 },
  { scrollFraction: 0.25, x: '80vw', y: '40vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.27, x: '50vw', y: '60vh', rotation: -45, scale: 1 },

  // TCP — handshake
  { scrollFraction: 0.3, x: '15vw', y: '45vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.33, x: '85vw', y: '45vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.36, x: '15vw', y: '55vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.38, x: '50vw', y: '50vh', rotation: 0, scale: 1 },

  // TLS — encrypted tunnel
  { scrollFraction: 0.41, x: '20vw', y: '35vh', rotation: 0, scale: 0.8 },
  { scrollFraction: 0.44, x: '80vw', y: '35vh', rotation: 0, scale: 0.8 },
  { scrollFraction: 0.47, x: '50vw', y: '60vh', rotation: 0, scale: 1 },

  // HTTP — request
  { scrollFraction: 0.49, x: '15vw', y: '50vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.52, x: '85vw', y: '50vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.55, x: '50vw', y: '40vh', rotation: 0, scale: 1 },

  // NAT — transform
  { scrollFraction: 0.57, x: '30vw', y: '50vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.6, x: '70vw', y: '50vh', rotation: 0, scale: 1.2 },
  { scrollFraction: 0.62, x: '85vw', y: '50vh', rotation: 0, scale: 1 },

  // Sockets — dive into layers
  { scrollFraction: 0.64, x: '50vw', y: '30vh', rotation: 0, scale: 0.9 },
  { scrollFraction: 0.67, x: '50vw', y: '70vh', rotation: 0, scale: 0.9 },
  { scrollFraction: 0.69, x: '70vw', y: '50vh', rotation: 0, scale: 1 },

  // Docker — through containers
  { scrollFraction: 0.72, x: '25vw', y: '40vh', rotation: 0, scale: 0.8 },
  { scrollFraction: 0.75, x: '50vw', y: '55vh', rotation: 0, scale: 0.8 },
  { scrollFraction: 0.79, x: '75vw', y: '40vh', rotation: 0, scale: 1 },

  // Kubernetes — pod hopping
  { scrollFraction: 0.82, x: '20vw', y: '30vh', rotation: 0, scale: 0.9 },
  { scrollFraction: 0.85, x: '50vw', y: '50vh', rotation: 0, scale: 0.9 },
  { scrollFraction: 0.89, x: '80vw', y: '30vh', rotation: 0, scale: 1 },

  // Final — grand journey
  { scrollFraction: 0.92, x: '15vw', y: '80vh', rotation: 0, scale: 1 },
  { scrollFraction: 0.95, x: '50vw', y: '50vh', rotation: 0, scale: 1.5 },
  { scrollFraction: 1, x: '85vw', y: '20vh', rotation: 0, scale: 1 },
]

export interface Chapter {
  id: string
  index: number
  title: string
  subtitle: string
  accentColor: string
  scrollStart: number
  scrollEnd: number
  heightVh: number
}

export interface PacketWaypoint {
  scrollFraction: number
  x: string
  y: string
  rotation: number
  scale: number
}

export interface NetworkNode {
  id: string
  label: string
  sublabel?: string
  type: 'device' | 'protocol' | 'service' | 'cloud' | 'router' | 'switch'
  position: { x: number; y: number }
  accentColor?: string
}

export interface NetworkEdge {
  id: string
  source: string
  target: string
  label?: string
  animated?: boolean
  dashed?: boolean
}

export interface ConceptItem {
  title: string
  description: string
}

export type ProtocolLayer =
  | 'Application'
  | 'Transport'
  | 'Network'
  | 'Data Link'
  | 'Physical'

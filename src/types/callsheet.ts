export interface ShootDetails {
  date: string
  location: string
  callTime: string
}

export interface Scene {
  id: string
  sceneNumber: string
  description: string
  time: string
}

export interface CastMember {
  id: string
  name: string
  character: string
  callTime: string
}

export interface CallSheet {
  shoot: ShootDetails
  scenes: Scene[]
  cast: CastMember[]
}
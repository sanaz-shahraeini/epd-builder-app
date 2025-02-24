// export interface IbuData {
//   uuid: string
//   name: string
//   classific: string
//   geo: string
//   ref_year: string
//   status?: 'verified' | 'pending'
// }

export interface ComparisonCategory {
  id: string
  name: string
  rows: {
    name: string
    values: string[]
  }[]
}
export interface IbuData {
  uuid: string
  name: string
  version: string
  geo: string
  latitude?: number
  longitude?: number
  classific: string
  classific_system: string
  type: string
  pdf_url: string | null
  ref_year: string
  valid_until: number
  owner: string
  sub_type: string
  reg_no: string
  node_id: string
  ds_type: string
  created_at: string
  updated_at: string
  languages: Record<string, any>
  status?: 'verified' | 'pending' | null
  // Core Environmental Impact
  gwp?: string  // Global Warming Potential
  odp?: string  // Ozone Depletion
  ap?: string   // Acidification
  ep?: string   // Eutrophication
  // Resource Use
  renewable_energy?: string
  nonrenewable_energy?: string
  water_usage?: string
  waste?: string
}

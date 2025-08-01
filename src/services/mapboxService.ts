
import { supabase } from '../lib/supabase'

export interface MapboxPlace {
  id: string
  name: string
  address: string
  coordinates: {
    lng: number
    lat: number
  }
  category: string
  relevance: number
  bbox?: number[]
}

export interface MapboxRoute {
  geometry: any
  distance: number
  duration: number
  steps: Array<{
    instruction: string
    distance: number
    duration: number
    geometry: any
  }>
}

export class MapboxService {
  static async searchPlaces(
    query: string,
    proximity?: [number, number],
    limit: number = 10,
    types: string[] = []
  ): Promise<MapboxPlace[]> {
    try {
      const { data, error } = await supabase.functions.invoke('mapbox-places', {
        body: {
          query,
          proximity,
          limit,
          types
        }
      })

      if (error) {
        console.error('Mapbox places search error:', error)
        throw new Error(`Failed to search places: ${error.message}`)
      }

      return data.places || []
    } catch (error) {
      console.error('Mapbox service error:', error)
      throw error
    }
  }

  static async getDirections(
    origin: [number, number],
    destination: [number, number],
    profile: 'driving' | 'walking' | 'cycling' = 'driving'
  ): Promise<MapboxRoute> {
    try {
      const { data, error } = await supabase.functions.invoke('mapbox-directions', {
        body: {
          origin,
          destination,
          profile
        }
      })

      if (error) {
        console.error('Mapbox directions error:', error)
        throw new Error(`Failed to get directions: ${error.message}`)
      }

      return data.route
    } catch (error) {
      console.error('Mapbox directions service error:', error)
      throw error
    }
  }

  static formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    
    if (hours > 0) {
      return `${hours} ชั่วโมง ${minutes} นาที`
    }
    return `${minutes} นาที`
  }

  static formatDistance(meters: number): string {
    if (meters >= 1000) {
      return `${(meters / 1000).toFixed(1)} กม.`
    }
    return `${Math.round(meters)} ม.`
  }
}

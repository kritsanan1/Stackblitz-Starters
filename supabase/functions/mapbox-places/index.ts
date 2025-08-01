
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { corsHeaders } from '../_shared/cors.ts'

const MAPBOX_ACCESS_TOKEN = Deno.env.get('MAPBOX_ACCESS_TOKEN')

interface PlaceSearchRequest {
  query: string
  proximity?: [number, number]
  limit?: number
  types?: string[]
}

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    if (req.method !== 'POST') {
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        { 
          status: 405, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    if (!MAPBOX_ACCESS_TOKEN) {
      return new Response(
        JSON.stringify({ error: 'Mapbox access token not configured' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    const { query, proximity, limit = 10, types = [] }: PlaceSearchRequest = await req.json()

    if (!query) {
      return new Response(
        JSON.stringify({ error: 'Query parameter is required' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Build Mapbox Geocoding API URL
    const baseUrl = 'https://api.mapbox.com/geocoding/v5/mapbox.places'
    const encodedQuery = encodeURIComponent(query)
    
    let url = `${baseUrl}/${encodedQuery}.json?access_token=${MAPBOX_ACCESS_TOKEN}&limit=${limit}`
    
    // Add proximity (near Wang Sam Mo)
    if (proximity) {
      url += `&proximity=${proximity[0]},${proximity[1]}`
    } else {
      // Default to Wang Sam Mo coordinates
      url += `&proximity=103.0333,17.4167`
    }
    
    // Add place types filter
    if (types.length > 0) {
      url += `&types=${types.join(',')}`
    }
    
    // Add country filter for Thailand
    url += `&country=th`
    
    // Add language for Thai
    url += `&language=th`

    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`Mapbox API error: ${response.status}`)
    }

    const data = await response.json()

    // Transform the response to match our application format
    const transformedPlaces = data.features.map((feature: any) => ({
      id: feature.id,
      name: feature.text,
      address: feature.place_name,
      coordinates: {
        lng: feature.center[0],
        lat: feature.center[1]
      },
      category: feature.properties?.category || 'สถานที่',
      relevance: feature.relevance,
      bbox: feature.bbox
    }))

    return new Response(
      JSON.stringify({
        places: transformedPlaces,
        total: data.features.length
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('Mapbox places search error:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        message: error.message 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})

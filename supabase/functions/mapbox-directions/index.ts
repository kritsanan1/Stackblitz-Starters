
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { corsHeaders } from '../_shared/cors.ts'

const MAPBOX_ACCESS_TOKEN = Deno.env.get('MAPBOX_ACCESS_TOKEN')

interface DirectionsRequest {
  origin: [number, number]
  destination: [number, number]
  profile?: 'driving' | 'walking' | 'cycling'
}

serve(async (req) => {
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

    const { origin, destination, profile = 'driving' }: DirectionsRequest = await req.json()

    if (!origin || !destination) {
      return new Response(
        JSON.stringify({ error: 'Origin and destination coordinates are required' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Build Mapbox Directions API URL
    const coordinates = `${origin[0]},${origin[1]};${destination[0]},${destination[1]}`
    const url = `https://api.mapbox.com/directions/v5/mapbox/${profile}/${coordinates}?access_token=${MAPBOX_ACCESS_TOKEN}&geometries=geojson&overview=full&steps=true&language=th`

    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`Mapbox Directions API error: ${response.status}`)
    }

    const data = await response.json()

    if (!data.routes || data.routes.length === 0) {
      return new Response(
        JSON.stringify({ error: 'No route found' }),
        { 
          status: 404, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    const route = data.routes[0]
    
    // Transform the response
    const transformedRoute = {
      geometry: route.geometry,
      distance: route.distance, // meters
      duration: route.duration, // seconds
      steps: route.legs[0]?.steps?.map((step: any) => ({
        instruction: step.maneuver.instruction,
        distance: step.distance,
        duration: step.duration,
        geometry: step.geometry
      })) || []
    }

    return new Response(
      JSON.stringify({
        route: transformedRoute,
        success: true
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('Mapbox directions error:', error)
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

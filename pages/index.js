import Head from "next/head"
import { useEffect } from "react"
import { supabase } from "../lib/supabaseClient"

export default function Home() {
  useEffect(() => {
    const loadMap = async () => {
      // Load Google Maps script
      if (!document.getElementById("googleMaps")) {
        const script = document.createElement("script")
        script.id = "googleMaps"
        script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`
        script.async = true
        script.defer = true
        script.onload = initMap
        document.head.appendChild(script)
      } else {
        initMap()
      }
    }

    const initMap = async () => {
      // Create map
      const map = new window.google.maps.Map(document.getElementById("map"), {
        center: { lat: -33.865143, lng: 151.2099 }, // Sydney default
        zoom: 12,
      })

      // Fetch billboard spots from Supabase
      const { data: spots, error } = await supabase.from("spots").select("*")
      if (error) {
        console.error("Error fetching spots:", error.message)
        return
      }

      // Add pins for each spot
      spots.forEach((spot) => {
        new window.google.maps.Marker({
          position: { lat: spot.latitude, lng: spot.longitude },
          map,
          title: spot.name || "Billboard Spot",
        })
      })
    }

    loadMap()
  }, [])

  return (
    <>
      <Head>
        <title>AR Billboard Map</title>
      </Head>
      <main style={{ height: "100vh", width: "100%" }}>
        <h1 style={{ textAlign: "center" }}>🪧 AR Billboard Map</h1>
        <div id="map" style={{ height: "90%", width: "100%" }}></div>
      </main>
    </>
  )
}

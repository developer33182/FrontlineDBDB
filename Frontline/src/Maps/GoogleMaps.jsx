import React from "react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";





googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
const containerStyle = {
  width: "100%",
  height: "400px"
};
  // const center = {
  //   lat: 40.7128, // Example: Slidell, LA
  //   lng: -74.0060
  //   // Example: 
  // };
const center = {
  lat: 30.2400, // Example: Slidell, LA
  lng: -89.7816 // Example: Slidell, LA
};

const libraries = [
  "places",
  "geometry",
  "drawing",
  "visualization"
];

// Load the Google Maps script with the API key
// Note: Ensure that the API key is set in your environment variables or replace with a direct key for testing
// const { isLoaded } = useLoadScript({
//   googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
//   libraries,
// });
export default function GoogleMapComponent() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyDwc7JmSQZ15mU50rWV56_Sugkp_HDO5Wc", // Direct key
  });
  if (!isLoaded) return <div>Loading Map...</div>;
  return (  
  <div className="map-container">
    <GoogleMap
      mapContainerStyle={containerStyle}
      
      center={center}
      zoom={12}
    >
      {/* Render a marker at the center of the map */}

        <div>
          <button
          
            style={{
              position: "absolute",
              top: "10px",
              left: "10px",
              padding: "10px",
              backgroundColor: "#ee1818ff",
              border: "1px solid #ccc",
              borderRadius: "4px",
              cursor: "pointer"
            }}
            onClick={() =>
              console.log("Load Libraries button clicked" 
              // You can add functionality here to load libraries or perform other actions  
                
              
             

              )}
          >
            Load Libraries
          </button>
        </div>
      <Marker position={center} />

      {/* You can add more markers or other components here */}
       <Marker position={{ lat: 30.2400, lng: -89.7816 }} />
       <Marker position={{ lat: 32.2400, lng: -89.7816 }} />

      {/* Example: <Marker position={{ lat: 30.2400, lng: -89.7816 }} /> */}
      

    </GoogleMap>
    </div>
  );
}
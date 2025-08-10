import GoogleMapComponent from "./GoogleMaps";
import "../Styles/Maps.css"; // Assuming you have a CSS file for styling


function MapsPage() {
  return (
    <div className="maps-page">

      <h1>Maps Page</h1>
      <p>This is the Maps page where you can view Google Maps.</p>
      {/* Render the Google Map component */}
      <GoogleMapComponent />
    </div>
  );
}

export default MapsPage;
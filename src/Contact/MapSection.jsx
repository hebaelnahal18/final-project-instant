function MapSection() {
  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-12">
          <div className="ratio ratio-16x9 shadow-sm rounded overflow-hidden border">
            <iframe
              title="Location Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-43.4100%2C-23.0250%2C-43.3780%2C-23.0010&layer=mapnik&marker=-23.013104%2C-43.394365"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MapSection;
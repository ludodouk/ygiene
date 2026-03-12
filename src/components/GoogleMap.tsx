const GoogleMap = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`rounded-xl overflow-hidden shadow-card ${className}`}>
      <iframe
        src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Hygi%C3%A8ne+2000+-+D%C3%A9ratisation+D%C3%A9sinsectisation+%C3%8Ele-de-France&zoom=12"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Hygiène 2000 - Dératisation Désinsectisation Île-de-France"
      />
    </div>
  );
};

export default GoogleMap;

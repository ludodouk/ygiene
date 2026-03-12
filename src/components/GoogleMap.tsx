const GoogleMap = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`rounded-xl overflow-hidden shadow-card ${className}`}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d168064.68853974038!2d2.2069765!3d48.8589466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sParis%2C%20France!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Zone d'intervention Hygiène 2000 - Île-de-France"
      />
    </div>
  );
};

export default GoogleMap;

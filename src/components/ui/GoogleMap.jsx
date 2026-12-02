/**
 * Google map without an API key (embed iframe).
 * Replaces the GMaps.js `.gmap` element of the original template.
 */
export default function GoogleMap({ latitude, longitude, zoom = 16, className = 'gmap gmap-md', id, title = 'Map' }) {
  const src = `https://maps.google.com/maps?q=${latitude},${longitude}&z=${zoom}&output=embed`;
  return (
    <div id={id} className={className}>
      <iframe
        src={src}
        title={title}
        width="100%"
        height="100%"
        style={{ border: 0, display: 'block', borderRadius: 'inherit' }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      ></iframe>
    </div>
  );
}

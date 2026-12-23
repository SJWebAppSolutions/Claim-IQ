import { useEffect } from 'react';

// Adds structured data (schema.org JSON-LD) to the page head so Google and
// AI search tools can read business, article and FAQ details.
const JsonLd = ({ id, data }: { id: string; data: object }) => {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = `jsonld-${id}`;
    script.text = JSON.stringify(data);
    document.getElementById(script.id)?.remove();
    document.head.appendChild(script);
    return () => script.remove();
  }, [id, data]);

  return null;
};

export default JsonLd;

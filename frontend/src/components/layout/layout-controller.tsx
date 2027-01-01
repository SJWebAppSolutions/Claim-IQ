import axios from 'axios';
import { useEffect, useState } from 'react';
import { normalizeSEO } from '../../utils/seo';
import { getConsent, onConsentChange } from '../../site/consent';
import { META_PIXEL_ID, startMetaPixel } from '../../site/metaPixel';
import { GA_MEASUREMENT_ID, startGoogleTag } from '../../site/googleTag';

const useLayoutController = () => {
  const [pageData, setPageData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/layout`)
      .then((res) => setPageData(res?.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // The Meta Pixel is set up in code (site/metaPixel.ts) and starts only after
  // the visitor allows advertising cookies.
  // The Google tag (site/googleTag.ts) works the same way with analytics cookies.
  useEffect(() => {
    const start = () => {
      startGoogleTag();
      startMetaPixel();
    };
    start();
    return onConsentChange(start);
  }, []);

  // Analytics from the database load only after the visitor agrees (cookie settings).
  useEffect(() => {
    if (!pageData?.script) return;

    const injectScript = (scriptStr: string) => {
      const temp = document.createElement('div');
      temp.innerHTML = scriptStr;
      const scriptTag = temp.querySelector('script');
      if (!scriptTag) return;
      const newScript = document.createElement('script');
      if (scriptTag.src) {
        newScript.src = scriptTag.src;
        newScript.async = true;
      } else {
        newScript.textContent = scriptTag.innerHTML;
      }
      document.head.appendChild(newScript);
    };

    const loaded = { analytics: false, ads: false };
    const apply = () => {
      const consent = getConsent();
      // Skip the Google tag stored in the database so it never loads twice.
      if (consent.analytics && !loaded.analytics && !GA_MEASUREMENT_ID) {
        loaded.analytics = true;
        pageData.script.analytics?.forEach((script: string) => injectScript(script));
      }
      // Skip any pixel stored in the database so the pixel never loads twice.
      if (consent.ads && !loaded.ads && !META_PIXEL_ID) {
        loaded.ads = true;
        pageData.script.metaPixel?.forEach((script: string) => injectScript(script));
      }
    };
    apply();
    return onConsentChange(apply);
  }, [pageData]);

  return { pageData, loading,seo: normalizeSEO(pageData?.seo) };
};

export default useLayoutController;

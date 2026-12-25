import axios from 'axios';
import { useEffect, useState } from 'react';
import { normalizeSEO } from '../../utils/seo';
import { getConsent, onConsentChange } from '../../site/consent';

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

  // Analytics and the Meta Pixel load only after the visitor agrees (cookie settings).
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
      if (consent.analytics && !loaded.analytics) {
        loaded.analytics = true;
        pageData.script.analytics?.forEach((script: string) => injectScript(script));
      }
      if (consent.ads && !loaded.ads) {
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

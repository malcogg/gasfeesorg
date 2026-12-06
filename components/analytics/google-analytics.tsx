import Script from "next/script";

/** GTM container — override with NEXT_PUBLIC_GTM_ID if needed. */
const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-M2NF8SMJ";
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function GoogleAnalytics() {
  return (
    <>
      <Script id="gtm-datalayer" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
      <Script
        id="gtm-loader"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        strategy="afterInteractive"
      />
      {measurementId ? (
        <Script id="ga4-config" strategy="afterInteractive">
          {`
            gtag('config', '${measurementId}', { anonymize_ip: true });
          `}
        </Script>
      ) : null}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}

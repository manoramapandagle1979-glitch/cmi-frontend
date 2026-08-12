import Script from "next/script";

/**
 * Tawk.to live chat, bottom-right, per the brief's "Additional" note.
 *
 * The widget only loads when NEXT_PUBLIC_TAWK_ID is set, so no third-party
 * script reaches visitors until the client supplies a property ID. Set it to
 * the path segment from your Tawk dashboard's Direct Chat Link, e.g.
 *   NEXT_PUBLIC_TAWK_ID=68123abc4d5e6f00123456/1abcd2efg
 *
 * lazyOnload keeps the script out of the critical path — it loads after the
 * page is interactive rather than blocking first paint.
 */
export function ChatWidget() {
  const propertyId = process.env.NEXT_PUBLIC_TAWK_ID;
  if (!propertyId) return null;

  return (
    <Script id="tawk-to" strategy="lazyOnload">
      {`
        var Tawk_API = Tawk_API || {};
        var Tawk_LoadStart = new Date();
        (function () {
          var s1 = document.createElement("script");
          var s0 = document.getElementsByTagName("script")[0];
          s1.async = true;
          s1.src = "https://embed.tawk.to/${propertyId}";
          s1.charset = "UTF-8";
          s1.setAttribute("crossorigin", "*");
          s0.parentNode.insertBefore(s1, s0);
        })();
      `}
    </Script>
  );
}

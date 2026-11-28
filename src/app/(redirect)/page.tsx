import Link from "next/link";
// Root "/" → picks Arabic for Arabic browsers, English otherwise. Works on static hosting.
const script = `(function(){var l=(navigator.language||'').toLowerCase().indexOf('ar')===0?'ar':'en';location.replace('/'+l+'/');})();`;

export default function RootRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="1; url=/en/" />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <Link href="/en/">English</Link> · <Link href="/ar/">العربية</Link>
      </noscript>
    </>
  );
}

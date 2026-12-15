import Script from "next/script";
import { Suspense } from "react";
import { YM_ID, YM_INIT } from "@/lib/track";
import YmHits from "./YmHits";

export default function Metrika() {
  if (!YM_ID) return null;
  return (
    <>
      <Script id="ym-init" strategy="afterInteractive">
        {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");if(!window.__ymInit){window.__ymInit=true;ym(${YM_ID},"init",${JSON.stringify(YM_INIT)});}`}
      </Script>
      <Suspense fallback={null}>
        <YmHits id={YM_ID} />
      </Suspense>
      <noscript>
        <div>
          <img src={`https://mc.yandex.ru/watch/${YM_ID}`} style={{ position: "absolute", left: -9999 }} alt="" />
        </div>
      </noscript>
    </>
  );
}

import { useState } from "react";
import CookieBanner from "../components/Cookies";

export default function Cookie({ content }) {
  const [showCookie, setShowCookie] = useState(false)

  return (
    <main className="bg-[var(--background)]">
      <section className="lg:ml-[260px] lg:px-[100px] py-[50px] px-[50px]">
                     
            {/* LEGAL NOTICE */}
            {content?.legal && (
              <div 
              id="legal"
              className="mb-16 scroll-mt-32">
                <h3 className="text-cherry-red mb-4">
                  Legal Policy
                </h3>
                <div className="flex flex-col gap-4">
                  {content.legal.map((paragraph, index) => (
                    <p key={index} className="text-justify text-[16px] leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}


            {/* COOKIE POLICY */}
            {content?.cookies && (
              <div
              className="scroll-mt-32"
              id="cookies">
                <h3 className="text-cherry-red mb-4">
                  Cookies Policy
                </h3>
                <div className="flex flex-col gap-4">
                  {content.cookies.map((paragraph, index) => (
                    <p key={index} className="text-justify text-[16px] leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}
            <button 
            onClick={()=> setShowCookie(true)} 
            className="mt-10 underline cursor-pointer">
              Manage cookie preferences
            </button>
            {showCookie && <CookieBanner forceOpen/>}

      </section>
    </main>
  
  );
}

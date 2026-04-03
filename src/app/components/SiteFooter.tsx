import { memo } from "react";
import papayaLogo from "figma:asset/278a4d23ab8f1a8eb0442a18af50aa4140396392.png";
import bluepotionLogo from "figma:asset/d52a0069e53eceeb802c4fa77777c1c32ae9533e.png";

export const SiteFooter = memo(function SiteFooter() {
  return (
    <>
      <style>{`
        @keyframes footerDiamondPulse {
          0%, 100% { box-shadow: 0 0 5px rgba(147,197,253,0.4); opacity: 0.6; }
          50%       { box-shadow: 0 0 12px rgba(147,197,253,0.8); opacity: 1; }
        }
      `}</style>
      <footer
        className="w-full py-8 px-6 relative"
        style={{
          background:
            "linear-gradient(180deg, #010a18 0%, #000710 100%)",
          boxShadow: "0 -4px 40px rgba(0,5,20,0.6)",
        }}
      >
        {/* Top ornamental divider */}
        <div className="flex items-center gap-3 mb-7">
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(147,197,253,0.25))",
            }}
          />
          <div
            style={{
              width: 5,
              height: 5,
              background: "rgba(147,197,253,0.5)",
              transform: "rotate(45deg)",
              animation: "footerDiamondPulse 3s ease-in-out infinite",
              flexShrink: 0,
            }}
          />
          <div
            style={{
              width: 8,
              height: 8,
              background: "rgba(147,197,253,0.65)",
              transform: "rotate(45deg)",
              animation: "footerDiamondPulse 3s ease-in-out infinite",
              animationDelay: "0.5s",
              flexShrink: 0,
            }}
          />
          <div
            style={{
              width: 5,
              height: 5,
              background: "rgba(147,197,253,0.5)",
              transform: "rotate(45deg)",
              animation: "footerDiamondPulse 3s ease-in-out infinite",
              animationDelay: "1s",
              flexShrink: 0,
            }}
          />
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, rgba(147,197,253,0.25), transparent)",
            }}
          />
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Logos row */}
          <div className="flex flex-wrap items-center justify-center gap-5 mb-6">
            <div className="flex items-center" style={{ opacity: 0.8 }}>
              <img
                src={papayaLogo}
                alt="Papaya Play"
                style={{
                  height: "24px",
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 6px rgba(147,197,253,0.2))",
                }}
              />
            </div>
            <div className="flex items-center" style={{ opacity: 0.8 }}>
              <img
                src={bluepotionLogo}
                alt="BluePotion"
                style={{
                  height: "50px",
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 6px rgba(147,197,253,0.2))",
                }}
              />
            </div>
          </div>

          {/* Bottom thin line */}
          <div
            className="w-full h-px mb-5"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(147,197,253,0.12), transparent)",
            }}
          />

          {/* Copyright */}
          <p
            className="text-center"
            style={{
              color: "rgba(147,197,253,0.3)",
              fontSize: "clamp(11px, 1.4vw, 14px)",
              letterSpacing: "0.03em",
            }}
          >
            © Blue Potion Games Co., Ltd. All rights reserved,
            Published by Vertigo Games.
          </p>
        </div>
      </footer>
    </>
  );
});

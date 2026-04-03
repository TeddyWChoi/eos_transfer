import { memo } from "react";
import eosLogo from "figma:asset/b0c4963fa417fac4d5ca366f6d63d783a877c94b.png";
import papayaLogo from "figma:asset/278a4d23ab8f1a8eb0442a18af50aa4140396392.png";

export const SiteHeader = memo(function SiteHeader() {
  return (
    <>
      <style>{`
        @keyframes headerGlowPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes diamondPulse {
          0%, 100% { box-shadow: 0 0 6px rgba(147,197,253,0.7); }
          50% { box-shadow: 0 0 14px rgba(147,197,253,1), 0 0 24px rgba(59,130,246,0.5); }
        }
      `}</style>
      <header
        className="w-full py-5 px-6 relative"
        style={{
          background:
            "linear-gradient(180deg, #000d1f 0%, rgba(2,11,26,0.97) 100%)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 4px 40px rgba(10,30,80,0.5)",
        }}
      >
        {/* Top thin accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.35) 20%, rgba(147,197,253,0.6) 50%, rgba(59,130,246,0.35) 80%, transparent 100%)",
          }}
        />

        {/* Bottom animated glow line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.7) 25%, rgba(147,197,253,1) 50%, rgba(59,130,246,0.7) 75%, transparent 100%)",
            animation:
              "headerGlowPulse 3s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: "8px",
            background:
              "linear-gradient(90deg, transparent, rgba(37,99,235,0.18) 30%, rgba(59,130,246,0.28) 50%, rgba(37,99,235,0.18) 70%, transparent)",
            filter: "blur(4px)",
          }}
        />

        <div className="max-w-5xl mx-auto grid items-center justify-center" style={{ gridTemplateColumns: "1fr auto 1fr" }}>
          {/* EOS THE BLUE Logo */}
          <div className="flex items-center justify-end">
            <img
              src={eosLogo}
              alt="EOS THE BLUE"
              className="h-8 md:h-[60px]"
              style={{
                objectFit: "contain",
                filter:
                  "drop-shadow(0 0 8px rgba(59,130,246,0.3))",
              }}
            />
          </div>

          {/* Decorative rune divider */}
          <div
            className="flex flex-col items-center self-stretch justify-center"
            style={{ gap: "5px", padding: "0 40px" }}
          >
            <div
              className="w-px flex-1"
              style={{
                background:
                  "linear-gradient(180deg, transparent, rgba(147,197,253,0.4))",
              }}
            />
            <div
              style={{
                width: 9,
                height: 9,
                background:
                  "linear-gradient(135deg, #93c5fd, #3b82f6)",
                transform: "rotate(45deg)",
                animation:
                  "diamondPulse 2.5s ease-in-out infinite",
                flexShrink: 0,
              }}
            />
            <div
              className="w-px flex-1"
              style={{
                background:
                  "linear-gradient(180deg, rgba(147,197,253,0.4), transparent)",
              }}
            />
          </div>

          {/* Papaya Play Logo */}
          <div className="flex items-center justify-start">
            <img
              src={papayaLogo}
              alt="Papaya Play"
              className="h-6 md:h-9"
              style={{
                objectFit: "contain",
                filter:
                  "drop-shadow(0 0 6px rgba(59,130,246,0.2))",
              }}
            />
          </div>
        </div>
      </header>
    </>
  );
});
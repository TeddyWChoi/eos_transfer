const STARS = [
  { x: 8,  y: 12, s: 2, d: 0   },
  { x: 22, y: 78, s: 3, d: 0.5 },
  { x: 45, y: 25, s: 2, d: 1   },
  { x: 68, y: 88, s: 2, d: 1.5 },
  { x: 82, y: 42, s: 3, d: 2   },
  { x: 91, y: 15, s: 2, d: 0.3 },
  { x: 35, y: 60, s: 2, d: 1.8 },
  { x: 58, y: 5,  s: 3, d: 0.7 },
  { x: 75, y: 70, s: 2, d: 2.3 },
  { x: 12, y: 45, s: 2, d: 1.1 },
  { x: 50, y: 92, s: 3, d: 0.9 },
  { x: 95, y: 55, s: 2, d: 1.6 },
  { x: 28, y: 33, s: 2, d: 2.1 },
  { x: 63, y: 50, s: 2, d: 0.4 },
  { x: 88, y: 82, s: 3, d: 1.3 },
];

function CornerBracket({
  pos,
}: {
  pos: "tl" | "tr" | "bl" | "br";
}) {
  const isTop = pos === "tl" || pos === "tr";
  const isLeft = pos === "tl" || pos === "bl";
  const size = 18;
  const thick = 2;
  const color = "rgba(147,197,253,0.75)";
  const glow = "0 0 7px rgba(147,197,253,0.6)";

  const base: React.CSSProperties = {
    position: "absolute",
    ...(isTop ? { top: -1 } : { bottom: -1 }),
    ...(isLeft ? { left: -1 } : { right: -1 }),
    width: size,
    height: size,
  };
  const h: React.CSSProperties = {
    position: "absolute",
    width: size,
    height: thick,
    background: color,
    boxShadow: glow,
    ...(isTop ? { top: 0 } : { bottom: 0 }),
    ...(isLeft ? { left: 0 } : { right: 0 }),
  };
  const v: React.CSSProperties = {
    position: "absolute",
    width: thick,
    height: size,
    background: color,
    boxShadow: glow,
    ...(isTop ? { top: 0 } : { bottom: 0 }),
    ...(isLeft ? { left: 0 } : { right: 0 }),
  };

  return (
    <div className="rounded-none" style={base}>
      <div style={h} />
      <div style={v} />
    </div>
  );
}

export function IntroSection() {
  return (
    <>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.4); }
        }
        @keyframes bannerGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(197,157,60,0.2), inset 0 0 20px rgba(197,157,60,0.04); }
          50% { box-shadow: 0 0 40px rgba(197,157,60,0.4), inset 0 0 30px rgba(197,157,60,0.08); }
        }
        @keyframes ornaDiamondPulse {
          0%, 100% { box-shadow: 0 0 6px rgba(147,197,253,0.5); }
          50% { box-shadow: 0 0 14px rgba(147,197,253,0.9); }
        }
        @keyframes textShine {
          0% { background-position: 200% center; }
          45%, 100% { background-position: -200% center; }
        }
        @keyframes borderRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <section
        className="w-full py-12 px-6 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #020b1a 0%, #061e42 40%, #041228 100%)",
        }}
      >
        {/* Star particles */}
        {STARS.map((st, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: st.s,
              height: st.s,
              borderRadius: "50%",
              background: "rgba(147,197,253,0.9)",
              left: `${st.x}%`,
              top: `${st.y}%`,
              animation: `twinkle ${2 + (i % 3) * 0.5}s ease-in-out infinite`,
              animationDelay: `${st.d}s`,
              pointerEvents: "none",
            }}
          />
        ))}

        <div
          className="max-w-3xl mx-auto text-center"
          style={{ position: "relative", zIndex: 1 }}
        >
          {/* Main Welcome */}
          <h1
            className="mb-6 relative"
            style={{
              fontSize: "clamp(20px, 3.5vw, 34px)",
              fontFamily: "'Heir of Light OTF', sans-serif",
              fontWeight: 400,
              fontStyle: "normal",
              backgroundImage:
                "linear-gradient(110deg, #ffe48a 0%, #f5c842 25%, #fff 50%, #f5c842 75%, #ffe48a 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-1.7px",
              lineHeight: "1.3",
              filter: "drop-shadow(0px 4px 4px rgba(0,0,0,0.5))",
              textAlign: "center",
              animation: "textShine 8s linear infinite",
            }}
          >
            아르카나님들!<br className="sm:hidden" /> 파파야 플레이에 오신 것을 환영합니다!
          </h1>

          {/* Sub description box with corner brackets & animated border */}
          <div
            className="p-[1px] mb-6 overflow-hidden"
            style={{
              position: "relative",
              background: "rgba(147,197,253,0.1)",
            }}
          >
            {/* Animated Border Background (Neon Light) */}
            <div
              style={{
                position: "absolute",
                top: "-150%",
                left: "-150%",
                width: "400%",
                height: "400%",
                background: "conic-gradient(from 0deg, transparent 0deg, transparent 150deg, #3b82f6 180deg, transparent 210deg, transparent 360deg)",
                animation: "borderRotate 4s linear infinite",
                zIndex: 0,
              }}
            />

            {/* Inner Content Container */}
            <div
              className="p-6 relative z-1"
              style={{
                background: "rgba(2,11,26,0.96)",
                backdropFilter: "blur(4px)",
                boxShadow: "inset 0 0 20px rgba(37,99,235,0.08)",
              }}
            >
              <CornerBracket pos="tl" />
              <CornerBracket pos="tr" />
              <CornerBracket pos="bl" />
              <CornerBracket pos="br" />

            <p
              className="text-blue-100 mb-4 leading-relaxed"
              style={{ fontSize: "16px" }}
            >
              다음 게임에서 채널링을 통해 플레이 하시던 에오스 더 블루가 5월
              30일부로 채널링 서비스를 종료하게 됩니다.
              <br />
              파파야 플레이로 이관하시면 변함없이 플레이할 수 있습니다!
            </p>

            {/* Ornamental divider */}
            <div className="flex items-center gap-3 my-4">
              <div
                className="flex-1 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(147,197,253,0.35))",
                }}
              />
              <div
                style={{
                  width: 7,
                  height: 7,
                  background: "rgba(147,197,253,0.7)",
                  transform: "rotate(45deg)",
                  animation: "ornaDiamondPulse 2.5s ease-in-out infinite",
                  flexShrink: 0,
                }}
              />
              <div
                className="flex-1 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(147,197,253,0.35), transparent)",
                }}
              />
            </div>

            <p
              className="text-blue-200 leading-relaxed opacity-80"
              style={{ fontSize: "clamp(12px, 1.8vw, 16px)" }}
            >
              다음게임 에오스 더 블루의 계정 정보를 파파야 플레이로 이관하기
              위하여
              <br />
              한국 파파야 플레이 회원 가입이 반드시 필요합니다.
            </p>
            <p
              className="mt-3 leading-relaxed"
              style={{
                color: "#ff58a9",
                fontSize: "clamp(11px, 1.6vw, 15px)",
              }}
            >
              ※ 글로벌 파파야플레이(www.papayaplay.com)에서 생성한 계정은
              이용할 수 없습니다.
            </p>
          </div>
        </div>

          {/* Migration Period Banner — golden crest style */}
          <div
            className="py-5 px-8 inline-flex items-center gap-4 mx-auto"
            style={{
              background:
                "linear-gradient(135deg, rgba(197,157,60,0.14), rgba(200,146,42,0.08))",
              border: "1px solid rgba(245,200,66,0.45)",
              animation: "bannerGlow 3s ease-in-out infinite",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Inner top line */}
            <div
              style={{
                position: "absolute",
                top: 4,
                left: "10%",
                right: "10%",
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, rgba(245,200,66,0.3), transparent)",
              }}
            />
            {/* Inner bottom line */}
            <div
              style={{
                position: "absolute",
                bottom: 4,
                left: "10%",
                right: "10%",
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, rgba(245,200,66,0.3), transparent)",
              }}
            />

            <div
              style={{
                width: 8,
                height: 8,
                background: "#f5c842",
                transform: "rotate(45deg)",
                boxShadow: "0 0 10px rgba(245,200,66,0.9)",
                flexShrink: 0,
              }}
            />
            <p
              style={{
                fontWeight: 800,
                fontSize: "clamp(14px, 2.5vw, 22px)",
                color: "#f5c842",
                textShadow: "0 0 20px rgba(245,200,66,0.5)",
              }}
            >이관 가능 기간 : 2026년 4월 28일(화) ~ 5월 30일(토)</p>
            <div
              style={{
                width: 8,
                height: 8,
                background: "#f5c842",
                transform: "rotate(45deg)",
                boxShadow: "0 0 10px rgba(245,200,66,0.9)",
                flexShrink: 0,
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}

import imgImage from "figma:asset/d7b705d074c670dee908dcfd204058d68aca8b55.png";
import imgImage1 from "figma:asset/e48cef92a8c86d279400336a6224843b9b496656.png";
import imgImage2 from "figma:asset/7a0e0c6a0f563ef4dadd138b4cba3d2694c9d382.png";
import imgImage3 from "figma:asset/21d274883c222014b89d739604a7dc3d598b9955.png";
import imgImage4 from "figma:asset/4992d2deb1b6368b7259d678d83e7607a3cb966a.png";

function SectionTag({
  color = "blue",
  children,
  subtitle,
}: {
  color?: "blue" | "pink";
  children: React.ReactNode;
  subtitle?: string;
}) {
  const isPink = color === "pink";
  const lineColor = isPink
    ? "linear-gradient(90deg, transparent, rgba(255,88,169,0.35))"
    : "linear-gradient(90deg, transparent, rgba(59,130,246,0.3))";
  const lineColorR = isPink
    ? "linear-gradient(90deg, rgba(255,88,169,0.35), transparent)"
    : "linear-gradient(90deg, rgba(59,130,246,0.3), transparent)";

  return (
    <div className="mb-5">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px" style={{ background: lineColor }} />
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 0,
            background: isPink ? "rgba(255,88,169,0.12)" : "rgba(37,99,235,0.15)",
            border: isPink
              ? "1px solid rgba(255,88,169,0.45)"
              : "1px solid rgba(59,130,246,0.4)",
            boxShadow: isPink
              ? "0 0 14px rgba(255,88,169,0.22)"
              : "0 0 14px rgba(59,130,246,0.22)",
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              background: isPink ? "#ff58a9" : "#3b82f6",
              transform: "rotate(45deg)",
              boxShadow: isPink
                ? "0 0 7px rgba(255,88,169,0.9)"
                : "0 0 7px rgba(59,130,246,0.9)",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              color: isPink ? "#ff58a9" : "#93c5fd",
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.05em",
            }}
          >
            {children}
          </span>
          <div
            style={{
              width: 6,
              height: 6,
              background: isPink ? "#ff58a9" : "#3b82f6",
              transform: "rotate(45deg)",
              boxShadow: isPink
                ? "0 0 7px rgba(255,88,169,0.9)"
                : "0 0 7px rgba(59,130,246,0.9)",
              flexShrink: 0,
            }}
          />
        </div>
        <div className="flex-1 h-px" style={{ background: lineColorR }} />
      </div>
      {subtitle && (
        <p
          style={{
            color: isPink ? "#fda4cc" : "#93c5fd",
            fontSize: 13,
            textAlign: "center",
            marginTop: 6,
            opacity: 0.9,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

function StepNumber({ n, color = "blue" }: { n: number; color?: "blue" | "pink" }) {
  const isPink = color === "pink";
  return (
    <div
      style={{
        width: 40,
        height: 40,
        flexShrink: 0,
        marginTop: 2,
        position: "relative",
      }}
    >
      {/* Diamond background */}
      <div
        style={{
          position: "absolute",
          inset: 4,
          background: isPink
            ? "linear-gradient(135deg, #be185d, #ff58a9)"
            : "linear-gradient(135deg, #1d4ed8, #3b82f6)",
          transform: "rotate(45deg)",
          boxShadow: isPink
            ? "0 0 16px rgba(255,88,169,0.65), inset 0 0 8px rgba(255,200,225,0.2)"
            : "0 0 16px rgba(59,130,246,0.65), inset 0 0 8px rgba(147,197,253,0.2)",
        }}
      />
      {/* Outer ring diamond */}
      <div
        style={{
          position: "absolute",
          inset: 2,
          border: isPink
            ? "1px solid rgba(255,88,169,0.3)"
            : "1px solid rgba(147,197,253,0.3)",
          transform: "rotate(45deg)",
        }}
      />
      {/* Number */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontWeight: 800,
          fontSize: 15,
          lineHeight: 1,
          textShadow: "0 1px 4px rgba(0,0,0,0.5)",
        }}
      >
        {n}
      </div>
    </div>
  );
}

function ArrowBtn({
  color = "blue",
  children,
  href,
  onClick,
  className: extraClass = "",
}: {
  color?: "blue" | "pink";
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const isPink = color === "pink";
  return (
    <a
      href={href ?? "#"}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 transition-all duration-200 cursor-pointer ${extraClass}`}
      style={{
        position: "relative",
        overflow: "hidden",
        background: isPink
          ? "linear-gradient(135deg, #c2185b, #ff58a9)"
          : "linear-gradient(135deg, #1d4ed8, #3b82f6)",
        border: isPink
          ? "1px solid rgba(255,88,169,0.5)"
          : "1px solid rgba(147,197,253,0.3)",
        color: "#ffffff",
        fontWeight: 700,
        fontSize: 17,
        boxShadow: isPink
          ? "0 0 18px rgba(255,88,169,0.4), inset 0 1px 0 rgba(255,255,255,0.15)"
          : "0 0 18px rgba(59,130,246,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
        textDecoration: "none",
        height: 52,
        whiteSpace: "nowrap",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = isPink
          ? "0 0 32px rgba(255,88,169,0.65), inset 0 1px 0 rgba(255,255,255,0.2)"
          : "0 0 30px rgba(59,130,246,0.6), inset 0 1px 0 rgba(255,255,255,0.15)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = isPink
          ? "0 0 18px rgba(255,88,169,0.4), inset 0 1px 0 rgba(255,255,255,0.15)"
          : "0 0 18px rgba(59,130,246,0.35), inset 0 1px 0 rgba(255,255,255,0.1)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Shimmer sweep */}
      <span
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "45%",
          height: "100%",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
          animation: "shimmerSweep 2.8s ease-in-out infinite",
          animationDelay: isPink ? "1.4s" : "0s",
          pointerEvents: "none",
        }}
      />
      {children}
      <span style={{ fontSize: "13px", opacity: 0.85 }}>▶</span>
    </a>
  );
}

function StepCard({
  color = "blue",
  children,
  className = "",
}: {
  color?: "blue" | "pink";
  children: React.ReactNode;
  className?: string;
}) {
  const isPink = color === "pink";
  return (
    <div
      className={`p-5 ${className}`}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(147,197,253,0.12)",
        borderLeft: isPink
          ? "2px solid rgba(255,88,169,0.6)"
          : "2px solid rgba(59,130,246,0.55)",
        boxShadow: isPink
          ? "-5px 0 18px rgba(255,88,169,0.12)"
          : "-5px 0 18px rgba(59,130,246,0.12)",
      }}
    >
      {children}
    </div>
  );
}

export function MigrationGuide({
  onOpenPopup,
  onOpenCheckPopup,
}: {
  onOpenPopup?: () => void;
  onOpenCheckPopup?: () => void;
}) {
  return (
    <>
      <style>{`
        @keyframes shimmerSweep {
          0%   { transform: translateX(-220%) skewX(-15deg); }
          100% { transform: translateX(500%) skewX(-15deg); }
        }
        @keyframes sectionGlow {
          0%, 100% { box-shadow: 0 0 24px rgba(37,99,235,0.12); }
          50%       { box-shadow: 0 0 40px rgba(37,99,235,0.22); }
        }
      `}</style>
      <section
        className="w-full py-14 px-4 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #041228 0%, #020b1a 100%)",
        }}
      >
        {/* Background texture */}
        <img
          src={imgImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ opacity: 0.35, mixBlendMode: "luminosity" }}
        />

        {/* Subtle diagonal line pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(59,130,246,0.025) 40px, rgba(59,130,246,0.025) 41px)",
          }}
        />

        <div className="max-w-3xl mx-auto relative" style={{ zIndex: 2 }}>
          {/* Section Header */}
          <div
            className="p-6 mb-8 text-center"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(147,197,253,0.2)",
              animation: "sectionGlow 4s ease-in-out infinite",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top accent line */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "15%",
                right: "15%",
                height: 1,
                background:
                  "linear-gradient(90deg, transparent, rgba(147,197,253,0.6), transparent)",
              }}
            />
            <p
              className="text-blue-200 opacity-70 mb-2"
              style={{ fontSize: 18 }}
            >
              성공적인 이관을 위해 반드시 아래의 가이드를 읽어보신 후 진행해 주시기 바랍니다.
            </p>
            <h2
              className="text-white"
              style={{
                fontWeight: 800,
                fontSize: 30,
                textShadow:
                  "0 0 28px rgba(100,160,255,0.55), 0 2px 4px rgba(0,0,0,0.4)",
              }}
            >
              계정 이관 신청 방법
            </h2>
          </div>

          {/* Steps Container */}
          <div
            className="p-6 md:p-8"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(59,130,246,0.18)",
              boxShadow: "0 0 40px rgba(10,30,80,0.3)",
            }}
          >
            {/* === 준비단계 === */}
            <div className="mb-8">
              <SectionTag color="blue">준비단계</SectionTag>

              {/* Step 1 */}
              <StepCard color="blue">
                <div className="flex items-start gap-3 mb-3">
                  <StepNumber n={1} color="blue" />
                  <div className="flex-1">
                    <p
                      className="text-white leading-relaxed"
                      style={{
                        fontWeight: 700,
                        fontSize: 17,
                      }}
                    >[파파야 플레이] 와 [다음게임] <span style={{ color: "#ff58a9" }}>모두 로그인</span><span
                        className="text-blue-300"
                        style={{ fontWeight: 400, fontSize: 14, opacity: 0.85, marginLeft: 6 }}
                      >(파파야 플레이 계정이 없을 시 계정 생성이 필요합니다.)</span></p>
                    <p
                      className="mt-1 leading-relaxed"
                      style={{
                        color: "#ff58a9",
                        fontWeight: 700,
                        fontSize: 16,
                      }}
                    >
                      - 다음 게임과 파파야플레이 양쪽에 모두 로그인 해주세요.
                    </p>
                    <p
                      className="mt-0 leading-relaxed"
                      style={{
                        color: "#ff58a9",
                        fontWeight: 700,
                        fontSize: 16,
                      }}
                    >
                      - 브라우저에 팝업 방지 기능이 설정되어 있는 경우, 반드시 해제해 주셔야 합니다.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 justify-center">
                  <div style={{ width: 224 }}>
                    <ArrowBtn color="blue" href="#" className="w-full">다음 게임 바로가기</ArrowBtn>
                  </div>
                  <div style={{ width: 224 }}>
                    <ArrowBtn color="blue" href="#" className="w-full">파파야 플레이 바로가기</ArrowBtn>
                  </div>
                </div>
              </StepCard>
            </div>

            {/* === 시작단계 === */}
            <div className="mb-8">
              <SectionTag
                color="pink"
                subtitle="진행하다 계정이전이 안되면 여기부터 다시!!"
              >
                시작단계
              </SectionTag>

              {/* Step 2 */}
              <StepCard color="pink" className="mb-5">
                <div className="flex items-start gap-3 mb-4">
                  <StepNumber n={2} color="pink" />
                  <div className="flex-1">
                    <p
                      className="text-white"
                      style={{
                        fontWeight: 700,
                        fontSize: 17,
                      }}
                    >
                      다음 게임 페이지에서 지금 이 페이지 열기
                    </p>
                    <p
                      className="text-blue-100 mt-1"
                      style={{ fontSize: 16 }}
                    >
                      - 다음 EOS더블루에서 [파파야 플레이로 (다음)계정이관신청] 클릭하기
                    </p>
                  </div>
                </div>
                {/* Step 2 image */}
                <div className="flex justify-center">
                  <div className="relative" style={{ width: 220, height: 307 }}>
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        src={imgImage1}
                        alt="게임 화면 스크린샷 - 계정이관신청 버튼 위치"
                        style={{
                          position: "absolute",
                          left: "4.53%",
                          top: "4.77%",
                          width: "91.15%",
                          height: "90.46%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        border: "1px solid rgba(59,130,246,0.3)",
                        boxShadow: "0 0 20px rgba(37,99,235,0.2)",
                      }}
                    />
                  </div>
                </div>
              </StepCard>

              {/* Step 3 */}
              <StepCard color="pink" className="mb-5">
                <div className="flex items-start gap-3 mb-3">
                  <StepNumber n={3} color="pink" />
                  <div className="flex-1">
                    <p
                      className="text-white"
                      style={{
                        fontWeight: 700,
                        fontSize: 17,
                      }}
                    >
                      계정이관 신청하기
                    </p>
                    <p
                      className="text-blue-100 mt-1"
                      style={{ fontSize: 16 }}
                    >
                      - 아래의 버튼을 클릭하여 이관을 신청해 주시기 바랍니다.
                    </p>
                  </div>
                </div>
                <div className="flex justify-center">
                  <ArrowBtn color="pink" onClick={onOpenPopup}>
                    계정이관신청하기
                  </ArrowBtn>
                </div>
              </StepCard>

              {/* Step 4 */}
              <StepCard color="pink" className="mb-5">
                <div className="flex items-start gap-3 mb-4">
                  <StepNumber n={4} color="pink" />
                  <div className="flex-1">
                    <p
                      className="text-white"
                      style={{
                        fontWeight: 700,
                        fontSize: 17,
                      }}
                    >
                      페이지 내 정보 확인
                    </p>
                    <p
                      className="text-blue-100 mt-1"
                      style={{ fontSize: 16 }}
                    >
                      - [계정이관신청] 클릭하기
                    </p>
                  </div>
                </div>
                {/* Step 4 image */}
                <div className="flex justify-center">
                  <div className="relative" style={{ width: 200, height: 254 }}>
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        src={imgImage2}
                        alt="계정 이관 신청 페이지 샘플"
                        style={{
                          position: "absolute",
                          left: "4.53%",
                          top: "4.77%",
                          width: "91.15%",
                          height: "90.46%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        border: "1px solid rgba(147,197,253,0.25)",
                        boxShadow: "0 0 16px rgba(37,99,235,0.15)",
                      }}
                    />
                  </div>
                </div>
              </StepCard>

              {/* Step 5 */}
              <StepCard color="pink">
                <div className="flex items-start gap-3 mb-4">
                  <StepNumber n={5} color="pink" />
                  <p
                    className="text-white"
                    style={{
                      fontWeight: 700,
                      fontSize: 17,
                    }}
                  >
                    계정이관완료 확인
                  </p>
                </div>
                <div className="mb-5">
                  {/* Completion image — composite of imgImage3 + imgImage4 */}
                  <div className="relative mb-4 mx-auto" style={{ width: 348, height: 256 }}>
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        src={imgImage3}
                        alt=""
                        style={{
                          position: "absolute",
                          left: "4.53%",
                          top: "4.77%",
                          width: "91.15%",
                          height: "90.46%",
                          objectFit: "cover",
                        }}
                      />
                      <img
                        src={imgImage4}
                        alt="계정이관신청이 완료되었습니다"
                        style={{
                          position: "absolute",
                          left: "4.53%",
                          top: "4.77%",
                          width: "91.15%",
                          height: "90.46%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        border: "1px solid rgba(147,197,253,0.25)",
                        boxShadow: "0 0 16px rgba(37,99,235,0.15)",
                      }}
                    />
                  </div>
                  <p
                    className="text-blue-100 leading-relaxed mb-2"
                    style={{ fontSize: 16 }}
                  >
                    - 계정 이관 신청 시점의 캐릭터 정보가 이관되므로 이관 신청 이후에는 로그아웃 하신 다음
                    <br />
                    &nbsp;&nbsp;&nbsp;동기화를 위해 최소 2시간 이후에 접속해 주시기 바랍니다.
                  </p>
                  <p
                    style={{
                      color: "#ff58a9",
                      fontWeight: 700,
                      fontSize: 16,
                    }}
                    className="mb-4"
                  >
                    - 계정의 이관 완료를 확인하기 전까지는 다음 서비스를 유지해 주세요!
                  </p>
                  <div className="flex justify-center">
                    <ArrowBtn color="blue" onClick={onOpenCheckPopup}>
                      계정이관신청 확인하기
                    </ArrowBtn>
                  </div>
                </div>
              </StepCard>
            </div>

            {/* === 완료단계 === */}
            <div>
              <SectionTag color="blue">완료단계</SectionTag>

              {/* Step 6 */}
              <StepCard color="blue">
                <div className="flex items-start gap-3 mb-4">
                  <StepNumber n={6} color="blue" />
                  <p
                    className="text-white"
                    style={{
                      fontWeight: 700,
                      fontSize: 17,
                    }}
                  >
                    계정 이관 보상 확인하고 에오스 더 블루 즐기기~!
                  </p>
                </div>
                <div className="ml-12">
                  <div className="flex flex-wrap gap-3 mb-4 justify-center">
                    <div style={{ width: 260 }}>
                      <ArrowBtn color="blue" href="#" className="w-full">계정이관 기념보상 확인하기</ArrowBtn>
                    </div>
                    <div style={{ width: 260 }}>
                      <ArrowBtn color="blue" href="#" className="w-full">계정이관 관련 FAQ 확인하기</ArrowBtn>
                    </div>
                  </div>
                  <p
                    className="text-blue-200 opacity-70"
                    style={{ fontSize: 15 }}
                  >
                    ※ 이관 보상은 신청 후 3일 이내 인게임{" "}
                    <span style={{ color: "#ff58a9" }}>"이벤트함"</span>
                    을 통해 지급됩니다.
                  </p>
                </div>
              </StepCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
import { memo } from "react";

const noticeItems = [
  {
    text: "계정 이관 신청 절차가 완료된 이후에는 변경이나 취소가 불가능합니다.",
    highlight: true,
  },
  {
    text: "계정 이관 신청 후, 다음 에오스 서비스를 해지하실 경우에는 파파야플레이에 접속 하여 이관된 캐릭터를 확인한 다음에 해지하시기 바랍니다.",
    highlight: true,
  },
  {
    text: "계정 이관 완료 전 다음 서비스를 해지할 경우, 해당 계정이 바로 소멸되어 계정 이관이 불가능합니다.",
    highlight: true,
  },
  {
    text: "파파야 플레이 계정으로 이관을 위해서 이관 신청 전에 반드시 에오스 더 블루 캐릭터 정보가 없는 한국 파파야 플레이 회원 가입이 되어 있어야 합니다. (파파야 플레이 계정은 한 휴대폰 번호당 최대 5개까지 생성 가능합니다.)",
    highlight: false,
  },
  {
    text: "계정 보안을 위해 파파야 플레이 계정의 비밀번호는 다음에서 사용하시던 비밀번호와 다른 비밀번호와 다르게 사용하시기를 강력히 권장합니다.",
    highlight: false,
  },
  {
    text: "계정 이관 신청은 신청 기간 내에만 가능하며, 이후에는 신청하실 수 없습니다.",
    highlight: false,
  },
  {
    text: "이관 이전 파파야플레이에서 생성한 계정으로 캐릭터 생성 화면이 표시된 적이 있으면 캐릭터가 없는 상태라 하더라도 해당 계정으로는 이관할 수 없습니다.",
    highlight: false,
  },
  {
    text: "계정 이관 관련 문의는 ",
    linkText: "문의하기",
    afterLink: "로 주시면 순차적으로 처리됩니다.",
    highlight: true,
  },
  {
    text: "이관 신청은 2026년 05월 30일까지 가능합니다.",
    highlight: false,
  },
];

export const Precautions = memo(function Precautions() {
  return (
    <>
      <style>{`
        @keyframes warningPulse {
          0%, 100% { box-shadow: 0 0 12px rgba(234,51,35,0.3); }
          50%       { box-shadow: 0 0 22px rgba(234,51,35,0.6), 0 0 40px rgba(234,51,35,0.15); }
        }
        @keyframes topLinePulse {
          0%, 100% { opacity: 0.6; }
          50%       { opacity: 1; }
        }
      `}</style>
      <section
        className="w-full px-[16px] py-[0px]"
        style={{
          background: "linear-gradient(180deg, #020b1a 0%, #030e22 100%)",
          position: "relative",
        }}
      >
        {/* Top red accent line — full section width */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background:
              "linear-gradient(90deg, transparent, rgba(234,51,35,0.5), rgba(234,51,35,0.85), rgba(234,51,35,0.5), transparent)",
            animation: "topLinePulse 3s ease-in-out infinite",
            zIndex: 1,
          }}
        />
        {/* Top glow blur — full section width */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "10%",
            right: "10%",
            height: 8,
            background:
              "linear-gradient(90deg, transparent, rgba(234,51,35,0.25), transparent)",
            filter: "blur(4px)",
            zIndex: 1,
          }}
        />

        <div className="max-w-3xl mx-auto">
          <div
            className="relative overflow-hidden"
            style={{
              padding: "33px 33px 1px 33px",
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              {/* Rune warning icon */}
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(234,51,35,0.15)",
                  border: "1px solid rgba(234,51,35,0.55)",
                  boxShadow: "0 0 18px rgba(234,51,35,0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  position: "relative",
                  animation: "warningPulse 2.8s ease-in-out infinite",
                }}
              >
                {/* Inner ring */}
                <div
                  style={{
                    position: "absolute",
                    inset: 5,
                    borderRadius: "50%",
                    border: "1px solid rgba(234,51,35,0.45)",
                  }}
                />
                {/* Core dot */}
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#ea3323",
                    boxShadow:
                      "0 0 10px rgba(234,51,35,0.95), 0 0 20px rgba(234,51,35,0.35)",
                  }}
                />
              </div>

              <h2
                style={{
                  fontWeight: 800,
                  fontSize: "clamp(17px, 2.5vw, 22px)",
                  color: "#fff",
                  textShadow:
                    "0 0 20px rgba(234,51,35,0.4), 0 2px 4px rgba(0,0,0,0.4)",
                }}
              >
                주의사항
              </h2>
            </div>

            {/* Horizontal separator */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="flex-1 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(234,51,35,0.35))",
                }}
              />
              <div
                style={{
                  width: 6,
                  height: 6,
                  background: "rgba(234,51,35,0.7)",
                  transform: "rotate(45deg)",
                  boxShadow: "0 0 8px rgba(234,51,35,0.7)",
                  flexShrink: 0,
                }}
              />
              <div
                className="flex-1 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(234,51,35,0.35), transparent)",
                }}
              />
            </div>

            {/* Notice list */}
            <ul className="flex flex-col pb-8" style={{ gap: "16px" }}>
              {noticeItems.map((item, idx) => (
                <li key={idx}>
                  <div className="flex items-start" style={{ gap: "10px" }}>
                    {/* Diamond bullet */}
                    <div
                      style={{
                        width: 7,
                        height: 7,
                        flexShrink: 0,
                        marginTop: 8,
                        background: item.highlight
                          ? "#ff58a9"
                          : "rgba(147,197,253,0.6)",
                        transform: "rotate(45deg)",
                        boxShadow: item.highlight
                          ? "0 0 7px rgba(255,88,169,0.6)"
                          : "0 0 5px rgba(147,197,253,0.3)",
                      }}
                    />
                    <p
                      style={{
                        color: item.highlight ? "#ff58a9" : "#cbd5e1",
                        fontWeight: item.highlight ? 700 : 400,
                        fontSize: "14px",
                        lineHeight: "26.25px",
                      }}
                    >
                      {item.linkText ? (
                        <>
                          {item.text}
                          <a
                            href="https://eos.oqupie.com/portals/1173/inquiry"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "#ff58a9",
                              textDecoration: "underline",
                              textDecorationSkipInk: "none",
                            }}
                          >
                            {item.linkText}
                          </a>
                          {item.afterLink}
                        </>
                      ) : (
                        item.text
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
});
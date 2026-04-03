import { useState } from "react";

interface MigrationPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MigrationPopup({ isOpen, onClose }: MigrationPopupProps) {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  function handleSubmit() {
    if (!agreed) return;
    setSubmitted(true);
  }

  function handleClose() {
    setSubmitted(false);
    setAgreed(false);
    onClose();
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      {/* Modal panel */}
      <div
        className="relative w-full max-w-lg overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #071428 0%, #050d1e 100%)",
          border: "1px solid rgba(59,130,246,0.4)",
          boxShadow: "0 0 60px rgba(29,78,216,0.35), 0 0 120px rgba(29,78,216,0.15)",
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center justify-between px-7 py-5"
          style={{
            background: "linear-gradient(90deg, rgba(29,78,216,0.25) 0%, rgba(37,99,235,0.12) 100%)",
            borderBottom: "1px solid rgba(59,130,246,0.3)",
          }}
        >
          <h2
            className="text-white tracking-wide"
            style={{ fontWeight: 800, fontSize: "clamp(18px, 3vw, 22px)" }}
          >
            계정 이관 신청
          </h2>
          {/* Close button */}
          <button
            onClick={handleClose}
            className="flex items-center justify-center transition-all duration-150"
            style={{
              width: 36,
              height: 36,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(147,197,253,0.2)",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="1" y1="1" x2="15" y2="15" stroke="rgba(147,197,253,0.7)" strokeWidth="2" strokeLinecap="round" />
              <line x1="15" y1="1" x2="1" y2="15" stroke="rgba(147,197,253,0.7)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-7 py-6">
          {submitted ? (
            /* Success state */
            <div className="text-center py-6">
              <div
                className="w-14 h-14 flex items-center justify-center mx-auto mb-4"
                style={{
                  background: "rgba(59,130,246,0.15)",
                  border: "2px solid rgba(59,130,246,0.5)",
                  transform: "rotate(45deg)",
                }}
              >
                <div style={{ transform: "rotate(-45deg)" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <p
                className="text-white mb-2"
                style={{ fontWeight: 800, fontSize: "clamp(17px, 2.5vw, 20px)" }}
              >
                계정이관신청이 완료되었습니다!
              </p>
              <p className="text-blue-300 mb-6" style={{ fontSize: "clamp(12px, 1.6vw, 14px)" }}>게임에서 로그아웃하신 다음, 최소 2시간 이후에 파파야 플레이에서 접속해 주세요.</p>
              <button
                onClick={handleClose}
                className="px-8 py-2.5 text-white transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
                  border: "none",
                  fontWeight: 700,
                  fontSize: "15px",
                  cursor: "pointer",
                  boxShadow: "0 0 20px rgba(59,130,246,0.4)",
                }}
              >
                확인
              </button>
            </div>
          ) : (
            <>
              {/* Main question */}
              <div className="text-center mb-6">
                <p
                  className="text-white mb-3"
                  style={{ fontWeight: 800, fontSize: "clamp(18px, 3vw, 24px)" }}
                >
                  계정 이관을 하시겠습니까?
                </p>
                <p
                  className="leading-relaxed"
                  style={{ color: "#94a3b8", fontSize: "clamp(12px, 1.6vw, 15px)" }}
                >
                  계정 이관 신청 후에는{" "}
                  <span style={{ color: "#ff58a9", fontWeight: 700 }}>파파야 플레이</span>에서{" "}
                  <span style={{ color: "#ff58a9", fontWeight: 700 }}>에오스 더 블루</span>를
                  <br />
                  계속해서 즐기실 수 있습니다!
                </p>
              </div>

              {/* Account info box */}
              <div
                className="p-5 mb-5"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(59,130,246,0.2)",
                }}
              >
                {/* Row 1 */}
                <div className="flex items-center gap-4 mb-1">
                  <span
                    className="shrink-0 text-right"
                    style={{
                      color: "#93c5fd",
                      fontWeight: 700,
                      fontSize: "clamp(12px, 1.5vw, 14px)",
                      minWidth: "110px",
                    }}
                  >
                    이전 신청한
                    <br />
                    다음 계정명
                  </span>
                  <span style={{ color: "#60a5fa", fontWeight: 700 }}>:</span>
                  <div
                    className="flex-1 px-4 py-2.5 text-center"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(147,197,253,0.2)",
                      color: "#94a3b8",
                      fontWeight: 700,
                      fontSize: "clamp(13px, 1.6vw, 15px)",
                    }}
                  >
                    Daum03
                  </div>
                </div>

                {/* Dashed divider */}
                <div className="my-3 mx-2">
                  <svg width="100%" height="3" viewBox="0 0 300 3" preserveAspectRatio="none">
                    <path
                      d="M1 1.5H299"
                      stroke="rgba(147,197,253,0.2)"
                      strokeWidth="2"
                      strokeDasharray="10 8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Row 2 */}
                <div className="flex items-center gap-4">
                  <span
                    className="shrink-0 text-right"
                    style={{
                      color: "#93c5fd",
                      fontWeight: 700,
                      fontSize: "clamp(12px, 1.5vw, 14px)",
                      minWidth: "110px",
                    }}
                  >
                    파파야 플레이
                    <br />
                    계정명
                  </span>
                  <span style={{ color: "#60a5fa", fontWeight: 700 }}>:</span>
                  <div
                    className="flex-1 px-4 py-2.5 text-center"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(147,197,253,0.2)",
                      color: "#94a3b8",
                      fontWeight: 700,
                      fontSize: "clamp(13px, 1.6vw, 15px)",
                    }}
                  >
                    PAPAYA01
                  </div>
                </div>
              </div>

              {/* Checkbox agreement */}
              <label
                className="flex items-start gap-3 cursor-pointer mb-6"
                style={{ fontSize: "clamp(11px, 1.4vw, 13px)" }}
              >
                <div className="relative shrink-0 mt-0.5">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="sr-only"
                  />
                  <div
                    className="w-4 h-4 flex items-center justify-center transition-all duration-150"
                    style={{
                      background: agreed ? "rgba(59,130,246,0.3)" : "rgba(255,255,255,0.05)",
                      border: agreed ? "1.5px solid #3b82f6" : "1.5px solid rgba(147,197,253,0.35)",
                    }}
                  >
                    {agreed && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 5L4 7.5L8.5 2.5" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </div>
                <span style={{ color: "#94a3b8", lineHeight: "1.6" }}>이관 페이지 내 주의사항을 모두 이해하였으며, 파파야 플레이로 이관하는 것에 동의합니다. </span>
              </label>

              {/* Buttons */}
              <div className="flex gap-3 mb-5">
                {/* 취소 */}
                <button
                  onClick={handleClose}
                  className="flex-1 py-3 transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(147,197,253,0.25)",
                    color: "#94a3b8",
                    fontWeight: 700,
                    fontSize: "clamp(14px, 1.8vw, 16px)",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.09)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
                >
                  취소
                </button>
                {/* 계정이관신청 */}
                <button
                  onClick={handleSubmit}
                  disabled={!agreed}
                  className="flex-1 py-3 transition-all duration-200"
                  style={{
                    background: agreed
                      ? "linear-gradient(135deg, #1d4ed8, #3b82f6)"
                      : "rgba(255,255,255,0.05)",
                    border: agreed
                      ? "1px solid rgba(96,165,250,0.5)"
                      : "1px solid rgba(147,197,253,0.15)",
                    color: agreed ? "#fff" : "#475569",
                    fontWeight: 800,
                    fontSize: "clamp(14px, 1.8vw, 16px)",
                    cursor: agreed ? "pointer" : "not-allowed",
                    boxShadow: agreed ? "0 0 20px rgba(59,130,246,0.35)" : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (agreed) e.currentTarget.style.boxShadow = "0 0 30px rgba(59,130,246,0.55)";
                  }}
                  onMouseLeave={(e) => {
                    if (agreed) e.currentTarget.style.boxShadow = "0 0 20px rgba(59,130,246,0.35)";
                  }}
                >
                  계정이관신청
                </button>
              </div>

              {/* Warning text */}
              <div
                className="p-4 flex items-start gap-3"
                style={{
                  background: "rgba(255,200,50,0.05)",
                  border: "1px solid rgba(255,200,50,0.15)",
                }}
              >
                {/* Triangle warning icon */}
                <div className="shrink-0 mt-0.5">
                  <svg width="17" height="15" viewBox="0 0 17 15" fill="none">
                    <path d="M8.5 0.5L16.5 14.5H0.5L8.5 0.5Z" fill="rgba(255,200,50,0.8)" />
                  </svg>
                </div>
                <p
                  className="leading-relaxed"
                  style={{ color: "#94a3b8", fontSize: "clamp(11px, 1.4vw, 13px)" }}
                >위에 값이 보이지 않는 곳이 있다면 취소 버튼을 클릭 하시고 계정이관신청 페이지에서 [준비단계]부터 다시 진행해주세요.<br /></p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

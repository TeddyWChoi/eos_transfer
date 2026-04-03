interface MigrationCheckPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

type StatusType = "신청중" | "이관 불가" | "신청가능" | "이관 완료" | "이관완료";

interface MigrationRow {
  applyDate: string;
  completeDate: string;
  papayaAccount: string;
  daumAccount: string;
  status: StatusType;
  statusSub?: string;
}

const mockData: MigrationRow[] = [
  {
    applyDate: "2026.04.28\n13:10:25",
    completeDate: "-",
    papayaAccount: "PAPAYA01",
    daumAccount: "Daum01",
    status: "신청중",
  },
  {
    applyDate: "-",
    completeDate: "-",
    papayaAccount: "PAPAYA02",
    daumAccount: "-",
    status: "이관 불가",
    statusSub: "(계정생성)",
  },
  {
    applyDate: "2026.04.28\n13:10:25",
    completeDate: "-",
    papayaAccount: "PAPAYA03",
    daumAccount: "Daum03",
    status: "이관 불가",
    statusSub: "(계정중복)",
  },
  {
    applyDate: "-",
    completeDate: "-",
    papayaAccount: "PAPAYA04",
    daumAccount: "-",
    status: "신청가능",
  },
  {
    applyDate: "2026.04.28\n13:10:25",
    completeDate: "2026.04.28\n13:14:25",
    papayaAccount: "PAPAYA05",
    daumAccount: "Daum05",
    status: "이관 완료",
  },
];

function StatusBadge({ status, sub }: { status: StatusType; sub?: string }) {
  const cfg: Record<string, { color: string; bg: string; border: string }> = {
    "신청중":    { color: "#93c5fd", bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.35)" },
    "이관 불가": { color: "#ff58a9", bg: "rgba(255,88,169,0.10)", border: "rgba(255,88,169,0.3)" },
    "신청가능":  { color: "#34d399", bg: "rgba(52,211,153,0.10)", border: "rgba(52,211,153,0.3)" },
    "이관 완료": { color: "#60a5fa", bg: "rgba(37,99,235,0.18)", border: "rgba(96,165,250,0.4)" },
    "이관완료":  { color: "#60a5fa", bg: "rgba(37,99,235,0.18)", border: "rgba(96,165,250,0.4)" },
  };
  const s = cfg[status] ?? cfg["신청중"];
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span
        className="inline-block px-2.5 py-1 text-center"
        style={{
          color: s.color,
          background: s.bg,
          border: `1px solid ${s.border}`,
          fontWeight: 700,
          fontSize: "clamp(11px, 1.3vw, 13px)",
          whiteSpace: "nowrap",
        }}
      >
        {status}
      </span>
      {sub && (
        <span style={{ color: "#ff58a9", fontSize: "clamp(10px, 1.1vw, 12px)", fontWeight: 600 }}>
          {sub}
        </span>
      )}
    </div>
  );
}

export function MigrationCheckPopup({ isOpen, onClose }: MigrationCheckPopupProps) {
  if (!isOpen) return null;

  const headers = [
    "계정이관\n신청일시",
    "계정이관\n완료일시",
    "파파야 플레이\n계정명",
    "다음게임\n계정명",
    "진행상태",
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.78)", backdropFilter: "blur(5px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full overflow-hidden"
        style={{
          maxWidth: "720px",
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
            계정이관신청 확인하기
          </h2>
          {/* Close button */}
          <button
            onClick={onClose}
            className="flex items-center justify-center transition-all duration-150"
            style={{
              width: 36,
              height: 36,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(147,197,253,0.2)",
              cursor: "pointer",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <line x1="1" y1="1" x2="13" y2="13" stroke="rgba(147,197,253,0.8)" strokeWidth="2" strokeLinecap="round" />
              <line x1="13" y1="1" x2="1" y2="13" stroke="rgba(147,197,253,0.8)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Table area */}
        <div className="px-6 py-6 overflow-x-auto">
          <table className="w-full border-collapse" style={{ minWidth: "560px" }}>
            {/* Header */}
            <thead>
              <tr>
                {headers.map((h, i) => (
                  <th
                    key={i}
                    className="text-center py-3 px-2"
                    style={{
                      background: "rgba(29,78,216,0.22)",
                      border: "1px solid rgba(59,130,246,0.25)",
                      color: "#93c5fd",
                      fontWeight: 700,
                      fontSize: "clamp(11px, 1.4vw, 14px)",
                      whiteSpace: "pre-line",
                      lineHeight: "1.45",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            {/* Body */}
            <tbody>
              {mockData.map((row, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <tr key={idx}>
                    {/* 신청일시 */}
                    <td
                      className="text-center py-3 px-2"
                      style={{
                        background: isEven ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.015)",
                        border: "1px solid rgba(59,130,246,0.15)",
                        color: "#cbd5e1",
                        fontSize: "clamp(11px, 1.3vw, 13px)",
                        whiteSpace: "pre-line",
                        lineHeight: "1.55",
                      }}
                    >
                      {row.applyDate}
                    </td>
                    {/* 완료일시 */}
                    <td
                      className="text-center py-3 px-2"
                      style={{
                        background: isEven ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.015)",
                        border: "1px solid rgba(59,130,246,0.15)",
                        color: "#cbd5e1",
                        fontSize: "clamp(11px, 1.3vw, 13px)",
                        whiteSpace: "pre-line",
                        lineHeight: "1.55",
                      }}
                    >
                      {row.completeDate}
                    </td>
                    {/* 파파야 계정 */}
                    <td
                      className="text-center py-3 px-2"
                      style={{
                        background: isEven ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.015)",
                        border: "1px solid rgba(59,130,246,0.15)",
                        color: "#93c5fd",
                        fontWeight: 600,
                        fontSize: "clamp(11px, 1.3vw, 14px)",
                      }}
                    >
                      {row.papayaAccount}
                    </td>
                    {/* 다음 계정 */}
                    <td
                      className="text-center py-3 px-2"
                      style={{
                        background: isEven ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.015)",
                        border: "1px solid rgba(59,130,246,0.15)",
                        color: "#94a3b8",
                        fontSize: "clamp(11px, 1.3vw, 14px)",
                      }}
                    >
                      {row.daumAccount}
                    </td>
                    {/* 진행상태 */}
                    <td
                      className="text-center py-3 px-2"
                      style={{
                        background: isEven ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.015)",
                        border: "1px solid rgba(59,130,246,0.15)",
                      }}
                    >
                      <StatusBadge status={row.status} sub={row.statusSub} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Info note */}
          <div
            className="mt-5 px-4 py-3 flex items-start gap-2.5"
            style={{
              background: "rgba(29,78,216,0.08)",
              border: "1px solid rgba(59,130,246,0.2)",
            }}
          >
            <span style={{ color: "#60a5fa", fontSize: "14px", marginTop: "1px" }}>ℹ</span>
            <p style={{ color: "#64748b", fontSize: "clamp(11px, 1.3vw, 13px)", lineHeight: "1.65" }}>
              이관 신청 후 처리에는 최대 <span style={{ color: "#93c5fd", fontWeight: 700 }}>2시간 정도</span> 소요될 수 있습니다.
              {" "}이관 완료 전까지 다음 서비스 계정을 유지해주세요.{" "}
              <span style={{ color: "#ff58a9", fontWeight: 600 }}>이관 불가</span> 상태의 경우 사유를 확인 후 재신청해주세요.
            </p>
          </div>
        </div>

        {/* Footer button */}
        <div
          className="px-6 pb-6 flex justify-center"
        >
          <button
            onClick={onClose}
            className="px-10 py-2.5 text-white transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
              border: "1px solid rgba(96,165,250,0.4)",
              fontWeight: 700,
              fontSize: "clamp(14px, 1.8vw, 16px)",
              cursor: "pointer",
              boxShadow: "0 0 20px rgba(59,130,246,0.3)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 30px rgba(59,130,246,0.55)")}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 20px rgba(59,130,246,0.3)")}
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
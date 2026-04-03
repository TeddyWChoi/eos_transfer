import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SiteHeader } from "./components/SiteHeader";
import { IntroSection } from "./components/IntroSection";
import { MigrationGuide } from "./components/MigrationGuide";
import { Precautions } from "./components/Precautions";
import { SiteFooter } from "./components/SiteFooter";
import { MigrationPopup } from "./components/MigrationPopup";
import { MigrationCheckPopup } from "./components/MigrationCheckPopup";
import imgChr from "figma:asset/bd933d3c2b346ce67456761d1c7da1e34e62187e.png";
import imgLayer22 from "figma:asset/176d8638e0b5ffb6e52ed2d7dc4bab2a2c16e6a7.png";

export default function App() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [checkPopupOpen, setCheckPopupOpen] = useState(false);

  // Parallax Scroll logic
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Slow moving far stars
  const yFarStars = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  // Medium moving nebula/fog
  const yNebula = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  // Subtle character parallax
  const yChars = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full relative overflow-x-hidden"
      style={{
        backgroundColor: "#020b1a",
        fontFamily:
          "'Pretendard', 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif",
      }}
    >
      {/* 1. Base Static Background Image (Dark space) */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1773325724090-e46d4838ab6f?auto=format&fit=crop&q=80&w=1920')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          opacity: 0.6,
        }}
      />

      {/* 2. Parallax Layer: Far Stars */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          y: yFarStars,
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.15) 1px, transparent 1px), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.15) 1.5px, transparent 1.5px), radial-gradient(circle at 40% 50%, rgba(255,255,255,0.1) 0.8px, transparent 0.8px)",
          backgroundSize: "400px 400px",
          opacity: 0.5,
        }}
      />

      {/* 3. Parallax Layer: Middle Nebula/Glow */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-[2]"
        style={{
          y: yNebula,
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(37,99,235,0.08) 0%, transparent 70%), radial-gradient(ellipse at 15% 85%, rgba(147,197,253,0.08) 0%, transparent 60%)",
          filter: "blur(40px)",
        }}
      />
      {/* Subtle animated background gradient - Adjusted for better visibility */}
      <div
        className="fixed inset-0 pointer-events-none z-[3]"
        style={{
          background:
            "radial-gradient(ellipse at 20% 30%, rgba(29,78,216,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 70%, rgba(37,99,235,0.1) 0%, transparent 55%), linear-gradient(to bottom, rgba(2,11,26,0.5) 0%, transparent 40%, rgba(2,11,26,0.6) 100%)",
        }}
      />

      {/* Main content — overflow-x clipped so chars don't cause horizontal scroll */}
      <div
        className="relative z-10"
        style={{ overflowX: "clip" }}
      >
        {/* ① 헤더 */}
        <SiteHeader />

        {/* ② 인트로 + ③ 이관 가이드 — 여성 캐릭터 포함 */}
        <div className="relative">
          {/* 여성 캐릭터 — 좌측, 박스와 겹치도록 크게 배치 (lg 이상) */}
          <motion.div
            className="absolute pointer-events-none hidden lg:block"
            initial={{ x: -150, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            style={{
              left: "-10vw",
              top: "-120px",
              width: "min(680px, 46vw)",
              zIndex: 5,
              y: yChars, // Subtle scroll parallax
            }}
          >
            {/* Bobbing inner container */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3.5,
                ease: "easeInOut",
              }}
            >
              <img
                src={imgChr}
                alt=""
                style={{
                  width: "100%",
                  objectFit: "contain",
                  objectPosition: "top left",
                  filter: "drop-shadow(0 0 60px rgba(59,130,246,0.35))",
                  transform: "translateY(200px)",
                }}
              />
            </motion.div>
          </motion.div>

          {/* 기사 캐릭터 — 우측 하단, 주의사항 섹션에 발이 가려지도록 배치 (lg 이상) */}
          <motion.div
            className="absolute pointer-events-none hidden lg:block"
            initial={{ x: 150, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{
              right: "-5vw",
              bottom: 0,
              width: "min(820px, 56vw)",
              zIndex: 1,
              y: yChars, // Subtle scroll parallax
            }}
          >
            <img
              src={imgLayer22}
              alt=""
              style={{
                width: "100%",
                objectFit: "contain",
                objectPosition: "bottom right",
                filter: "drop-shadow(-20px 0 60px rgba(37,99,235,0.3))",
                transform: "translateY(80px)",
              }}
            />
          </motion.div>

          {/* ② 인트로 */}
          <IntroSection />

          {/* ③ 계정 이관 신청 방법 */}
          <MigrationGuide
            onOpenPopup={() => setPopupOpen(true)}
            onOpenCheckPopup={() => setCheckPopupOpen(true)}
          />
        </div>

        {/* ④ 주의사항 — z-index: 2로 기사 발 위에 덮임 */}
        <div className="relative" style={{ zIndex: 2 }}>
          <Precautions />
        </div>

        {/* ⑤ 푸터 */}
        <div className="relative" style={{ zIndex: 2 }}>
          <SiteFooter />
        </div>
      </div>

      {/* 계정 이관 신청 팝업 */}
      <MigrationPopup
        isOpen={popupOpen}
        onClose={() => setPopupOpen(false)}
      />

      {/* 계정이관신청 확인하기 팝업 */}
      <MigrationCheckPopup
        isOpen={checkPopupOpen}
        onClose={() => setCheckPopupOpen(false)}
      />
    </div>
  );
}
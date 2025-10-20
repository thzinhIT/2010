"use client";

import { useState, useEffect } from "react";
import { Heart, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function IntroPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-900 via-pink-800 to-red-900 overflow-hidden relative flex items-center justify-center">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30 animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${Math.random() * 8 + 12}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        <div
          className={`mb-8 transition-all duration-1000 ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Heart className="w-8 h-8 text-rose-300 animate-pulse-heart" />
            <h1 className="text-6xl md:text-7xl font-bold text-white drop-shadow-2xl animate-title-glow">
              20/10
            </h1>
            <Heart className="w-8 h-8 text-rose-300 animate-pulse-heart" />
          </div>
          <p className="text-xl md:text-2xl text-rose-100 font-light tracking-wide">
            Ngày của những người phụ nữ tuyệt vời
          </p>
        </div>

        <div
          className={`mb-12 transition-all duration-1000 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-lg md:text-xl text-rose-50 leading-relaxed mb-2">
            Tui có một điều gì đó đặc biệt muốn nói với chị
          </p>
          <p className="text-base md:text-lg text-rose-200 font-light">
            Nhấn vào nút bên dưới để khám phá
          </p>
        </div>

        <div
          className={`transition-all duration-1000 delay-500 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link href="/main">
            <button className="group relative px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-rose-400 to-pink-400 text-white font-bold text-lg md:text-xl rounded-full shadow-2xl hover:shadow-rose-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 group-hover:animate-shine"></div>

              <div className="relative flex items-center justify-center gap-2">
                <span>Vào xem nào</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </Link>
        </div>

        <div className="mt-16 flex justify-center gap-8">
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              className="w-6 h-6 text-rose-300 animate-float-heart"
              style={{
                animationDelay: `${i * 0.2}s`,
              }}
              fill="currentColor"
            />
          ))}
        </div>

        <div
          className={`mt-20 transition-all duration-1000 delay-700 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-rose-200 text-sm md:text-base font-light animate-pulse-gentle">
            ✨ Chúc chị một ngày 20/10 tuyệt vời ✨
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes float-particle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
          }
        }

        @keyframes float-heart {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes pulse-heart {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }

        @keyframes title-glow {
          0%,
          100% {
            text-shadow: 0 0 20px rgba(244, 114, 182, 0.5),
              0 0 40px rgba(244, 114, 182, 0.3);
          }
          50% {
            text-shadow: 0 0 30px rgba(244, 114, 182, 0.8),
              0 0 60px rgba(244, 114, 182, 0.5);
          }
        }

        @keyframes shine {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }

        @keyframes pulse-gentle {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-float-particle {
          animation: float-particle linear infinite;
        }

        .animate-float-heart {
          animation: float-heart 3s ease-in-out infinite;
        }

        .animate-pulse-heart {
          animation: pulse-heart 1.5s ease-in-out infinite;
        }

        .animate-title-glow {
          animation: title-glow 3s ease-in-out infinite;
        }

        .animate-shine {
          animation: shine 0.6s ease-in-out;
        }

        .animate-pulse-gentle {
          animation: pulse-gentle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Heart, Sparkles } from "lucide-react";

export default function LovePage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hearts, setHearts] = useState<
    Array<{ id: number; x: number; y: number; size: number; duration: number }>
  >([]);
  const [sparkles, setSparkles] = useState<
    Array<{ id: number; x: number; y: number }>
  >([]);

  useEffect(() => {
    setIsLoaded(true);

    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      duration: Math.random() * 8 + 12,
    }));
    setHearts(newHearts);

    const newSparkles = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 overflow-hidden relative">
      <div className="fixed inset-0 pointer-events-none">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute"
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              animation: `float ${heart.duration}s infinite ease-in-out`,
              animationDelay: `${heart.id * 0.2}s`,
            }}
          >
            <Heart
              className="fill-rose-300 text-rose-300"
              style={{
                width: `${heart.size}px`,
                height: `${heart.size}px`,
                opacity: 0.15 + Math.random() * 0.15,
                filter: "blur(0.5px)",
              }}
            />
          </div>
        ))}
      </div>

      <div className="fixed inset-0 pointer-events-none">
        {sparkles.map((sparkle) => (
          <div
            key={`sparkle-${sparkle.id}`}
            className="absolute"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              animation: `sparkle-twinkle 3s infinite ease-in-out`,
              animationDelay: `${sparkle.id * 0.4}s`,
            }}
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-4 animate-pulse-slow">
            <Sparkles className="w-6 h-6 text-rose-500 animate-spin-slow" />
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-red-600 animate-shimmer">
              20/10
            </h1>
            <Sparkles className="w-6 h-6 text-rose-500 animate-spin-slow" />
          </div>
          <p className="text-xl md:text-2xl text-rose-700 font-light animate-fade-in-delayed">
            Ngày của những người phụ nữ tuyệt vời
          </p>
        </div>

        <div
          className={`max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-rose-200 hover:shadow-rose-200/50 hover:shadow-2xl transition-all duration-500 animate-float-gentle group">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-rose-400/0 via-pink-400/0 to-rose-400/0 group-hover:from-rose-400/10 group-hover:via-pink-400/10 group-hover:to-rose-400/10 transition-all duration-500 pointer-events-none"></div>
            <div className="relative text-center space-y-6">
              <h2 className="text-3xl md:text-4xl  text-rose-700 animate-text-glow">
                Gửi chị mà em luôn quý mến
              </h2>

              <p className="text-lg text-gray-700 leading-relaxed animate-fade-in-delayed-2">
                Có những người chỉ lướt qua đời ta, nhưng có người lại ở lại
                trong suy nghĩ thật lâu. Với em, chị là người như thế — nhẹ
                nhàng mà chẳng thể nào quên được.
              </p>

              <div className="h-1 w-16 bg-gradient-to-r from-rose-400 to-pink-400 mx-auto rounded-full animate-expand"></div>

              <p className="text-lg text-gray-700 leading-relaxed animate-fade-in-delayed-3">
                Mỗi khi chị cười, mọi thứ xung quanh như chậm lại. Cảm giác ấy
                khiến em thấy bình yên đến lạ, dù chẳng dám nói ra điều gì.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed animate-fade-in-delayed-4">
                Em không biết tương lai sẽ ra sao, chỉ mong chị luôn vui vẻ,
                được sống với những điều khiến chị hạnh phúc nhất. Còn em, vẫn
                sẽ ở đây — âm thầm dõi theo.
              </p>

              <p className="text-2xl font-bold text-rose-600 mt-8 animate-bounce-gentle">
                Giữ mãi nụ cười đó nhé, chị ơi.😊🌷
              </p>
            </div>
          </div>
        </div>

        <div
          className={`w-full max-w-4xl transition-all duration-1000 delay-500 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-fade-in-stagger"
                style={{
                  animationDelay: `${item * 100}ms`,
                }}
              >
                <img
                  src={`chiU${item}.jpg`}
                  alt={`Kỷ niệm ${item}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                  <p className="text-white font-semibold text-lg animate-slide-up">
                    {item === 1
                      ? "xinh quá chời lunnn"
                      : item === 2
                      ? "hơi bị mê"
                      : "đám cưới bữa nè"}{" "}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`mt-16 text-center transition-all duration-1000 delay-700 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-rose-600 text-lg font-light animate-pulse-gentle">
            Chúc chị khờ một ngày 20/10 tuyệt vời và hạnh phúc ✨
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-40px) translateX(15px);
          }
          50% {
            transform: translateY(-60px) translateX(-10px);
          }
          75% {
            transform: translateY(-30px) translateX(20px);
          }
        }

        @keyframes float-gentle {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes sparkle-twinkle {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.2);
          }
        }

        @keyframes shimmer {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes text-glow {
          0%,
          100% {
            text-shadow: 0 0 10px rgba(225, 29, 72, 0);
          }
          50% {
            text-shadow: 0 0 20px rgba(225, 29, 72, 0.3);
          }
        }

        @keyframes expand {
          0% {
            width: 0;
          }
          100% {
            width: 4rem;
          }
        }

        @keyframes bounce-gentle {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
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

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes fade-in-delayed {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes fade-in-delayed-2 {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes fade-in-delayed-3 {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes fade-in-delayed-4 {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes fade-in-stagger {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          0% {
            transform: translateY(10px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-float {
          animation: float 15s infinite ease-in-out;
        }

        .animate-float-gentle {
          animation: float-gentle 3s ease-in-out infinite;
        }

        .animate-sparkle-twinkle {
          animation: sparkle-twinkle 3s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }

        .animate-text-glow {
          animation: text-glow 2s ease-in-out infinite;
        }

        .animate-expand {
          animation: expand 1s ease-out forwards;
        }

        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }

        .animate-pulse-gentle {
          animation: pulse-gentle 2s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }

        .animate-fade-in-delayed {
          animation: fade-in-delayed 1s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-fade-in-delayed-2 {
          animation: fade-in-delayed-2 1s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-fade-in-delayed-3 {
          animation: fade-in-delayed-3 1s ease-out 0.9s forwards;
          opacity: 0;
        }

        .animate-fade-in-delayed-4 {
          animation: fade-in-delayed-4 1s ease-out 1.2s forwards;
          opacity: 0;
        }

        .animate-fade-in-stagger {
          animation: fade-in-stagger 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

import Aurora from './reactbits/Aurora';
import BlurText from './reactbits/BlurText';
import SplitText from './reactbits/SplitText';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Aurora colorStops={['#3b82f6', '#8b5cf6', '#06b6d4']} amplitude={1.2} blend={0.6} speed={0.5} />
      </div>

      <div className="absolute inset-0 bg-[#0a0a1a]/40 z-[1]" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <BlurText
          text="Richard Melo"
          delay={120}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold justify-center mb-6 [&_span]:!text-transparent [&_span]:bg-gradient-to-r [&_span]:from-blue-400 [&_span]:via-purple-400 [&_span]:to-cyan-400 [&_span]:bg-clip-text"
        />

        <div className="mt-4 mb-10">
          <SplitText
            text="Programacao + IA para transformar ideias em solucoes"
            delay={30}
            className="text-lg sm:text-xl lg:text-2xl text-white/60 font-light"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <a
            href="#services"
            className="px-8 py-3 backdrop-blur-2xl bg-white/[0.08] border border-white/[0.15] text-white/90 font-medium rounded-full hover:bg-white/[0.14] hover:border-white/[0.25] hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
          >
            Ver Servicos
          </a>
          <a
            href="#contact"
            className="px-8 py-3 backdrop-blur-2xl bg-white/[0.04] border border-white/[0.08] text-white/60 font-medium rounded-full hover:bg-white/[0.1] hover:text-white/90 hover:border-white/[0.18] transition-all duration-300"
          >
            Entrar em Contato
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

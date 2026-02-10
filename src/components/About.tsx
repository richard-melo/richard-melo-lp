import GradientText from './reactbits/GradientText';
import ScrollReveal from './reactbits/ScrollReveal';

const highlights = [
  {
    icon: '💡',
    title: 'Inovação',
    description: 'Combinando programação e inteligência artificial para criar soluções que realmente funcionam.',
  },
  {
    icon: '⚡',
    title: 'Performance',
    description: 'Aplicações rápidas, responsivas e otimizadas para a melhor experiência do usuário.',
  },
  {
    icon: '🎯',
    title: 'Resultados',
    description: 'Foco em entregar valor real, com processos automatizados e dashboards inteligentes.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Sobre <GradientText>Mim</GradientText>
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg">
              Desenvolvedor apaixonado por tecnologia, especializado em criar soluções
              inteligentes que unem o poder da programação com IA.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <div className="glass glass-hover p-8 rounded-2xl h-full transition-all duration-300 group">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/50 leading-relaxed">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

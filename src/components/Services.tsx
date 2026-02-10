import StarBorder from './reactbits/StarBorder';
import CountUp from './reactbits/CountUp';
import ScrollReveal from './reactbits/ScrollReveal';
import GradientText from './reactbits/GradientText';

const services = [
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Páginas Web',
    description: 'Landing pages e aplicações web modernas, responsivas e otimizadas com as melhores tecnologias do mercado.',
    metric: 50,
    metricSuffix: '+',
    metricLabel: 'Projetos Entregues',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Processos Automatizados',
    description: 'Automação inteligente de processos com IA, eliminando tarefas repetitivas e aumentando a produtividade.',
    metric: 200,
    metricSuffix: '+',
    metricLabel: 'Horas Economizadas',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Dashboards Inteligentes',
    description: 'Painéis de dados interativos com visualizações poderosas e insights em tempo real para tomada de decisão.',
    metric: 30,
    metricSuffix: '+',
    metricLabel: 'Dashboards Criados',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/[0.02] to-transparent" />

      <div className="max-w-6xl mx-auto relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <GradientText>Serviços</GradientText>
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg">
              Soluções completas que combinam desenvolvimento de ponta com inteligência artificial.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <StarBorder color={i === 0 ? 'rgba(59, 130, 246, 0.5)' : i === 1 ? 'rgba(139, 92, 246, 0.5)' : 'rgba(6, 182, 212, 0.5)'}>
                <div className="glass p-8 rounded-2xl h-full group hover:bg-white/[0.08] transition-all duration-300">
                  <div className="text-blue-400 mb-6 group-hover:text-purple-400 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white">{service.title}</h3>
                  <p className="text-white/50 leading-relaxed mb-6">{service.description}</p>
                  <div className="pt-4 border-t border-white/10">
                    <div className="text-3xl font-bold text-blue-400">
                      <CountUp to={service.metric} suffix={service.metricSuffix} />
                    </div>
                    <div className="text-sm text-white/40 mt-1">{service.metricLabel}</div>
                  </div>
                </div>
              </StarBorder>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

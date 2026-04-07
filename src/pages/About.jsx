import { Building2, Users, Award, Target, CheckCircle } from 'lucide-react'

export default function About() {
  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Sobre a Lamo Projectos
          </h1>
          <p className="text-lg text-secondary-text leading-relaxed">
            Somos uma empresa moambicana especializada na elaborao de projetos executivos de construo.
            Trabalhamos com rigor tcnico para entregar documentao completa, pronta para execuo em obra.
          </p>
        </div>

        {/* Hero section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative h-[400px] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
              alt="Equipe Lamo Projectos"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Quem Somos
            </h2>
            <p className="text-secondary-text leading-relaxed mb-4">
              A <strong className="text-white">Lamo Projectos</strong> nasceu da necessidade de oferecer ao mercado moambicano projetos de construo com nvel tcnico real de execuo. No vendemos esboos — entregamos projetos executivos completos.
            </p>
            <p className="text-secondary-text leading-relaxed mb-4">
              Cada que sai da nossa equipe j inclui todas as especialidades necessrias: arquitetura completa, estrutura dimensionada, redes hidrulicas planejadas, implantao definida e memria descritiva elaborada.
            </p>
            <p className="text-secondary-text leading-relaxed">
              O nosso compromisso com a qualidade tcnica garante que o cliente possa iniciar a obra com total segurana, sem surpresas e sem custo adicional com documentao complementar.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {[
            {
              icon: Building2,
              value: '150+',
              label: 'Projetos Entregues',
            },
            {
              icon: Users,
              value: '100+',
              label: 'Clientes Satisfeitos',
            },
            {
              icon: Award,
              value: '5+',
              label: 'Anos de Experincia',
            },
            {
              icon: Target,
              value: '100%',
              label: 'Nvel Executivo',
            },
          ].map((stat, i) => (
            <div key={i} className="p-6 bg-surface rounded-2xl border border-white/5 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-accent/10 rounded-xl flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-accent">{stat.value}</div>
              <div className="text-sm text-secondary-text mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Capabilities */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Capacidade Tcnica
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 bg-surface rounded-2xl border border-white/5">
              <h3 className="text-lg font-semibold mb-4">Especialidades</h3>
              <ul className="space-y-3">
                {[
                  'Arquitetura completa com plantas, cortes e fachadas',
                  'Estruturas em beto armado dimensionadas e detalhadas',
                  'Redes hidrulicas — guas limpas, residuais e pluviais',
                  'Implantao e orientao da edificao no terreno',
                  'Memria descritiva e especificao de materiais',
                  'Renders 3D e visualizaes arquitetnicas',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                    <span className="text-sm text-secondary-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 bg-surface rounded-2xl border border-white/5">
              <h3 className="text-lg font-semibold mb-4">Abordagem</h3>
              <ul className="space-y-3">
                {[
                  'Cada projeto adaptado ao terreno e necessidade do cliente',
                  'Documentao completa e sem ambiguidades tcnicas',
                  'Compatibilidade total entre especialidades',
                  'Padres nacionais e internacionais de construo',
                  'Seguimento tcnico durante a fase de incio de obra',
                  'Suporte ps-entrega para esclarecimentos em obra',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                    <span className="text-sm text-secondary-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">
            Pronto para iniciar o seu projeto?
          </h2>
          <p className="text-secondary-text mb-8">
            Fale connosco e receba uma oramentao personalizada para a sua necessidade.
          </p>
          <a
            href="https://wa.me/258840000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-primary text-white text-lg font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-accent/30"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { projects, howItWorks } from '../data/projects'
import {
  FileText,
  Shield,
  Droplets,
  Ruler,
  BookOpen,
  ArrowRight,
  CheckCircle,
  MessageCircle,
} from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* ========== HERO ========== */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text */}
            <div className="animate-fade-in">
              <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-xs font-medium text-accent mb-6 uppercase tracking-wider">
                Projetos Executivos de Construo
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Projetos Executivos de Construo{' '}
                <span className="text-accent">Sob Medida</span>
              </h1>
              <p className="mt-6 text-lg text-secondary-text leading-relaxed max-w-lg">
                Arquitetura, estrutura, hidrulica e mais — tudo incluido num nico projeto profissional pronto para execuo.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/projetos"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-accent hover:bg-primary text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-accent/20"
                >
                  Ver Projetos
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/258840000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/10 hover:border-accent/50 text-white font-semibold rounded-lg transition-all hover:bg-white/5"
                >
                  <MessageCircle className="w-4 h-4" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative animate-fade-in-delay hidden lg:block">
              <div className="relative h-[600px] w-full rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
                  alt="Moradia moderna"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              {/* Floating stat card */}
              <div className="absolute bottom-8 left-8 bg-surface/90 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/10">
                <div className="text-2xl font-bold text-accent">150+</div>
                <div className="text-sm text-secondary-text">Projetos Entregues</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== AUTHORITY VISUAL ========== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold">
              Projetos reais, detalhados e executveis
            </h2>
            <p className="mt-4 text-secondary-text max-w-xl mx-auto">
              Cada projeto entregue pela Lamo inclui toda a documentao tcnica necessria para comear a obra sem dvidas.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                img: 'https://images.unsplash.com/photo-1901194967347-251a02119976?w=600',
                label: 'Planta Baixa',
              },
              {
                img: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600',
                label: 'Detalhe Estrutural',
              },
              {
                img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600',
                label: 'Diagrama Hidrulico',
              },
              {
                img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600',
                label: 'Render Arquitectnico',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative h-48 md:h-64 rounded-2xl overflow-hidden group"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== INCLUDED FEATURES ========== */}
      <section className="py-24 bg-surface/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Tudo includo no seu projeto
            </h2>
            <p className="mt-4 text-secondary-text max-w-xl mx-auto">
              Cada projeto executivo inclui todas as especialidades tcnicas necessrias para uma construo correcta e sem surpresas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: 'Arquitetura',
                description: 'Plantas baixas, cortes, fachadas e distribuio completa de espaos com cotas e especificaes tcnicas.',
              },
              {
                icon: Shield,
                title: 'Estrutura',
                description: 'Dimensionamento completo em beto armado: fundaes, pilares, vigas, lajes e escadas com detalhes de armadura.',
              },
              {
                icon: Droplets,
                title: 'Hidrulica',
                description: 'Projeto de guas limpas, guas residuais e guas pluviais — redes completas com esquemas de instalao.',
              },
              {
                icon: Ruler,
                title: 'Implantao',
                description: 'Localizao precisa da edificao no terreno, distncias legais e orientao da construo.',
              },
              {
                icon: BookOpen,
                title: 'Memria Descritiva',
                description: 'Documentao tcnica que descreve materiais, mtodos e especificaes para acompanhamento em obra.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-surface border border-white/5 hover:border-accent/30 transition-all hover:shadow-lg hover:shadow-accent/5 group"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-secondary-text leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PROJECT TYPES (PRICING) ========== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Tipos de Projeto
            </h2>
            <p className="mt-4 text-secondary-text max-w-xl mx-auto">
              Solues para diferentes necessidades e oramentos, todos com nvel ejecutivo completo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <Link
                key={project.id}
                to={`/projeto/${project.id}`}
                className="group relative rounded-2xl overflow-hidden bg-surface border border-white/5 hover:border-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:scale-[1.02]"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.images[0].url}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 -mt-8 relative">
                  <span className="inline-block px-2 py-0.5 bg-accent/10 text-accent text-xs font-medium rounded-full mb-3">
                    {project.type}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{project.name}</h3>
                  <p className="text-sm text-secondary-text line-clamp-2 mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-secondary-text">Desde</span>
                      <div className="text-xl font-bold text-accent">
                        {project.price.toLocaleString()} MT
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1 text-sm text-accent font-medium group-hover:gap-2 transition-all">
                      Ver Detalhes
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="py-24 bg-surface/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Como Funciona
            </h2>
            <p className="mt-4 text-secondary-text max-w-xl mx-auto">
              Do primeiro contacto ao projeto pronto para obra — um processo claro e organizado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="relative text-center">
                {/* Connector line */}
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] right-[-20%] h-px bg-white/10" />
                )}
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center border border-accent/20 relative">
                  <span className="text-xl font-bold text-accent">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-secondary-text leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== DIFFERENTIAL ========== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Por que escolher a Lamo?
              </h2>
              <p className="text-secondary-text leading-relaxed mb-8">
                No entregamos esboos — entregamos projetos executivos completos, com nvel tcnico compatvel com execuo real em obra.
              </p>

              <ul className="space-y-4">
                {[
                  'Projetos completos (nvel executivo)',
                  'Desenvolvimento sob medida',
                  'Estrutura tcnica detalhada',
                  'Compatvel com execuo real',
                  'Melhor custo-benefcio do mercado',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-secondary-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
                alt="Projeto Lamo"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="py-24 bg-surface/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Comece o seu projeto hoje
          </h2>
          <p className="text-lg text-secondary-text mb-8 max-w-xl mx-auto">
            Fale connosco pelo WhatsApp e receba uma oramentao personalizada para o seu terreno e necessidade.
          </p>
          <a
            href="https://wa.me/258840000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-accent hover:bg-primary text-white text-lg font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-accent/30 hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Falar no WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}

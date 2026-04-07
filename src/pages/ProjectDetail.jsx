import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'
import {
  ArrowLeft,
  MessageCircle,
  CheckCircle,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)
  const [activeImage, setActiveImage] = useState(0)

  if (!project) {
    return (
      <div className="pt-32 pb-24 min-h-screen text-center">
        <h1 className="text-3xl font-bold mb-4">Projeto no encontrado</h1>
        <Link to="/projetos" className="text-accent hover:underline">
          Voltar aos projetos
        </Link>
      </div>
    )
  }

  const relatedProjects = projects.filter(
    (p) => p.type === project.type && p.id !== project.id
  )

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % project.images.length)
  }

  const prevImage = () => {
    setActiveImage((prev) => (prev - 1 + project.images.length) % project.images.length)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <img
          src={project.images[0].url}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        {/* Overlay content */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pb-16">
            <Link
              to="/projetos"
              className="inline-flex items-center gap-2 text-sm text-secondary-text hover:text-accent transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar aos projetos
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{project.name}</h1>
            <div className="flex items-center gap-4 text-sm text-secondary-text">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {project.location}
              </div>
              <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs font-medium rounded-full">
                {project.type}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left - Description */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Descrio do Projeto</h2>
            {project.fullDescription.split('\n').map((paragraph, i) => (
              paragraph ? (
                <p key={i} className="text-secondary-text leading-relaxed mb-4">
                  {paragraph}
                </p>
              ) : null
            ))}

            {/* Features */}
            <h3 className="text-xl font-bold mt-12 mb-6">
              O que est includo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 py-2">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-secondary-text">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Info */}
          <div className="space-y-6">
            <div className="p-6 bg-surface rounded-2xl border border-white/5">
              <span className="text-sm text-secondary-text">Investimento</span>
              <div className="text-3xl font-bold text-accent mt-1">
                Desde {project.price.toLocaleString()} MT
              </div>
              <a
                href="https://wa.me/258840000000?text=Ol, gostaria de solicitar um projeto semelhante ao projeto: ${project.name}"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-primary text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-accent/20"
              >
                <MessageCircle className="w-4 h-4" />
                Solicitar projeto semelhante
              </a>
            </div>

            <div className="p-6 bg-surface rounded-2xl border border-white/5">
              <h4 className="text-sm font-semibold mb-3">Detalhes</h4>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-secondary-text uppercase tracking-wider">Tipologia</dt>
                  <dd className="text-white font-medium">{project.type}</dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text uppercase tracking-wider">Localizao</dt>
                  <dd className="text-white font-medium">{project.location}</dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary-text uppercase tracking-wider">Documentao</dt>
                  <dd className="text-white font-medium">Completa (nvel executivo)</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
        <h2 className="text-2xl font-bold mb-8">Galeria de Imagens</h2>

        {/* Main image */}
        <div className="relative rounded-2xl overflow-hidden mb-4 aspect-video bg-surface">
          <img
            src={project.images[activeImage].url}
            alt={project.images[activeImage].caption}
            className="w-full h-full object-cover transition-opacity duration-300"
          />
          <p className="absolute bottom-0 left-0 right-0 px-6 py-3 bg-surface/90 backdrop-blur-sm text-sm text-secondary-text">
            {project.images[activeImage].caption}
          </p>
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-surface/80 hover:bg-accent rounded-full flex items-center justify-center transition-colors"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-surface/80 hover:bg-accent rounded-full flex items-center justify-center transition-colors"
            aria-label="Prximo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-4 gap-3">
          {project.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className={`relative rounded-xl overflow-hidden aspect-video transition-all ${
                i === activeImage
                  ? 'ring-2 ring-accent ring-offset-2 ring-offset-background'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Related Projects CTA */}
      {relatedProjects.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
          <div className="p-10 bg-surface rounded-2xl border border-white/5 text-center">
            <h3 className="text-2xl font-bold mb-3">Projetos Semelhantes</h3>
            <p className="text-secondary-text mb-6">
              Explore outros projetos do mesmo tipo
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {relatedProjects.map((rp) => (
                <Link
                  key={rp.id}
                  to={`/projeto/${rp.id}`}
                  className="px-6 py-3 bg-primary/10 hover:bg-primary/20 border border-white/10 hover:border-accent/30 rounded-lg text-sm font-medium transition-all"
                >
                  {rp.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

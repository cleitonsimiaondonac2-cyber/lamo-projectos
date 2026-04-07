import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { ArrowRight, Filter } from 'lucide-react'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const types = [...new Set(projects.map((p) => p.type))]

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.type === activeFilter)

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Nossos Projetos
          </h1>
          <p className="text-lg text-secondary-text max-w-xl">
            Projetos executivos completos, desenvolvidos com rigor tcnico para construo real.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-12 overflow-x-auto pb-2">
          <div className="flex items-center gap-2 text-secondary-text mr-2">
            <Filter className="w-4 h-4" />
          </div>
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
              activeFilter === 'all'
                ? 'bg-accent text-white'
                : 'bg-surface border border-white/10 text-secondary-text hover:border-accent/30'
            }`}
          >
            Todos
          </button>
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
                activeFilter === type
                  ? 'bg-accent text-white'
                  : 'bg-surface border border-white/10 text-secondary-text hover:border-accent/30'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <Link
              key={project.id}
              to={`/projeto/${project.id}`}
              className="group relative rounded-2xl overflow-hidden bg-surface border border-white/5 hover:border-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:scale-[1.02]"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.images[0].url}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 bg-accent/90 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                    {project.type}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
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
    </div>
  )
}

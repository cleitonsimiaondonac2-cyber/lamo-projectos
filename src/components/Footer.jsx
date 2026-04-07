import { Link } from 'react-router-dom'
import { Building2, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surface border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold">Lamo</span>
                <span className="text-lg font-light text-secondary-text ml-1">Projectos</span>
              </div>
            </div>
            <p className="text-secondary-text text-sm leading-relaxed max-w-md">
              Projetos executivos de construo completos e profissionais. Arquitetura, estrutura,
              hidrulica e documentao tcnica — tudo incluido num nico pacote pronto para execuo.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-secondary-text">
              Navegao
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Inicio', path: '/' },
                { label: 'Projetos', path: '/projetos' },
                { label: 'Sobre', path: '/sobre' },
                { label: 'Contacto', path: '/contacto' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-secondary-text hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-secondary-text">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-secondary-text">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                +258 84 000 0000
              </li>
              <li className="flex items-center gap-2 text-sm text-secondary-text">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                info@lamoprojectos.co.mz
              </li>
              <li className="flex items-start gap-2 text-sm text-secondary-text">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                Maputo, Moambique
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-secondary-text">
            &copy; {currentYear} Lamo Projectos. Todos os direitos reservados.
          </p>
          <p className="text-xs text-secondary-text">
            Projetos Executivos de Construo Profissional
          </p>
        </div>
      </div>
    </footer>
  )
}

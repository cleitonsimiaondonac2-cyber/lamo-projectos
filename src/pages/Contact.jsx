import { useState } from 'react'
import { MessageCircle, Phone, Mail, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Contacto
          </h1>
          <p className="text-lg text-secondary-text leading-relaxed">
            Entre em contacto connosco para solicitar um oramento ou tirar dvidas sobre os nossos projetos.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* WhatsApp (highlighted) */}
            <a
              href="https://wa.me/258840000000?text=Ol, gostaria de obter informaes sobre os projetos da Lamo Projectos."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-green-500/10 border border-green-500/20 rounded-2xl hover:bg-green-500/20 transition-all group"
            >
              <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-semibold text-green-400">WhatsApp</div>
                <div className="text-sm text-secondary-text">+258 84 000 0000</div>
                <div className="text-xs text-secondary-text mt-1">
                  Clique para abrir o WhatsApp
                </div>
              </div>
            </a>

            {/* Phone */}
            <div className="flex items-center gap-4 p-6 bg-surface border border-white/5 rounded-2xl">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="font-semibold">Telefone</div>
                <div className="text-sm text-secondary-text">+258 84 000 0000</div>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 p-6 bg-surface border border-white/5 rounded-2xl">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-sm text-secondary-text">info@lamoprojectos.co.mz</div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center gap-4 p-6 bg-surface border border-white/5 rounded-2xl">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="font-semibold">Localizao</div>
                <div className="text-sm text-secondary-text">Maputo, Moambique</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="p-8 bg-surface rounded-2xl border border-white/5">
              <h3 className="text-xl font-bold mb-6">Envie-nos uma mensagem</h3>

              {submitted && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm">
                  Mensagem enviada com sucesso! Entraremos em contacto em breve.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Nome completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="O seu nome"
                    className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl text-white placeholder:text-secondary-text/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@exemplo.com"
                      className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl text-white placeholder:text-secondary-text/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+258 84 000 0000"
                      className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl text-white placeholder:text-secondary-text/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Descreva o que precisa: tipo de projeto, localizao do terreno, oramento..."
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl text-white placeholder:text-secondary-text/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-accent hover:bg-primary text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-accent/20"
                >
                  <Send className="w-4 h-4" />
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

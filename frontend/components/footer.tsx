'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin,
  Shield,
  Clock,
  Zap
} from 'lucide-react'
import { Logo } from './logo'

const footerLinks = [
  {
    title: 'Produto',
    links: [
      { href: '/features', label: 'Funcionalidades' },
      { href: '/pricing', label: 'Preços' },
      { href: '/docs', label: 'Documentação' },
      { href: '/integrations', label: 'Integrações' },
    ]
  },
  {
    title: 'Empresa',
    links: [
      { href: '/about', label: 'Sobre' },
      { href: '/careers', label: 'Carreiras' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contato' },
    ]
  },
  {
    title: 'Suporte',
    links: [
      { href: '/help', label: 'Central de Ajuda' },
      { href: '/status', label: 'Status' },
      { href: '/security', label: 'Segurança' },
      { href: '/terms', label: 'Termos' },
    ]
  }
]

export function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mt-24 border-t border-border/20 bg-gradient-to-t from-background/50 backdrop-blur-sm"
    >
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* PaydoraX Brand */}
          <div className="space-y-6">
            <Link href="/" className="block">
              <Logo />
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-xs">
              O futuro dos pagamentos começa agora. Inovação, segurança e velocidade para seu negócio.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Instagram, href: '#' }
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  className="w-10 h-10 rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-200 flex items-center justify-center"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="font-semibold text-foreground">{section.title}</h3>
              <div className="space-y-2">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors block text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Contact & Features */}
          <div className="space-y-6 lg:col-span-2 lg:col-start-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Shield, title: 'Segurança Máxima', desc: 'PCI DSS Level 1' },
                { icon: Zap, title: 'PIX Instantâneo', desc: '24/7 disponível' },
                { icon: Clock, title: 'Suporte 24h', desc: 'Resposta em <2min' }
              ].map(({ icon: Icon, title, desc }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 rounded-2xl border border-border/50 hover:shadow-xl transition-all group"
                >
                  <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 group-hover:bg-primary/20 p-3 rounded-xl">
                    <Icon className="w-6 h-6 mx-auto text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{title}</h4>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="pt-8 border-t border-border/20 space-y-4">
              <h3 className="font-semibold text-lg">Entre em contato</h3>
              <div className="space-y-3">
                {[
                  { icon: Mail, label: 'suporte@paydorax.com', href: 'mailto:suporte@paydorax.com' },
                  { icon: Phone, label: '(11) 99999-9999', href: 'tel:+5511999999999' },
                  { icon: MapPin, label: 'Cuiabá, MT', href: '#' }
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center space-x-3 hover:text-primary transition-colors group"
                  >
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary flex-shrink-0" />
                    <span className="text-sm">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/20 mt-16 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © 2026 PaydoraX. Todos os direitos reservados. 
            <span className="mx-2">•</span>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Política de Privacidade
            </Link>
            <span className="mx-2">•</span>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Termos de Uso
            </Link>
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
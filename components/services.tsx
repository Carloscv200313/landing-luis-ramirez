"use client"

export const SELECT_INTEREST_EVENT = "select-contact-interest"

export type ContactInterestKey = "seo" | "buy"

interface ServicesProps {
  language: "es" | "en"
}

type ServiceButton = {
  label: string
  href: string
  external?: boolean
  interest?: ContactInterestKey
}

type ServiceItem = {
  step: string
  title: string
  description: string
  buttons: ServiceButton[]
}

type CommunityBlock = {
  title: string
  description: string
  button: string
}

const COMMUNITY_URL = "https://flipiandopapeles.app.clientclub.net/communities/groups/fp-network/home"

const translations: Record<
  "es" | "en",
  { eyebrow: string; heading: string; subheading: string; items: ServiceItem[]; community: CommunityBlock }
> = {
  es: {
    eyebrow: "Servicios",
    heading: "Cómo puedo ayudarte",
    subheading: "Elige el servicio que necesitas y te llevo directo al siguiente paso.",
    items: [
      {
        step: "01",
        title: "CRM Setup & Automation",
        description: "Configuramos tu CRM y automatizamos el seguimiento para que ningún lead se quede sin respuesta.",
        buttons: [{ label: "Ver Zaberio", href: "https://zaberio.com/", external: true }],
      },
      {
        step: "02",
        title: "Meta Ads Management",
        description: "Campañas en Facebook e Instagram pensadas para traerte clientes, no solo likes.",
        buttons: [{ label: "Empezar con Zaberio", href: "https://inicio.zaberio.com/", external: true }],
      },
      {
        step: "03",
        title: "Google SEO",
        description: "Mejoramos tu posicionamiento en Google para que te encuentren cuando más te necesitan.",
        buttons: [{ label: "Solicitar SEO", href: "#contact", interest: "seo" }],
      },
      {
        step: "04",
        title: "Real Estate",
        description: "¿Quieres vender tu propiedad o buscas comprar una? Te acompaño en todo el proceso.",
        buttons: [
          { label: "Vender una propiedad", href: "https://tikalhomebuyer.com/", external: true },
          { label: "Comprar una propiedad", href: "#contact", interest: "buy" },
        ],
      },
    ],
    community: {
      title: "Comunidad FP Network",
      description: "Únete a la comunidad para aprender, conectar con otros inversionistas y encontrar oportunidades reales.",
      button: "Unirme a la comunidad",
    },
  },
  en: {
    eyebrow: "Services",
    heading: "How I Can Help",
    subheading: "Pick the service you need and I will take you straight to the next step.",
    items: [
      {
        step: "01",
        title: "CRM Setup & Automation",
        description: "We set up your CRM and automate your follow-up so no lead goes unanswered.",
        buttons: [{ label: "Visit Zaberio", href: "https://zaberio.com/", external: true }],
      },
      {
        step: "02",
        title: "Meta Ads Management",
        description: "Facebook and Instagram campaigns built to bring you clients, not just likes.",
        buttons: [{ label: "Get Started with Zaberio", href: "https://inicio.zaberio.com/", external: true }],
      },
      {
        step: "03",
        title: "Google SEO",
        description: "We improve your Google ranking so people find you when they need you most.",
        buttons: [{ label: "Request SEO", href: "#contact", interest: "seo" }],
      },
      {
        step: "04",
        title: "Real Estate",
        description: "Looking to sell your property or buy one? I will guide you through the whole process.",
        buttons: [
          { label: "Sell a Property", href: "https://tikalhomebuyer.com/", external: true },
          { label: "Buy a Property", href: "#contact", interest: "buy" },
        ],
      },
    ],
    community: {
      title: "FP Network Community",
      description: "Join the community to learn, connect with other investors, and find real opportunities.",
      button: "Join the community",
    },
  },
}

export default function Services({ language }: ServicesProps) {
  const t = translations[language]

  const handleInterest = (interest?: ContactInterestKey) => {
    if (!interest) return
    window.dispatchEvent(new CustomEvent<ContactInterestKey>(SELECT_INTEREST_EVENT, { detail: interest }))
  }

  return (
    <section id="services" className="bg-warm-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-charcoal/55">{t.eyebrow}</p>
          <h2 className="mb-6 text-charcoal">{t.heading}</h2>
          <p className="text-lg leading-relaxed text-charcoal/75">{t.subheading}</p>
          <div className="mt-6 line-accent"></div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {t.items.map((item) => (
            <div key={item.step} className="flex flex-col border border-taupe/20 bg-cream p-7 md:p-8">
              <small className="font-medium uppercase tracking-[0.2em] text-gold">{item.step}</small>
              <h3 className="mb-3 mt-4 text-charcoal">{item.title}</h3>
              <p className="mb-8 leading-relaxed text-charcoal/75">{item.description}</p>

              <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                {item.buttons.map((button, index) => (
                  <a
                    key={button.label}
                    href={button.href}
                    onClick={() => handleInterest(button.interest)}
                    {...(button.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={
                      index === 0
                        ? "inline-flex min-h-12 items-center justify-center border border-[#c9a961] bg-[#c9a961] px-6 py-3 text-center text-sm font-semibold text-[#1a1815] transition-colors duration-300 hover:bg-[#d4b671]"
                        : "inline-flex min-h-12 items-center justify-center border border-charcoal px-6 py-3 text-center text-sm font-semibold text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-warm-white"
                    }
                  >
                    {button.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-6 border border-taupe/20 bg-[#1a1815] p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <h3 className="mb-3 text-[#faf8f5]">{t.community.title}</h3>
            <p className="leading-relaxed text-[#faf8f5]/75">{t.community.description}</p>
          </div>
          <a
            href={COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center border border-[#c9a961] bg-[#c9a961] px-6 py-3 text-center text-sm font-semibold text-[#1a1815] transition-colors duration-300 hover:bg-[#d4b671]"
          >
            {t.community.button}
          </a>
        </div>
      </div>
    </section>
  )
}
"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote, Target, Users, Lightbulb, Calendar, TrendingUp, Heart, Star, ArrowRight, Rocket, Shield, Award, Sparkles, MessageCircle, ThumbsUp, BarChart3, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

const slides = [
  {
    id: 1,
    type: "cover",
    title: "Nossa Evolução",
    subtitle: "Da Voz à Ação",
    highlight: "Pesquisa de Clima • 21 de Abril 2026",
  },
  {
    id: 2,
    type: "context",
    title: "Por que Sua Voz Importa?",
    subtitle: "Decisões que moldam nosso futuro",
    points: [
      {
        icon: Shield,
        title: "Proteção do Time",
        description: "Resultados ↑ demonstram a força da nossa equipe e garantem investimentos contínuos na área",
      },
      {
        icon: Rocket,
        title: "Oportunidades de Crescimento",
        description: "Métricas saudáveis abrem portas para novos projetos, contratações e desenvolvimento",
      },
      {
        icon: Award,
        title: "Reconhecimento Coletivo",
        description: "Uma área com bons indicadores se destaca e atrai mais recursos e visibilidade",
      },
    ],
  },
  {
    id: 3,
    type: "strength",
    title: "Nossa Fortaleza",
    subtitle: "Resultados reais da pesquisa Out/25",
    stats: [
      { value: "100%", label: "Orgulho de trabalhar no Meli", highlight: true },
      { value: "94%", label: "Flexibilidade para organizar tempo pessoal" },
      { value: "85%", label: "Líder acessível para conversar" },
    ],
    message: "Esses números mostram quem somos: um time forte, engajado e que acredita no que faz. Vamos mostrar isso na próxima pesquisa.",
  },
  {
    id: 4,
    type: "opportunities",
    title: "Onde Podemos Crescer",
    subtitle: "Áreas de oportunidade identificadas",
    opportunities: [
      { label: "Oportunidades baseadas no mérito", value: 71, icon: "Award" },
      { label: "Reuniões mais efetivas", value: 74, icon: "Users" },
      { label: "Motivação no trabalho", value: 76, icon: "Heart" },
    ],
    message: "Identificamos essas oportunidades e estamos trabalhando nelas. Sua voz na pesquisa de 21/04 nos ajuda a priorizar.",
  },
  {
    id: 5,
    type: "voices",
    title: "Vozes que Inspiram",
    subtitle: "O que vocês disseram",
    quotes: [
      "Eu tenho muito orgulho de trabalhar no Meli. Sei que terei grandes oportunidades de aprendizado e pretendo crescer e evoluir aqui por muitos anos.",
      "A cultura do Meli me energiza e sei que posso continuar crescendo e gerando impacto. Aqui encontro um ambiente que me desafia e me dá autonomia.",
      "Aqui no Meli foi onde eu me reencontrei como pessoa e descobri que minhas limitações não me fazem diferente de ninguém.",
      "O Beta Contínuo me inspira a buscar novos desafios e a investir no meu desenvolvimento pessoal e profissional.",
    ],
    footer: "Essas são as vozes que definem quem somos. Na pesquisa de 21/04, mostre mais do que nos torna especiais.",
  },
  {
    id: 6,
    type: "impact",
    title: "O Poder da Nossa Resposta",
    subtitle: "Como sua participação impacta o time",
    impacts: [
      {
        positive: "Participação alta + feedback construtivo ↑",
        result: "Mais investimento na área, novos projetos e oportunidades",
        icon: TrendingUp,
      },
      {
        positive: "Destacar conquistas e pontos fortes ↑",
        result: "Reconhecimento da liderança e visibilidade para promoções",
        icon: Award,
      },
      {
        positive: "Sugerir melhorias de forma construtiva ↑",
        result: "Mudanças reais acontecem e o ambiente melhora para todos",
        icon: Lightbulb,
      },
    ],
    callout: "Cada resposta é uma oportunidade de fortalecer nosso time.",
  },
  {
    id: 7,
    type: "howto",
    title: "Como Responder com Impacto",
    subtitle: "Dicas para uma participação construtiva",
    tips: [
      {
        do: "Destacar o que funciona bem",
        example: "A colaboração do time me ajuda a entregar mais",
        icon: ThumbsUp,
      },
      {
        do: "Reconhecer evoluções recentes",
        example: "Percebo melhorias na comunicação da liderança",
        icon: TrendingUp,
      },
      {
        do: "Sugerir melhorias de forma construtiva",
        example: "Seria ótimo ter mais momentos de feedback",
        icon: MessageCircle,
      },
      {
        do: "Pensar no impacto coletivo",
        example: "Minhas respostas refletem em todo o time",
        icon: Users,
      },
    ],
  },
  {
    id: 8,
    type: "commitment",
    title: "Nosso Compromisso",
    subtitle: "O que estamos fazendo por vocês",
    actions: [
      { done: true, text: "Revisão dos processos de feedback contínuo" },
      { done: true, text: "Programa de desenvolvimento de carreira" },
      { done: true, text: "Melhoria nos canais de comunicação" },
      { done: false, text: "Novos programas de reconhecimento (em andamento)" },
      { done: false, text: "Expansão de oportunidades internas (em andamento)" },
    ],
    message: "A liderança está comprometida com os desenvolvimentos de vocês. Pedimos um voto de confiança pois quanto mais forte nosso resultado, mais podemos investir em vocês.",
  },
  {
    id: 9,
    type: "newquestion",
    title: "Nova Questão na Pesquisa",
    subtitle: "Uma reflexão importante",
    question: "O que eu tenho trabalhando no Meli é melhor que em outras oportunidades de trabalho?",
    insights: [
      {
        icon: Target,
        title: "Por que essa pergunta?",
        description: "Queremos entender como você valoriza as oportunidades únicas que o Meli oferece em comparação ao mercado",
      },
      {
        icon: BarChart3,
        title: "Como isso nos ajuda?",
        description: "Respostas ↑ demonstram que nossa área oferece vantagens competitivas e vale a pena ser preservada",
      },
      {
        icon: Heart,
        title: "O que considerar ao responder",
        description: "Pense nos benefícios, cultura, crescimento, autonomia, flexibilidade e oportunidades que você tem aqui",
      },
    ],
    benefits: [
      "Benefícios acima do mercado",
      "Cultura de inovação e autonomia",
      "Crescimento acelerado de carreira",
      "Estabilidade + dinamismo",
      "Trabalho com impacto real",
      "Time colaborativo e diverso",
    ],
    footer: "Reflita: o que você tem aqui encontraria facilmente em outro lugar?",
  },
  {
    id: 10,
    type: "together",
    title: "Juntos Somos Mais Fortes",
    subtitle: "Um time, uma voz",
    centerMessage: "Quando respondemos à pesquisa de forma engajada e construtiva, enviamos uma mensagem clara: somos um time que vale a pena investir.",
    bottomMessage: "Resultados fortes = Time protegido + Mais oportunidades",
  },
  {
    id: 11,
    type: "cta",
    title: "21 de Abril",
    subtitle: "O dia de mostrar nossa força",
    message: "Esta é nossa chance de mostrar para toda a organização o valor do nosso time. Cada resposta engajada é um voto de confiança em nós mesmos e no futuro que queremos construir juntos.",
    callToAction: "Participe. Responda. Fortaleça nosso time.",
    reminder: "Lembre-se: resultados ↑ geram investimentos. Resultados ↓ geram... revisões.",
  },
]

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide()
      if (e.key === "ArrowLeft") prevSlide()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const slide = slides[currentSlide]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-5xl aspect-[16/9] relative">
          {/* Slide Container */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl">
            {slide.type === "cover" && <CoverSlide slide={slide} />}
            {slide.type === "context" && <ContextSlide slide={slide} />}
            {slide.type === "strength" && <StrengthSlide slide={slide} />}
            {slide.type === "opportunities" && <OpportunitiesSlide slide={slide} />}
            {slide.type === "voices" && <VoicesSlide slide={slide} />}
            {slide.type === "impact" && <ImpactSlide slide={slide} />}
            {slide.type === "howto" && <HowToSlide slide={slide} />}
            {slide.type === "commitment" && <CommitmentSlide slide={slide} />}
            {slide.type === "newquestion" && <NewQuestionSlide slide={slide} />}
            {slide.type === "together" && <TogetherSlide slide={slide} />}
            {slide.type === "cta" && <CTASlide slide={slide} />}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 md:-translate-x-16 p-3 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 md:translate-x-16 p-3 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors"
            aria-label="Próximo slide"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="flex justify-center gap-2 pb-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all duration-300",
              currentSlide === index
                ? "bg-[#FFE600] w-6"
                : "bg-gray-300 hover:bg-gray-400"
            )}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Keyboard Navigation Hint */}
      <div className="text-center pb-4 text-sm text-gray-500">
        Use as setas ← → para navegar
      </div>
    </div>
  )
}

function CoverSlide({ slide }: { slide: typeof slides[0] }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#FFE600] via-[#FFE600] to-yellow-300 flex flex-col items-center justify-center p-8 md:p-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-black rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border-4 border-black rounded-full" />
        <div className="absolute top-1/2 right-10 w-24 h-24 border-4 border-black rounded-full" />
      </div>

      {/* Logo */}
      <div className="absolute top-6 left-6 flex items-center gap-2">
        <div className="w-10 h-10 bg-[#3483FA] rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-lg">M</span>
        </div>
        <span className="font-bold text-xl text-gray-800">mercado libre</span>
      </div>

      <div className="text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4 tracking-tight">
          {slide.title}
        </h1>
        <p className="text-2xl md:text-4xl font-semibold text-gray-800 mb-8">
          {slide.subtitle}
        </p>
        <div className="inline-block bg-white/90 backdrop-blur px-6 py-3 rounded-full">
          <p className="text-lg md:text-xl text-gray-700 font-medium">
            {slide.highlight}
          </p>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 bg-[#3483FA] text-white px-4 py-2 rounded-lg font-semibold">
        #BetaContínuo
      </div>
    </div>
  )
}

function ContextSlide({ slide }: { slide: typeof slides[1] }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#3483FA] to-blue-800 flex flex-col p-8 md:p-12 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="flex justify-between items-start mb-6 z-10">
        <div>
          <p className="text-white/80 text-sm font-medium uppercase tracking-wide mb-2">
            {slide.subtitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">{slide.title}</h2>
        </div>
        <span className="text-white/60 text-sm font-medium">02 / 11</span>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 z-10">
        {slide.points?.map((point, index) => {
          const Icon = point.icon
          return (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-colors"
            >
              <div className="w-14 h-14 bg-[#FFE600] rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-7 h-7 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold mb-3">{point.title}</h3>
              <p className="text-white/80 leading-relaxed">{point.description}</p>
            </div>
          )
        })}
      </div>

      <div className="mt-6 z-10">
        <div className="bg-[#FFE600] text-gray-900 p-4 rounded-xl text-center">
          <p className="font-semibold">Sua participação engajada é um investimento no futuro do time</p>
        </div>
      </div>
    </div>
  )
}

function StrengthSlide({ slide }: { slide: typeof slides[2] }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex flex-col p-8 md:p-12 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="flex justify-between items-start mb-4 z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-5 h-5 text-[#FFE600]" />
            <p className="text-white/80 text-sm font-medium uppercase tracking-wide">
              {slide.subtitle}
            </p>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">{slide.title}</h2>
        </div>
        <span className="text-white/60 text-sm font-medium">03 / 11</span>
      </div>

      <div className="flex-1 flex flex-col justify-center z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {slide.stats?.map((stat, index) => (
            <div
              key={index}
              className={cn(
                "rounded-2xl p-6 text-center",
                stat.highlight
                  ? "bg-[#FFE600] text-gray-900"
                  : "bg-white/20 backdrop-blur-sm"
              )}
            >
              <div className={cn(
                "text-5xl md:text-6xl font-bold mb-2",
                stat.highlight ? "text-gray-900" : "text-white"
              )}>
                {stat.value}
              </div>
              <p className={cn(
                "text-sm font-medium",
                stat.highlight ? "text-gray-700" : "text-white/80"
              )}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border-l-4 border-[#FFE600]">
          <p className="text-lg leading-relaxed">{slide.message}</p>
        </div>
      </div>

      <Star className="absolute top-20 right-20 w-8 h-8 text-[#FFE600] animate-pulse" />
      <Star className="absolute bottom-32 left-16 w-6 h-6 text-[#FFE600] animate-pulse" />
    </div>
  )
}

function OpportunitiesSlide({ slide }: { slide: typeof slides[3] }) {
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Award,
    Users,
    Heart,
  }
  
  return (
    <div className="w-full h-full bg-gray-900 flex flex-col p-6 md:p-8 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 grid-rows-8 h-full">
          {Array.from({ length: 96 }).map((_, i) => (
            <div key={i} className="border border-white" />
          ))}
        </div>
      </div>

      <div className="flex justify-between items-start mb-4 z-10">
        <div>
          <p className="text-[#FFE600] text-sm font-medium uppercase tracking-wide mb-1">
            {slide.subtitle}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold">{slide.title}</h2>
        </div>
        <span className="text-white/60 text-sm font-medium">04 / 11</span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-4 z-10">
        {slide.opportunities?.map((item: { label: string; value: number; icon: string }, index: number) => {
          const Icon = iconMap[item.icon] || Award
          return (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#FFE600] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-gray-900" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{item.label}</span>
                    <span className="text-xl font-bold text-[#FFE600]">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#FFE600] to-yellow-300 rounded-full"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 z-10">
        <div className="bg-[#FFE600]/10 border-l-4 border-[#FFE600] p-3 rounded-r-lg">
          <p className="text-sm text-white/90 leading-relaxed">{slide.message}</p>
        </div>
      </div>
    </div>
  )
}

function VoicesSlide({ slide }: { slide: typeof slides[4] }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#3483FA] to-blue-700 flex flex-col p-8 md:p-12 text-white relative overflow-hidden">
      <div className="absolute top-10 right-10 opacity-10">
        <Quote className="w-48 h-48" />
      </div>

      <div className="flex justify-between items-start mb-4 z-10">
        <div>
          <p className="text-white/80 text-sm font-medium uppercase tracking-wide mb-2">
            {slide.subtitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">{slide.title}</h2>
        </div>
        <span className="text-white/60 text-sm font-medium">05 / 11</span>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 z-10">
        {slide.quotes?.map((quote, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border-l-4 border-[#FFE600] hover:bg-white/15 transition-colors"
          >
            <div className="flex items-start gap-3">
              <Quote className="w-5 h-5 text-[#FFE600] flex-shrink-0 mt-1" />
              <p className="text-base italic leading-relaxed">{quote}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 z-10">
        <div className="bg-[#FFE600] text-gray-900 p-4 rounded-xl">
          <p className="text-lg font-semibold text-center">{slide.footer}</p>
        </div>
      </div>
    </div>
  )
}

function ImpactSlide({ slide }: { slide: typeof slides[5] }) {
  return (
    <div className="w-full h-full bg-white flex flex-col p-6 md:p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FFE600]/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="flex justify-between items-start mb-4 z-10">
        <div>
          <p className="text-[#3483FA] text-sm font-medium uppercase tracking-wide mb-1">
            {slide.subtitle}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{slide.title}</h2>
        </div>
        <span className="text-gray-400 text-sm font-medium">06 / 11</span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-3 z-10">
        {slide.impacts?.map((impact, index) => {
          const Icon = impact.icon
          return (
            <div
              key={index}
              className="flex items-center gap-3 bg-gray-50 rounded-xl p-4 border-2 border-gray-100 hover:border-[#FFE600] transition-colors group"
            >
              <div className="w-12 h-12 bg-[#FFE600] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-gray-900" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-gray-900 text-sm mb-0.5">{impact.positive}</p>
                <div className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-emerald-500" />
                  <p className="text-emerald-600 font-medium text-sm">{impact.result}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-3 z-10">
        <div className="bg-[#3483FA] text-white p-3 rounded-xl text-center">
          <p className="font-semibold">{slide.callout}</p>
        </div>
      </div>
    </div>
  )
}

function HowToSlide({ slide }: { slide: typeof slides[6] }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col p-8 md:p-12 text-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#FFE600]/10 rounded-full translate-y-1/2 translate-x-1/2" />

      <div className="flex justify-between items-start mb-6 z-10">
        <div>
          <p className="text-[#FFE600] text-sm font-medium uppercase tracking-wide mb-2">
            {slide.subtitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">{slide.title}</h2>
        </div>
        <span className="text-white/60 text-sm font-medium">07 / 11</span>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 z-10">
        {slide.tips?.map((tip, index) => {
          const Icon = tip.icon
          return (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:border-[#FFE600]/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#FFE600] rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-900" />
                </div>
                <h3 className="font-bold text-lg">{tip.do}</h3>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <p className="text-white/70 text-sm italic">&quot;{tip.example}&quot;</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 z-10">
        <div className="bg-gradient-to-r from-[#FFE600] to-yellow-400 text-gray-900 p-4 rounded-xl text-center">
          <p className="font-semibold">Feedback construtivo fortalece. Feedback negativo apenas sinaliza problemas sem solução.</p>
        </div>
      </div>
    </div>
  )
}

function CommitmentSlide({ slide }: { slide: typeof slides[7] }) {
  return (
    <div className="w-full h-full bg-white flex flex-col p-6 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#FFE600] to-[#3483FA]" />
      </div>

      <div className="flex justify-between items-start mb-4 z-10">
        <div>
          <p className="text-[#3483FA] text-sm font-medium uppercase tracking-wide mb-1">
            {slide.subtitle}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{slide.title}</h2>
        </div>
        <span className="text-gray-400 text-sm font-medium">08 / 11</span>
      </div>

      <div className="flex-1 flex flex-col justify-center z-10">
        <div className="space-y-1.5 mb-3">
          {slide.actions?.map((action, index) => (
            <div
              key={index}
              className={cn(
                "flex items-center gap-2 p-2.5 rounded-lg transition-colors",
                action.done
                  ? "bg-emerald-50 border border-emerald-200"
                  : "bg-yellow-50 border border-yellow-200"
              )}
            >
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0",
                action.done ? "bg-emerald-500" : "bg-yellow-500"
              )}>
                {action.done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                )}
              </div>
              <p className={cn(
                "font-medium text-sm",
                action.done ? "text-emerald-800" : "text-yellow-800"
              )}>
                {action.text}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#3483FA] text-white p-3 rounded-xl">
          <p className="text-sm leading-relaxed text-center">{slide.message}</p>
        </div>
      </div>
    </div>
  )
}

function NewQuestionSlide({ slide }: { slide: typeof slides[8] }) {
  return (
  <div className="w-full h-full bg-gradient-to-br from-[#3483FA] via-blue-600 to-[#2968c8] flex flex-col p-5 md:p-6 text-white relative overflow-hidden">
  <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFE600]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
  <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFE600]/10 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="flex justify-between items-start mb-2 z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-2 py-0.5 rounded-full mb-2">
            <Sparkles className="w-3 h-3 text-[#FFE600]" />
            <span className="text-xs font-medium">Novidade</span>
          </div>
          <p className="text-white/80 text-xs font-medium uppercase tracking-wide mb-1">
            {slide.subtitle}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold">{slide.title}</h2>
        </div>
        <span className="text-white/60 text-sm font-medium">09 / 11</span>
      </div>

      <div className="flex-1 flex flex-col justify-center z-10">
        {/* A pergunta em destaque */}
        <div className="bg-[#FFE600] text-gray-900 rounded-xl p-3 mb-3">
          <p className="text-base md:text-lg font-bold text-center italic">
            &quot;{slide.question}&quot;
          </p>
        </div>

        {/* Insights em grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3">
          {slide.insights?.map((insight: { icon: React.ComponentType<{ className?: string }>; title: string; description: string }, index: number) => {
            const Icon = insight.icon
            return (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <div className="w-8 h-8 bg-[#FFE600] rounded-lg flex items-center justify-center mb-2">
                  <Icon className="w-4 h-4 text-gray-900" />
                </div>
                <h3 className="font-bold text-xs mb-1">{insight.title}</h3>
                <p className="text-white/80 text-xs leading-snug">{insight.description}</p>
              </div>
            )
          })}
        </div>

        {/* Benefícios em chips */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
          <p className="text-xs font-semibold mb-2 text-[#FFE600]">O que considerar:</p>
          <div className="flex flex-wrap gap-1.5">
            {slide.benefits?.map((benefit: string, index: number) => (
              <span key={index} className="bg-white/20 px-2 py-1 rounded-full text-xs font-medium">
                {benefit}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 z-10">
        <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg text-center border border-white/30">
          <p className="text-sm font-semibold">{slide.footer}</p>
        </div>
      </div>
    </div>
  )
}

function TogetherSlide({ slide }: { slide: typeof slides[9] }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#3483FA] via-blue-600 to-[#3483FA] flex flex-col items-center justify-center p-8 md:p-12 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
      </div>

      <div className="absolute top-6 right-6">
        <span className="text-white/60 text-sm font-medium">10 / 11</span>
      </div>

      <div className="text-center z-10 max-w-3xl">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Users className="w-12 h-12 text-[#FFE600]" />
        </div>

        <h2 className="text-4xl md:text-5xl font-bold mb-4">{slide.title}</h2>
        <p className="text-xl md:text-2xl text-white/80 mb-10">{slide.subtitle}</p>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
          <p className="text-xl md:text-2xl leading-relaxed">{slide.centerMessage}</p>
        </div>

        <div className="inline-block bg-[#FFE600] text-gray-900 px-8 py-4 rounded-xl">
          <p className="text-lg md:text-xl font-bold">{slide.bottomMessage}</p>
        </div>
      </div>
    </div>
  )
}

function CTASlide({ slide }: { slide: typeof slides[10] }) {
  return (
    <div className="w-full h-full bg-[#FFE600] flex flex-col items-center justify-center p-6 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-300/50 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-300/50 rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="absolute top-4 right-4">
        <span className="text-gray-700/60 text-sm font-medium">11 / 11</span>
      </div>

      <div className="text-center z-10 max-w-3xl">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Calendar className="w-10 h-10 text-[#3483FA]" />
        </div>

        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-1">
          {slide.title}
        </h2>
        <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
          {slide.subtitle}
        </p>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mb-4">
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            {slide.message}
          </p>
        </div>

        <div className="inline-block bg-[#3483FA] px-6 py-3 rounded-full mb-4 transform hover:scale-105 transition-transform cursor-pointer">
          <p className="text-lg md:text-xl font-bold text-white">
            {slide.callToAction}
          </p>
        </div>

        <div className="bg-gray-900/10 backdrop-blur-sm rounded-lg p-3 max-w-lg mx-auto">
          <p className="text-gray-800 font-medium italic text-sm">
            {slide.reminder}
          </p>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 flex items-center gap-2">
        <div className="w-8 h-8 bg-[#3483FA] rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">M</span>
        </div>
        <span className="font-bold text-sm text-gray-800">mercado libre</span>
      </div>
    </div>
  )
}

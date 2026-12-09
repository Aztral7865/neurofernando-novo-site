// Dados fixos do Dr. Fernando. Todo texto aqui vem do site anterior, sem alterações de conteúdo.

const whatsappNumber = '5548991140848';

export const site = {
  name: 'Dr. Fernando Topanotti Tarabay',
  shortName: 'Dr. Fernando Tarabay',
  role: 'Médico Neurologista',
  crm: 'CRM/SC 22270',
  rqe: 'RQE 18727',
  city: 'Criciúma/SC',
  url: 'https://neurofernando.com.br',

  phoneDisplay: '+55 48 99114-0848',
  phoneHref: 'tel:+5548991140848',
  whatsappNumber,
  whatsappHref: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Olá! Gostaria de agendar uma consulta com o Dr. Fernando Topanotti Tarabay, neurologista.',
  )}`,

  address: {
    clinic: 'Aura Neurologia',
    street: 'Rua Antônio de Lucca, 148, sala 111',
    district: 'Pio Corrêa',
    city: 'Criciúma - SC',
    zip: '88811-503',
    full: 'Rua Antônio de Lucca, 148, sala 111 - Pio Corrêa, Criciúma - SC, 88811-503',
    mapsHref:
      'https://www.google.com/maps/place/Aura+Neurologia/@-28.6755633,-49.3646906,17.86z/data=!4m14!1m7!3m6!1s0x952179ebb1bc9189:0xfbd2407855080365!2sAura+Neurologia!8m2!3d-28.6754005!4d-49.3634904!16s%2Fg%2F11r7w1c0kl!3m5!1s0x952179ebb1bc9189:0xfbd2407855080365!8m2!3d-28.6754005!4d-49.3634904!16s%2Fg%2F11r7w1c0kl?entry=ttu&g_ep=EgoyMDI1MDUyOC4wIKXMDSoASAFQAw%3D%3D',
  },

  auraHref: 'https://www.auraneurologia.com/',
  instagram: {
    handle: '@fernandotopanotti.neuro',
    href: 'https://www.instagram.com/fernandotopanotti.neuro',
  },
  facebook: {
    href: 'https://www.facebook.com/fernando.topanottitarabay?mibextid=ZbWKwL',
  },
} as const;

/**
 * "Sobre o Dr. Fernando", em primeira pessoa: dois parágrafos, só o lado profissional.
 * Resumo do texto original do site (as frases são dele; a parte pessoal ficou de fora).
 */
export const about = [
  'Como médico neurologista, minha prática se baseia em uma avaliação aprofundada e completa, compreendendo que a saúde vai além do sistema nervoso. Possuo pós-graduações em Neurologia Vascular, Ultrassom em Neurologia e Dor, áreas que me permitem oferecer uma abordagem atualizada e baseada nas mais recentes evidências científicas.',
  'Na minha clínica, a Aura Neurologia, em Criciúma/SC, e no Hospital São José, dedico-me a oferecer um cuidado neurológico de excelência para pacientes acima de 12 anos. Acredito que a medicina vai além do diagnóstico; ela é sobre ouvir, compreender e guiar cada pessoa em sua jornada de saúde com responsabilidade e empatia.',
] as const;

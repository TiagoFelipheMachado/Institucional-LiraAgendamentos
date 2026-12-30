import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

export const OG_IMAGE_PATH = '/og-lira.webp'

export const defaultOgImage = {
  url: OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  alt: 'Site da Lira Agendamentos',
}

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Plataforma SaaS White-Label de agendamento de serviços, atendimento ao cliente com IA e gestão de agenda para agências e salões.',
  images: [
    {
      ...defaultOgImage,
      url: `${getServerSideURL()}${OG_IMAGE_PATH}`,
    },
  ],
  siteName: 'Lira Agendamentos',
  title: 'Lira Agendamentos | Gestão Inteligente & Atendimento com IA',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}

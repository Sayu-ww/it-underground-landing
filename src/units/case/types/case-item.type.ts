import type { SharedUi } from '@shared'

export type CaseItem = {
  id: number
  title: string
  description: string
  imageSrcName: SharedUi.ImageSourceName
  tags: string[]
  tools: string[]
  website: string
  href: string
}

type CaseItemCardBase = CaseItem & {
  className?: string
}

export type CaseItemCardLg = CaseItemCardBase & {
  cardSize: 'lg'
}

export type CaseItemCardSm = CaseItemCardBase & {
  cardSize: 'sm'
  imagePosition: 'left' | 'right'
}

export type CaseItemCard = CaseItemCardLg | CaseItemCardSm

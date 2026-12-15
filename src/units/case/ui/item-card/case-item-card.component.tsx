import { type SharedTypes } from '@shared'
import type { ItemCard } from '@units/case/types'
import { CaseItemCardLg } from './case-item-card-lg.component'
import { CaseItemCardSm } from './case-item-card-sm.component'

type Props = SharedTypes.Ui.PropsWithClassName<{
  item: ItemCard
}>

export const CaseItemCard = (props: Props) => {
  const { item, className } = props

  return item.cardSize === 'lg' ? (
    <CaseItemCardLg item={item} className={className} />
  ) : (
    <CaseItemCardSm item={item} className={className} />
  )
}

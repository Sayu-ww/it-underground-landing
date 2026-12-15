import { type SharedTypes, SharedUi } from '@shared'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
  tag: string
}>

export const CaseItemCardTag = (props: Props) => {
  const { tag, className } = props

  return (
    <div
      className={clsx(
        'bg-ubc-blue-500 flex items-center gap-x-1 rounded-xl px-2 py-1.5 text-white md:gap-x-2 md:px-3 md:py-2',
        className,
      )}
    >
      <SharedUi.Icon name="tag" className="size-3.5 md:size-4" />
      <span className="text-2xs pr-1 font-semibold first-letter:uppercase md:text-xs">{tag}</span>
    </div>
  )
}

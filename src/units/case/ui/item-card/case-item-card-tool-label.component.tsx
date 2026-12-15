import { type SharedTypes } from '@shared'
import clsx from 'clsx'

type Props = SharedTypes.Ui.PropsWithClassName<{
  tool: string
}>

export const CaseItemCardToolLabel = (props: Props) => {
  const { tool, className } = props

  return (
    <span className={clsx('flex items-center gap-x-1.5', className)}>
      <span className="bg-ubc-blue-500/80 size-1.5 rounded-full" />
      {tool}
    </span>
  )
}

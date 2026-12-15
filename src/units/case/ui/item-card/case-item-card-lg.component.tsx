import { SharedUi, type SharedTypes } from '@shared'
import { Constants } from '@units/case/lib'
import type { ItemCardLg } from '@units/case/types'
import clsx from 'clsx'
import { CaseItemCardTag } from './case-item-card-tag.component'
import { CaseItemCardToolLabel } from './case-item-card-tool-label.component'

type Props = SharedTypes.Ui.PropsWithClassName<{
  item: ItemCardLg
}>

export const CaseItemCardLg = (props: Props) => {
  const { item, className } = props

  return (
    <div
      rel="noreferrer"
      className={clsx(
        Constants.ItemCardBaseClassName,
        Constants.ItemCardTransitionClassName,
        item.className,
        className,
      )}
    >
      <div data-transition="fade-out slide-up" className="flex items-center justify-between">
        <h3 className="text-base/6 font-semibold md:text-2xl/8">{item.title}</h3>

        <div className="flex gap-x-2">
          {item.tags.map((tag) => (
            <CaseItemCardTag key={tag} tag={tag} />
          ))}
        </div>
      </div>

      <div data-transition="fade-out slide-up" className="mt-4 flex flex-wrap gap-x-4 max-md:hidden">
        {item.tools.map((tool) => (
          <CaseItemCardToolLabel key={tool} tool={tool} />
        ))}
      </div>

      <div data-transition="slide-up" className="px-2 py-6 md:px-8 md:pt-24.5 md:pb-10">
        <SharedUi.Image
          srcName={item.imageSrcName}
          className="md:outline-shadow-lg md:shadow-ubc-blue-700/15 rounded-xl md:h-96 md:w-full md:rounded-3xl"
        />
      </div>

      <div data-transition="fade-in slide-up" className="md:flex md:h-44 md:flex-col md:justify-between">
        <p className="text-xs/4.5 max-md:mb-4 md:text-xl/7 md:text-white/90">{item.description}</p>
        <SharedUi.Link
          to={item.href}
          target={item.title}
          className={clsx(
            'md:text-xl md:text-white/90 hover:underline w-max underline',
            item.href === '#' && 'pointer-events-none underline-none',
          )}
        >
          {item.website}
        </SharedUi.Link>
      </div>
    </div>
  )
}

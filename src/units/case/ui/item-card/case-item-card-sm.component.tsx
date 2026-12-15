import { SharedUi, type SharedTypes } from '@shared'
import { Constants } from '@units/case/lib'
import type { ItemCardSm } from '@units/case/types'
import clsx from 'clsx'
import { CaseItemCardTag } from './case-item-card-tag.component'
import { CaseItemCardToolLabel } from './case-item-card-tool-label.component'

type Props = SharedTypes.Ui.PropsWithClassName<{
  item: ItemCardSm
}>

export const CaseItemCardSm = (props: Props) => {
  const { item, className } = props

  return (
    <div
      rel="noreferrer"
      className={clsx(
        Constants.ItemCardBaseClassName,
        Constants.ItemCardTransitionClassName,
        Constants.ItemCardSmTransitionClassName,
        item.className,
        className,
      )}
    >
      <div data-transition="fade fade-out slide-up" className="flex items-center justify-between">
        <h3 className="text-base/6 font-semibold md:text-2xl/8">{item.title}</h3>

        <div className="flex gap-x-2">
          {item.tags.map((tag) => (
            <CaseItemCardTag key={tag} tag={tag} />
          ))}
        </div>
      </div>

      <div data-transition="fade fade-out slide-up" className="mt-4 flex flex-wrap gap-x-4 max-md:hidden">
        {item.tools.map((tool) => (
          <CaseItemCardToolLabel key={tool} tool={tool} />
        ))}
      </div>

      <div
        data-transition="slide-up"
        dir={item.imagePosition === 'left' ? 'rtl' : 'ltr'}
        className="py-6 md:-mx-8 md:overflow-hidden md:pt-24.5 md:pb-10"
      >
        <div
          data-transition="shrink-image"
          className={clsx(
            'px-2 md:px-12',
            item.imagePosition === 'left' ? 'md:origin-top-right' : 'md:origin-top-left',
          )}
        >
          <SharedUi.Image
            srcName={item.imageSrcName}
            className="md:outline-shadow-lg md:shadow-ubc-blue-700/15 rounded-xl md:size-full md:rounded-3xl"
          />
        </div>
      </div>

      <div data-transition="fade fade-in slide-up" className="md:flex md:h-58 md:flex-col md:justify-between">
        <p className="text-xs/4.5 max-md:mb-4 md:text-xl/7 md:text-white/90">{item.description}</p>
        <SharedUi.Link
          to={item.href}
          target={item.title}
          className={clsx(
            'w-max hover:underline md:text-xl md:text-white/90',
            item.href === '#' ? 'pointer-events-none' : 'underline',
          )}
        >
          {item.website}
        </SharedUi.Link>
      </div>
    </div>
  )
}

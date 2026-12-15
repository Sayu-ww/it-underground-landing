import { SharedUi } from '@shared'
import clsx from 'clsx'
import { Fragment } from 'react'
import type { To } from 'react-router'

export const ActivityAreaCardGrid = () => (
  <div className="md:auto-rows-68 grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
    {ActivityAreaList.map((item) => (
      <div
        key={item.id}
        className={clsx(
          'rounded-2.5xl md:rounded-5xl group flex flex-col justify-between p-4 max-md:h-47 last:max-md:h-42 md:px-6 md:py-8',
          'bg-linear-124 transition-colors duration-300',
          item.transitionClassName,
        )}
      >
        <div className="space-y-2 md:space-y-4">
          <h3 className="text-ubc-blue-500 text-base/6 font-semibold group-last:text-white md:text-2xl">
            {item.title.map((line) => (
              <Fragment key={line}>
                <span>{line}</span>
                <br className="last:hidden" />
              </Fragment>
            ))}
          </h3>

          {item.description && (
            <p className="text-ubc-blue-700/80 text-sm/5 md:text-base/6">{item.description}</p>
          )}
        </div>

        <SharedUi.Link
          to="mailto:hello@ubc.one"
          variant="color:none"
          className="bg-glaucous-400 hover:bg-ubc-blue-500 font-raleway self-start rounded-full px-4 py-1 font-semibold text-white group-last:hidden max-md:rounded-2xl max-md:text-sm/6 md:px-6 md:py-2"
        >
          Обсудить проект
        </SharedUi.Link>

        <SharedUi.Link
          to="mailto:hello@ubc.one"
          variant="color:none"
          className="text-glaucous-400 bg-glaucous-50 self-start rounded-full px-4 py-1 text-center group-not-last:hidden hover:bg-white hover:text-black max-md:rounded-2xl max-md:px-6! max-md:text-sm/6 md:w-58 md:self-end md:px-6 md:py-2 font-semibold"
        >
          Подробнее
        </SharedUi.Link>
      </div>
    ))}
  </div>
)

type ActivityAreaItem = {
  id: number
  title: string[]
  description?: string
  transitionClassName: string
  linkTo: To
}

const ActivityAreaList: ActivityAreaItem[] = [
  {
    id: 1,
    title: ['Дизайн'],
    description: 'Разработка дизайн-макетов для проекта с проработкой сценариев использования интерфейса.',
    transitionClassName: 'from-white via-white to-white hover:to-teal-blue-400',
    linkTo: '#',
  },
  {
    id: 2,
    title: ['Разработка'],
    description: 'Разработка веб-приложений, мобильных и десктопных приложений.',
    transitionClassName: 'from-white via-white to-white hover:to-ubc-blue-400',
    linkTo: '#',
  },
  {
    id: 3,
    title: ['ИИ-решения'],
    description: 'Обучение нейронных сетей и разработка проектов на основе искусственного интеллекта.',
    transitionClassName: 'from-white via-white to-white hover:to-glaucous-400',
    linkTo: '#',
  },
  {
    id: 4,
    title: ['Web3-разработка и аудит смарт-контрактов'],
    transitionClassName: 'from-glaucous-400 via-glaucous-400 to-glaucous-400 hover:to-glaucous-300',
    linkTo: '#',
  },
]

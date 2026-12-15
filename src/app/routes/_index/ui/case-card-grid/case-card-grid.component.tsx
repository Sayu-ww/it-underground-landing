import { CaseTypes, CaseUi } from '@units/case'
import clsx from 'clsx'
import { Fragment } from 'react/jsx-runtime'

export const CaseCardGrid = () => {
  return (
    <div className="flex gap-6 max-md:flex-col md:flex-wrap">
      {CaseList.map((item) => (
        <Fragment key={item.id}>
          <CaseUi.Card
            item={item}
            className={clsx(
              'md:transition-gradient z-10 md:duration-500',
              item.cardSize === 'lg' && 'md:min-w-1/4 md:flex-1',
              item.cardSize === 'sm' && 'md:flex-w-143',
            )}
          />
          <div className="bg-image-case-card-mock relative right-30 hidden h-100 w-120 rotate-160 self-center last:block" />
        </Fragment>
      ))}
    </div>
  )
}

const CaseList: CaseTypes.ItemCard[] = [
  {
    id: 4,
    cardSize: 'lg',
    title: 'GettBot',
    description:
      'Веб-приложение GettBot - это платформа для автоматизированной торговли криптовалютой, которая предлагает готовые торговые стратегии, не требующие настройки и подходящие как для новичков, так и для опытных трейдеров.',
    imageSrcName: 'case-gettbot',
    tags: ['коммерческий'],
    tools: ['React JS', 'Typescript', 'C#', 'ElectronJS', 'PostgreSQL', 'Figma'],
    website: '[gettbot.io]',
    href: 'https://gettbot.io',
    className: 'md:bg-gradient-card-lg md:hover:gradient-ubc-blue-400',
  },
  {
    id: 2,
    cardSize: 'sm',
    title: 'ALITA AI Protocol',
    description:
      'Веб-приложение Alita - это многофункциональная платформа Web3 на базе Solana Agent Kit, которая позволяет создавать децентрализованные финансы (DeFi) с использованием искусственного интеллекта и автоматизировать их управление и работу.',
    imageSrcName: 'case-alita',
    imagePosition: 'right',
    tags: ['коммерческий'],
    tools: ['React JS', 'Typescript', 'Nest JS', 'Solana Agent Kit', 'Figma'],
    website: '[Web-app]',
    href: '#',
    className: 'md:bg-gradient-card-sm md:hover:gradient-ubc-blue-400',
  },
  {
    id: 3,
    cardSize: 'sm',
    title: 'AVA',
    description:
      'Приложение AVA - это автономная система видеонаблюдения на базе ИИ, которая может работать без подключения к интернету. Благодаря оптимизированным нейронным сетям, работающим на процессорах CPU, AVA обеспечивает высокую производительность без необходимости в дорогих GPU-серверах.',
    imageSrcName: 'case-ava',
    imagePosition: 'left',
    tags: ['партнерский'],
    tools: ['Electron JS', 'Typescript', 'C#', 'C', 'Python', 'Figma'],
    website: '[ava-security.services]',
    href: 'https://ava-security.services',
    className: 'md:bg-gradient-card-sm md:hover:gradient-glaucous-400',
  },
]

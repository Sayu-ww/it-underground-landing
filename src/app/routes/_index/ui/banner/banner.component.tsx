import { SharedUi, type SharedTypes } from '@shared'
import clsx from 'clsx'

export const Banner = (props: SharedTypes.Ui.PropsWithClassName) => {
  const { className } = props

  return (
    <SharedUi.Paper className={clsx('bg-image-banner bg-cover bg-center max-md:rounded-none', className)}>
      <header className="flex items-center justify-between px-10 py-5 max-md:hidden">
        <div className="flex gap-x-10">
          {/*{NavLinkList.map((item) => (*/}
          {/*  <SharedUi.Link key={item.label} to={item.to} variant="color:primary">*/}
          {/*    {item.label}*/}
          {/*  </SharedUi.Link>*/}
          {/*))}*/}
        </div>

        <SharedUi.Link
          to="mailto:hello@ubc.one"
          variant="color:outline"
          className="text-ubc-blue-500 rounded-full px-4 py-1 text-xl md:px-6 md:py-2"
        >
          Обсудить проект
        </SharedUi.Link>
      </header>

      <SharedUi.Divider className="max-md:hidden" />

      <div className="text-ubc-blue-500 space-y-12 px-5 max-md:h-165 max-md:pt-14 md:space-y-61 md:px-10 md:py-10">
        <div className="space-y-2 md:space-y-6">
          <h1 className="text-3.25xl md:text-6.25xl font-bold">ИТ-Подполье</h1>
          <p className="md:text-4.5xl/14 font-semibold">проектный офис разработки ПО</p>
        </div>

        <div className="space-y-3 text-base/5 md:w-152 md:space-y-5 md:text-xl/6">
          {GoalList.map((goal) => (
            <p key={goal}>{goal}</p>
          ))}
        </div>
      </div>
    </SharedUi.Paper>
  )
}

// const NavLinkList: SharedTypes.Ui.NavLinkItem[] = [{ to: '#', label: 'Кейсы' }]

const GoalList = [
  'Превращаем проекты в продукты.',
  'Организуем логичный и эффективный процесс разработки мобильных и веб-приложений.',
  'Создаем удобные решения и приносим новую ценность.',
]

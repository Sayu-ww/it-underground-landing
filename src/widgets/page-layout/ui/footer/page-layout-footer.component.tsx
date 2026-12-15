import { SharedUi, type SharedTypes } from '@shared'
import { Link } from 'react-router'

export const PageLayoutFooter = () => {
  return (
    <footer className="rounded-t-2.5xl md:rounded-t-5xl bg-ubc-blue-500 space-y-12 px-6 py-10 pb-20 text-white md:px-24 md:py-16 md:text-xl z-10">
      <div className="flex max-md:flex-col max-md:gap-y-12 md:items-start md:justify-between">
        <div className="space-y-6 md:w-100">
          <SharedUi.Image srcName="brand-name" className="h-8 md:h-12" />

          <p className="opacity-80 md:w-62.5">Напишите нам о проекте или сотрудничестве</p>
          <Link to="mailto:hello@ubc.one" target='_blank' rel='noopener noreferrer'>
            <SharedUi.Button
              variant="color:secondary size:sm"
              className="flex-center flex w-full gap-x-2.5 md:w-58"
            >
              Написать нам
              <SharedUi.Icon name="mail" className="size-6" />
            </SharedUi.Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 md:w-179.5 md:grid-cols-2 md:gap-6">
          {NavLinkBlockList.map((blockItem) => (
            <div key={blockItem.title} className="space-y-6">
              <h4 className="text-xl/6 opacity-80 md:text-2xl">{blockItem.title}</h4>

              <ul className="space-y-4">
                {blockItem.list.map((linkItem) => (
                  <li key={linkItem.label}>
                    <SharedUi.Link to={linkItem.to} target='_blank' rel='noopener noreferrer' variant="color:secondary" className='hover:text-white'>
                      {linkItem.label}
                    </SharedUi.Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <SharedUi.Divider />

      <div className="flex max-md:flex-col max-md:gap-y-12 md:items-start md:justify-between">
        <p className="max-md:text-base/7 md:w-143">
          &quot;ИТ-Подполье&quot; - проектный офис по разработке программного обеспечения. Предпринимательская
          деятельность проектного офиса осуществляется в соответствии с законодательством Российской
          Федерации.
          <br />
          ИП Семенов Даниил Станиславович.
          <br /> ОГРНИП 325470400030070. ИНН 590319643173.
        </p>

        <ul className="space-y-4 md:w-87">
          {LocationList.map((item) => (
            <li key={item} className="flex items-center gap-x-2">
              <SharedUi.Icon name="geo-pointer" className="size-6" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex opacity-80 max-md:flex-col max-md:gap-y-8 md:justify-between">
        <p className="max-md:order-last">@ ИТ-ПОДПОЛЬЕ. Все права защищены 2025.</p>

        <SharedUi.Link to="/privacy-policy" variant="color:secondary" className='hover:text-white'>
          Политика конфиденциальности
        </SharedUi.Link>
      </div>
    </footer>
  )
}

type NavLinkBlockItem = {
  title: string
  list: SharedTypes.Ui.NavLinkItem[]
}

const NavLinkBlockList: NavLinkBlockItem[] = [
  {
    title: 'Решения',
    list: [
      { to: 'https://github.com/UBC-software-development', label: 'UBC Software Development' },
      { to: 'https://www.npmjs.com/package/@ubc.one/cli', label: 'UBC React CLI' },
    ],
  },
  {
    title: 'Мы в сети',
    list: [
      { to: 'https://t.me/it_underground_rf', label: 'Telegram' },
      { to: 'https://vk.com/it_underground_rf?from=groups', label: 'ВКонтакте' },
    ],
  },
]

const LocationList = ['Санкт-Петербург', 'Москва']

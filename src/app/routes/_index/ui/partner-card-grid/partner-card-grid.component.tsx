import { SharedUi } from '@shared'

export const PartnerCardGrid = () => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
    {PartnerList.map((item) => (
      <SharedUi.Link
        to={item.href}
        target="_blank"
        rel="noopener noreferrer"
        key={item.id}
        className="rounded-2.5xl group group bg-white md:rounded-3xl"
      >
        <SharedUi.Image
          srcName={item.imageSrcName}
          className="h-40 w-full border-b border-gray-200 md:h-60"
        />

        <div className="space-y-4 p-4 pb-6 md:space-y-10 md:p-6 md:pb-10">
          <div className="space-y-2 md:space-y-4">
            <span className="text-ubc-blue-500 group-hover:decoration-ubc-blue-500 text-base/5.5 font-semibold underline decoration-transparent underline-offset-4 transition-colors duration-200 md:text-lg">
              {item.name}
            </span>
            <p className="text-ubc-blue-700/80 text-sm md:h-12 md:text-base/6">{item.description}</p>
          </div>

          <p className="flex items-center gap-x-1 md:gap-x-2">
            <SharedUi.Icon name="geo-pointer" className="text-ubc-blue-500 size-6" />
            <span className="text-ubc-blue-700/80 text-sm md:text-base/6">{item.location}</span>
          </p>
        </div>
      </SharedUi.Link>
    ))}
  </div>
)

type PartnerItem = {
  id: number
  imageSrcName: SharedUi.ImageSourceName
  name: string
  href: string
  description: string
  location: string
}

const PartnerList: PartnerItem[] = [
  {
    id: 5,
    href: 'https://gettbot.io/',
    imageSrcName: 'partner-gettbot',
    name: 'Gettbot',
    description: 'Готовые торговые стратегии на криптовалютных биржах',
    location: 'Сейшельские острова',
  },
  {
    id: 6,
    imageSrcName: 'partner-ubc',
    name: 'UBC.ONE',
    href: 'https://ubc.one/',
    description: 'Международный проектный офис',
    location: 'Казахстан',
  },
  {
    id: 7,
    imageSrcName: 'partner-twirion',
    name: 'Twirion',
    href: 'https://www.twirion.com/',
    description: 'Маркетинговое продвижение и аналитика продуктовых решений',
    location: 'Санкт-Петербург',
  },
  {
    id: 4,
    imageSrcName: 'partner-file-market',
    name: 'FileMarket',
    href: 'https://filemarket.xyz/',
    description: 'Файлообменная платформа P2P для торговли цифровыми товарами в web3',
    location: 'Гонконг',
  },
]

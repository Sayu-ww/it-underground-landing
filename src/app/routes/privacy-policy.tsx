import { SharedUi, type SharedTypes } from '@shared'
import clsx from 'clsx'

export default function PrivacyPolicyPage() {
  return (
    <div className="text-ubc-blue-500/80 space-y-10 px-4 py-10 text-sm md:space-y-8 md:px-18 md:pt-6 md:pb-20 md:text-xl">
      <header className="rounded-5xl mb-10 flex items-center justify-between bg-white px-10 py-5 max-md:hidden">
        <div className="flex gap-x-10">
          {NavLinkList.map((item) => (
            <SharedUi.Link
              key={item.label}
              to={item.to}
              variant="color:primary"
              className="text-ubc-blue-500 !font-normal"
            >
              {item.label}
            </SharedUi.Link>
          ))}
        </div>

        <SharedUi.Link
          to="mailto:hello@ubc.one"
          variant="color:outline"
          className="text-ubc-blue-500 rounded-full px-4 py-1 text-xl md:px-6 md:py-2"
        >
          Обсудить проект
        </SharedUi.Link>
      </header>

      <div className={SectionClassName}>
        <h1 className={clsx(TitleClassName, MarginMdClassName)}>Политика конфиденциальности</h1>
        <p className={MarginMdClassName}>
          Сайт: <a href="https://ит-подполье.рф">https://ит-подполье.рф</a>
        </p>
        <p className={MarginLgClassName}>Дата вступления в силу: 20.05.2025</p>

        <p className={MarginMdClassName}>
          Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных данных
          пользователей сайта <a href="https://ит-подполье.рф">https://ит-подполье.рф</a> (далее — «Сайт») в
          соответствии с требованиями Федерального закона РФ от 27.07.2006 № 152-ФЗ «О персональных данных».
        </p>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>1. Общие положения</h2>

        <p className={MarginLgClassName}>
          1.1. Используя Сайт, пользователь подтверждает своё согласие с настоящей Политикой
          конфиденциальности.
        </p>

        <p>
          1.2. Политика применяется ко всем персональным данным, которые могут быть получены от пользователя
          при использовании Сайта.
        </p>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>
          2. Персональные данные, собираемые на Сайте
        </h2>

        <p className={MarginMdClassName}>
          2.1. При отправке формы обратной связи на Сайте пользователь добровольно предоставляет следующие
          данные:
        </p>
        <ul className={clsx(UlClassName, MarginLgClassName)}>
          <li>Адрес электронной почты (e-mail);</li>
          <li>Сообщение, содержащее текст обращения или вопроса.</li>
        </ul>

        <p className={MarginMdClassName}>
          2.2. При посещении Сайта автоматически собираются обезличенные данные с помощью Яндекс.Метрики:
        </p>
        <ul className={clsx(UlClassName, MarginLgClassName)}>
          <li>IP-адрес;</li>
          <li>Тип устройства и браузера;</li>
          <li>Посещённые страницы;</li>
          <li>Длительность сессии и иные обезличенные параметры.</li>
        </ul>

        <p>
          2.3. На Сайте используются cookies для хранения пользовательских предпочтений и анализа
          посещаемости.
        </p>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>3. Цели обработки персональных данных</h2>

        <p className={MarginMdClassName}>
          Персональные данные собираются и обрабатываются в следующих целях:
        </p>
        <ul className={UlClassName}>
          <li>Обработка обращений пользователей, направленных через форму обратной связи;</li>
          <li>Улучшение работы Сайта и пользовательского опыта;</li>
          <li>Статистический анализ с помощью Яндекс.Метрики;</li>
          <li>Обеспечение функционирования Сайта;</li>
        </ul>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>4. Условия обработки и хранения данных</h2>

        <p className={MarginLgClassName}>
          4.1. Обработка персональных данных осуществляется на законной и справедливой основе, строго в рамках
          целей, указанных в разделе 3.
        </p>

        <p className={MarginLgClassName}>
          4.2. Данные, полученные через форму обратной связи, передаются на электронную почту администратора
          сайта и не сохраняются на сервере.
        </p>

        <p className={MarginLgClassName}>
          4.3. Срок хранения данных ограничен временем, необходимым для ответа на обращение пользователя.
        </p>

        <p>4.4. Обезличенные данные Яндекс.Метрики хранятся в соответствии с политикой Яндекса.</p>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>5. Передача персональных данных</h2>

        <p className={MarginLgClassName}>
          5.1. Персональные данные <span className="font-semibold">не передаются третьим лицам</span> и не
          используются для маркетинговых или рекламных рассылок.
        </p>

        <p>
          5.2. Данные могут быть предоставлены государственным органам только в случаях, предусмотренных
          законодательством РФ.
        </p>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>6. Права пользователя</h2>

        <p className={MarginMdClassName}>Пользователь имеет право:</p>
        <ul className={UlClassName}>
          <li>Узнавать, какие его данные обрабатываются;</li>
          <li>Требовать уточнения или удаления своих данных;</li>
          <li>Отозвать своё согласие на обработку данных, направив запрос на электронную почту.</li>
        </ul>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>7. Защита персональных данных</h2>

        <p>
          7.1. Администрация Сайта принимает организационные и технические меры по защите персональных данных
          от неправомерного доступа и утраты.
        </p>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>8. Использование cookies</h2>

        <p className={MarginLgClassName}>
          8.1. Cookies используются для сохранения настроек пользователя и анализа поведения на Сайте.
        </p>

        <p>
          8.2. Пользователь может отключить cookies в настройках браузера, что может ограничить
          функциональность Сайта.
        </p>
      </div>

      <div className={SectionClassName}>
        <h2 className={clsx(TitleClassName, MarginLgClassName)}>9. Обратная связь</h2>

        <p className={MarginMdClassName}>
          Для реализации прав и по всем вопросам, связанным с обработкой персональных данных, пользователь
          может обратиться по адресу:
        </p>
        <p className={MarginMdClassName}>
          Email: <SharedUi.Link to="mailto:office@ubc.one">office@ubc.one</SharedUi.Link>{' '}
        </p>
        <p>
          Сайт: <a href="https://ит-подполье.рф">https://ит-подполье.рф</a>
        </p>
      </div>
    </div>
  )
}

const SectionClassName =
  'md:rounded-5xl pl-2 md:bg-white md:px-8 md:py-10 [&_a]:underline [&_a]:underline-offset-2'
const TitleClassName = 'md:text-3.25xl text-ubc-blue-500 font-raleway text-xl/6 font-medium'
const MarginMdClassName = 'mb-3 md:mb-4'
const MarginLgClassName = 'mb-5 md:mb-8'
const UlClassName = 'list-disc space-y-2 pl-5 md:pl-8'

const NavLinkList: SharedTypes.Ui.NavLinkItem[] = [
  { to: '/', label: 'Главная страница' },
  // { to: '#', label: 'Кейсы' },
]

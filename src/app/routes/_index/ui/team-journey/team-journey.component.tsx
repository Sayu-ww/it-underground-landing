import { SharedUi } from '@shared'

export const TeamJourney = () => (
  <>
    <SharedUi.Image srcName="team-journey" className="w-full max-md:hidden" />

    <ul className="space-y-5 text-base/6 md:hidden">
      {TeamJourneyStepList.map((item) => (
        <li key={item.title} className="flex items-start gap-x-2">
          <SharedUi.Image srcName="li-marker-flag" className="flex-size-6" />

          <div className="space-y-2">
            <h3 className="text-ubc-blue-500 font-semibold">{item.title}</h3>
            <p className="text-ubc-blue-700/80">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  </>
)

type TeamJourneyStepItem = {
  title: string
  description: string
}

const TeamJourneyStepList: TeamJourneyStepItem[] = [
  {
    title: 'Q4 2019',
    description: 'Создание проектного офиса',
  },
  {
    title: 'Q1 2020',
    description: 'Первый внутренний проект - 27words',
  },
  {
    title: 'Q4 2020',
    description: 'Появление подразделения UX/UI решений',
  },
  {
    title: 'Q2 2024',
    description: 'Формирование офиса как команды для развития коммерческих проектов в сфере IT',
  },
  {
    title: 'Q3 2024',
    description: 'Начало работы с ИИ-проектами',
  },
]

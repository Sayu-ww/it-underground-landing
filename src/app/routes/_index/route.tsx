import { SharedUi } from '@shared'
import { ActivityAreaCardGrid, Banner, CaseCardGrid, CaseWorldMap, PartnerCardGrid, TeamJourney } from './ui'

export default function IndexPage() {
  return (
    <>
      <SharedUi.PageSection className="md:bg-image-banner-print bg-white md:px-18 md:pt-6 md:pb-20">
        <Banner className="max-md:min-h-dvh" />
      </SharedUi.PageSection>

      <SharedUi.PageSection variant="p:lg">
        <SharedUi.PageSectionTitle variant="p:sm" className="max-md:mt-3">
          Мы хороши в этих вещах
        </SharedUi.PageSectionTitle>
        <ActivityAreaCardGrid />
      </SharedUi.PageSection>

      <SharedUi.PageSection variant="p:lg" id='favorite-dev'>
        <SharedUi.PageSectionTitle variant="p:md" >
          <h2>Некоторые из наших любимых разработок</h2>
          <p>Мы любим каждый проект как свое чадо</p>
        </SharedUi.PageSectionTitle>

        <CaseCardGrid />

        <div className="text-center">
          <SharedUi.Link to="#" className="text-ubc-blue-500/80 mx-auto text-xl/6.5 underline hidden">
            Показать больше
          </SharedUi.Link>
        </div>
      </SharedUi.PageSection>

      <SharedUi.PageSection variant="p:lg">
        <SharedUi.PageSectionTitle variant="p:lg">Путь нашей команды</SharedUi.PageSectionTitle>
        <TeamJourney />
      </SharedUi.PageSection>

      <SharedUi.PageSection variant="p:lg" className="md:pb-0">
        <SharedUi.PageSectionTitle variant="p:lg">Наши проекты по всему миру</SharedUi.PageSectionTitle>
        <CaseWorldMap />
      </SharedUi.PageSection>

      <SharedUi.PageSection variant="p:lg">
        <SharedUi.PageSectionTitle variant="p:md">Наши друзья</SharedUi.PageSectionTitle>
        <PartnerCardGrid />
      </SharedUi.PageSection>
    </>
  )
}

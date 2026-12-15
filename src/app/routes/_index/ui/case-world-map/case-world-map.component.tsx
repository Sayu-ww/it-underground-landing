import { SharedUi } from '@shared'

export const CaseWorldMap = () => (
  <>
    <SharedUi.Image srcName="case-world-map" className="w-full max-md:hidden" />

    <div dir="rtl" className="rounded-5xl scroll-hidden h-145 w-[calc(100vw-2rem)] overflow-auto md:hidden">
      <div className="aspect-video h-145">
        <SharedUi.Image srcName="case-world-map" className="h-full" />
      </div>
    </div>
  </>
)

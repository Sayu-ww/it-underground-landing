import { SharedUi } from '@shared'
import clsx from 'clsx'
import { useEffect } from 'react'

export default function NotFoundPage() {

  useEffect(() => {
    document.body.style.backgroundColor = 'var(--color-white)'

    return () => {
    document.body.style.backgroundColor = 'var(--color-glaucous-75)'
    }
  }, [])

  return (
    <SharedUi.PageSection className="flex flex-col items-center justify-center pt-12 text-center md:px-18 md:pb-20">
      <SharedUi.Paper
        className={clsx(
          'md:bg-image-banner-not-found flex size-full h-167 flex-col items-center gap-12.75 bg-cover bg-center max-md:rounded-none md:justify-between md:pb-12',
        )}
      >
        <div className="flex flex-col gap-12 md:h-full">
          <div className="flex w-full flex-1 flex-col items-center justify-center gap-12 md:gap-16">
            <h1 className="md:text-3.25xl text-ubc-blue-500 text-xl font-semibold">Страница не найдена</h1>
            <SharedUi.Icon name="not-found" className="h-20 w-42 md:h-40 md:w-84" />
          </div>

          <SharedUi.Link to="/" className="no-underline">
            <SharedUi.Button variant="color:primary size:sm">На главную</SharedUi.Button>
          </SharedUi.Link>
        </div>

        <div className="relative md:hidden">
          <SharedUi.Icon name="rhino-on-rocks" className="absolute top-24 w-80" />
          <SharedUi.Icon name="rocks" className="relative top-64 w-80" />
        </div>
      </SharedUi.Paper>
    </SharedUi.PageSection>
  )
}

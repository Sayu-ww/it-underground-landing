import { Footer, MobileNavbar } from './ui'

export const PageLayout = (props: React.PropsWithChildren) => {
  const { children } = props

  return (
    <div className="grid-rows-page-layout grid min-h-screen">
      {children}
      <MobileNavbar />
      <Footer />
    </div>
  )
}

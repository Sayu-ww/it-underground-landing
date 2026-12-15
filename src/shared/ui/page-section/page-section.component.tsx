import { Utils } from '@shared/lib'
import type { Ui } from '@shared/types'
import clsx from 'clsx'

const PaddingClassNames = {
  lg: 'md:px-24 md:py-20 px-4 py-7',
  md: 'md:px-18 md:py-20 px-4 py-5',
  none: '',
} as const

type Padding = keyof typeof PaddingClassNames

type Variant = Ui.UiVariant<[['p', Padding]]>
type SplittedVariant = [Padding]

type Props = React.ComponentProps<'section'> & {
  variant?: Variant
}

export const PageSection = (props: Props) => {
  const { variant = 'p:none', className, ...restProps } = props

  const [padding = 'none'] = Utils.splitVariant(variant) as SplittedVariant

  return (
    <section
      className={clsx('flex flex-col gap-y-6 md:gap-y-10', PaddingClassNames[padding], className)}
      {...restProps}
    />
  )
}

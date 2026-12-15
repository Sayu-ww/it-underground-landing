import { Utils } from '@shared/lib'
import type { Ui } from '@shared/types'
import clsx from 'clsx'

const TitleDefaultClassName = 'md:text-3.25xl text-xl text-ubc-blue-500 font-semibold'

type OnlyTitleProps = Omit<React.ComponentProps<'h2'>, 'children'> & {
  children?: React.ReactNode
}

const PageSectionOnlyTitle = (props: OnlyTitleProps) => {
  const { className, ...restProps } = props

  return <h2 className={clsx(TitleDefaultClassName, className)} {...restProps} />
}

type TitleWithSubtitleProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  children?: [
    React.ReactElement<React.JSX.IntrinsicElements['h2']>,
    React.ReactElement<React.JSX.IntrinsicElements['p']>,
  ]
}

const PageSectionTitleWithSubtitle = (props: TitleWithSubtitleProps) => {
  const { className, children = [], ...restProps } = props

  const [title, subtitle] = children

  const { className: titleClassName, children: titleChildren } = title?.props ?? {}
  const { className: subtitleClassName, children: subtitleChildren } = subtitle?.props ?? {}

  return (
    <>
      <div className={clsx('space-y-4 px-6 max-md:hidden', className)} {...restProps}>
        <h2 className={clsx(TitleDefaultClassName, titleClassName)}>{titleChildren}</h2>
        <p className={clsx('text-ubc-blue-500/80 text-xl', subtitleClassName)}>{subtitleChildren}</p>
      </div>

      <h2
        id={titleChildren === 'Некоторые из наших любимых разработок' ? 'favorite-dev' : undefined}
        className={clsx(TitleDefaultClassName, 'md:hidden', className, titleClassName)}
      >
        {titleChildren}
      </h2>
    </>
  )
}

const PaddingClassNames = {
  sm: 'md:px-6 px-2',
  md: 'md:px-8 px-2',
  lg: 'md:px-14 px-2',
  none: '',
} as const

type Padding = keyof typeof PaddingClassNames

type Variant = Ui.UiVariant<[['p', Padding]]>
type SplittedVariant = [Padding]

type Props = (OnlyTitleProps | TitleWithSubtitleProps) & {
  variant?: Variant
}

export const PageSectionTitle = (props: Props) => {
  const { variant = 'p:none', className, ...restProps } = props

  const [padding = 'none'] = Utils.splitVariant(variant) as SplittedVariant

  const variantClassName = clsx(PaddingClassNames[padding], className)

  return 'children' in restProps && Array.isArray(restProps.children) ? (
    <PageSectionTitleWithSubtitle className={variantClassName} {...(restProps as TitleWithSubtitleProps)} />
  ) : (
    <PageSectionOnlyTitle className={variantClassName} {...(restProps as OnlyTitleProps)} />
  )
}

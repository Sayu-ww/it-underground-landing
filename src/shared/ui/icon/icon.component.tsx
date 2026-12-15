import { Suspense, lazy } from 'react'

const Icons = {
  mail: lazy(() => import('@assets/icons/mail.svg?react')),
  'geo-pointer': lazy(() => import('@assets/icons/geo-pointer.svg?react')),
  tag: lazy(() => import('@assets/icons/tag.svg?react')),
  case: lazy(() => import('@assets/icons/case.svg?react')),
  'high-buildings': lazy(() => import('@assets/icons/high-buildings.svg?react')),
  'code-audit': lazy(() => import('@assets/icons/code-audit.svg?react')),
  'not-found': lazy(() => import('@assets/icons/not-found.svg?react')),
  'rhino-on-rocks': lazy(() => import('@assets/icons/rhino-on-rocks.svg?react')),
  'rocks': lazy(() => import('@assets/icons/rocks.svg?react')),
} as const

export type IconName = keyof typeof Icons

type IconProps = React.SVGAttributes<SVGElement> & {
  name: IconName
}

export function Icon(props: IconProps) {
  const { name, ...restProps } = props

  const Icon = Icons[name] as React.FC<React.SVGProps<SVGSVGElement>>

  return Icon ? (
    <Suspense fallback={null}>
      <Icon role="img" {...restProps} />
    </Suspense>
  ) : null
}

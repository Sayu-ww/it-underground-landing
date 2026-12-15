import clsx from 'clsx'

const Sources = {
  'brand-name': '/assets/icons/brand-name.svg',

  'case-sip-signal': '/assets/images/cases/sip-signal.webp',
  'case-krait': '/assets/images/cases/krait.webp',
  'case-alita': '/assets/images/cases/alita.webp',
  'case-ava': '/assets/images/cases/ava.webp',
  'case-gettbot': '/assets/images/cases/gettbot.webp',

  'team-journey': '/assets/images/team-journey.svg',

  'case-world-map': '/assets/images/case-world-map.svg',

  'partner-krait': '/assets/images/partners/krait.svg',
  'partner-gettbot': '/assets/images/partners/gettbot.svg',
  'partner-ubc': '/assets/images/partners/ubc.svg',
  'partner-twirion': '/assets/images/partners/twirion.svg',
  'partner-file-market': '/assets/images/partners/file-market.svg',

  'li-marker-flag': '/assets/icons/li-marker-flag.svg',

  none: undefined,
} as const

export type SourceName = keyof typeof Sources

type Props = React.ComponentPropsWithRef<'img'> & {
  srcName?: SourceName
}

export const Image = (props: Props) => {
  const { srcName = 'none', src, alt, className, ...restProps } = props

  return (
    <img
      src={src ?? Sources[srcName]}
      alt={alt ?? srcName}
      className={clsx('object-cover object-center', className)}
      {...restProps}
    />
  )
}

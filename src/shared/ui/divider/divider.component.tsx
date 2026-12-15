import clsx from 'clsx'

type Props = React.ComponentProps<'hr'> & {
  className?: string
}

export const Divider = (props: Props) => {
  const { className, ...restProps } = props

  return <hr className={clsx('border-teal-blue-100 border-t', className)} {...restProps} />
}

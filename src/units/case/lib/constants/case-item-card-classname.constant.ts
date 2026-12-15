import clsx from 'clsx'

export const CaseItemCardBaseClassName =
  'rounded-2.5xl md:rounded-5xl text-ubc-blue-500 bg-white p-4 md:h-170 md:p-8'

export const CaseItemCardTransitionClassName = clsx(
  'group md:[transform:translateZ(0)] md:overflow-hidden',
  'md:*:duration-500 md:*:data-transition:transition-[translate,opacity] md:*:data-transition:will-change-[translate,opacity]',
  'md:*:data-[transition~="fade-out"]:group-hover:opacity-0',
  'md:*:data-[transition~="fade-in"]:opacity-0 md:*:data-[transition~="fade-in"]:group-hover:opacity-100',
  'md:*:data-[transition~="slide-up"]:group-hover:-translate-y-39.5',
)

export const CaseItemCardSmTransitionClassName = clsx(
  'md:**:data-[transition~="shrink-image"]:transition-[scale] md:**:data-[transition~="shrink-image"]:duration-500',
  'md:**:data-[transition~="shrink-image"]:h-86 md:**:data-[transition~="shrink-image"]:w-182.5',
  'md:**:data-[transition~="shrink-image"]:group-hover:scale-[0.866]',
  'md:**:data-[transition~="shrink-image"]:will-change-[scale]',
)

export function Logo() {
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet="/brand/kyzen-logo-reversed.svg" />
      <img src="/brand/kyzen-logo.svg" alt="Kyzen Labs" width={808} height={137} />
    </picture>
  )
}

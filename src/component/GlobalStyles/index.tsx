import './GlobalStyles.scss'

type Props = {
  children: React.ReactNode
}

function GlobalStyles({ children }: Props) {
  return <>{children}</>
}

export default GlobalStyles
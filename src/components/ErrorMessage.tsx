type ErrorMessageProps = {
    children: React.ReactNode
}

export const ErrorMessage = ({children}: ErrorMessageProps) => {
  return (
    <div className="bg-red-100 py-2 px-3 text-red-500 text-sm font-bold text-center">{children}</div>
  )
}

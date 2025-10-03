const NoActiveSession = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <p className="text-red-500 text-lg font-medium">
          Opss!, nenhuma sessão
        </p>
        <p className="text-red-500 text-lg font-medium">
          feita atualmente.
        </p>
      </div>
    </div>
  )
}

export default NoActiveSession

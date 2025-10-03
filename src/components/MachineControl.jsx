import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Clock, AlertTriangle } from 'lucide-react'

const MachineControl = ({ user, session, onEndSession }) => {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [operationTime, setOperationTime] = useState(0)
  const [machineStatus, setMachineStatus] = useState('EM FUNCIONAMENTO')
  const [showAlert, setShowAlert] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      if (session && session.inicio) {
        const elapsed = Math.floor((new Date() - session.inicio) / 1000)
        setOperationTime(elapsed)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [session])

  useEffect(() => {
    // Simular alerta de manutenção após 5 minutos
    const alertTimer = setTimeout(() => {
      setShowAlert(true)
    }, 300000) // 5 minutos

    return () => clearTimeout(alertTimer)
  }, [])

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleEndSession = () => {
    onEndSession()
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      {/* Header com saudação */}
      <div className="mb-8 text-center">
        <p className="text-cyan-400 text-lg">
          Bem vindo, {user.nome}
        </p>
      </div>

      {/* Card principal de controle */}
      <Card className="w-full max-w-sm bg-gray-800 border-gray-700">
        <CardContent className="p-6 space-y-6">
          {/* Status da máquina */}
          <div className="bg-green-500 rounded-lg p-4 flex items-center space-x-3">
            <Clock className="w-6 h-6 text-white" />
            <div>
              <div className="text-white font-bold text-lg">
                STATUS: {machineStatus}
              </div>
            </div>
          </div>

          {/* Tempo de operação */}
          <div className="text-center">
            <p className="text-gray-300 text-sm mb-2">Tempo de Operação:</p>
            <p className="text-white text-2xl font-mono font-bold">
              {formatTime(operationTime)}
            </p>
          </div>

          {/* Alerta de manutenção */}
          {showAlert && (
            <div className="bg-red-600 rounded-lg p-3 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-white" />
              <div>
                <p className="text-white text-sm font-semibold">ALERTA:</p>
                <p className="text-white text-xs">Manutenção preventiva recomendada</p>
              </div>
            </div>
          )}

          {/* Botão de encerrar sessão */}
          <Button
            onClick={handleEndSession}
            className="w-full bg-cyan-400 text-black hover:bg-cyan-300 h-12 rounded-lg font-semibold"
          >
            ENCERRAR SESSÃO
          </Button>
        </CardContent>
      </Card>

      {/* Informações adicionais */}
      <div className="mt-6 text-center text-gray-400 text-sm">
        <p>Sessão iniciada às {session?.inicio?.toLocaleTimeString('pt-BR')}</p>
        <p>Operador: {user.nome}</p>
      </div>
    </div>
  )
}

export default MachineControl

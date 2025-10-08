import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'

const SessionSummary = ({ session, onBackToLogin }) => {
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('pt-BR') + ' às ' + date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      {/* Card de resumo */}
      <Card className="w-full max-w-sm bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <h2 className="text-cyan-400 text-xl font-semibold mb-6 text-center">
            Resumo da Sessão
          </h2>
          
          <div className="space-y-4 text-white">
            <div>
              <p className="text-gray-400 text-sm">Operador:</p>
              <p className="font-medium">{session.operador}</p>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">Início:</p>
              <p className="font-medium">{formatDate(session.inicio)}</p>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">Fim:</p>
              <p className="font-medium">{formatDate(session.fim)}</p>
            </div>
            
            <div>
              <p className="text-gray-400 text-sm">Tempo de uso:</p>
              <p className="font-medium font-mono text-lg">{formatTime(session.duracao)}</p>
            </div>
          </div>
          
          <Button
            onClick={onBackToLogin}
            className="w-full mt-8 bg-cyan-400 text-black hover:bg-cyan-300 h-12 rounded-lg font-semibold"
          >
            VOLTAR PARA O LOGIN
          </Button>
        </CardContent>
      </Card>

      {/* Mensagem de sucesso */}
      <div className="mt-6 text-center">
        <p className="text-green-400 text-sm font-medium">
          ✓ Sessão finalizada com sucesso
        </p>
        <p className="text-gray-400 text-xs mt-2">
          Dados salvos no sistema
        </p>
      </div>
    </div>
  )
}

export default SessionSummary

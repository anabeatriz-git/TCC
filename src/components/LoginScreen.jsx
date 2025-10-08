import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'

const LoginScreen = ({ onLogin }) => {
  const [matricula, setMatricula] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!matricula.trim()) {
      setError('Matrícula inválida. Verifique os dados')
      return
    }

    // Simular validação de matrícula
    if (matricula.length < 4) {
      setError('Matrícula inválida. Verifique os dados')
      return
    }

    setError('')
    onLogin(matricula)
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      {/* Logo SENAI */}
      <div className="mb-8">
        <h1 className="text-white text-4xl font-light tracking-wider mb-8">SENAI</h1>
      </div>

      {/* Logo SeguraTech */}
      <div className="mb-12 text-center">
        <div className="w-20 h-20 bg-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-12 h-12 text-black" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <h2 className="text-cyan-400 text-3xl font-bold">Segura</h2>
        <h3 className="text-white text-xl font-light">TECH</h3>
      </div>

      {/* Card de Login */}
      <Card className="w-full max-w-sm bg-cyan-400 border-none">
        <CardContent className="p-6">
          <h3 className="text-black text-lg font-semibold mb-6 text-center">
            CONTROLE DA MÁQUINA
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                type="text"
                placeholder="Número de Matrícula"
                value={matricula}
                onChange={(e) => setMatricula(e.target.value)}
                className="bg-gray-800 text-white placeholder-gray-400 border-none h-12"
              />
            </div>
            
            <Button 
              type="submit"
              className="w-full bg-black text-white hover:bg-gray-800 h-12 rounded-lg font-medium"
            >
              ENTRAR
            </Button>
          </form>
          
          {error && (
            <p className="text-red-600 text-sm mt-4 text-center font-medium">
              {error}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default LoginScreen

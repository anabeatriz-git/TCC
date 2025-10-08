import { useState } from 'react'
import LoginScreen from './components/LoginScreen.jsx'
import SafetyChecklist from './components/SafetyChecklist.jsx'
import MachineControl from './components/MachineControl.jsx'
import SessionSummary from './components/SessionSummary.jsx'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('login')
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)

  const handleLogin = (matricula) => {
    // Simular dados do usuário baseado na matrícula
    const userData = {
      matricula,
      nome: matricula === '12345' ? 'Laura Carvalho' : `Operador ${matricula}`
    }
    setUser(userData)
    setCurrentScreen('safety')
  }

  const handleSafetyComplete = () => {
    setCurrentScreen('control')
    // Iniciar sessão
    setSession({
      operador: user.nome,
      inicio: new Date(),
      status: 'ativo'
    })
  }

  const handleEndSession = () => {
    if (session) {
      const endTime = new Date()
      const duration = Math.floor((endTime - session.inicio) / 1000) // em segundos
      
      setSession({
        ...session,
        fim: endTime,
        duracao: duration,
        status: 'finalizada'
      })
      setCurrentScreen('summary')
    }
  }

  const handleBackToLogin = () => {
    setCurrentScreen('login')
    setUser(null)
    setSession(null)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />
      case 'safety':
        return <SafetyChecklist user={user} onComplete={handleSafetyComplete} />
      case 'control':
        return <MachineControl user={user} session={session} onEndSession={handleEndSession} />
      case 'summary':
        return <SessionSummary session={session} onBackToLogin={handleBackToLogin} />
      default:
        return <LoginScreen onLogin={handleLogin} />
    }
  }

  return (
    <div className="App">
      {renderScreen()}
    </div>
  )
}

export default App

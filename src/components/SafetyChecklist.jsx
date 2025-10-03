import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Checkbox } from '@/components/ui/checkbox.jsx'

const SafetyChecklist = ({ user, onComplete }) => {
  const [checkedItems, setCheckedItems] = useState({
    capacete: false,
    oculos: false,
    luvas: false,
    protetor: false
  })

  const safetyItems = [
    { id: 'capacete', label: 'Capacete', icon: '🪖' },
    { id: 'oculos', label: 'Óculos de Proteção', icon: '🥽' },
    { id: 'luvas', label: 'Luvas de Segurança', icon: '🧤' },
    { id: 'protetor', label: 'Protetor Auricular', icon: '🎧' }
  ]

  const handleItemCheck = (itemId) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }))
  }

  const allItemsChecked = Object.values(checkedItems).every(checked => checked)

  const handleSubmit = () => {
    if (allItemsChecked) {
      onComplete()
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      {/* Header com saudação */}
      <div className="mb-8 text-center">
        <p className="text-cyan-400 text-lg mb-2">
          Bem vindo, {user.nome}
        </p>
      </div>

      {/* Título do Checklist */}
      <div className="mb-8 text-center">
        <h2 className="text-cyan-400 text-2xl font-semibold mb-4">
          Checklist de Segurança
        </h2>
        <p className="text-white text-sm max-w-sm">
          Confirme o uso das APIs antes de iniciar a operação.
        </p>
      </div>

      {/* Lista de EPIs */}
      <div className="w-full max-w-sm space-y-4 mb-8">
        {safetyItems.map((item) => (
          <div
            key={item.id}
            className={`flex items-center space-x-4 p-4 rounded-lg cursor-pointer transition-all duration-200 ${
              checkedItems[item.id] 
                ? 'bg-cyan-400 text-black' 
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
            onClick={() => handleItemCheck(item.id)}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded bg-cyan-400 text-black font-bold">
              {checkedItems[item.id] ? '✓' : 'X'}
            </div>
            <span className="flex-1 font-medium">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Botão de liberação */}
      <Button
        onClick={handleSubmit}
        disabled={!allItemsChecked}
        className={`w-full max-w-sm h-12 rounded-lg font-semibold transition-all duration-200 ${
          allItemsChecked
            ? 'bg-gray-600 text-white hover:bg-gray-500'
            : 'bg-gray-800 text-gray-500 cursor-not-allowed'
        }`}
      >
        LIBERAR MÁQUINA
      </Button>

      {!allItemsChecked && (
        <p className="text-gray-400 text-sm mt-4 text-center">
          Marque todos os EPIs para liberar a máquina
        </p>
      )}
    </div>
  )
}

export default SafetyChecklist

import React, { useEffect, useState } from 'react'
import Keys from './Keys'

function Calculator() {
  const KEY_VALUES = [
    'AC',
    'C',
    '%',
    '/',
    '7',
    '8',
    '9',
    '*',
    '4',
    '5',
    '6',
    '-',
    '1',
    '2',
    '3',
    '+',
    '0',
    '.',
    '=',
  ]

  const [showResult, setShowResult] = useState(false)
  const [display, setDisplay] = useState('')
  const maxLimit = 12

  const handleButton = React.useCallback((value) => {
    const isOperator = (char) => ['*', '/', '+', '-', '%'].includes(char)

    const calculateResult = () => {
      if (!display || isOperator(display[display.length - 1])) return

      try {
        const result = Function(`"use strict"; return (${display})`)()
        setDisplay(String(result))
        setShowResult(true)
      } catch {
        setDisplay('Error')
        setShowResult(true)
      }
    }
    if (value === 'AC') {
      setDisplay('')
      setShowResult(false)
      return
    }

    if (value === 'C') {
      setDisplay((prev) => prev.slice(0, -1))
      setShowResult(false)
      return
    }

    if (value === '=') {
      calculateResult()
      return
    }

    if (isOperator(value)) {
      setShowResult(false)
      setDisplay((prev) => {
        if (!prev || isOperator(prev[prev.length - 1])) {
          return prev
        }
        return prev + value
      })
      return
    }

    setShowResult(false)
    setDisplay((prev) => {
      const parts = prev.split(/[*+%-/]/)
      const currentOperand = parts[parts.length - 1] || ''

      if (currentOperand.replace('.', '').length >= maxLimit) {
        return prev
      }

      return prev + value
    })
  }, [display, maxLimit])

  const operationClass =
    'text-xs md:text-sm tracking-[0.25em] text-slate-300/60 flex items-center justify-end uppercase'
  const resultClass =
    'text-3xl md:text-4xl font-semibold text-slate-50 drop-shadow-[0_0_20px_rgba(45,212,191,0.45)]'

  useEffect(() => {
    function handleKeyDown(event) {
      const { key } = event

      if (key === 'Enter' || key === '=') {
        event.preventDefault()
        handleButton('=')
        return
      }

      if (key === 'Backspace') {
        event.preventDefault()
        handleButton('C')
        return
      }

      if (key === 'Delete') {
        event.preventDefault()
        handleButton('AC')
        return
      }

      if (/^[0-9.]$/.test(key)) {
        event.preventDefault()
        handleButton(key)
        return
      }

      if (['+', '-', '*', '/','%'].includes(key)) {
        event.preventDefault()
        handleButton(key)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleButton])

  return (
    <div className='relative min-w-[320px] max-w-[380px] rounded-4xl p-px bg-linear-to-br from-cyan-400 via-fuchsia-500 to-amber-400 shadow-[0_25px_80px_rgba(15,23,42,0.9)]'>
      <div className='relative bg-slate-950/95 rounded-[1.9rem] p-5 md:p-6 flex flex-col gap-5 overflow-hidden'>
        <div className='pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl' />
        <div className='pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-fuchsia-500/25 blur-3xl' />

        {/* Display */}
        <div className='overflow-x-auto bg-slate-900/80 min-h-[110px] flex items-end justify-end flex-col p-4 rounded-2xl border border-white/10 backdrop-blur-sm space-y-1'>
        <div className={operationClass}>
          {!showResult && (display || '0')}
        </div>
        <div
          className={`${
            showResult
              ? resultClass
              : 'text-2xl md:text-3xl font-semibold text-slate-50'
          }`}
        >
          {showResult ? display || '0' : ''}
        </div>
      </div>

      {/* Keys */}
      <div className='grid grid-cols-4 gap-3 pt-2'>
        {KEY_VALUES.map((item) => (
          <Keys
            key={item}
            label={item}
            keyClass={
              item === '='
                ? 'equals'
                : item === 'AC' || item === 'C'
                  ? 'accent'
                  : ['*', '/', '+', '-', '%'].includes(item)
                    ? 'operator'
                    : 'number'
            }
            onClick={() => handleButton(item)}
          />
        ))}
      </div>
      </div>
    </div>
  )
}

export default Calculator
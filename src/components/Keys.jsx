import React from 'react'

const Keys = ({ label, keyClass, onClick }) => {
  const equalClass =
    'col-span-2 bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 text-slate-900 font-semibold shadow-lg shadow-teal-500/40 hover:brightness-110'

  const accentClass =
    'bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 text-slate-950 font-semibold shadow-md shadow-orange-500/40 hover:brightness-110'

  const operatorClass =
    'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 text-slate-100 shadow-md shadow-fuchsia-500/40 hover:brightness-110'

  const numberClass =
    'bg-slate-900/80 text-slate-50 shadow-sm shadow-slate-900/40 hover:bg-slate-800'

  const baseClass =
    'flex cursor-pointer items-center justify-center py-3 rounded-2xl transition-all text-lg md:text-xl select-none border border-white/5 backdrop-blur-sm'

  const extraClass =
    keyClass === 'equals'
      ? equalClass
      : keyClass === 'accent'
        ? accentClass
        : keyClass === 'operator'
          ? operatorClass
          : numberClass

  return (
    <button
      type='button'
      onClick={onClick}
      className={`${baseClass} ${extraClass}`}
    >
      {label}
    </button>
  )
}

export default Keys
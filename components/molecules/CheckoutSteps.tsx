// ─────────────────────────────────────────────
// Molecule — CheckoutSteps
// Visual step indicator for the checkout flow
// ─────────────────────────────────────────────

interface Step {
  id: number
  label: string
}

const STEPS: Step[] = [
  { id: 1, label: 'Envío' },
  { id: 2, label: 'Pago' },
  { id: 3, label: 'Confirmación' },
]

interface CheckoutStepsProps {
  currentStep: 1 | 2 | 3
}

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  return (
    <nav aria-label="Pasos del checkout">
      <ol className="flex items-center gap-0">
        {STEPS.map((step, idx) => {
          const isDone = step.id < currentStep
          const isActive = step.id === currentStep
          const isLast = idx === STEPS.length - 1

          return (
            <li key={step.id} className="flex items-center flex-1 last:flex-none">
              {/* Step circle */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={[
                    'w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300',
                    isDone
                      ? 'bg-violet-600 border-violet-600 text-white'
                      : isActive
                      ? 'bg-transparent border-violet-500 text-violet-400 ring-4 ring-violet-500/20'
                      : 'bg-transparent border-gray-700 text-gray-600',
                  ].join(' ')}
                  aria-current={isActive ? 'step' : undefined}
                >
                  {isDone ? (
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    step.id
                  )}
                </div>
                <span
                  className={[
                    'text-xs font-medium whitespace-nowrap',
                    isActive ? 'text-violet-400' : isDone ? 'text-gray-400' : 'text-gray-600',
                  ].join(' ')}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {!isLast && (
                <div
                  className={[
                    'h-0.5 flex-1 mx-3 mb-5 rounded-full transition-all duration-500',
                    step.id < currentStep ? 'bg-violet-600' : 'bg-gray-800',
                  ].join(' ')}
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

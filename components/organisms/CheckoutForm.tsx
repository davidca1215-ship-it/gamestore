'use client'

// ─────────────────────────────────────────────
// Organism — CheckoutForm
// 2-step form: shipping → payment
// Dispatches GA4 purchase event on completion
// ─────────────────────────────────────────────

import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useAnalytics } from '@/hooks/useAnalytics'
import { cartTotal } from '@/types/cart'
import { CheckoutSteps } from '@/components/molecules/CheckoutSteps'
import { FormField } from '@/components/molecules/FormField'
import { Button } from '@/components/atoms/Button'

// ─── Form state types ─────────────────────────

interface ShippingData {
  fullName: string
  email: string
  address: string
  city: string
  postalCode: string
}

interface PaymentData {
  cardNumber: string
  cardHolder: string
  expiry: string
  cvv: string
}

type ShippingErrors = Partial<ShippingData>
type PaymentErrors = Partial<PaymentData>

interface CheckoutFormProps {
  onSuccess: (orderId: string) => void
}

// ─── Validators ───────────────────────────────

function validateShipping(data: ShippingData): ShippingErrors {
  const errors: ShippingErrors = {}
  if (!data.fullName.trim()) errors.fullName = 'El nombre completo es requerido'
  if (!data.email.includes('@')) errors.email = 'Ingresa un email válido'
  if (data.address.trim().length < 5) errors.address = 'Ingresa una dirección válida'
  if (!data.city.trim()) errors.city = 'La ciudad es requerida'
  if (!/^\d{4,6}$/.test(data.postalCode)) errors.postalCode = 'Código postal inválido (4-6 dígitos)'
  return errors
}

function validatePayment(data: PaymentData): PaymentErrors {
  const errors: PaymentErrors = {}
  const digits = data.cardNumber.replace(/\s/g, '')
  if (!/^\d{16}$/.test(digits)) errors.cardNumber = 'El número de tarjeta debe tener 16 dígitos'
  if (!data.cardHolder.trim()) errors.cardHolder = 'El nombre del titular es requerido'
  if (!/^\d{2}\/\d{2}$/.test(data.expiry)) errors.expiry = 'Formato inválido (MM/AA)'
  if (!/^\d{3,4}$/.test(data.cvv)) errors.cvv = 'CVV inválido'
  return errors
}

function generateOrderId(): string {
  return `GS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`
}

// ─── Component ────────────────────────────────

export function CheckoutForm({ onSuccess }: CheckoutFormProps) {
  const { cart, clearCart } = useCart()
  const { trackPurchase } = useAnalytics()
  const [step, setStep] = useState<1 | 2>(1)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [shipping, setShipping] = useState<ShippingData>({
    fullName: '', email: '', address: '', city: '', postalCode: '',
  })
  const [shippingErrors, setShippingErrors] = useState<ShippingErrors>({})

  const [payment, setPayment] = useState<PaymentData>({
    cardNumber: '', cardHolder: '', expiry: '', cvv: '',
  })
  const [paymentErrors, setPaymentErrors] = useState<PaymentErrors>({})

  // ─── Step 1: Shipping ───────────────────────

  function handleShippingSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errors = validateShipping(shipping)
    setShippingErrors(errors)
    if (Object.keys(errors).length === 0) setStep(2)
  }

  // ─── Step 2: Payment ────────────────────────

  async function handlePaymentSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errors = validatePayment(payment)
    setPaymentErrors(errors)
    if (Object.keys(errors).length > 0) return

    setIsSubmitting(true)
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 1500))

    const orderId = generateOrderId()
    trackPurchase(cart, orderId)
    clearCart()
    setIsSubmitting(false)
    onSuccess(orderId)
  }

  const total = cartTotal(cart)

  // ─── Render ─────────────────────────────────

  return (
    <div className="flex flex-col gap-8">
      <CheckoutSteps currentStep={step} />

      {step === 1 && (
        <form onSubmit={handleShippingSubmit} noValidate className="flex flex-col gap-5">
          <h2 className="text-lg font-semibold text-gray-100">Datos de envío</h2>

          <FormField
            label="Nombre completo"
            fieldName="fullName"
            placeholder="Juan García"
            value={shipping.fullName}
            onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
            error={shippingErrors.fullName}
          />
          <FormField
            label="Email"
            fieldName="email"
            type="email"
            placeholder="juan@example.com"
            value={shipping.email}
            onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
            error={shippingErrors.email}
          />
          <FormField
            label="Dirección"
            fieldName="address"
            placeholder="Av. Insurgentes 1234"
            value={shipping.address}
            onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
            error={shippingErrors.address}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Ciudad"
              fieldName="city"
              placeholder="Ciudad de México"
              value={shipping.city}
              onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
              error={shippingErrors.city}
            />
            <FormField
              label="Código postal"
              fieldName="postalCode"
              placeholder="06600"
              value={shipping.postalCode}
              onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
              error={shippingErrors.postalCode}
            />
          </div>

          <Button type="submit" size="lg" className="mt-2">
            Continuar al pago →
          </Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handlePaymentSubmit} noValidate className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-gray-500 hover:text-gray-300 transition-colors"
              aria-label="Volver a envío"
            >
              ←
            </button>
            <h2 className="text-lg font-semibold text-gray-100">Datos de pago</h2>
          </div>

          {/* Order summary */}
          <div className="rounded-2xl bg-white/5 border border-white/5 p-4 flex items-center justify-between">
            <span className="text-sm text-gray-400">Total a pagar</span>
            <span className="font-bold text-xl text-cyan-400">${total.toFixed(2)}</span>
          </div>

          {/* Simulated payment notice */}
          <div className="rounded-xl bg-violet-500/10 border border-violet-500/20 px-4 py-3 flex gap-2 text-sm text-violet-300">
            <svg className="w-4 h-4 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>Este es un checkout de demostración. No se realizarán cargos reales.</span>
          </div>

          <FormField
            label="Número de tarjeta"
            fieldName="cardNumber"
            placeholder="4242 4242 4242 4242"
            value={payment.cardNumber}
            onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
            error={paymentErrors.cardNumber}
          />
          <FormField
            label="Titular de la tarjeta"
            fieldName="cardHolder"
            placeholder="JUAN GARCIA"
            value={payment.cardHolder}
            onChange={(e) => setPayment({ ...payment, cardHolder: e.target.value })}
            error={paymentErrors.cardHolder}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Vencimiento"
              fieldName="expiry"
              placeholder="MM/AA"
              value={payment.expiry}
              onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
              error={paymentErrors.expiry}
            />
            <FormField
              label="CVV"
              fieldName="cvv"
              placeholder="123"
              type="password"
              value={payment.cvv}
              onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
              error={paymentErrors.cvv}
            />
          </div>

          <Button type="submit" size="lg" isLoading={isSubmitting} className="mt-2">
            {isSubmitting ? 'Procesando pago…' : `Completar compra · $${total.toFixed(2)}`}
          </Button>
        </form>
      )}
    </div>
  )
}

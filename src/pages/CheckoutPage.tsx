import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { useOrdersStore } from '@/stores/orders'
import { formatPrice } from '@/lib/format'
import { TextField, SelectField } from '@/components/ui/FormikField'
import IconBase from '@/components/ui/IconBase'
import EmptyState from '@/components/ui/EmptyState'

type PaymentMethod = 'cod' | 'bank_transfer'

interface CheckoutValues {
  name: string
  email: string
  phone: string
  zip: string
  street: string
  number: string
  complement: string
  district: string
  city: string
  state: string
  shippingMethod: 'standard' | 'express'
  payment: PaymentMethod
}

const STEPS = ['identification', 'shipping', 'payment', 'review'] as const
type Step = (typeof STEPS)[number]

export default function CheckoutPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const navigate = useNavigate()

  const user = useAuthStore((s) => s.user)
  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.subtotal())
  const discount = useCartStore((s) => s.discount())
  const calculateShipping = useCartStore((s) => s.shipping)
  const clearCart = useCartStore((s) => s.clear)
  const placeOrder = useOrdersStore((s) => s.placeOrder)

  const [stepIndex, setStepIndex] = useState(0)
  const step: Step = STEPS[stepIndex]

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          icon="cart"
          title={t('cart.empty')}
          description={t('cart.emptyDesc')}
          action={
            <Link to="/products" className="rounded-lg bg-brand-500 px-6 py-3 text-sm font-medium text-white hover:bg-brand-600">
              {t('cart.continueShopping')}
            </Link>
          }
        />
      </div>
    )
  }

  const req = t('checkout.validation.required')
  const stepSchemas: Record<Step, Yup.AnyObjectSchema> = {
    identification: Yup.object({
      name: Yup.string().required(req).min(3, t('checkout.validation.min')),
      email: Yup.string().email(t('checkout.validation.email')).required(req),
      phone: Yup.string().required(req),
    }),
    shipping: Yup.object({
      zip: Yup.string().required(req),
      street: Yup.string().required(req),
      number: Yup.string().required(req),
      district: Yup.string().required(req),
      city: Yup.string().required(req),
      state: Yup.string().required(req),
    }),
    payment: Yup.object({ payment: Yup.string().oneOf(['cod', 'bank_transfer']).required(req) }),
    review: Yup.object({}),
  }

  const initialValues: CheckoutValues = {
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    zip: user?.addresses[0]?.zip ?? '',
    street: user?.addresses[0]?.street ?? '',
    number: user?.addresses[0]?.number ?? '',
    complement: user?.addresses[0]?.complement ?? '',
    district: user?.addresses[0]?.district ?? '',
    city: user?.addresses[0]?.city ?? '',
    state: user?.addresses[0]?.state ?? '',
    shippingMethod: 'standard',
    payment: 'cod',
  }

  function handleSubmit(values: CheckoutValues) {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1)
      return
    }
    // Final step -> place order
    const address = `${values.street}, ${values.number}, ${values.district}, ${values.city}, ${values.state}, ${values.zip}, Pakistan`
    placeOrder({
      items,
      subtotal,
      discount,
      shipping: calculateShipping(values.shippingMethod),
      shippingMethod: values.shippingMethod,
      total: Math.max(0, subtotal - discount + calculateShipping(values.shippingMethod)),
      payment: values.payment,
      shippingAddress: address,
    })
    clearCart()
    navigate('/cart?confirmed=1')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-heading sm:text-3xl">{t('checkout.title')}</h1>

      {/* Stepper */}
      <div className="mt-6 flex items-center">
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition ${
                  i < stepIndex
                    ? 'bg-success-500 text-white'
                    : i === stepIndex
                      ? 'bg-brand-500 text-white'
                      : 'border border-themed text-muted'
                }`}
              >
                {i < stepIndex ? <IconBase name="check" size={16} /> : i + 1}
              </span>
              <span className={`hidden text-sm font-medium sm:block ${i === stepIndex ? 'text-heading' : 'text-muted'}`}>
                {t(`checkout.steps.${s}`)}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span className={`mx-3 h-px flex-1 ${i < stepIndex ? 'bg-success-500' : 'bg-gray-200 dark:bg-gray-700'}`} />
            )}
          </div>
        ))}
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={stepSchemas[step]}
        onSubmit={handleSubmit}
        validateOnMount={false}
      >
        {({ values, setFieldValue }) => {
          const shipping = calculateShipping(values.shippingMethod)
          const total = Math.max(0, subtotal - discount + shipping)
          return (
          <Form className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="surface-card rounded-2xl border p-6">
              {step === 'identification' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-heading">{t('checkout.identification.title')}</h2>
                  <TextField name="name" label={t('checkout.identification.name')} />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField name="email" type="email" label={t('checkout.identification.email')} />
                    <TextField name="phone" label={t('checkout.identification.phone')} />
                  </div>
                </div>
              )}

              {step === 'shipping' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-heading">{t('checkout.shippingStep.title')}</h2>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <TextField name="zip" label={t('checkout.shippingStep.zip')} />
                    <div className="sm:col-span-2">
                      <TextField name="street" label={t('checkout.shippingStep.street')} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <TextField name="number" label={t('checkout.shippingStep.number')} />
                    <div className="sm:col-span-2">
                      <TextField name="complement" label={t('checkout.shippingStep.complement')} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <TextField name="district" label={t('checkout.shippingStep.district')} />
                    <TextField name="city" label={t('checkout.shippingStep.city')} />
                    <TextField name="state" label={t('checkout.shippingStep.state')} />
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-medium text-heading">{t('checkout.shippingStep.method')}</p>
                    <div className="space-y-2">
                      {(['standard', 'express'] as const).map((m) => (
                        <label
                          key={m}
                          className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition ${
                            values.shippingMethod === m ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-themed'
                          }`}
                        >
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={values.shippingMethod === m}
                            onChange={() => setFieldValue('shippingMethod', m)}
                            className="h-4 w-4 accent-brand-500"
                          />
                          <span className="text-body">{t(`checkout.shippingStep.${m}`)}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {step === 'payment' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-heading">Payment method</h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {([
                      { value: 'cod', label: 'Cash on Delivery', icon: 'credit-card' },
                      { value: 'bank_transfer', label: 'Bank Transfer (Demo)', icon: 'list' },
                    ] as const).map((method) => (
                      <button
                        key={method.value}
                        type="button"
                        onClick={() => setFieldValue('payment', method.value)}
                        className={`flex items-center justify-center gap-3 rounded-lg border px-4 py-5 text-sm font-medium transition ${
                          values.payment === method.value
                            ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/10'
                            : 'border-themed text-body'
                        }`}
                      >
                        <IconBase name={method.icon} size={22} />
                        {method.label}
                      </button>
                    ))}
                  </div>
                  <p className="rounded-lg bg-blue-light-50 p-4 text-sm text-blue-light-700 dark:bg-blue-light-500/10">
                    {values.payment === 'cod'
                      ? 'Pay in cash when your order is delivered. This is a frontend demonstration.'
                      : 'This is a demonstration only. No bank details or actual payment are collected.'}
                  </p>
                </div>
              )}
              {step === 'review' && (
                <div className="space-y-5">
                  <h2 className="text-lg font-semibold text-heading">{t('checkout.review.title')}</h2>
                  <div className="rounded-lg border border-themed p-4">
                    <p className="text-sm font-medium text-heading">{t('checkout.review.deliverTo')}</p>
                    <p className="mt-1 text-sm text-muted">
                      {values.name} â€” {values.street}, {values.number}, {values.district}, {values.city}/{values.state}
                    </p>
                  </div>
                  <div className="rounded-lg border border-themed p-4">
                    <p className="text-sm font-medium text-heading">Delivery method</p>
                    <p className="mt-1 text-sm text-muted">
                      {values.shippingMethod === 'express' ? 'Express delivery' : 'Standard delivery'} · {formatPrice(shipping, lang)}
                    </p>
                  </div>
                  <div className="rounded-lg border border-themed p-4">
                    <p className="text-sm font-medium text-heading">{t('checkout.review.paymentMethod')}</p>
                    <p className="mt-1 text-sm text-muted">{values.payment === 'cod' ? 'Cash on Delivery' : 'Bank Transfer (Demo)'}</p>
                  </div>
                  <div className="rounded-lg border border-themed p-4">
                    <p className="mb-2 text-sm font-medium text-heading">{t('checkout.review.items')}</p>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm">
                          <span className="text-body">
                            {item.qty}Ã— {item.name}
                          </span>
                          <span className="text-heading">{formatPrice(item.price * item.qty, lang)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Nav buttons */}
              <div className="mt-8 flex items-center justify-between gap-3">
                {stepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStepIndex((i) => i - 1)}
                    className="flex h-11 items-center gap-2 rounded-lg border border-themed px-5 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <IconBase name="arrow-left" size={16} />
                    {t('common.back')}
                  </button>
                ) : (
                  <Link
                    to="/cart"
                    className="flex h-11 items-center gap-2 rounded-lg border border-themed px-5 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <IconBase name="arrow-left" size={16} />
                    {t('cart.title')}
                  </Link>
                )}
                <button
                  type="submit"
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600 sm:flex-none"
                >
                  {step === 'review' ? t('checkout.review.placeOrder') : t('common.continue')}
                  <IconBase name="arrow-right" size={16} />
                </button>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="surface-card sticky top-32 rounded-2xl border p-6">
                <h2 className="text-lg font-semibold text-heading">{t('checkout.summary')}</h2>
                <div className="mt-4 max-h-52 space-y-3 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.image} alt={item.name} className="h-14 w-14 rounded-lg border border-themed object-cover" />
                      <div className="flex flex-1 flex-col text-sm">
                        <span className="line-clamp-1 text-heading">{item.name}</span>
                        <span className="text-xs text-muted">Ã—{item.qty}</span>
                        <span className="mt-auto font-medium text-heading">{formatPrice(item.price * item.qty, lang)}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-2 border-t border-themed pt-4 text-sm">
                  <div className="flex justify-between text-body">
                    <span>{t('cart.subtotal')}</span>
                    <span>{formatPrice(subtotal, lang)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-success-600">
                      <span>{t('cart.discount')}</span>
                      <span>-{formatPrice(discount, lang)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-body">
                    <span>{t('cart.shipping')}</span>
                    <span>{shipping === 0 ? t('cart.shippingFree') : formatPrice(shipping, lang)}</span>
                  </div>
                  <div className="flex justify-between border-t border-themed pt-2 text-base font-bold text-heading">
                    <span>{t('cart.total')}</span>
                    <span>{formatPrice(total, lang)}</span>
                  </div>
                </div>
              </div>
            </div>
          </Form>
          )
        }}
      </Formik>
    </div>
  )
}



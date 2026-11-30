import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categories } from '@/data/categories'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase'

export default function Footer() {
  const { t } = useTranslation()
  const notify = useUiStore((s) => s.notifySuccess)
  const [email, setEmail] = useState('')

  function subscribe(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    notify('Thanks! Newsletter subscription is a frontend demo.')
    setEmail('')
  }

  return (
    <footer className="border-t border-themed bg-white dark:bg-gray-dark">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white">E</span>
              <span className="text-lg font-bold text-heading">E-SHOP</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Your destination for electronics, gadgets and everyday accessories in Pakistan.
            </p>
            <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700">
              <IconBase name="mail" size={16} />
              Contact us
            </Link>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-heading">Shop</h3>
            <ul className="mt-4 space-y-3">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={`/products?category=${encodeURIComponent(c.slug)}`} className="text-sm text-muted hover:text-brand-600">
                    {t(`categories.${c.slug}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-heading">Explore</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/" className="text-sm text-muted hover:text-brand-600">Home</Link></li>
              <li><Link to="/products" className="text-sm text-muted hover:text-brand-600">All products</Link></li>
              <li><Link to="/cart" className="text-sm text-muted hover:text-brand-600">Shopping cart</Link></li>
              <li><Link to="/contact" className="text-sm text-muted hover:text-brand-600">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-4 rounded-2xl border border-themed bg-gray-50 p-6 dark:bg-gray-900/40 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="text-base font-semibold text-heading">Stay updated</h3>
            <p className="mt-1 text-sm text-muted">Sign up for our demo newsletter.</p>
          </div>
          <form onSubmit={subscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-11 min-w-0 flex-1 rounded-lg border border-themed bg-white px-4 text-sm text-body outline-none focus:border-brand-300 dark:bg-gray-900"
            />
            <button type="submit" className="h-11 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600">
              Subscribe
            </button>
          </form>
        </div>

        <div className="mt-10 border-t border-themed pt-6 text-center">
          <p className="text-sm text-muted">© {new Date().getFullYear()} E-SHOP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

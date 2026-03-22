import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, ArrowLeft, MailCheck } from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Card } from './SignInPage'

export default function ForgotPasswordPage() {
  const [email, setEmail]     = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent]       = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // TODO(backend): POST /auth/forgot-password
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    setSent(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md"
    >
      <Card>
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-indigo-100">
                  <Mail size={24} className="text-indigo-600" />
                </div>
                <h1 className="font-display text-2xl font-bold text-slate-900">Forgot your password?</h1>
                <p className="mt-2 text-sm text-slate-500">
                  No worries. Enter your email and we'll send you a reset link.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail size={16} />}
                  required
                  autoComplete="email"
                />

                <Button type="submit" fullWidth loading={loading}>
                  Send reset link
                </Button>
              </form>

              <Link
                to={ROUTES.SIGN_IN}
                className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors no-underline"
              >
                <ArrowLeft size={14} />
                Back to sign in
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-emerald-100"
              >
                <MailCheck size={28} className="text-emerald-600" />
              </motion.div>

              <h2 className="font-display text-2xl font-bold text-slate-900">Check your inbox</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                We sent a password reset link to{' '}
                <span className="font-semibold text-slate-700">{email}</span>.
                It expires in 15 minutes.
              </p>

              <p className="mt-6 text-xs text-slate-400">
                Didn't receive it?{' '}
                <button
                  onClick={() => setSent(false)}
                  className="font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Resend
                </button>
              </p>

              <Link
                to={ROUTES.SIGN_IN}
                className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors no-underline"
              >
                <ArrowLeft size={14} />
                Back to sign in
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Eye, EyeOff, Check } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { ROUTES } from '@/constants/routes'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Card, Divider, SocialButtons } from './SignInPage'
import { cn } from '@/utils/cn'

const PASSWORD_RULES = [
  { label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { label: 'One uppercase letter',  test: (p: string) => /[A-Z]/.test(p) },
  { label: 'One number',            test: (p: string) => /\d/.test(p) },
]

export default function SignUpPage() {
  const { signIn, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [agreed, setAgreed]     = useState(false)
  const [error, setError]       = useState('')

  const passwordFocused = password.length > 0

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!agreed) { setError('Please accept the terms to continue.'); return }
    try {
      await signIn(email, password)
      navigate(ROUTES.DASHBOARD)
    } catch {
      setError('Something went wrong. Please try again.')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md"
    >
      <Card>
        <div className="mb-8 text-center">
          <Link to={ROUTES.HOME} className="mb-6 inline-flex items-center gap-2 no-underline">
            <div className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 font-display text-base font-bold text-white">
              V
            </div>
            <span className="font-display text-xl font-bold text-slate-900">VocabKit</span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-slate-900">Create your account</h1>
          <p className="mt-1 text-sm text-slate-500">Start learning smarter today — it's free</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full name"
            type="text"
            placeholder="Alex Rivera"
            value={name}
            onChange={(e) => setName(e.target.value)}
            leftIcon={<User size={16} />}
            required
            autoComplete="name"
          />

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Mail size={16} />}
            required
            autoComplete="email"
          />

          <div className="space-y-2">
            <Input
              label="Password"
              type={showPw ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock size={16} />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              }
              required
              autoComplete="new-password"
            />

            {/* Password strength rules */}
            {passwordFocused && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-1.5 overflow-hidden rounded-xl bg-slate-50 p-3"
              >
                {PASSWORD_RULES.map((rule) => {
                  const passed = rule.test(password)
                  return (
                    <div key={rule.label} className="flex items-center gap-2">
                      <span className={cn(
                        'flex size-4 shrink-0 items-center justify-center rounded-full transition-colors',
                        passed ? 'bg-emerald-500' : 'bg-slate-200',
                      )}>
                        {passed && <Check size={10} className="text-white" strokeWidth={3} />}
                      </span>
                      <span className={cn(
                        'text-xs transition-colors',
                        passed ? 'text-emerald-600' : 'text-slate-400',
                      )}>
                        {rule.label}
                      </span>
                    </div>
                  )
                })}
              </motion.div>
            )}
          </div>

          {/* Terms */}
          <label className="flex cursor-pointer items-start gap-3">
            <div className="relative mt-0.5 shrink-0">
              <input
                type="checkbox"
                className="sr-only"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <div className={cn(
                'flex size-4 items-center justify-center rounded border-2 transition-all',
                agreed ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 bg-white',
              )}>
                {agreed && <Check size={10} className="text-white" strokeWidth={3} />}
              </div>
            </div>
            <span className="text-xs leading-relaxed text-slate-500">
              I agree to the{' '}
              <span className="font-medium text-indigo-600 cursor-pointer hover:underline">Terms of Service</span>
              {' '}and{' '}
              <span className="font-medium text-indigo-600 cursor-pointer hover:underline">Privacy Policy</span>
            </span>
          </label>

          {error && <p className="text-xs text-rose-500">{error}</p>}

          <Button type="submit" fullWidth loading={isLoading} className="mt-2">
            Create account
          </Button>
        </form>

        <Divider />
        <SocialButtons />

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to={ROUTES.SIGN_IN} className="font-semibold text-indigo-600 hover:text-indigo-700">
            Sign in
          </Link>
        </p>
      </Card>
    </motion.div>
  )
}

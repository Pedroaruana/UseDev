import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageBanner } from '../components/layout/Layout'
import { Button } from '../components/ui/Button'
import { useSession } from '../features/session/sessionContext'

type Fields = { name: string; email: string; password: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = ({ name, email, password }: Fields): Errors => {
  const errors: Errors = {}
  if (name.trim().length < 2) errors.name = 'Informe seu nome'
  if (!EMAIL_RE.test(email.trim())) errors.email = 'E-mail inválido'
  if (password.length < 6) errors.password = 'A senha precisa de pelo menos 6 caracteres'
  return errors
}

const inputClass =
  'mt-1 w-full rounded-full border bg-white px-4 py-2.5 text-sm focus:ring-2 focus:ring-violet focus:outline-none'

export const LoginPage = () => {
  const { session, signIn, signOut } = useSession()
  const navigate = useNavigate()
  const [fields, setFields] = useState<Fields>({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState<Errors>({})

  const update = (key: keyof Fields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate(fields)
    setErrors(next)
    if (Object.keys(next).length > 0) return
    signIn({ name: fields.name.trim(), email: fields.email.trim() })
    navigate('/')
  }

  const field = (key: keyof Fields, label: string, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={key} className="text-xs font-semibold">
        {label}
      </label>
      <input
        id={key}
        type={type}
        autoComplete={autoComplete}
        value={fields[key]}
        onChange={(e) => update(key, e.target.value)}
        aria-invalid={Boolean(errors[key]) || undefined}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        className={`${inputClass} ${errors[key] ? 'border-pink' : 'border-navy/50'}`}
      />
      {errors[key] && (
        <p id={`${key}-error`} className="mt-1 text-xs text-pink">
          {errors[key]}
        </p>
      )}
    </div>
  )

  return (
    <>
      <title>Login | UseDev</title>
      <PageBanner />
      <div className="mx-auto max-w-sm px-5 py-12">
        {session ? (
          <div className="text-center">
            <h1 className="text-2xl font-semibold">Olá, {session.name.split(' ')[0]}</h1>
            <p className="mt-2 text-sm text-navy/70">{session.email}</p>
            <Button variant="outline" onClick={signOut} className="mt-6">
              Sair
            </Button>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-semibold">Login</h1>
            <p className="mt-2 text-xs text-navy/70">
              Ambiente de demonstração: nada é enviado para servidor, os dados ficam no seu navegador.
            </p>
            <form onSubmit={submit} noValidate className="mt-6 space-y-4">
              {field('name', 'Nome', 'text', 'name')}
              {field('email', 'E-mail', 'email', 'email')}
              {field('password', 'Senha', 'password', 'current-password')}
              <Button type="submit" className="w-full">
                Entrar
              </Button>
            </form>
          </>
        )}
      </div>
    </>
  )
}

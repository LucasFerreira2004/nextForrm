'use client'

import { useActionState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { createUser } from '@/app/actions'

type FormData = {
  name: string
  email: string
}

export default function Form() {
  const [state, formAction] = useActionState(createUser, null)
  const [isPending, startTransition] = useTransition()

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<FormData>({mode: 'onChange'})

  function onSubmit(data: FormData) {
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('email', data.email)

    startTransition(() => {
      formAction(formData)
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md space-y-6"
      >
        <h1 className="text-2xl font-semibold text-center text-gray-800">
          Cadastro
        </h1>

        {/* Nome */}
        <div className="flex flex-col gap-1">
          <input
            placeholder="Nome"
            className={`border rounded-lg p-3 outline-none transition text-black
              ${errors.name ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-300'} 
              focus:ring-2`}
            {...register('name', {
              required: 'Nome é obrigatório',
              minLength: {
                value: 3,
                message: 'Mínimo 3 caracteres'
              }
            })}
          />
          {errors.name && (
            <p className="text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <input
            placeholder="Email"
            className={`border rounded-lg p-3 outline-none transition text-black
              ${errors.email ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-300'} 
              focus:ring-2`}
            {...register('email', {
              required: 'Email é obrigatório',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Email inválido'
              }
            })}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Botão */}
        <button
          type="submit"
          disabled={isPending || !isValid}
          className="w-full bg-blue-600 text-white p-3 rounded-lg font-medium 
            hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? 'Enviando...' : 'Enviar'}
        </button>

        {/* Feedback backend */}
        {state?.error && (
          <p className="text-center text-sm text-red-500">{state.error}</p>
        )}
        {state?.success && (
          <p className="text-center text-sm text-green-600">
            {state.success}
          </p>
        )}
      </form>
    </div>
  )
}
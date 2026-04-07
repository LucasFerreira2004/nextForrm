'use server'

export async function createUser(prevState: any, formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string

  // Simulando validação backend
  if (!name || name.length < 3) {
    return { error: 'Nome inválido' }
  }

  if (!email?.includes('@')) {
    return { error: 'Email inválido' }
  }

  // Simulando delay
  await new Promise((res) => setTimeout(res, 1000))

  return { success: 'Usuário criado com sucesso!' }
}
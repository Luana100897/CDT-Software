import type { User } from '../types/users'

const cityOptions = ['Sao Jose dos Campos', 'Jacarei', 'Taubate', 'Cacapava', 'Pindamonhangaba']
const companyOptions = [
  'Orion Connect Hub',
  'Orion Labs',
  'Orion Digital',
  'Orion Software',
  'Orion Data',
]

const displayNames = [
  'Luana Caroline',
  'Paulina Lopes',
  'Mariana Oliveira',
  'Rafael Costa',
  'Ana Paula Lima',
  'Joao Martins',
  'Carla Souza',
  'Bianca Santos',
  'Renato Gomes',
  'Julia Fernandes',
]

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')

  if (!response.ok) {
    throw new Error('Nao foi possivel buscar os contatos.')
  }

  const data = await response.json()

  return data.map((item: any, index: number) => ({
    id: item.id,
    name: displayNames[index] ?? item.name ?? 'Contato sem nome',
    email: item.email ?? 'email@exemplo.com',
    phone: item.phone ?? '(00) 90000-0000',
    address: {
      city: cityOptions[index % cityOptions.length],
    },
    company: {
      name: companyOptions[index % companyOptions.length],
    },
  }))
}



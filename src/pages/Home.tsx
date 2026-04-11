import { useEffect, useMemo, useState } from 'react'
import SearchInput from '../components/Input'
import UserList from '../components/List'
import FeedbackState from '../components/FeedBack'
import ConfirmChatModal from '../components/ChatModal'
import { fetchUsers } from '../services/api'
import type { User } from '../types/users'

type SearchFilters = {
  name: string
  email: string
  phone: string
  company: string
}

const ITEMS_PER_PAGE = 5

export default function Home() {
  const [users, setUsers] = useState<User[]>([])
  const [filters, setFilters] = useState<SearchFilters>({
    name: '',
    email: '',
    phone: '',
    company: '',
  })
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const loadUsers = async () => {
    try {
      setIsLoading(true)
      setErrorMessage(null)
      const data = await fetchUsers()
      setUsers(data)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Erro inesperado ao buscar contatos.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  useEffect(() => {
    setCurrentPage(1)
  }, [filters])

  const filteredUsers = useMemo(() => {
    const normalizedFilters = {
      name: filters.name.trim().toLowerCase(),
      email: filters.email.trim().toLowerCase(),
      phone: filters.phone.trim().toLowerCase(),
      company: filters.company.trim().toLowerCase(),
    }

    return users.filter((user) => {
      const candidate = {
        name: user.name.toLowerCase(),
        email: user.email.toLowerCase(),
        phone: user.phone.toLowerCase(),
        company: user.company.name.toLowerCase(),
      }

      return (
        (normalizedFilters.name ? candidate.name.includes(normalizedFilters.name) : true) &&
        (normalizedFilters.email ? candidate.email.includes(normalizedFilters.email) : true) &&
        (normalizedFilters.phone ? candidate.phone.includes(normalizedFilters.phone) : true) &&
        (normalizedFilters.company ? candidate.company.includes(normalizedFilters.company) : true)
      )
    })
  }, [filters, users])

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / ITEMS_PER_PAGE))

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredUsers.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [currentPage, filteredUsers])

  const updateFilter = (field: keyof SearchFilters, value: string) => {
    setFilters((previous) => ({ ...previous, [field]: value }))
  }

  const handleSelectUser = (user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  const handleConfirmChat = (user: User) => {
    const phoneDigits = user.phone.replace(/\D/g, '')
    if (phoneDigits) {
      window.open(`https://wa.me/55${phoneDigits}`, '_blank', 'noopener,noreferrer')
    }
    setIsModalOpen(false)
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="brand">
          <img src="/logo-orion.svg" alt="Logo Orion Connect Hub" />
          <div>
            <p className="brand-kicker">Orion Connect Hub</p>
            <h1>Painel de Contatos</h1>
          </div>
        </div>
        <p>
          Central inteligente para localizar contatos, filtrar dados com rapidez e iniciar conversa no
          WhatsApp com poucos cliques.
        </p>
      </header>

      <main className="content-grid" aria-label="Painel de contatos Orion Connect Hub">
        <section className="panel" aria-labelledby="filters-title">
          <div className="panel-header">
            <h2 id="filters-title">Filtros de busca</h2>
            <span>{filteredUsers.length} contato(s) encontrado(s)</span>
          </div>

          <div className="filters-grid">
            <SearchInput
              label="Nome"
              value={filters.name}
              onChange={(value) => updateFilter('name', value)}
              placeholder="Buscar por nome"
            />
            <SearchInput
              label="E-mail"
              value={filters.email}
              onChange={(value) => updateFilter('email', value)}
              placeholder="Buscar por e-mail"
            />
            <SearchInput
              label="Telefone"
              value={filters.phone}
              onChange={(value) => updateFilter('phone', value)}
              placeholder="Buscar por telefone"
            />
            <SearchInput
              label="Empresa"
              value={filters.company}
              onChange={(value) => updateFilter('company', value)}
              placeholder="Buscar por empresa"
            />
          </div>
        </section>

        <section className="panel" aria-labelledby="results-title">
          <div className="panel-header">
            <h2 id="results-title">Resultados</h2>
            <span>
              Pagina {currentPage} de {totalPages}
            </span>
          </div>

          {isLoading && <FeedbackState type="loading" />}

          {!isLoading && errorMessage && (
            <FeedbackState
              type="error"
              message={errorMessage}
              actionLabel="Recarregar"
              onAction={loadUsers}
            />
          )}

          {!isLoading && !errorMessage && filteredUsers.length === 0 && (
            <FeedbackState type="empty" message="Nenhum contato encontrado com os filtros informados." />
          )}

          {!isLoading && !errorMessage && filteredUsers.length > 0 && (
            <>
              <UserList users={paginatedUsers} onSelect={handleSelectUser} />
              <nav className="pagination" aria-label="Paginacao de contatos">
                <button
                  className="btn btn-secondary"
                  onClick={() => setCurrentPage((previous) => Math.max(1, previous - 1))}
                  disabled={currentPage === 1}
                  type="button"
                >
                  Anterior
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setCurrentPage((previous) => Math.min(totalPages, previous + 1))}
                  disabled={currentPage === totalPages}
                  type="button"
                >
                  Proxima
                </button>
              </nav>
            </>
          )}
        </section>
      </main>

      <ConfirmChatModal
        open={isModalOpen}
        user={selectedUser}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmChat}
      />
    </div>
  )
}



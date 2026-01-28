import { useEffect, useMemo, useState } from "react";
import type { User } from "../types/users";
import { fetchUsers } from "../services/api";
import SearchInput from "../components/Input";
import UserList from "../components/List";
import FeedbackState from "../components/FeedBack";
import ConfirmChatModal from "../components/ChatModal";

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);

  // buscas
  const [searchName, setSearchName] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [searchCompany, setSearchCompany] = useState("");

  // estados
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // paginação
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 4;

  // modal
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [openModal, setOpenModal] = useState(false);

  async function load() {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchUsers();
      setUsers(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro inesperado.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // reset page quando alterar busca
  useEffect(() => {
    setPage(1);
  }, [searchName, searchEmail, searchPhone, searchCompany]);

  const filteredUsers = useMemo(() => {
    const nameTerm = searchName.trim().toLowerCase();
    const emailTerm = searchEmail.trim().toLowerCase();
    const phoneTerm = searchPhone.trim().toLowerCase();
    const companyTerm = searchCompany.trim().toLowerCase();

    return users.filter((u) => {
      const name = (u.name ?? "").toLowerCase();
      const email = (u.email ?? "").toLowerCase();
      const phone = (u.phone ?? "").toLowerCase();
      const company = (u.company?.name ?? "").toLowerCase(); // ✅ empresa

      return (
        (nameTerm ? name.includes(nameTerm) : true) &&
        (emailTerm ? email.includes(emailTerm) : true) &&
        (phoneTerm ? phone.includes(phoneTerm) : true) &&
        (companyTerm ? company.includes(companyTerm) : true)
      );
    });
  }, [users, searchName, searchEmail, searchPhone, searchCompany]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / ITEMS_PER_PAGE));

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredUsers.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredUsers, page]);

  function goPrev() {
    setPage((p) => Math.max(1, p - 1));
  }

  function goNext() {
    setPage((p) => Math.min(totalPages, p + 1));
  }

  function handleSelectUser(user: User) {
    setSelectedUser(user);
    setOpenModal(true);
  }

  function handleConfirmChat(user: User) {
    const phoneDigits = (user.phone ?? "").replace(/\D/g, "");
    if (phoneDigits) {
      window.open(`https://wa.me/55${phoneDigits}`, "_blank");
    }
    setOpenModal(false);
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <img
          src="/cdt.jpeg"
          alt="CDT Software"
          style={{ maxWidth: 340, width: "100%", marginBottom: 8 }}
        />
        <h1 style={{ margin: 0, fontSize: 40 }}>Usuários</h1>
      </div>

      {/* BUSCAS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <SearchInput value={searchName} onChange={setSearchName} placeholder="Buscar por nome" />
        <SearchInput value={searchEmail} onChange={setSearchEmail} placeholder="Buscar por e-mail" />
        <SearchInput value={searchPhone} onChange={setSearchPhone} placeholder="Buscar por telefone" />
        <SearchInput
          value={searchCompany}
          onChange={setSearchCompany}
          placeholder="Buscar por empresa"
        />
      </div>

      {/* LISTA + PAGINAÇÃO */}
      <div
        style={{
          borderRadius: 14,
          border: "1px solid #eee",
          background: "white",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: 12 }}>
          {loading && <FeedbackState type="loading" />}

          {!loading && error && (
            <FeedbackState
              type="error"
              message={error}
              actionLabel="Tentar novamente"
              onAction={load}
            />
          )}

          {!loading && !error && (
            <>
              <UserList users={paginatedUsers} onSelect={handleSelectUser} />

              {filteredUsers.length === 0 && (
                <div style={{ marginTop: 12 }}>
                  <FeedbackState type="empty" message="Nenhum usuário encontrado." />
                </div>
              )}
            </>
          )}
        </div>

        {/* PAGINAÇÃO */}
        {!loading && !error && filteredUsers.length > 0 && (
          <div
            style={{
              borderTop: "1px solid #eee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              padding: "12px",
              background: "white",
            }}
          >
            <button
              onClick={goPrev}
              disabled={page === 1}
              style={{ padding: "10px 12px", opacity: page === 1 ? 0.5 : 1 }}
            >
              Anterior
            </button>

            <span>
              Página <strong>{page}</strong> de <strong>{totalPages}</strong>
            </span>

            <button
              onClick={goNext}
              disabled={page === totalPages}
              style={{ padding: "10px 12px", opacity: page === totalPages ? 0.5 : 1 }}
            >
              Próxima
            </button>
          </div>
        )}
      </div>

      {/* MODAL */}
      <ConfirmChatModal
        open={openModal}
        user={selectedUser}
        onClose={() => setOpenModal(false)}
        onConfirm={handleConfirmChat}
      />
    </div>
  );
}

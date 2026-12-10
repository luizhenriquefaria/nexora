
"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

type Client = {
  id: number;
  name: string;
  document: string;
  city: string;
  segment: string;
  type: "PF" | "PJ";
  status: "Ativo" | "Inativo" | "Prospect";
  lastPurchase: string;
};

type NewClient = {
  name: string;
  document: string;
  city: string;
  segment: string;
  type: "PF" | "PJ";
};

const initialClients: Client[] = [
  {
    id: 1,
    name: "Auto Center São Paulo",
    document: "12.345.678/0001-90",
    city: "Mococa - SP",
    segment: "Automotivo",
    type: "PJ",
    status: "Ativo",
    lastPurchase: "08/12/2026",
  },
  {
    id: 2,
    name: "Oficina do João",
    document: "23.456.789/0001-01",
    city: "Mococa - SP",
    segment: "Automotivo",
    type: "PJ",
    status: "Ativo",
    lastPurchase: "05/12/2026",
  },
  {
    id: 3,
    name: "Metalúrgica Central",
    document: "34.567.890/0001-12",
    city: "São José do Rio Pardo - SP",
    segment: "Industrial",
    type: "PJ",
    status: "Prospect",
    lastPurchase: "—",
  },
  {
    id: 4,
    name: "Pinturas Oliveira",
    document: "45.678.901/0001-23",
    city: "Mococa - SP",
    segment: "Pintura",
    type: "PJ",
    status: "Inativo",
    lastPurchase: "12/09/2026",
  },
  {
    id: 5,
    name: "Auto Peças Brasil",
    document: "56.789.012/0001-34",
    city: "Casa Branca - SP",
    segment: "Automotivo",
    type: "PJ",
    status: "Ativo",
    lastPurchase: "02/12/2026",
  },
  {
    id: 6,
    name: "Serralheria União",
    document: "67.890.123/0001-45",
    city: "Mococa - SP",
    segment: "Industrial",
    type: "PJ",
    status: "Prospect",
    lastPurchase: "—",
  },
];

const emptyForm: NewClient = {
  name: "",
  document: "",
  city: "",
  segment: "",
  type: "PJ",
};

export default function ClientesPage() {
  const [clients, setClients] = useState<Client[]>(initialClients);
const [storageLoaded, setStorageLoaded] = useState(false);

useEffect(() => {
  try {
    const savedClients = localStorage.getItem("nexora-clients");

    if (savedClients) {
      setClients(JSON.parse(savedClients) as Client[]);
    }
  } catch {
    console.error("Não foi possível carregar os clientes salvos.");
  } finally {
    setStorageLoaded(true);
  }
}, []);

useEffect(() => {
  if (!storageLoaded) return;

  localStorage.setItem("nexora-clients", JSON.stringify(clients));
}, [clients, storageLoaded]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Todos");
  const [editingClientId, setEditingClientId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [newClient, setNewClient] = useState<NewClient>(emptyForm);

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const matchesSearch = [
        client.name,
        client.document,
        client.city,
        client.segment,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        status === "Todos" || client.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [clients, search, status]);

 function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (editingClientId !== null) {
    setClients((current) =>
      current.map((client) =>
        client.id === editingClientId
          ? { ...client, ...newClient }
          : client
      )
    );
  } else {
    const client: Client = {
      id: Math.max(0, ...clients.map((item) => item.id)) + 1,
      ...newClient,
      status: "Prospect",
      lastPurchase: "—",
    };

    setClients((current) => [client, ...current]);
  }

  setNewClient(emptyForm);
  setEditingClientId(null);
  setModalOpen(false);
  setSearch("");
  setStatus("Todos");
}

function handleEdit(client: Client) {
  setNewClient({
    name: client.name,
    document: client.document,
    city: client.city,
    segment: client.segment,
    type: client.type,
  });

  setEditingClientId(client.id);
  setModalOpen(true);
}

function handleDelete(client: Client) {
  const confirmed = window.confirm(
    `Tem certeza que deseja excluir ${client.name}?`
  );

  if (!confirmed) return;

  setClients((current) =>
    current.filter((item) => item.id !== client.id)
  );
}

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <Topbar title="Clientes" />

        <div className="dashboard-content clients-page">
          <section className="clients-heading">
            <div>
              <span className="clients-eyebrow">GESTÃO COMERCIAL</span>
              <h1>Clientes</h1>
              <p>
                Organize sua carteira e acompanhe seus relacionamentos
                comerciais.
              </p>
            </div>

            <button
              className="clients-new-button"
              onClick={() => setModalOpen(true)}
            >
              + Novo cliente
            </button>
          </section>

          <section className="clients-stats">
            <div className="client-stat">
              <span>Total de clientes</span>
              <strong>{clients.length}</strong>
            </div>

            <div className="client-stat">
              <span>Ativos</span>
              <strong>
                {clients.filter((client) => client.status === "Ativo").length}
              </strong>
            </div>

            <div className="client-stat">
              <span>Prospects</span>
              <strong>
                {clients.filter((client) => client.status === "Prospect").length}
              </strong>
            </div>

            <div className="client-stat">
              <span>Inativos</span>
              <strong>
                {clients.filter((client) => client.status === "Inativo").length}
              </strong>
            </div>
          </section>

          <section className="clients-panel">
            <div className="clients-toolbar">
              <div>
                <h2>Sua carteira</h2>
                <p>Consulte e filtre seus clientes.</p>
              </div>

              <div className="clients-filters">
                <input
                  type="search"
                  placeholder="Buscar por nome, documento ou cidade..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Buscar clientes"
                />

                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  aria-label="Filtrar por status"
                >
                  <option value="Todos">Todos os status</option>
                  <option value="Ativo">Ativos</option>
                  <option value="Inativo">Inativos</option>
                  <option value="Prospect">Prospects</option>
                </select>
              </div>
            </div>

            <div className="clients-table-wrapper">
              <table className="clients-table">
                <thead>
                  <tr>
                    <th>CLIENTE</th>
                    <th>DOCUMENTO</th>
                    <th>CIDADE</th>
                    <th>SEGMENTO</th>
                    <th>ÚLTIMA COMPRA</th>
                    <th>STATUS</th>
                    <th>AÇÕES</th>
                  </tr>
                </thead>

               
<tbody>
  {filteredClients.map((client) => (
    <tr key={client.id}>
      <td className="client-name">{client.name}</td>
      <td>{client.document}</td>
      <td>{client.city}</td>
      <td>{client.segment}</td>
      <td>{client.lastPurchase}</td>
      <td>
        <span
          className={`client-status ${client.status.toLowerCase()}`}
        >
          {client.status}
        </span>
      </td>
      <td>
        <div className="client-row-actions">
          <button
            type="button"
            onClick={() => handleEdit(client)}
            aria-label={`Editar ${client.name}`}
          >
            Editar
          </button>

          <button
            type="button"
            className="delete"
            onClick={() => handleDelete(client)}
            aria-label={`Excluir ${client.name}`}
          >
            Excluir
          </button>
        </div>
      </td>
    </tr>
  ))}
</tbody>

              </table>

              {filteredClients.length === 0 && (
                <div className="clients-empty">
                  <strong>Nenhum cliente encontrado</strong>
                  <span>
                    Tente alterar sua busca ou selecionar outro status.
                  </span>
                </div>
              )}
            </div>

            <div className="clients-demo-note">
              Dados demonstrativos. Os novos cadastros existem apenas nesta sessão.
            </div>
          </section>
        </div>
      </main>

      {modalOpen && (
        <div
          className="client-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setModalOpen(false);
            }
          }}
        >
          <section
            className="client-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="client-modal-title"
          >
            <div className="client-modal-header">
              <div>
                <span className="clients-eyebrow">CARTEIRA COMERCIAL</span>
                <h2 id="client-modal-title">
  {editingClientId !== null ? "Editar cliente" : "Novo cliente"}
</h2>
                <p>Preencha os dados básicos para cadastrar o cliente.</p>
              </div>

              <button
                type="button"
                className="client-modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Fechar"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="client-form-grid">
                <label>
                  Tipo de pessoa
                  <select
                    value={newClient.type}
                    onChange={(event) =>
                      setNewClient({
                        ...newClient,
                        type: event.target.value as "PF" | "PJ",
                      })
                    }
                  >
                    <option value="PJ">Pessoa jurídica</option>
                    <option value="PF">Pessoa física</option>
                  </select>
                </label>

                <label className="client-form-full">
                  Nome {newClient.type === "PJ" ? "da empresa" : "completo"}
                  <input
                    required
                    autoFocus
                    value={newClient.name}
                    onChange={(event) =>
                      setNewClient({ ...newClient, name: event.target.value })
                    }
                    placeholder="Digite o nome"
                  />
                </label>

                <label>
                  {newClient.type === "PJ" ? "CNPJ" : "CPF"}
                  <input
                    required
                    value={newClient.document}
                    onChange={(event) =>
                      setNewClient({
                        ...newClient,
                        document: event.target.value,
                      })
                    }
                    placeholder={
                      newClient.type === "PJ"
                        ? "00.000.000/0000-00"
                        : "000.000.000-00"
                    }
                  />
                </label>

                <label>
                  Cidade / UF
                  <input
                    required
                    value={newClient.city}
                    onChange={(event) =>
                      setNewClient({ ...newClient, city: event.target.value })
                    }
                    placeholder="Ex.: Mococa - SP"
                  />
                </label>

                <label className="client-form-full">
                  Segmento
                  <select
                    required
                    value={newClient.segment}
                    onChange={(event) =>
                      setNewClient({
                        ...newClient,
                        segment: event.target.value,
                      })
                    }
                  >
                    <option value="">Selecione um segmento</option>
                    <option value="Automotivo">Automotivo</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Pintura">Pintura</option>
                    <option value="Construção">Construção</option>
                    <option value="Outro">Outro</option>
                  </select>
                </label>
              </div>

              <div className="client-form-actions">
                <button
                  type="button"
                  className="client-cancel-button"
                  onClick={() => setModalOpen(false)}
                >
                  Cancelar
                </button>

                <button type="submit" className="clients-new-button">
                  {editingClientId !== null ? "Salvar alterações" : "Cadastrar cliente"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

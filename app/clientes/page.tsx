
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import {
  getClients,
  saveClients,
  subscribeToClients,
  type Client,
} from "../../lib/storage/clients";

type NewClient = {
  name: string;
  document: string;
  documentOptional: boolean;
  city: string;
  state: string;
  zipCode: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  segment: string;
  type: "PF" | "PJ";
};

type Municipality = {
  id: number;
  nome: string;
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
  documentOptional: false,
  city: "",
  state: "",
  zipCode: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  segment: "",
  type: "PJ",
};

const states = [
  ["AC", "Acre"],
  ["AL", "Alagoas"],
  ["AP", "Amapá"],
  ["AM", "Amazonas"],
  ["BA", "Bahia"],
  ["CE", "Ceará"],
  ["DF", "Distrito Federal"],
  ["ES", "Espírito Santo"],
  ["GO", "Goiás"],
  ["MA", "Maranhão"],
  ["MT", "Mato Grosso"],
  ["MS", "Mato Grosso do Sul"],
  ["MG", "Minas Gerais"],
  ["PA", "Pará"],
  ["PB", "Paraíba"],
  ["PR", "Paraná"],
  ["PE", "Pernambuco"],
  ["PI", "Piauí"],
  ["RJ", "Rio de Janeiro"],
  ["RN", "Rio Grande do Norte"],
  ["RS", "Rio Grande do Sul"],
  ["RO", "Rondônia"],
  ["RR", "Roraima"],
  ["SC", "Santa Catarina"],
  ["SP", "São Paulo"],
  ["SE", "Sergipe"],
  ["TO", "Tocantins"],
] as const;

function onlyNumbers(value: string) {
  return value.replace(/\D/g, "");
}

function formatCpf(value: string) {
  const digits = onlyNumbers(value).slice(0, 11);

  return digits
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

function formatCnpj(value: string) {
  const characters = value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 14);

  const first = characters.slice(0, 2);
  const second = characters.slice(2, 5);
  const third = characters.slice(5, 8);
  const fourth = characters.slice(8, 12);
  const last = characters.slice(12, 14);

  let result = first;

  if (characters.length > 2) result += `.${second}`;
  if (characters.length > 5) result += `.${third}`;
  if (characters.length > 8) result += `/${fourth}`;
  if (characters.length > 12) result += `-${last}`;

  return result;
}

function formatDocument(value: string) {
  const characters = value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 14);

  if (characters.length <= 11 && /^\d*$/.test(characters)) {
    return formatCpf(characters);
  }

  const base = characters.slice(0, 12).replace(/[^A-Z0-9]/g, "");
  const verificationDigits = characters.slice(12).replace(/\D/g, "");

  return formatCnpj(base + verificationDigits);
}

function getDocumentCharacters(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function calculateCnpjDigit(base: string) {
  const weights =
    base.length === 12
      ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
      : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  const sum = [...base].reduce((total, character, index) => {
    const value = character.charCodeAt(0) - 48;
    return total + value * weights[index];
  }, 0);

  const remainder = sum % 11;

  return remainder < 2 ? 0 : 11 - remainder;
}

function isValidCpf(value: string) {
  const cpf = onlyNumbers(value);

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  const calculateDigit = (base: string, factor: number) => {
    const sum = [...base].reduce(
      (total, digit, index) =>
        total + Number(digit) * (factor - index),
      0
    );

    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  const firstDigit = calculateDigit(cpf.slice(0, 9), 10);
  const secondDigit = calculateDigit(cpf.slice(0, 10), 11);

  return (
    firstDigit === Number(cpf[9]) &&
    secondDigit === Number(cpf[10])
  );
}

function isValidCnpj(value: string) {
  const cnpj = getDocumentCharacters(value);

  if (!/^[A-Z0-9]{12}[0-9]{2}$/.test(cnpj)) {
    return false;
  }

  if (/^([A-Z0-9])\1{13}$/.test(cnpj)) {
    return false;
  }

  const firstDigit = calculateCnpjDigit(cnpj.slice(0, 12));
  const secondDigit = calculateCnpjDigit(
    cnpj.slice(0, 12) + firstDigit
  );

  return (
    firstDigit === Number(cnpj[12]) &&
    secondDigit === Number(cnpj[13])
  );
}

function getDocumentStatus(value: string) {
  const characters = getDocumentCharacters(value);

  if (!characters) {
    return {
      type: null,
      message: "Informe um CPF ou CNPJ.",
      valid: false,
      complete: false,
    };
  }

  if (characters.length < 11) {
    return {
      type: null,
      message: "Continue digitando o documento.",
      valid: false,
      complete: false,
    };
  }

  if (characters.length === 11 && /^\d+$/.test(characters)) {
    const valid = isValidCpf(characters);

    return {
      type: "CPF" as const,
      message: valid ? "CPF válido." : "CPF inválido. Confira os números.",
      valid,
      complete: true,
    };
  }

  if (characters.length < 14) {
    return {
      type: "CNPJ" as const,
      message: "Continue digitando o CNPJ.",
      valid: false,
      complete: false,
    };
  }

  const valid = isValidCnpj(characters);

  return {
    type: "CNPJ" as const,
    message: valid
      ? "CNPJ válido."
      : "CNPJ inválido. Confira os números.",
    valid,
    complete: true,
  };
}

export default function ClientesPage() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const skipNextSave = useRef(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Todos");
  const [editingClientId, setEditingClientId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [newClient, setNewClient] = useState<NewClient>(emptyForm);

  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
  const [municipalitiesState, setMunicipalitiesState] = useState("");
  const [loadingCities, setLoadingCities] = useState(false);
  const [cepLoading, setCepLoading] = useState(false);
  const [cepMessage, setCepMessage] = useState("");

  useEffect(() => {
    try {
      setClients(getClients(initialClients));
    } finally {
      setStorageLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!storageLoaded) return;

    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }

    saveClients(clients);
  }, [clients, storageLoaded]);

  useEffect(() => {
    const unsubscribe = subscribeToClients((updatedClients) => {
      skipNextSave.current = true;
      setClients(updatedClients);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!newClient.state) {
      return;
    }

    const controller = new AbortController();

    async function loadMunicipalities() {
      setLoadingCities(true);

      try {
        const response = await fetch(
          `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${newClient.state}/municipios?orderBy=nome`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Não foi possível consultar as cidades.");
        }

        const data: Municipality[] = await response.json();
        setMunicipalities(data);
        setMunicipalitiesState(newClient.state);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setMunicipalities([]);
          setMunicipalitiesState("");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingCities(false);
        }
      }
    }

    loadMunicipalities();

    return () => controller.abort();
  }, [newClient.state]);

  const documentStatus = useMemo(
    () => getDocumentStatus(newClient.document),
    [newClient.document]
  );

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

  function updateField<K extends keyof NewClient>(
    field: K,
    value: NewClient[K]
  ) {
    setNewClient((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleDocumentChange(value: string) {
    const characters = getDocumentCharacters(value);

    let normalized = characters.slice(0, 14);

    if (normalized.length > 12) {
      normalized =
        normalized.slice(0, 12) +
        normalized.slice(12).replace(/\D/g, "");
    }

    const formatted = formatDocument(normalized);

    setNewClient((current) => ({
      ...current,
      document: formatted,
      type:
        normalized.length === 11
          ? "PF"
          : normalized.length >= 12
            ? "PJ"
            : current.type,
    }));
  }

  async function lookupCep() {
    const cep = onlyNumbers(newClient.zipCode);

    if (cep.length !== 8) {
      setCepMessage("Digite um CEP com 8 números.");
      return;
    }

    setCepLoading(true);
    setCepMessage("");

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

      if (!response.ok) {
        throw new Error("Não foi possível consultar o CEP.");
      }

      const data = await response.json();

      if (data.erro) {
        setCepMessage("CEP não encontrado. Confira o número.");
        return;
      }

      setNewClient((current) => ({
        ...current,
        zipCode: cep.replace(/^(\d{5})(\d{3})$/, "$1-$2"),
        street: data.logradouro || current.street,
        neighborhood: data.bairro || current.neighborhood,
        city: data.localidade || current.city,
        state: data.uf || current.state,
      }));

      setCepMessage("Endereço localizado pelo CEP.");
    } catch {
      setCepMessage("Não foi possível consultar o CEP. Preencha manualmente.");
    } finally {
      setCepLoading(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const documentCharacters = getDocumentCharacters(newClient.document);

    if (!newClient.documentOptional) {
      if (!documentCharacters) {
        window.alert("Informe o CPF/CNPJ ou marque a opção de documento não disponível.");
        return;
      }

      if (!documentStatus.valid || !documentStatus.complete) {
        window.alert("O CPF/CNPJ informado é inválido ou está incompleto.");
        return;
      }
    }

    if (!newClient.city.trim() || !newClient.state) {
      window.alert("Informe a cidade e o estado do cliente.");
      return;
    }

    const selectedCity = municipalities.some(
      (municipality) =>
        municipality.nome.toLowerCase() === newClient.city.trim().toLowerCase()
    );

    if (
      municipalitiesState === newClient.state &&
      municipalities.length > 0 &&
      !selectedCity
    ) {
      window.alert("Selecione uma cidade da lista de sugestões do IBGE.");
      return;
    }

    const cityLabel = `${newClient.city.trim()} - ${newClient.state}`;

    const clientData = {
      ...newClient,
      city: cityLabel,
      document: newClient.documentOptional ? "" : newClient.document,
      type: documentCharacters.length === 11
        ? "PF" as const
        : documentCharacters.length >= 12
          ? "PJ" as const
          : newClient.type,
    };

    if (editingClientId !== null) {
      setClients((current) =>
        current.map((client) =>
          client.id === editingClientId
            ? { ...client, ...clientData }
            : client
        )
      );
    } else {
      const client: Client = {
        id: Math.max(0, ...clients.map((item) => item.id)) + 1,
        ...clientData,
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
    setCepMessage("");
  }

  function handleEdit(client: Client) {
    const cityParts = client.city.split(" - ");
    const city = cityParts[0] || "";
    const state = client.state || cityParts[1] || "";

    setNewClient({
      name: client.name,
      document: client.document || "",
      documentOptional: client.documentOptional ?? !client.document,
      city,
      state,
      zipCode: client.zipCode || "",
      street: client.street || "",
      number: client.number || "",
      complement: client.complement || "",
      neighborhood: client.neighborhood || "",
      segment: client.segment,
      type: client.type,
    });

    setCepMessage("");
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

  function openNewClient() {
    setNewClient(emptyForm);
    setEditingClientId(null);
    setCepMessage("");
    setModalOpen(true);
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
              onClick={openNewClient}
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
                      <td>{client.document || "Não informado"}</td>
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
              Os cadastros são armazenados neste navegador.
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
                <p>Preencha os dados para cadastrar o cliente.</p>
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
                <label className="client-form-full">
                  Nome {newClient.type === "PJ" ? "da empresa" : "completo"}
                  <input
                    required
                    autoFocus
                    value={newClient.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    placeholder="Digite o nome"
                  />
                </label>

                <label className="client-form-full">
                  CPF / CNPJ
                  <input
                    value={newClient.document}
                    disabled={newClient.documentOptional}
                    onChange={(event) =>
                      handleDocumentChange(event.target.value)
                    }
                    placeholder="Digite o CPF ou CNPJ"
                    maxLength={18}
                    autoComplete="off"
                  />

                  {!newClient.documentOptional && (
                    <span
                      className="client-document-feedback"
                      style={{
                        color: documentStatus.valid
                          ? "#27834a"
                          : documentStatus.complete
                            ? "#c43b3b"
                            : "inherit",
                      }}
                    >
                      {documentStatus.message}
                      {documentStatus.type
                        ? ` Identificado como ${documentStatus.type}.`
                        : ""}
                    </span>
                  )}
                </label>

                <label className="client-form-full">
                  <span className="client-checkbox-row">
                    <input
                      type="checkbox"
                      checked={newClient.documentOptional}
                      onChange={(event) => {
                        const checked = event.target.checked;

                        setNewClient((current) => ({
                          ...current,
                          documentOptional: checked,
                          document: checked ? "" : current.document,
                        }));
                      }}
                    />
                    Não tenho o CPF/CNPJ deste cliente
                  </span>
                </label>

                {newClient.documentOptional && (
                  <label>
                    Tipo de pessoa
                    <select
                      value={newClient.type}
                      onChange={(event) =>
                        updateField(
                          "type",
                          event.target.value as "PF" | "PJ"
                        )
                      }
                    >
                      <option value="PJ">Pessoa jurídica</option>
                      <option value="PF">Pessoa física</option>
                    </select>
                  </label>
                )}

                <div className="client-form-full">
                  <h3>Endereço</h3>
                  <p>Informe o CEP para preencher automaticamente ou digite os dados manualmente.</p>
                </div>

                <label>
                  CEP
                  <input
                    value={newClient.zipCode}
                    onChange={(event) =>
                      updateField(
                        "zipCode",
                        event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 8)
                          .replace(/^(\d{5})(\d)/, "$1-$2")
                      )
                    }
                    onBlur={lookupCep}
                    placeholder="00000-000"
                    maxLength={9}
                    inputMode="numeric"
                  />
                  <span className="client-document-feedback">
                    {cepLoading ? "Consultando CEP..." : cepMessage}
                  </span>
                </label>

                <label>
                  Estado
                  <select
                    required
                    value={newClient.state}
                    onChange={(event) => {
                      setNewClient((current) => ({
                        ...current,
                        state: event.target.value,
                        city: "",
                      }));
                    }}
                  >
                    <option value="">Selecione o estado</option>
                    {states.map(([uf, name]) => (
                      <option key={uf} value={uf}>
                        {name} ({uf})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="client-form-full">
                  Cidade
                  <input
                    required
                    list="client-municipalities"
                    value={newClient.city}
                    onChange={(event) =>
                      updateField("city", event.target.value)
                    }
                    placeholder={
                      newClient.state
                        ? "Digite para buscar a cidade"
                        : "Selecione primeiro o estado"
                    }
                    disabled={!newClient.state}
                    autoComplete="off"
                  />

                  <datalist id="client-municipalities">
                    {(municipalitiesState === newClient.state
                      ? municipalities
                      : []
                    ).map((municipality) => (
                      <option
                        key={municipality.id}
                        value={municipality.nome}
                      />
                    ))}
                  </datalist>

                  <span className="client-document-feedback">
                    {loadingCities
                      ? "Carregando municípios..."
                      : newClient.state
                        ? "Sugestões fornecidas pelo IBGE."
                        : "As cidades serão exibidas após selecionar o estado."}
                  </span>
                </label>

                <label className="client-form-full">
                  Rua / Avenida
                  <input
                    value={newClient.street}
                    onChange={(event) =>
                      updateField("street", event.target.value)
                    }
                    placeholder="Nome da rua ou avenida"
                  />
                </label>

                <label>
                  Número
                  <input
                    value={newClient.number}
                    onChange={(event) =>
                      updateField("number", event.target.value)
                    }
                    placeholder="Número"
                  />
                </label>

                <label>
                  Bairro
                  <input
                    value={newClient.neighborhood}
                    onChange={(event) =>
                      updateField("neighborhood", event.target.value)
                    }
                    placeholder="Bairro"
                  />
                </label>

                <label className="client-form-full">
                  Complemento
                  <input
                    value={newClient.complement}
                    onChange={(event) =>
                      updateField("complement", event.target.value)
                    }
                    placeholder="Sala, bloco, referência..."
                  />
                </label>

                <label className="client-form-full">
                  Segmento
                  <select
                    required
                    value={newClient.segment}
                    onChange={(event) =>
                      updateField("segment", event.target.value)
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
                  {editingClientId !== null
                    ? "Salvar alterações"
                    : "Cadastrar cliente"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

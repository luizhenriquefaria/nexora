
"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";

import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";

import {
  getClients,
  subscribeToClients,
  type Client,
} from "@/lib/storage/clients";

import {
  getRoutes,
  saveRoutes,
  subscribeToRoutes,
  type Route,
  type RouteStop,
} from "@/lib/storage/routes";

const RouteMap = dynamic(
  () => import("@/components/routes/RouteMap"),
  {
    ssr: false,
    loading: () => (
      <div className="routes-map-message">
        Carregando mapa...
      </div>
    ),
  }
);

function today() {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .slice(0, 10);
}

function nextId(routes: Route[]) {
  return Math.max(0, ...routes.map((route) => route.id)) + 1;
}

export default function RoutesPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("Todas");
  const [segmentFilter, setSegmentFilter] = useState("Todos");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [showClientList, setShowClientList] = useState(true);

  useEffect(() => {
    const unsubscribeClients = subscribeToClients(setClients);
    const unsubscribeRoutes = subscribeToRoutes(setRoutes);

    const timer = window.setTimeout(() => {
      const savedClients = getClients();
      const savedRoutes = getRoutes();

      setClients(savedClients);
      setRoutes(savedRoutes);

      const firstRoute = savedRoutes[0];

      if (firstRoute) {
        setSelectedRouteId(firstRoute.id);
        setSelectedDate(firstRoute.date);
      } else {
        setSelectedDate(today());
      }
    }, 0);

    return () => {
      window.clearTimeout(timer);
      unsubscribeClients();
      unsubscribeRoutes();
    };
  }, []);

  const selectedRoute =
    routes.find((route) => route.id === selectedRouteId) ?? null;

  const cities = useMemo(
    () =>
      [...new Set(clients.map((client) => client.city).filter(Boolean))].sort(),
    [clients]
  );

  const segments = useMemo(
    () =>
      [...new Set(
        clients.map((client) => client.segment).filter(Boolean)
      )].sort(),
    [clients]
  );

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const term = search.toLowerCase();

      const matchesSearch =
        !term ||
        client.name.toLowerCase().includes(term) ||
        client.document.toLowerCase().includes(term);

      const matchesCity =
        cityFilter === "Todas" || client.city === cityFilter;

      const matchesSegment =
        segmentFilter === "Todos" || client.segment === segmentFilter;

      const matchesStatus =
        statusFilter === "Todos" || client.status === statusFilter;

      const alreadyAdded = selectedRoute?.stops.some(
        (stop) => stop.clientId === client.id
      );

      return (
        matchesSearch &&
        matchesCity &&
        matchesSegment &&
        matchesStatus &&
        !alreadyAdded
      );
    });
  }, [
    clients,
    search,
    cityFilter,
    segmentFilter,
    statusFilter,
    selectedRoute,
  ]);

  function createRoute() {
    const routeDate = selectedDate || today();

    const newRoute: Route = {
      id: nextId(routes),
      name: `Rota ${routes.length + 1}`,
      date: routeDate,
      status: "Planejada",
      stops: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updated = [...routes, newRoute];

    saveRoutes(updated);
    setRoutes(updated);
    setSelectedRouteId(newRoute.id);
    setSelectedDate(newRoute.date);
    setSearch("");
  }

  function selectRoute(route: Route) {
    setSelectedRouteId(route.id);
    setSelectedDate(route.date);
  }

  function updateRoute(updatedRoute: Route) {
    const updated = routes.map((route) =>
      route.id === updatedRoute.id
        ? {
            ...updatedRoute,
            updatedAt: new Date().toISOString(),
          }
        : route
    );

    saveRoutes(updated);
    setRoutes(updated);
  }

  function addClient(client: Client) {
    if (!selectedRoute) return;

    const stop: RouteStop = {
      id:
        Math.max(
          0,
          ...selectedRoute.stops.map((item) => item.id)
        ) + 1,
      clientId: client.id,
      clientName: client.name,
      address: {
        zipCode: client.zipCode ?? "",
        street: client.street ?? "",
        number: client.number ?? "",
        complement: client.complement ?? "",
        neighborhood: client.neighborhood ?? "",
        city: client.city ?? "",
        state: client.state ?? "",
      },
      order: selectedRoute.stops.length + 1,
      time: "",
      status: "Pendente",
    };

    updateRoute({
      ...selectedRoute,
      stops: [...selectedRoute.stops, stop],
    });
  }

  function removeStop(stopId: number) {
    if (!selectedRoute) return;

    const stops = selectedRoute.stops
      .filter((stop) => stop.id !== stopId)
      .map((stop, index) => ({
        ...stop,
        order: index + 1,
      }));

    updateRoute({
      ...selectedRoute,
      stops,
    });
  }

  function moveStop(stopId: number, direction: -1 | 1) {
    if (!selectedRoute) return;

    const stops = [...selectedRoute.stops].sort(
      (a, b) => a.order - b.order
    );

    const index = stops.findIndex((stop) => stop.id === stopId);
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= stops.length) return;

    [stops[index], stops[targetIndex]] = [
      stops[targetIndex],
      stops[index],
    ];

    updateRoute({
      ...selectedRoute,
      stops: stops.map((stop, position) => ({
        ...stop,
        order: position + 1,
      })),
    });
  }

  function changeRouteDate(value: string) {
    setSelectedDate(value);

    if (selectedRoute) {
      updateRoute({
        ...selectedRoute,
        date: value,
      });
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar title="Rotas e visitas" />

        <div className="page-content routes-page">
          <div className="routes-header">
            <div>
              <span className="page-eyebrow">
                GESTÃO COMERCIAL
              </span>

              <h1>Rotas e visitas</h1>

              <p>
                Planeje seus deslocamentos e organize suas visitas comerciais.
              </p>
            </div>
<Button
  type="button"
  variant="primary"
  onClick={createRoute}
  leftIcon={
    <Icon size={17}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  }
>
  Nova rota
</Button>
          </div>

          <div className="routes-toolbar">
            <div className="routes-date-control">
              <Icon size={18}>
                <rect x="3" y="4" width="18" height="17" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </Icon>

              <input
                type="date"
                value={selectedDate}
                onChange={(event) =>
                  changeRouteDate(event.target.value)
                }
              />
            </div>

            <div className="routes-toolbar-info">
              {selectedRoute
                ? `${selectedRoute.stops.length} paradas nesta rota`
                : "Selecione ou crie uma rota"}
            </div>
          </div>

          <div className="routes-workspace">
            <section className="routes-map-panel">
              <div className="routes-map-header">
                <div>
                  <h2>Mapa da rota</h2>
                  <p>Visualização geográfica aproximada</p>
                </div>

                <span className="routes-map-badge">
                  Mapa integrado
                </span>
              </div>

              <RouteMap
                stops={selectedRoute?.stops ?? []}
              />

              <div className="routes-map-footer">
                <span>
                  <Icon size={15}>
                    <MapPinIcon />
                  </Icon>

                  {selectedRoute?.stops.length ?? 0} paradas planejadas
                </span>

                <span>
                  Localização aproximada por cidade · Sem otimização de trajeto
                </span>
              </div>
            </section>

            <aside className="routes-side-panel">
              <div className="routes-list-header">
                <div>
                  <h2>Planejamento</h2>
                  <p>Organize suas visitas</p>
                </div>

                <span className="routes-count">
                  {selectedRoute?.stops.length ?? 0}
                </span>
              </div>

              <div className="routes-saved-list">
                <label>ROTAS SALVAS</label>

                {routes.length === 0 ? (
                  <p className="routes-empty-small">
                    Nenhuma rota criada ainda.
                  </p>
                ) : (
                  routes.map((route) => (
                    <button
                      key={route.id}
                      className={`routes-saved-item ${
                        selectedRouteId === route.id ? "active" : ""
                      }`}
                      onClick={() => selectRoute(route)}
                    >
                      <span>
                        <strong>{route.name}</strong>

                        <small>
                          {new Date(
                            `${route.date}T12:00:00`
                          ).toLocaleDateString("pt-BR")}
                        </small>
                      </span>

                      <small>
                        {route.stops.length} visitas
                      </small>
                    </button>
                  ))
                )}
              </div>

              <div className="routes-stops-section">
                <div className="routes-section-heading">
                  <h3>Paradas da rota</h3>

                  <button
                    className="routes-text-button"
                    onClick={() =>
                      setShowClientList(!showClientList)
                    }
                    disabled={!selectedRoute}
                  >
                    {showClientList
                      ? "Fechar busca"
                      : "Adicionar cliente"}
                  </button>
                </div>

                {!selectedRoute ? (
                  <div className="routes-empty-state">
                    <Icon size={25}>
                      <path d="M12 5v14M5 12h14" />
                    </Icon>

                    <strong>Comece criando uma rota</strong>

                    <p>
                      Depois você poderá adicionar clientes da sua base.
                    </p>
                  </div>
                ) : (
                  <>
                    {selectedRoute.stops.length === 0 ? (
                      <div className="routes-empty-state compact">
                        <strong>
                          Nenhuma parada adicionada
                        </strong>

                        <p>
                          Busque clientes abaixo para montar sua rota.
                        </p>
                      </div>
                    ) : (
                      <div className="routes-stop-list">
                        {[...selectedRoute.stops]
                          .sort((a, b) => a.order - b.order)
                          .map((stop, index) => (
                            <article
                              className="routes-stop-card"
                              key={stop.id}
                            >
                              <div className="routes-stop-number">
                                {index + 1}
                              </div>

                              <div className="routes-stop-details">
                                <strong>{stop.clientName}</strong>

                                <small>
                                  {stop.address.city ||
                                    "Cidade não informada"}

                                  {stop.address.state
                                    ? ` - ${stop.address.state}`
                                    : ""}
                                </small>

                                <small>
                                  {stop.address.street ||
                                    "Endereço não informado"}

                                  {stop.address.number
                                    ? `, ${stop.address.number}`
                                    : ""}
                                </small>

                                <div className="routes-stop-actions">
                                  <button
                                    onClick={() =>
                                      moveStop(stop.id, -1)
                                    }
                                    disabled={index === 0}
                                    aria-label="Mover parada para cima"
                                  >
                                    <Icon size={15}>
                                      <path d="m18 15-6-6-6 6" />
                                    </Icon>
                                  </button>

                                  <button
                                    onClick={() =>
                                      moveStop(stop.id, 1)
                                    }
                                    disabled={
                                      index ===
                                      selectedRoute.stops.length - 1
                                    }
                                    aria-label="Mover parada para baixo"
                                  >
                                    <Icon size={15}>
                                      <path d="m6 9 6 6 6-6" />
                                    </Icon>
                                  </button>

                                  <button
                                    className="remove"
                                    onClick={() =>
                                      removeStop(stop.id)
                                    }
                                    aria-label="Remover parada"
                                  >
                                    <Icon size={15}>
                                      <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6" />
                                    </Icon>
                                  </button>
                                </div>
                              </div>
                            </article>
                          ))}
                      </div>
                    )}

                    {showClientList && (
                      <div className="routes-client-picker">
                        <label>ADICIONAR CLIENTES</label>

                        <input
                          type="search"
                          placeholder="Buscar por nome ou documento..."
                          value={search}
                          onChange={(event) =>
                            setSearch(event.target.value)
                          }
                        />

                        <select
                          value={cityFilter}
                          onChange={(event) =>
                            setCityFilter(event.target.value)
                          }
                        >
                          <option value="Todas">
                            Todas as cidades
                          </option>

                          {cities.map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </select>

                        <select
                          value={segmentFilter}
                          onChange={(event) =>
                            setSegmentFilter(event.target.value)
                          }
                        >
                          <option value="Todos">
                            Todos os segmentos
                          </option>

                          {segments.map((segment) => (
                            <option key={segment} value={segment}>
                              {segment}
                            </option>
                          ))}
                        </select>

                        <select
                          value={statusFilter}
                          onChange={(event) =>
                            setStatusFilter(event.target.value)
                          }
                        >
                          <option value="Todos">
                            Todos os status
                          </option>
                          <option value="Ativo">Ativo</option>
                          <option value="Prospect">Prospect</option>
                          <option value="Inativo">Inativo</option>
                        </select>

                        <div className="routes-client-results">
                          {filteredClients.length === 0 ? (
                            <p>Nenhum cliente encontrado.</p>
                          ) : (
                            filteredClients.map((client) => (
                              <button
                                key={client.id}
                                onClick={() => addClient(client)}
                              >
                                <span>
                                  <strong>{client.name}</strong>

                                  <small>
                                    {client.city} · {client.segment}
                                  </small>
                                </span>

                                <Icon size={17}>
                                  <path d="M12 5v14M5 12h14" />
                                </Icon>
                              </button>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

function MapPinIcon() {
  return (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  );
}


import Link from "next/link";
import Brand from "@/components/ui/Brand";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-decoration decoration-top" />
      <div className="not-found-decoration decoration-bottom" />

      <header className="not-found-header">
        <Brand />
        <span className="not-found-label">
          INTELIGÊNCIA COMERCIAL
        </span>
      </header>

      <section className="not-found-content">
        <div className="not-found-symbol">NX</div>

        <span className="not-found-code">ERRO 404</span>

        <h1>
          PÁGINA NÃO
          <span> ENCONTRADA.</span>
        </h1>

        <p>
          Parece que esta página saiu do nosso radar.
          O endereço pode estar incorreto ou o conteúdo
          não está mais disponível.
        </p>

        <div className="not-found-actions">
          <Link href="/" className="not-found-primary">
            Voltar ao início <span>→</span>
          </Link>
        </div>
      </section>

      <footer className="not-found-footer">
        <span />
        <strong>NEXORA</strong>
        <span />
      </footer>
    </main>
  );
}

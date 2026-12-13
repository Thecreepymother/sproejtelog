import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="landing">
      <div className="topbar">
        <div className="brand">
          <strong>SprøjteLog</strong>
          <span>Til anlægsgartnere</span>
        </div>
        <Link className="btn btn-secondary" href="/login">
          Log ind
        </Link>
      </div>

      <section className="landing-hero">
        <h1>Sprøjtejournal på 1 minut</h1>
        <p>
          Log behandlingen i mobilen og send lovlig kopi til kommunen — uden
          papir og Excel.
        </p>
        <div className="row">
          <Link className="btn btn-primary" href="/login">
            Prøv gratis
          </Link>
          <a className="btn btn-ghost" href="#hvordan">
            Se hvordan
          </a>
        </div>
        <p className="price">199 kr/md · ingen binding</p>
      </section>

      <section id="hvordan" className="stack" style={{ gap: 16 }}>
        <div className="panel">
          <h2>Hvorfor nu?</h2>
          <p>
            Anlægsgartnere skal føre sprøjtejournal (Bilag 7). Digital
            føring bliver skrappere fra 2027–2030. Landbrugs-apps passer
            dårligt til park, fortov og kommune-job.
          </p>
        </div>
        <div className="panel">
          <h2>Det får du</h2>
          <div className="stack">
            <p>1. Udfyld lokation, middel og dosis på én skærm</p>
            <p>2. Gem automatisk — klar til kontrol i 3 år</p>
            <p>3. Send PDF/e-mail-kopi til kommune eller virksomhed</p>
          </div>
        </div>
        <div className="panel">
          <h2>Klar til at starte?</h2>
          <p style={{ marginBottom: 14 }}>
            MVP kører lokalt i browseren. Data gemmes på din enhed.
          </p>
          <Link className="btn btn-primary" href="/login">
            Opret konto
          </Link>
        </div>
      </section>
    </main>
  );
}

import React, { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot
    if ((data as any).website) return;

    try {
      setStatus("sending");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("ok");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <main>
      <style jsx global>{`
        html, body, #__next { height: 100%; margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial; }
        .container { max-width: 1120px; margin: 0 auto; padding: 0 16px; }
        .nav { position: sticky; top: 0; background: rgba(255,255,255,0.85); border-bottom: 1px solid #e5e5e5; backdrop-filter: blur(8px); }
        .nav-inner { display: flex; align-items: center; justify-content: space-between; padding: 12px 0; }
        .hero { position: relative; min-height: 78vh; color: white; display: grid; align-items: center; }
        .hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center; }
        .hero-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0.2), rgba(255,255,255,0)); }
        .hero-content { position: relative; z-index: 1; padding: 64px 0; }
        .btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.6); color: white; text-decoration: none; }
        .btn:hover { background: rgba(255,255,255,0.1); }
        .grid { display: grid; gap: 24px; grid-template-columns: 1fr; }
        @media (min-width: 900px) { .grid { grid-template-columns: 1fr 1fr; } }
        .card { border: 1px solid #eee; border-radius: 16px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.03); background: white; }
        input, textarea { width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid #dcdcdc; font-size: 15px; }
        label { font-size: 14px; color: #444; display: block; margin-bottom: 6px; }
        .logo { height: 44px; }
        .logo-hero { height: 80px; margin-bottom: 16px; filter: drop-shadow(0 1px 1px rgba(0,0,0,0.5)); }
        .honey { display: none; }
        .badge { border: 1px solid rgba(255,255,255,0.6); border-radius: 999px; padding: 4px 10px; font-size: 13px; display: inline-block; }
      `}</style>

      <nav className="nav">
        <div className="container nav-inner">
          <a href="#top" style={{display:"flex",alignItems:"center",gap:10}}>
            <img src="/CousinsDroneStudio_Logo_W_CMYK.png" alt="Cousins Drone Studio" className="logo" />
            <strong>Cousins Drone Studio</strong>
          </a>
          <div style={{display:"flex",gap:16}}>
            <a href="#services">Služby</a>
            <a href="#contact">Kontakt</a>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: "url(/CousinsDroneStudio_wallpaper_Himalayas_only_corner.png)" }} />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <img src="/CousinsDroneStudio_Logo_W_CMYK.png" alt="Cousins Drone Studio" className="logo-hero" />
          <h1 style={{fontSize: "42px", lineHeight: "1.1", margin: "0 0 12px"}}>Letecké záběry, které prodávají zážitek.</h1>
          <p style={{fontSize: 18, maxWidth: 640, margin: "6px 0 18px"}}>
            Profesionální droní video a foto – reality, eventy, firmy i technické inspekce. Legálně, bezpečně, s citem pro kompozici.
          </p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <a className="btn" href="#contact">Domluvit konzultaci</a>
            <span className="badge">4K/5.1K • Registrace a pojištění • Rychlé dodání</span>
          </div>
        </div>
      </section>

      <section id="contact" style={{padding: "64px 0"}}>
        <div className="container grid">
          <div>
            <h2 style={{fontSize: 28, marginBottom: 12}}>Ozvi se</h2>
            <p style={{color:"#555", marginBottom: 18}}>
              Pošli pár detailů o projektu – ozveme se s návrhem postupu a orientační cenou.
            </p>
            <ul style={{color:"#444", fontSize: 14, lineHeight: 1.7}}>
              <li>kontakt@cousinsdrone.cz</li>
              <li>Plzeň, Česko</li>
            </ul>
          </div>
          <form onSubmit={handleSubmit} className="card">
            <div className="honey"><label>Web</label><input name="website" type="text" /></div>
            <div style={{marginBottom: 12}}>
              <label>Jméno</label>
              <input name="name" required />
            </div>
            <div style={{marginBottom: 12}}>
              <label>E‑mail</label>
              <input name="email" type="email" required />
            </div>
            <div style={{marginBottom: 12}}>
              <label>Předmět</label>
              <input name="subject" />
            </div>
            <div style={{marginBottom: 16}}>
              <label>Zpráva</label>
              <textarea name="message" rows={6} required />
            </div>
            <button type="submit" className="btn" disabled={status === "sending"}>
              {status === "sending" ? "Odesílám…" : "Odeslat poptávku"}
            </button>
            {status === "ok" && <p style={{color: "green", marginTop: 8}}>Díky! Zpráva byla odeslána.</p>}
            {status === "error" && <p style={{color: "crimson", marginTop: 8}}>Něco se pokazilo. Zkus to znovu nebo napiš na e‑mail.</p>}
            <p style={{fontSize: 12, color: "#777", marginTop: 8}}>Zprávy jdou do e‑mailu přes bezpečné API (OAuth2).</p>
          </form>
        </div>
      </section>

      <footer style={{borderTop: "1px solid #eee", padding: "20px 0"}}>
        <div className="container" style={{display:"flex", alignItems:"center", justifyContent:"space-between", fontSize:14, color:"#666"}}>
          <span>© {new Date().getFullYear()} Cousins Drone Studio</span>
          <a href="#top">Nahoru</a>
        </div>
      </footer>
    </main>
  );
}

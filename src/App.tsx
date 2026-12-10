import { useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, CreditCard, MapPin, MessageCircle, Ship, UsersRound } from "lucide-react";

const seller = {
  name: "Antonio Teixeira",
  whatsapp: "(73) 99907-2178",
  link: "https://wa.me/5573999072178",
};

type Experience = {
  category: string;
  title: string;
  description: string;
  options?: string[];
  icon: string;
};

const experiences: Experience[] = [
  {
    category: "Praias e barracas",
    title: "Orla Norte e Coroa Vermelha",
    description: "Escolha sua experiência de praia e aproveite o dia com transporte organizado.",
    options: ["Beat Beach", "Barramares — Orla Norte", "Sun Beach — Coroa Vermelha"],
    icon: "🏖️",
  },
  {
    category: "Costa do Descobrimento",
    title: "Caraíva de van",
    description: "Passeio de van até um dos destinos mais desejados do litoral sul da Bahia.",
    icon: "🚐",
  },
  {
    category: "Praia paradisíaca",
    title: "Praia do Espelho",
    description: "Dia de praia com três opções de apoio para você escolher.",
    options: ["Maion", "Tunaít", "Recanto do Espelho"],
    icon: "🌊",
  },
  {
    category: "História e cultura",
    title: "Porto Seguro histórico",
    description: "Conheça a história, a cultura e as origens da Costa do Descobrimento.",
    options: ["Cidade Histórica", "Museu do Descobrimento", "Reserva da Jaqueira"],
    icon: "🏛️",
  },
  {
    category: "Passeio marítimo",
    title: "Escuna",
    description: "Navegue pelas águas da região e descubra paisagens inesquecíveis.",
    options: ["Recife de Fora", "Coroa Alta"],
    icon: "⛵",
  },
  {
    category: "Experiência privativa",
    title: "Passeio de lancha",
    description: "Consulte rotas, horários e disponibilidade para uma experiência sob medida.",
    icon: "🚤",
  },
];

function getTrafficSource() {
  const params = new URLSearchParams(window.location.search);
  const campaign = params.get("utm_campaign");
  const source = params.get("utm_source");
  const medium = params.get("utm_medium");

  if (source) return [source, medium, campaign].filter(Boolean).join(" / ");
  if (document.referrer) {
    try {
      return new URL(document.referrer).hostname.replace(/^www\./, "");
    } catch {
      return "site indicado";
    }
  }
  return "acesso direto";
}

export function App() {
  const trafficSource = useMemo(getTrafficSource, []);
  const [form, setForm] = useState({
    experience: experiences[0].title,
    option: experiences[0].options?.[0] ?? "",
    date: "",
    people: "2",
    pickup: "",
    name: "",
  });

  const selectedExperience = experiences.find((item) => item.title === form.experience);

  const buildMessage = (intent: "consult" | "reserve") => {
    const date = form.date
      ? new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(new Date(form.date))
      : "a combinar";
    return [
      "Olá, Antonio! Vim pelo site da Bahiago Trip.",
      `Origem do acesso: ${trafficSource}`,
      `Tenho interesse em: ${form.experience}`,
      form.option ? `Opção escolhida: ${form.option}` : "",
      `Data: ${date}`,
      `Quantidade de pessoas: ${form.people || "a confirmar"}`,
      `Local de embarque: ${form.pickup || "a combinar"}`,
      `Nome: ${form.name || "não informado"}`,
      intent === "reserve"
        ? "Quero reservar. Confirme o valor, a disponibilidade e me envie o link seguro para pagamento do sinal."
        : "Pode me enviar preço, disponibilidade e detalhes?",
    ].filter(Boolean).join("\n");
  };

  const consultLink = `${seller.link}?text=${encodeURIComponent(buildMessage("consult"))}`;
  const reserveLink = `${seller.link}?text=${encodeURIComponent(buildMessage("reserve"))}`;

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Bahiago Trip">
          <img src="/logo-baiago-instagram.svg" alt="" />
          <span>Bahiago Trip</span>
        </a>
        <nav className="topnav" aria-label="Navegação principal">
          <a href="#passeios">Passeios</a>
          <a href="#orcamento">Orçamento</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">Experiências em Porto Seguro e região</p>
          <h1>Seu passeio começa aqui.</h1>
          <p>
            Praias, história, cultura e mar em experiências selecionadas para você conhecer o
            melhor da Costa do Descobrimento.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#passeios">Ver passeios</a>
            <a className="secondary-button" href={seller.link} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="benefits" aria-label="Diferenciais">
        <span><MapPin size={20} /> Experiências locais</span>
        <span><UsersRound size={20} /> Individual, casal, família ou grupo</span>
        <span><CalendarDays size={20} /> Datas sob consulta</span>
        <span><Ship size={20} /> Passeios terrestres e marítimos</span>
      </section>

      <section className="conversion-flow" id="como-funciona">
        <div className="section-heading">
          <p className="eyebrow">Reserva simples e segura</p>
          <h2>Do passeio escolhido à reserva</h2>
        </div>
        <div className="step-grid">
          <article><span>1</span><CheckCircle2 /><h3>Escolha</h3><p>Selecione o passeio, a data e o número de pessoas.</p></article>
          <article><span>2</span><MessageCircle /><h3>Confirme</h3><p>Receba pelo WhatsApp o preço, as vagas e os detalhes do roteiro.</p></article>
          <article><span>3</span><CreditCard /><h3>Garanta a vaga</h3><p>Depois da confirmação, receba o link seguro para pagar o sinal.</p></article>
        </div>
      </section>

      <section className="catalog" id="passeios">
        <div className="section-heading">
          <p className="eyebrow">Escolha sua experiência</p>
          <h2>Passeios para todos os estilos</h2>
          <p>Valores, horários, condições e disponibilidade são confirmados no atendimento.</p>
        </div>
        <div className="card-grid">
          {experiences.map((experience) => (
            <article className="experience-card" key={experience.title}>
              <div className="experience-icon" aria-hidden="true">{experience.icon}</div>
              <p className="card-category">{experience.category}</p>
              <h3>{experience.title}</h3>
              <p>{experience.description}</p>
              {experience.options && (
                <ul>{experience.options.map((option) => <li key={option}>{option}</li>)}</ul>
              )}
              <button
                type="button"
                onClick={() => {
                  setForm((current) => ({
                    ...current,
                    experience: experience.title,
                    option: experience.options?.[0] ?? "",
                  }));
                  document.querySelector("#orcamento")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Consultar este passeio
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="quote-section" id="orcamento">
        <div className="quote-copy">
          <p className="eyebrow">Atendimento pelo WhatsApp</p>
          <h2>Monte sua consulta</h2>
          <p>
            Informe os dados básicos. O pedido será enviado ao Antonio para confirmar preço,
            vagas, roteiro e condições antes da reserva.
          </p>
          <span className="source-chip">Atendimento identificado: {trafficSource}</span>
        </div>
        <form className="quote-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            Passeio
            <select
              value={form.experience}
              onChange={(event) => {
                const experience = experiences.find((item) => item.title === event.target.value);
                setForm({ ...form, experience: event.target.value, option: experience?.options?.[0] ?? "" });
              }}
            >
              {experiences.map((item) => <option key={item.title}>{item.title}</option>)}
            </select>
          </label>
          {selectedExperience?.options && (
            <label>
              Opção do passeio
              <select value={form.option} onChange={(event) => setForm({ ...form, option: event.target.value })}>
                {selectedExperience.options.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          )}
          <div className="form-row">
            <label>
              Data desejada
              <input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
            </label>
            <label>
              Pessoas
              <input type="number" min="1" value={form.people} onChange={(event) => setForm({ ...form, people: event.target.value })} />
            </label>
          </div>
          <label>
            Seu nome
            <input value={form.name} placeholder="Como podemos chamar você?" onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>
          <label>
            Local de embarque
            <input value={form.pickup} placeholder="Hotel, pousada ou bairro" onChange={(event) => setForm({ ...form, pickup: event.target.value })} />
          </label>
          <div className="form-actions">
            <a className="consult-button" href={consultLink} target="_blank" rel="noreferrer">
              <MessageCircle size={20} /> Consultar no WhatsApp
            </a>
            <a className="reserve-button" href={reserveLink} target="_blank" rel="noreferrer">
              <CreditCard size={20} /> Quero reservar
            </a>
          </div>
          <small>O pagamento não acontece neste site. O link do sinal só é enviado após a confirmação de preço e disponibilidade.</small>
        </form>
      </section>

      <footer>
        <img src="/logo-baiago-instagram.svg" alt="" />
        <div>
          <strong>Bahiago Trip</strong>
          <span>Porto Seguro e Costa do Descobrimento — Bahia</span>
        </div>
        <a href={seller.link} target="_blank" rel="noreferrer">{seller.whatsapp}</a>
      </footer>
    </main>
  );
}

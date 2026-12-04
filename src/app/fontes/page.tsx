import type { Metadata } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Instrument_Serif, Syne } from "next/font/google";
import { aboutParagraphs } from "@/content/midia-kit";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap" });
const syne = Syne({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const name = "Jéssica Veronez";
const phrase = "Elegante, sensual e dramática";
const about = aboutParagraphs.map((paragraph) => paragraph.map((part) => part.text).join(""));

const specimens = [
  {
    id: "newsreader",
    name: "Newsreader",
    tone: "Atual",
    note: "A fonte do mídia kit hoje. Editorial, com um itálico calmo e boa leitura no texto longo.",
    family: "var(--serif)",
    single: false,
  },
  {
    id: "bodoni",
    name: "Bodoni Moda",
    tone: "Dramática",
    note: "Contraste alto, como capa de revista. O nome fica imponente e o texto, mais fino.",
    className: bodoni.className,
    single: false,
  },
  {
    id: "cormorant",
    name: "Cormorant Garamond",
    tone: "Elegante",
    note: "Leve e clássica, com ar de maison. O nome respira; o texto pede um corpo um pouco maior.",
    className: cormorant.className,
    single: false,
  },
  {
    id: "instrument",
    name: "Instrument Serif",
    tone: "Contemporânea",
    note: "Mais limpa e direta, sem perder o ar editorial. Funciona bem em tela.",
    className: instrument.className,
    single: true,
  },
  {
    id: "syne",
    name: "Syne",
    tone: "Moderna",
    note: "Sem serifa e geométrica. A caixa alta fica gráfica, com cara de marca atual.",
    className: syne.className,
    single: false,
  },
];

export const metadata: Metadata = {
  title: "Fontes",
  description: "Sugestões de fontes para o mídia kit de Jéssica Veronez.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/fontes" },
};

export default function FontesPage() {
  return (
    <main className="fontes-page">
      <div className="fontes-wrap">
        <header className="fontes-intro">
          <a className="fontes-back" href="/">
            Mídia kit
          </a>
          <h1>Fontes</h1>
          <p className="fontes-lead">
            Cinco caminhos para apresentar o nome, o texto de Sobre mim e uma frase em caixa alta. A primeira é a
            fonte usada hoje.
          </p>
          <ul className="fontes-index">
            {specimens.map((specimen) => (
              <li key={specimen.id}>
                <a href={`#${specimen.id}`}>{specimen.name}</a>
              </li>
            ))}
          </ul>
        </header>

        {specimens.map((specimen) => (
          <article className="fontes-card" id={specimen.id} key={specimen.id}>
            <header className="fontes-meta">
              <h2>{specimen.name}</h2>
              <p className="fontes-tone">{specimen.tone}</p>
              <p className="fontes-note">{specimen.note}</p>
            </header>
            <div
              className={`fontes-sample ${specimen.className ?? ""}`}
              data-single={specimen.single ? "true" : undefined}
              style={specimen.family ? { fontFamily: specimen.family } : undefined}
            >
              <p className="fontes-label">Nome</p>
              <p className="fontes-name">{name}</p>
              <p className="fontes-label">Nome em caixa alta</p>
              <p className="fontes-caps">{name}</p>
              <p className="fontes-label">Sobre mim</p>
              <div className="fontes-body">
                {about.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
              <p className="fontes-label">Frase</p>
              <p className="fontes-phrase">{phrase}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

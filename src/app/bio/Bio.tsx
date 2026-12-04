"use client";

import { useEffect, useState } from "react";

const styles = {
  page: "bio-page",
  container: "bio-container",
  perfil: "bio-perfil",
  socialRow: "bio-socialRow",
  socialLink: "bio-socialLink",
  cards: "bio-cards",
  card: "bio-card",
  modalOverlay: "bio-modalOverlay",
  modal: "bio-modal",
  modalClose: "bio-modalClose",
  modalEyebrow: "bio-modalEyebrow",
  modalBrand: "bio-modalBrand",
  contactCopyRow: "bio-contactCopyRow",
  contactCopyValue: "bio-contactCopyValue",
  contactCopyBtn: "bio-contactCopyBtn",
  copiedMsg: "bio-copiedMsg",
  contactActions: "bio-contactActions",
  contactBtnLight: "bio-contactBtnLight",
  cupomBox: "bio-cupomBox",
  cupomLabel: "bio-cupomLabel",
  cupomInfo: "bio-cupomInfo",
  cupomCode: "bio-cupomCode",
  copyBtn: "bio-copyBtn",
  siteBtn: "bio-siteBtn",
  cupomHint: "bio-cupomHint",
} as const;

const EMAIL = "jessicaveronez.comercial@gmail.com";
const INSTAGRAM_URL =
  "https://www.instagram.com/jessicaveronez?utm_source=ig_web_button_share_sheet&psln=ZDNlZDc0MzIxNw==";
const TIKTOK_URL = "https://www.tiktok.com/@veronezjessica";
const LINKEDIN_URL = "https://www.linkedin.com/in/jessicaveronez";
const WHATSAPP_URL = "https://wa.me/554199378510";
const ICON_COLOR = "#f6f0ea";

type CupomCard = {
  id: number;
  image: string;
  brand: string;
  cupom?: string;
  automatico?: boolean;
  site?: string;
  ctaLabel?: string;
  modal: true;
};

type ContactCard = {
  id: number;
  image: string;
  brand: string;
  modal: "contact";
};

type ModalCard = CupomCard | ContactCard;

const cards: ModalCard[] = [
  { id: 1, image: "/bio/cards/1.webp", brand: "Contatos e Parcerias", modal: "contact" },
  {
    id: 2,
    image: "/bio/cards/2.webp",
    brand: "Toda Up",
    cupom: "JESSICAVERONEZ",
    site: "https://todaup.com/discount/JESSICAVERONEZ?redirect=/collections/squad-toda-up&utm_campaign=fluxoinfluenciadoras&utm_content=mensagem1&utm_medium=influs&utm_source=influs&utm_term=comissao",
    modal: true,
  },
  { id: 3, image: "/bio/cards/3.webp", brand: "Riachuelo", cupom: "JESSICAVERONEZ", site: "https://www.riachuelo.com.br/", modal: true },
  { id: 4, image: "/bio/cards/4.webp", brand: "Renner", cupom: "JESSICAVERONEZ", site: "https://www.lojasrenner.com.br/", modal: true },
  { id: 5, image: "/bio/cards/5.webp", brand: "Insider", cupom: "JESSICAVERONEZ", site: "https://www.insiderstore.com.br/", modal: true },
  { id: 6, image: "/bio/cards/6.webp", brand: "Aura Beauty", cupom: "JESSICA10", site: "https://aurabeautyclub.com.br/", modal: true },
  { id: 7, image: "/bio/cards/7.webp", brand: "Ór Eyewear", cupom: "JESSICA10", site: "https://oroculos.com.br/", modal: true },
  { id: 8, image: "/bio/cards/8.webp", brand: "Cléa Store", cupom: "JESSICAVERONEZ", site: "https://www.cleastore.com.br/", modal: true },
];

function InstagramIcon() {
  return (
    <svg height="22" width="22" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill={ICON_COLOR}
        d="m7.46494 1.066c1.17334-.05378 1.54734-.066 4.53506-.066 2.9883 0 3.3617.01283 4.5344.066 1.1715.05317 1.9715.23956 2.6712.5115.7339.27631 1.3987.70924 1.9482 1.26867.5595.54943.9925 1.21429 1.2687 1.94822.2719.69972.4577 1.49967.5115 2.67055.0538 1.17334.066 1.54734.066 4.53506 0 2.9877-.0128 3.3617-.066 4.5351-.0532 1.1708-.2396 1.9708-.5115 2.6705-.2811.723-.6576 1.3371-1.2687 1.9482-.5494.5595-1.2143.9925-1.9482 1.2687-.6997.2719-1.4997.4577-2.6705.5115-1.1734.0538-1.5474.066-4.5351.066-2.98772 0-3.36172-.0128-4.53506-.066-1.17088-.0532-1.97083-.2396-2.67055-.5115-.72295-.2811-1.33711-.6576-1.94822-1.2687-.55953-.5494-.99249-1.2143-1.26867-1.9482-.27194-.6997-.45772-1.4997-.5115-2.6705-.05378-1.1734-.066-1.5468-.066-4.5351 0-2.98833.01283-3.36172.066-4.53444.05317-1.1715.23956-1.97145.5115-2.67117.27631-.73388.70924-1.39871 1.26867-1.94822.54942-.55953 1.21428-.99249 1.94822-1.26867.69972-.27194 1.49967-.45772 2.67055-.5115zm8.98026 1.98c-1.1599-.05256-1.5082-.06417-4.4452-.06417s-3.28533.01161-4.44522.06417c-1.0725.04889-1.65489.22794-2.04234.37889-.51333.19922-.88.43755-1.265.82255-.38438.385-.62333.75167-.82255 1.265-.15095.38745-.33.96984-.37889 2.04234-.05256 1.15989-.06417 1.50822-.06417 4.44522s.01161 3.2853.06417 4.4452c.04889 1.0725.22794 1.6549.37889 2.0424.17622.4778.4573.91.82255 1.265.3549.3652.78717.6463 1.265.8225.38745.151.96984.33 2.04234.3789 1.15989.0526 1.50761.0642 4.44522.0642 2.9376 0 3.2853-.0116 4.4452-.0642 1.0725-.0489 1.6549-.2279 2.0424-.3789.5133-.1992.88-.4375 1.265-.8225.3652-.3549.6463-.7872.8225-1.265.151-.3875.33-.9699.3789-2.0424.0526-1.1599.0642-1.5082.0642-4.4452s-.0116-3.28533-.0642-4.44522c-.0489-1.0725-.2279-1.65489-.3789-2.04234-.1992-.51333-.4375-.88-.8225-1.265-.385-.38438-.7517-.62333-1.265-.82255-.3875-.15095-.9699-.33-2.0424-.37889zm-5.8497 12.3449c.4453.1845.9225.2794 1.4045.2794.9735 0 1.907-.3867 2.5953-1.075.6884-.6883 1.0751-1.6219 1.0751-2.5953s-.3867-1.907-1.0751-2.59532c-.6883-.68832-1.6218-1.07502-2.5953-1.07502-.482 0-.9592.09494-1.4045.27939-.4454.18445-.84997.4548-1.19079.79563-.34082.34082-.61118.74542-.79563 1.19072s-.27938.9226-.27938 1.4046.09493.9593.27938 1.4046.45481.8499.79563 1.1907.74539.6112 1.19079.7956zm-2.59345-7.38889c1.06033-1.06033 2.49845-1.65602 3.99795-1.65602 1.4996 0 2.9377.59569 3.998 1.65602s1.656 2.49849 1.656 3.99799-.5957 2.9376-1.656 3.998c-1.0603 1.0603-2.4984 1.656-3.998 1.656-1.4995 0-2.93762-.5957-3.99795-1.656-1.06033-1.0604-1.65602-2.4985-1.65602-3.998s.59569-2.93766 1.65602-3.99799zm10.90565-.81363c.2506-.25065.3914-.59059.3914-.94505 0-.35447-.1408-.69441-.3914-.94505-.2507-.25064-.5906-.39145-.9451-.39145-.3544 0-.6944.14081-.945.39145-.2507.25064-.3915.59058-.3915.94505 0 .35446.1408.6944.3915.94505.2506.25064.5906.39145.945.39145.3545 0 .6944-.14081.9451-.39145z"
      />
    </svg>
  );
}

function TiktokIcon() {
  return (
    <svg height="22" width="22" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill={ICON_COLOR}
        d="m12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
      />
    </svg>
  );
}

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.5 0 .2 5.3.2 11.84c0 2.09.55 4.13 1.59 5.93L0 24l6.4-1.68a11.8 11.8 0 0 0 5.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.37-8.44zM12.05 21.3h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.8 1 .99-3.7-.23-.38a9.78 9.78 0 0 1-1.5-5.2c0-5.41 4.4-9.81 9.82-9.81 2.62 0 5.08 1.02 6.93 2.88a9.75 9.75 0 0 1 2.87 6.94c0 5.41-4.41 9.85-9.81 9.85zm5.38-7.35c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.29-.76.95-.93 1.15-.17.2-.34.22-.63.07-.29-.14-1.22-.45-2.33-1.43-.86-.77-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.14-.17.19-.29.29-.48.1-.2.05-.36-.02-.51-.08-.15-.66-1.6-.91-2.19-.24-.57-.48-.5-.66-.5h-.56c-.2 0-.51.07-.78.36-.27.29-1.02 1-1.02 2.44 0 1.44 1.05 2.83 1.19 3.02.15.2 2.06 3.15 5 4.41.7.3 1.24.48 1.67.62.7.22 1.34.19 1.84.12.56-.08 1.74-.71 1.98-1.4.25-.68.25-1.27.17-1.4-.07-.12-.27-.2-.56-.34z"
      />
    </svg>
  );
}

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Bio() {
  const [activeCard, setActiveCard] = useState<ModalCard | null>(null);
  const [copied, setCopied] = useState<"cupom" | "email" | null>(null);

  useEffect(() => {
    if (!activeCard) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCard(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCard]);

  useEffect(() => {
    setCopied(null);
  }, [activeCard]);

  const handleCopy = async (value: string, key: "cupom" | "email") => {
    const markCopied = () => {
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1800);
    };

    try {
      await navigator.clipboard.writeText(value);
      markCopied();
      return;
    } catch {
      /* fallback abaixo */
    }

    try {
      const input = document.createElement("textarea");
      input.value = value;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      markCopied();
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <img src="/bio/perfil.webp" alt="Jéssica Veronez" className={styles.perfil} width={1280} height={1920} />
        <div className={styles.socialRow}>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="TikTok">
            <TiktokIcon />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn" style={{ color: ICON_COLOR }}>
            <LinkedInIcon />
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp" style={{ color: ICON_COLOR }}>
            <WhatsAppIcon />
          </a>
        </div>
        <div className={styles.cards}>
          {cards.map((card) => (
            <button key={card.id} type="button" className={styles.card} onClick={() => setActiveCard(card)} aria-label={`Abrir ${card.brand}`}>
              <img src={card.image} alt={card.brand} width={1796} height={610} />
            </button>
          ))}
        </div>
      </div>

      {activeCard ? (
        <div className={styles.modalOverlay} onClick={() => setActiveCard(null)} role="presentation">
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bio-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className={styles.modalClose} onClick={() => setActiveCard(null)} aria-label="Fechar">
              ×
            </button>

            {activeCard.modal === "contact" ? (
              <>
                <p className={styles.modalEyebrow}>Parcerias</p>
                <h2 id="bio-modal-title" className={styles.modalBrand}>
                  Contatos
                </h2>
                <div className={styles.contactCopyRow}>
                  <span className={styles.contactCopyValue}>{EMAIL}</span>
                  <button type="button" className={styles.contactCopyBtn} onClick={() => handleCopy(EMAIL, "email")} aria-label="Copiar e-mail">
                    {copied === "email" ? <CheckIcon /> : <CopyIcon />}
                  </button>
                </div>
                {copied === "email" ? (
                  <p className={styles.copiedMsg} role="status">
                    E-mail copiado!
                  </p>
                ) : null}
                <div className={styles.contactActions}>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.contactBtnLight}>
                    <WhatsAppIcon size={19} />
                    <span>WhatsApp</span>
                  </a>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={styles.contactBtnLight}>
                    <LinkedInIcon size={19} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </>
            ) : (
              <>
                <p className={styles.modalEyebrow}>{activeCard.automatico ? "Desconto exclusivo" : "Cupom exclusivo"}</p>
                <h2 id="bio-modal-title" className={styles.modalBrand}>
                  {activeCard.brand}
                </h2>

                {activeCard.automatico ? (
                  <div className={styles.cupomBox}>
                    <span className={styles.cupomLabel}>Desconto já aplicado</span>
                    <span className={styles.cupomInfo}>
                      Acessando pelo botão abaixo, o desconto da Jéssica já fica vinculado automaticamente ao seu carrinho. Não precisa digitar nenhum cupom.
                    </span>
                  </div>
                ) : activeCard.cupom ? (
                  <div className={styles.cupomBox}>
                    <span className={styles.cupomLabel}>Seu cupom</span>
                    <span className={styles.cupomCode}>{activeCard.cupom}</span>
                    <button type="button" className={styles.copyBtn} onClick={() => activeCard.cupom && handleCopy(activeCard.cupom, "cupom")}>
                      {copied === "cupom" ? "Copiado!" : "Copiar cupom"}
                    </button>
                  </div>
                ) : null}

                {activeCard.site ? (
                  <a href={activeCard.site} target="_blank" rel="noopener noreferrer" className={styles.siteBtn}>
                    {activeCard.ctaLabel ?? "Ir para o site"}
                  </a>
                ) : null}

                {activeCard.cupom && !activeCard.automatico ? (
                  <p className={styles.cupomHint}>Para ganhar desconto, não esqueça de copiar o cupom e colar no site na hora da compra.</p>
                ) : null}
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

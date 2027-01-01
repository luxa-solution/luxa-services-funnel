import styles from "./webinar.module.css";

const handset = "M7.3 5.6c-.3-.6-.55-.6-1-.6h-.8c-.4 0-.8.2-1.15.58-.5.53-1.6 1.6-1.6 3.7 0 2.16 1.55 4.25 1.8 4.56.23.3 3.1 4.83 7.6 6.5 3.73 1.37 4.48 1.05 5.34.9 1.18-.19 3.38-1.41 3.85-2.75.48-1.33.48-2.48.34-2.72-.15-.24-.53-.37-1.1-.65l-3.58-1.66c-.49-.18-.8-.25-1.15.25l-1.54 1.88c-.3.33-.6.38-1.1.12-2.5-1.23-3.78-2.47-5.09-4.36-.36-.51-.04-.83.21-1.08.64-.69 1.28-1.47 1.02-2.12z";

export function WhatsAppIcon({ size = 21 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 1 1-5 18.66L1.8 22l1.4-5A10 10 0 0 1 12 2Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d={handset} transform="translate(4.5 3.9) scale(.62)" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ChannelArtwork() {
  return (
    <svg className={styles.channelArt} viewBox="0 0 256 195" aria-hidden="true">
      <defs>
        <linearGradient id="mint" x1=".25" y1="0" x2=".72" y2=".96">
          <stop stopColor="#dcfff3" /><stop offset=".47" stopColor="#87f5ce" /><stop offset="1" stopColor="#36dfad" />
        </linearGradient>
        <linearGradient id="edge" x2=".3" y2="1">
          <stop stopColor="#ecfffc" /><stop offset="1" stopColor="#90ffdc" stopOpacity=".38" />
        </linearGradient>
        <path id="channel-bubble" d="M153 31a55 55 0 1 1-26 103l-34 9 9.6-33A55 55 0 0 1 153 31Z" />
      </defs>
      <g fill="none" stroke="#81ffdc">
        <circle cx="153" cy="87" r="71" opacity=".24" />
        <circle cx="153" cy="87" r="87" opacity=".13" />
        <circle cx="153" cy="87" r="106" opacity=".09" />
        <circle className={styles.channelRing} cx="153" cy="87" r="85" opacity="0" />
      </g>
      <g className={styles.channelBubble}>
        <g transform="rotate(9 153 87)">
          <use href="#channel-bubble" transform="translate(0 6)" fill="#128373" />
          <use href="#channel-bubble" fill="url(#mint)" stroke="url(#edge)" strokeWidth="2" />
          <path d={handset} transform="translate(117 47) scale(3)" fill="#0c5245" />
        </g>
      </g>
      <path className={styles.sparkle} fill="#bbffe8" d="M68 42q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11M215 133q1 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8" />
      <circle fill="#8cf8d3" cx="48" cy="86" r="2.5" />
    </svg>
  );
}

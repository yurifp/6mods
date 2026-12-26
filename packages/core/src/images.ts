/** Tamanhos em que toda foto existe, pela largura máxima. */
export const IMAGE_SIZES = { s: 480, m: 960, l: 1600 } as const;
export type ImageSize = keyof typeof IMAGE_SIZES;

/** Foto enviada (`u/`), de exemplo (`samples/`), de mod externo (`covers/`) ou do site (`photos/`): uma pasta, com um arquivo por tamanho. */
const hasSizes = (key: string) => /^(u|samples|covers|photos)\/[^/]+\/l\.webp$/.test(key);

/** Versões de uma imagem, para o `srcset`. */
export const imageVariants = (key: string, width: number): { key: string; width: number }[] =>
  hasSizes(key)
    ? Object.entries(IMAGE_SIZES).map(([size, limit]) => ({
        key: key.replace(/l\.webp$/, `${size}.webp`),
        width: Math.min(limit, width),
      }))
    : [];

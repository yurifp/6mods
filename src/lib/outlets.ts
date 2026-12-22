import { imageVariants } from "@6mods/core";

// Esta versão não tem servidor: nada para baixar, e o link vai direto para a página do criador.

export const downloadPath = (_file: { id: number }): string | null => null;
export const visitPath = (link: { url: URL }): string => link.url.href;

export function imageSource({ bucketKey, width }: { bucketKey: string; width: number }) {
  const variants = imageVariants(bucketKey, width);
  return {
    src: `/${bucketKey}`,
    srcset: variants.length ? variants.map((item) => `/${item.key} ${item.width}w`).join(", ") : undefined,
  };
}
export const previewSource = imageSource;

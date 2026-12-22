// Esta versão não tem servidor: nada para baixar, e o link vai direto para a página do criador.

export const downloadPath = (_file: { id: number }): string | null => null;
export const visitPath = (link: { url: URL }): string => link.url.href;

export const imageSource = ({ bucketKey }: { bucketKey: string; width: number }) => ({
  src: `/${bucketKey}`,
  srcset: undefined as string | undefined,
});
export const previewSource = imageSource;

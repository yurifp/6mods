/** Posição em uma lista ordenada: valor inteiro da coluna de ordem e ID do último item. */
export interface Cursor {
  value: number;
  id: number;
}

export const encodeCursor = ({ value, id }: Cursor): string => `${value}_${id}`;

/** Devolve `null` para qualquer coisa que não seja um cursor nosso. */
export function decodeCursor(text: string | null | undefined): Cursor | null {
  const match = /^(\d{1,15})_(\d{1,15})$/.exec(text ?? "");
  return match ? { value: Number(match[1]), id: Number(match[2]) } : null;
}

const OPEN_EVENT = 'open-command-palette';

export const PALETTE_OPEN_EVENT = OPEN_EVENT;

// Abre a paleta de qualquer lugar (usado pelo botão do Header). Fica fora do componente para não puxar o Radix Dialog para o bundle inicial.
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_EVENT));

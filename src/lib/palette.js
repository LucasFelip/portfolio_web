const OPEN_EVENT = 'open-command-palette';

export const PALETTE_OPEN_EVENT = OPEN_EVENT;

// A paleta é um chunk lazy carregado só depois da janela de carregamento da página. Se alguém pedir para abrir antes
// de ela existir, o pedido fica guardado e a paleta o consome ao montar.
let pendingOpen = false;
export const consumePendingOpen = () => {
  const pending = pendingOpen;
  pendingOpen = false;
  return pending;
};

// Abre a paleta de qualquer lugar (usado pelo botão do Header). Fica fora do componente para não puxar o Radix Dialog para o bundle inicial.
export const openCommandPalette = () => {
  pendingOpen = true;
  window.dispatchEvent(new Event(OPEN_EVENT));
};

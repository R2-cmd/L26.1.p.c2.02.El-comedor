export interface I_vPedido {
  get nombre(): string;
  get tipoComida(): "empanada" | "pastelito";
  get cantidad(): number;
  get quiereJugo(): boolean;
  onAceptar(callback: () => void): void;
}

export type TipoComida = "empanada" | "pastelito";

export default class Cl_mPedido {
  private _nombre = "";
  private _tipoComida: TipoComida = "empanada";
  private _cantidad = 0;
  private _quiereJugo = false;
  private _total = 0;

  constructor({
    nombre,
    tipoComida,
    cantidad,
    quiereJugo,
    total,
  }: {
    nombre: string;
    tipoComida: TipoComida;
    cantidad: number;
    quiereJugo: boolean;
    total: number;
  }) {
    this.nombre = nombre;
    this.tipoComida = tipoComida;
    this.cantidad = cantidad;
    this.quiereJugo = quiereJugo;
    this.total = total;
  }

  set nombre(value: string) {
    this._nombre = value.trim();
  }
  get nombre(): string {
    return this._nombre;
  }

  set tipoComida(value: TipoComida) {
    this._tipoComida = value;
  }
  get tipoComida(): TipoComida {
    return this._tipoComida;
  }

  set cantidad(value: number) {
    this._cantidad = Math.max(0, Math.floor(value));
  }
  get cantidad(): number {
    return this._cantidad;
  }

  set quiereJugo(value: boolean) {
    this._quiereJugo = value;
  }
  get quiereJugo(): boolean {
    return this._quiereJugo;
  }

  set total(value: number) {
    this._total = Math.max(0, value);
  }
  get total(): number {
    return this._total;
  }
}

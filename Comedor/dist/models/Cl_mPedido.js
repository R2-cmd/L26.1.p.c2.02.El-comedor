export default class Cl_mPedido {
  constructor({ nombre, tipoComida, cantidad, quiereJugo, total }) {
    this._nombre = "";
    this._tipoComida = "empanada";
    this._cantidad = 0;
    this._quiereJugo = false;
    this._total = 0;
    this.nombre = nombre;
    this.tipoComida = tipoComida;
    this.cantidad = cantidad;
    this.quiereJugo = quiereJugo;
    this.total = total;
  }

  set nombre(value) {
    this._nombre = value.trim();
  }

  get nombre() {
    return this._nombre;
  }

  set tipoComida(value) {
    this._tipoComida = value;
  }

  get tipoComida() {
    return this._tipoComida;
  }

  set cantidad(value) {
    this._cantidad = Math.max(0, Math.floor(value));
  }

  get cantidad() {
    return this._cantidad;
  }

  set quiereJugo(value) {
    this._quiereJugo = value;
  }

  get quiereJugo() {
    return this._quiereJugo;
  }

  set total(value) {
    this._total = Math.max(0, value);
  }

  get total() {
    return this._total;
  }
}

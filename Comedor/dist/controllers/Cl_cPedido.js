import Cl_mPedido from "../models/Cl_mPedido.js";

export default class Cl_cPedido {
  constructor(vista) {
    this.callback = () => {};
    this.vista = vista;
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  onPedidoListo(callback) {
    this.callback = callback;
  }

  btAceptarOnClick() {
    this.callback(
      new Cl_mPedido({
        nombre: this.vista.nombre,
        tipoComida: this.vista.tipoComida,
        cantidad: this.vista.cantidad,
        quiereJugo: this.vista.quiereJugo,
        total: 0,
      }),
    );
  }
}

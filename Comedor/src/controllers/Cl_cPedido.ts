import { I_vPedido } from "../interfaces/I_vPedido.js";
import Cl_mPedido from "../models/Cl_mPedido.js";

export default class Cl_cPedido {
  private vista: I_vPedido;
  private callback: (pedido: Cl_mPedido) => void = () => {};

  constructor(vista: I_vPedido) {
    this.vista = vista;
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  onPedidoListo(callback: (pedido: Cl_mPedido) => void): void {
    this.callback = callback;
  }

  private btAceptarOnClick() {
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

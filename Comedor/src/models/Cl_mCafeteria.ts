import Cl_mPedido, { TipoComida } from "./Cl_mPedido.js";

export default class Cl_mCafeteria {
  private _stockEmpanadas = 20;
  private _stockPastelitos = 15;
  private _stockJugos = 10;
  private _dineroRecibido = 0;
  private _pedidos: Cl_mPedido[] = [];

  private readonly precioEmpanada = 20;
  private readonly precioPastelito = 10;
  private readonly precioJugo = 5;

  get stockEmpanadas(): number {
    return this._stockEmpanadas;
  }

  get stockPastelitos(): number {
    return this._stockPastelitos;
  }

  get stockJugos(): number {
    return this._stockJugos;
  }

  get dineroRecibido(): number {
    return this._dineroRecibido;
  }

  get pedidos(): Cl_mPedido[] {
    return [...this._pedidos];
  }

  procesarPedido(pedido: Cl_mPedido): { exito: boolean; error?: string } {
    if (pedido.nombre.length === 0) {
      return { exito: false, error: "El nombre del comensal no puede quedar vacío." };
    }

    if (pedido.cantidad <= 0) {
      return { exito: false, error: "La cantidad debe ser mayor que cero." };
    }

    if (pedido.tipoComida === "empanada" && pedido.cantidad > this._stockEmpanadas) {
      return { exito: false, error: "No hay suficientes empanadas en stock." };
    }

    if (pedido.tipoComida === "pastelito" && pedido.cantidad > this._stockPastelitos) {
      return { exito: false, error: "No hay suficientes pastelitos en stock." };
    }

    if (pedido.quiereJugo && this._stockJugos === 0) {
      return { exito: false, error: "No hay jugos disponibles en stock." };
    }

    pedido.total = this.calcularTotalPedido(pedido.cantidad, pedido.tipoComida, pedido.quiereJugo);
    this._pedidos.push(pedido);

    if (pedido.tipoComida === "empanada") {
      this._stockEmpanadas -= pedido.cantidad;
    } else {
      this._stockPastelitos -= pedido.cantidad;
    }

    if (pedido.quiereJugo) {
      this._stockJugos -= 1;
    }

    this._dineroRecibido += pedido.total;

    return { exito: true };
  }

  calcularTotalPedido(cantidad: number, tipoComida: TipoComida, quiereJugo: boolean): number {
    const precioComida = tipoComida === "empanada" ? this.precioEmpanada : this.precioPastelito;
    return cantidad * precioComida + (quiereJugo ? this.precioJugo : 0);
  }

  reiniciar() {
    this._stockEmpanadas = 20;
    this._stockPastelitos = 15;
    this._stockJugos = 10;
    this._dineroRecibido = 0;
    this._pedidos = [];
  }
}

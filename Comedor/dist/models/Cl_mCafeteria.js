import Cl_mPedido from "../models/Cl_mPedido.js";

export default class Cl_mCafeteria {
  constructor() {
    this._stockEmpanadas = 20;
    this._stockPastelitos = 15;
    this._stockJugos = 10;
    this._dineroRecibido = 0;
    this._pedidos = [];
    this.precioEmpanada = 20;
    this.precioPastelito = 10;
    this.precioJugo = 5;
  }

  get stockEmpanadas() {
    return this._stockEmpanadas;
  }

  get stockPastelitos() {
    return this._stockPastelitos;
  }

  get stockJugos() {
    return this._stockJugos;
  }

  get dineroRecibido() {
    return this._dineroRecibido;
  }

  get pedidos() {
    return [...this._pedidos];
  }

  procesarPedido(pedido) {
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

  calcularTotalPedido(cantidad, tipoComida, quiereJugo) {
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

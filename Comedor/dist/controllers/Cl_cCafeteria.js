import Cl_mCafeteria from "../models/Cl_mCafeteria.js";
import Cl_mPedido from "../models/Cl_mPedido.js";

export default class Cl_cCafeteria {
  constructor(vistaCafeteria, controladorPedido) {
    this.mCafeteria = new Cl_mCafeteria();
    this.vCafeteria = vistaCafeteria;
    this.cPedido = controladorPedido;

    this.cPedido.onPedidoListo((pedido) => this.procesarPedido(pedido));
    this.vCafeteria.onCargarEjemplo(() => this.cargarPedidosDeEjemplo());

    this.actualizarVista("Stock inicial cargado. Use el formulario para registrar pedidos.");
  }

  procesarPedido(pedido) {
    const resultado = this.mCafeteria.procesarPedido(pedido);
    if (!resultado.exito) {
      this.actualizarVista(resultado.error ?? "Error inesperado.");
      return;
    }

    this.actualizarVista(`Pedido registrado: ${pedido.nombre} pagó Bs. ${pedido.total}.`);
  }

  cargarPedidosDeEjemplo() {
    this.mCafeteria.reiniciar();

    const pedidosEjemplo = [
      { nombre: "Elvis", tipoComida: "pastelito", cantidad: 3, quiereJugo: false },
      { nombre: "Joao", tipoComida: "empanada", cantidad: 2, quiereJugo: true },
      { nombre: "Melisa", tipoComida: "empanada", cantidad: 5, quiereJugo: false },
      { nombre: "María", tipoComida: "pastelito", cantidad: 2, quiereJugo: true },
      { nombre: "Rosa", tipoComida: "empanada", cantidad: 10, quiereJugo: false },
    ];

    let mensaje = "Pedidos de ejemplo cargados con éxito.";
    for (const pedidoDef of pedidosEjemplo) {
      const pedido = new Cl_mPedido({
        nombre: pedidoDef.nombre,
        tipoComida: pedidoDef.tipoComida,
        cantidad: pedidoDef.cantidad,
        quiereJugo: pedidoDef.quiereJugo,
        total: 0,
      });
      const resultado = this.mCafeteria.procesarPedido(pedido);
      if (!resultado.exito) {
        mensaje = `No se pudo cargar el ejemplo: ${resultado.error}`;
        break;
      }
    }

    this.actualizarVista(mensaje);
  }

  actualizarVista(mensaje) {
    this.vCafeteria.mostrarResumen({
      pedidos: this.mCafeteria.pedidos,
      stockEmpanadas: this.mCafeteria.stockEmpanadas,
      stockPastelitos: this.mCafeteria.stockPastelitos,
      stockJugos: this.mCafeteria.stockJugos,
      dineroRecibido: this.mCafeteria.dineroRecibido,
      mensaje,
    });
  }
}

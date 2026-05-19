import Cl_mCafeteria from "../models/Cl_mCafeteria.js";
import { I_vCafeteria } from "../interfaces/I_vCafeteria.js";
import Cl_cPedido from "./Cl_cPedido.js";
import Cl_mPedido from "../models/Cl_mPedido.js";

export default class Cl_cCafeteria {
  private mCafeteria: Cl_mCafeteria = new Cl_mCafeteria();
  private vCafeteria: I_vCafeteria;
  private cPedido: Cl_cPedido;

  constructor(vistaCafeteria: I_vCafeteria, controladorPedido: Cl_cPedido) {
    this.vCafeteria = vistaCafeteria;
    this.cPedido = controladorPedido;

    this.cPedido.onPedidoListo((pedido) => this.procesarPedido(pedido));
    this.vCafeteria.onCargarEjemplo(() => this.cargarPedidosDeEjemplo());

    this.cargarPedidosDeEjemplo();
  }

  private procesarPedido(pedido: Cl_mPedido) {
    const resultado = this.mCafeteria.procesarPedido(pedido);
    if (!resultado.exito) {
      this.actualizarVista(resultado.error ?? "Error inesperado.");
      return;
    }

    this.actualizarVista(`Pedido registrado: ${pedido.nombre} pagó Bs. ${pedido.total}.`);
  }

  private cargarPedidosDeEjemplo() {
    this.mCafeteria.reiniciar();

    const pedidosEjemplo: Array<{
      nombre: string;
      tipoComida: "empanada" | "pastelito";
      cantidad: number;
      quiereJugo: boolean;
    }> = [
      { nombre: "Elvis", tipoComida: "pastelito", cantidad: 3, quiereJugo: false },
      { nombre: "Joao", tipoComida: "empanada", cantidad: 2, quiereJugo: true },
      { nombre: "Melisa", tipoComida: "empanada", cantidad: 5, quiereJugo: false },
      { nombre: "María", tipoComida: "pastelito", cantidad: 2, quiereJugo: true },
      { nombre: "Rosa", tipoComida: "empanada", cantidad: 10, quiereJugo: false },
    ];

    const pedidosProcesados: Cl_mPedido[] = [];
    let mensaje = "";

    pedidosEjemplo.forEach((pedidoDef) => {
      const pedido = new Cl_mPedido({
        nombre: pedidoDef.nombre,
        tipoComida: pedidoDef.tipoComida,
        cantidad: pedidoDef.cantidad,
        quiereJugo: pedidoDef.quiereJugo,
        total: 0,
      });
      const resultado = this.mCafeteria.procesarPedido(pedido);
      if (resultado.exito) {
        pedidosProcesados.push(pedido);
      }
    });

    const cantidadRegistros = pedidosProcesados.length;
    if (cantidadRegistros === 0) {
      mensaje = "Cantidad de registros procedados: 0\nEl último total es: N/A\nNombres con valor superior al último: Ninguno\nMétodos de ARRAYS usados: forEach, filter, map";
      this.actualizarVista(mensaje);
      return;
    }

    const ultimoPedido = pedidosProcesados[cantidadRegistros - 1];
    const nombresSuperiorUltimo = pedidosProcesados
      .filter((pedido) => pedido.total > ultimoPedido.total)
      .map((pedido) => pedido.nombre);

    mensaje = `Cantidad de registros procedados: ${cantidadRegistros}\n` +
      `El último total es: Bs. ${ultimoPedido.total}\n` +
      `Nombres con valor superior al último: ${nombresSuperiorUltimo.join(", ")}\n` +
      `Métodos de ARRAYS usados: forEach, filter, map`;

    this.actualizarVista(mensaje);
  }

  private actualizarVista(mensaje: string) {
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

import { I_vCafeteria } from "../interfaces/I_vCafeteria.js";
import Cl_mPedido from "../models/Cl_mPedido.js";

const html = String.raw;

export default class Cl_vCafeteria implements I_vCafeteria {
  private lblStockEmpanadas: HTMLSpanElement;
  private lblStockPastelitos: HTMLSpanElement;
  private lblStockJugos: HTMLSpanElement;
  private lblDineroRecibido: HTMLSpanElement;
  private lblMensaje: HTMLDivElement;
  private btEjemplo: HTMLButtonElement;
  private tbPedidos: HTMLTableSectionElement;

  constructor() {
    this.lblStockEmpanadas = document.getElementById("cafeteria_lblStockEmpanadas") as HTMLSpanElement;
    this.lblStockPastelitos = document.getElementById("cafeteria_lblStockPastelitos") as HTMLSpanElement;
    this.lblStockJugos = document.getElementById("cafeteria_lblStockJugos") as HTMLSpanElement;
    this.lblDineroRecibido = document.getElementById("cafeteria_lblDineroRecibido") as HTMLSpanElement;
    this.lblMensaje = document.getElementById("cafeteria_mensaje") as HTMLDivElement;
    this.btEjemplo = document.getElementById("cafeteria_btEjemplo") as HTMLButtonElement;
    this.tbPedidos = document.getElementById("cafeteria_pedidos") as HTMLTableSectionElement;
  }

  onCargarEjemplo(callback: () => void): void {
    this.btEjemplo.onclick = callback;
  }

  mostrarResumen({
    pedidos,
    stockEmpanadas,
    stockPastelitos,
    stockJugos,
    dineroRecibido,
    mensaje,
  }: {
    pedidos: Cl_mPedido[];
    stockEmpanadas: number;
    stockPastelitos: number;
    stockJugos: number;
    dineroRecibido: number;
    mensaje: string;
  }): void {
    this.tbPedidos.innerHTML = "";
    pedidos.forEach((pedido) => {
      const tr = document.createElement("tr");
      tr.innerHTML = html`
        <td>${pedido.nombre}</td>
        <td>${pedido.tipoComida}</td>
        <td>${pedido.cantidad}</td>
        <td>${pedido.quiereJugo ? "Sí" : "No"}</td>
        <td>Bs. ${pedido.total}</td>
      `;
      this.tbPedidos.appendChild(tr);
    });

    this.lblStockEmpanadas.textContent = String(stockEmpanadas);
    this.lblStockPastelitos.textContent = String(stockPastelitos);
    this.lblStockJugos.textContent = String(stockJugos);
    this.lblDineroRecibido.textContent = String(dineroRecibido);
    this.lblMensaje.textContent = mensaje;
  }
}

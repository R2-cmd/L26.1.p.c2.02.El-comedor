import Cl_mPedido from "../models/Cl_mPedido.js";

export interface I_vCafeteria {
  onCargarEjemplo(callback: () => void): void;
  mostrarResumen(data: {
    pedidos: Cl_mPedido[];
    stockEmpanadas: number;
    stockPastelitos: number;
    stockJugos: number;
    dineroRecibido: number;
    mensaje: string;
  }): void;
}

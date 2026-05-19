import { I_vPedido } from "../interfaces/I_vPedido.js";

export default class Cl_vPedido implements I_vPedido {
  private inNombre: HTMLInputElement;
  private inTipoComida: HTMLSelectElement;
  private inCantidad: HTMLInputElement;
  private inJugo: HTMLInputElement;
  private btAceptar: HTMLButtonElement;
  private formulario: HTMLFormElement;

  constructor() {
    this.formulario = document.getElementById("pedido_form") as HTMLFormElement;
    this.inNombre = document.getElementById("pedido_nombre") as HTMLInputElement;
    this.inTipoComida = document.getElementById("pedido_tipo") as HTMLSelectElement;
    this.inCantidad = document.getElementById("pedido_cantidad") as HTMLInputElement;
    this.inJugo = document.getElementById("pedido_jugo") as HTMLInputElement;
    this.btAceptar = document.getElementById("pedido_btAceptar") as HTMLButtonElement;
  }

  get nombre(): string {
    return this.inNombre.value.trim();
  }

  get tipoComida(): "empanada" | "pastelito" {
    return this.inTipoComida.value === "pastelito" ? "pastelito" : "empanada";
  }

  get cantidad(): number {
    return Math.max(0, parseInt(this.inCantidad.value, 10) || 0);
  }

  get quiereJugo(): boolean {
    return this.inJugo.checked;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = (event) => {
      event.preventDefault();
      callback();
    };
  }

  limpiar(): void {
    this.formulario.reset();
    this.inCantidad.value = "1";
  }
}

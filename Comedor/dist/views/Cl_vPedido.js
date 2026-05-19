export default class Cl_vPedido {
  constructor() {
    this.formulario = document.getElementById("pedido_form");
    this.inNombre = document.getElementById("pedido_nombre");
    this.inTipoComida = document.getElementById("pedido_tipo");
    this.inCantidad = document.getElementById("pedido_cantidad");
    this.inJugo = document.getElementById("pedido_jugo");
    this.btAceptar = document.getElementById("pedido_btAceptar");
  }

  get nombre() {
    return this.inNombre.value.trim();
  }

  get tipoComida() {
    return this.inTipoComida.value === "pastelito" ? "pastelito" : "empanada";
  }

  get cantidad() {
    return Math.max(0, parseInt(this.inCantidad.value, 10) || 0);
  }

  get quiereJugo() {
    return this.inJugo.checked;
  }

  onAceptar(callback) {
    this.btAceptar.onclick = (event) => {
      event.preventDefault();
      callback();
    };
  }

  limpiar() {
    this.formulario.reset();
    this.inCantidad.value = "1";
  }
}

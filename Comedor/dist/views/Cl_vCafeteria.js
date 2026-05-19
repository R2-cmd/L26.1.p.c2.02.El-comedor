export default class Cl_vCafeteria {
  constructor() {
    this.lblStockEmpanadas = document.getElementById("cafeteria_lblStockEmpanadas");
    this.lblStockPastelitos = document.getElementById("cafeteria_lblStockPastelitos");
    this.lblStockJugos = document.getElementById("cafeteria_lblStockJugos");
    this.lblDineroRecibido = document.getElementById("cafeteria_lblDineroRecibido");
    this.lblMensaje = document.getElementById("cafeteria_mensaje");
    this.btEjemplo = document.getElementById("cafeteria_btEjemplo");
    this.tbPedidos = document.getElementById("cafeteria_pedidos");
  }

  onCargarEjemplo(callback) {
    this.btEjemplo.onclick = callback;
  }

  mostrarResumen({ pedidos, stockEmpanadas, stockPastelitos, stockJugos, dineroRecibido, mensaje }) {
    this.tbPedidos.innerHTML = "";

    pedidos.forEach((pedido) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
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

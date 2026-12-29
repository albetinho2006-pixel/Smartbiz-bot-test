const scenarios = {
  shop: {name:"SmartBiz Shop",welcome:"Olá! Bem-vindo à nossa loja. O que procura hoje?",options:[["catalog","Ver catálogo"],["hours","Horário"],["human","Falar com a equipa"]],answers:{catalog:"Temos várias categorias de produtos. Numa versão personalizada, aqui seria apresentado o catálogo e os preços da sua loja.",hours:"O horário de atendimento é configurado com os dados reais do seu negócio.",human:"Claro. Posso encaminhar o seu pedido para a equipa da loja."}},
  restaurant: {name:"SmartBiz Restaurant",welcome:"Olá! Bem-vindo. Gostaria de consultar o menu ou saber mais sobre os nossos serviços?",options:[["catalog","Ver menu"],["hours","Horário"],["human","Falar com a equipa"]],answers:{catalog:"Aqui seria apresentado o menu, os preços e as opções disponíveis do restaurante.",hours:"O horário, as entregas e a área de serviço seriam configurados pelo restaurante.",human:"Vou encaminhar o seu pedido para a equipa do restaurante."}},
  property: {name:"SmartBiz Imóveis",welcome:"Olá! Procura comprar, vender ou arrendar um imóvel?",options:[["catalog","Ver imóveis"],["hours","Marcar visita"],["human","Falar com consultor"]],answers:{catalog:"Posso apresentar imóveis com fotografias, localização, tipologia e preço, depois de o catálogo ser configurado.",hours:"Podemos recolher a sua preferência de dia e horário para a equipa confirmar a visita.",human:"Um consultor poderá continuar o atendimento consigo."}},
  booking: {name:"SmartBiz Booking",welcome:"Olá! Seja bem-vindo. Que serviço pretende agendar?",options:[["catalog","Ver serviços"],["hours","Horários disponíveis"],["human","Falar com a equipa"]],answers:{catalog:"Aqui seriam listados os serviços, descrições e preços definidos pela empresa.",hours:"Podemos recolher a sua preferência de horário. A confirmação depende da agenda real da empresa.",human:"A equipa poderá ajudar a concluir o pedido de marcação."}}
};
const messages = document.getElementById("demo-messages");
const options = document.getElementById("demo-options");
const name = document.getElementById("demo-name");
let current = "shop";
function addMessage(text, type) {
  const node = document.createElement("div");
  node.className = "message " + type;
  node.textContent = text;
  messages.appendChild(node);
  messages.scrollTop = messages.scrollHeight;
}
function renderScenario(key) {
  current = key;
  const data = scenarios[key];
  name.textContent = data.name;
  messages.replaceChildren();
  addMessage(data.welcome, "bot-message");
  options.replaceChildren();
  data.options.forEach(([choice,label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      addMessage(label, "user-message");
      addMessage(data.answers[choice], "bot-message");
    });
    options.appendChild(button);
  });
  document.querySelectorAll(".scenario").forEach(button => {
    const active = button.dataset.scenario === key;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
document.querySelectorAll(".scenario").forEach(button => button.addEventListener("click", () => renderScenario(button.dataset.scenario)));
document.querySelectorAll("[data-demo]").forEach(link => link.addEventListener("click", () => renderScenario(link.dataset.demo)));
document.getElementById("year").textContent = new Date().getFullYear();
renderScenario(current);
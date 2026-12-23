console.log("Blacksmith")

let Container = document.getElementById("container");
Container.style.backgroundImage = "url('Levels/Island1/Blacksmith.png')";
Container.style.backgroundSize = "cover";       // Hace que cubra todo el espacio
Container.style.backgroundPosition = "center";
Container.style.backgroundRepeat = "no-repeat";

let Level = {
  ids: ["1.1", "1.5", "6.13"],
  name: ["Buy Copper Sword", "Buy Silver Sword", "Talk"],
};

for (let i = 0; i < Level.ids.length; i++) {
	
	// 1. Seleccionar el div por su ID
	let contenedor = document.getElementById(Level.ids[i]);
	
	// 2. Crear el elemento botón
	let boton = document.createElement('button');
	
	// 3. Configurar el botón (texto, clase, evento, etc.)
	boton.textContent = Level.name[i];
	
	// Opcional: Añadir una acción al hacer clic
	boton.addEventListener('click', () => {

  if (Level.name[i] === "Buy Copper Sword") {
    BuyCopper()
  }

  if (Level.name[i] === "Buy Silver Sword") {
    BuySilver()
  }

  if (Level.name[i] === "Talk") {
    Talk()
  }

	});

    // 4. Insertar el botón dentro del div
	contenedor.appendChild(boton);

}

function BuyCopper() {

  localStorage.setItem("ChatText", "You bought a Copper Sword");
  localStorage.setItem("ChatDuration", "1000");
  localStorage.setItem("ChatSize", "50px");
  localStorage.setItem("ChatType", "Alert");
}

function BuySilver() {

  localStorage.setItem("ChatText", "You bought a Silver Sword");
  localStorage.setItem("ChatDuration", "1000");
  localStorage.setItem("ChatSize", "50px");
  localStorage.setItem("ChatType", "Alert");
}

function Talk() {
  
  localStorage.setItem("ChatText", "Hello, welcome to my forge. I recomend you buy a sword for your protection.;I form part of the Blacksmith Guild so if you ever go to [ISLAND] island, talk to the Blacksmith there. He is an old friend of mine and he might give you a discount on some of your purchases.;Goodbye!");
  localStorage.setItem("ChatDuration", "1000");
  localStorage.setItem("ChatSize", "30px");
  localStorage.setItem("ChatType", "Buttons");

}

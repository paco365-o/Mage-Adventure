console.log("Shop")

let Container = document.getElementById("container");
Container.style.backgroundImage = "url('Levels/Island1/Shop.png')";
Container.style.backgroundSize = "cover";       // Hace que cubra todo el espacio
Container.style.backgroundPosition = "center";
Container.style.backgroundRepeat = "no-repeat";

/*let Level = {
  ids: ["1.1", "3.1", "5.1"],
  name: ["Throw a Coin", "Throw a Chocolate Bar", "Get some Water"],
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

  if (Level.name[i] === "Throw a Coin") {
    ThrowCoin()
  }

  if (Level.name[i] === "Throw a Chocolate Bar") {
    ThrowChocolateBar()
  }

  if (Level.name[i] === "Get some Water") {
    GetWater()
  }

	});

    // 4. Insertar el botón dentro del div
	contenedor.appendChild(boton);

}

let Coins = 0
let ChocolateBars = 0

function ThrowCoin() {
  Coins += 1

  document.getElementById("2.1").textContent = "You have thrown " + Coins + " Coin/s";
}

function ThrowChocolateBar() {
  ChocolateBars += 1

  document.getElementById("4.1").textContent = "You have thrown " + ChocolateBars + " Chocolate Bar/s";
}

function GetWater() {
  
  if (false) {// Checking for a bucket with a future inventory

    document.getElementById("6.1").textContent = "You got water";

  }

  else {
    document.getElementById("6.1").textContent = "You don't have a bucket";
  }
}*/
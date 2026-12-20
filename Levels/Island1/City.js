console.log("City")

let Container = document.getElementById("container");
Container.style.backgroundImage = "url('Levels/Island1/City.png')";
Container.style.backgroundSize = "cover";       // Hace que cubra todo el espacio
Container.style.backgroundPosition = "center";

let Level = {
  ids: ["4.3", "3.7", "8.12", "13.3", "4.12", "13.12", "12.7"],
  name: ["Shop", "Church", "Blacksmith", "House", "House", "House", "Well"],
  function: ["Levels/Island1/Shop.js", "Church", "Levels/Island1/Blacksmith.js", "House2", "House1", "House3", "Levels/Island1/Well.js"],
  height: ["1250px","1250px", "1250px", "1250px", "1250px", "1250px", "1250px"],
  level: ["Level.html","Level.html", "Level.html", "Level.html", "Level.html", "Level.html", "Level.html"],
  type: ["Area", "Area", "Area", "Area", "Area" ,"Area", "Area"], 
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

    console.log("Pressed")
  localStorage.setItem("ButtonLinkName", Level.name[i]);
  localStorage.setItem("ButtonLinkPath", Level.function[i]);
  localStorage.setItem("ButtonLinkHeight", Level.height[i]);

  console.log(i)
  console.log(Level.height[i])
  localStorage.setItem("ButtonLinkLevel", Level.level[i]);
  localStorage.setItem("ButtonLinkType", Level.type[i]);
  localStorage.setItem("ButtonLink", 1);
	});

    // 4. Insertar el botón dentro del div
	contenedor.appendChild(boton);

    console.log("MHMHHM")

}

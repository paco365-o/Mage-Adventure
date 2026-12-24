
let Inventory
let STORAGE

let MatrixNumber = 1
let SavedSTOMatrix

function FindMatrix() {

    SavedSTOMatrix = localStorage.getItem(`StorageMatrix${MatrixNumber}`);
    STORAGE = SavedSTOMatrix ? JSON.parse(SavedSTOMatrix) : [];

    Create()
}

function ChangeMatrix() {

    localStorage.setItem(`StorageMatrix${MatrixNumber}`, JSON.stringify(STORAGE));
}

Create()

function Create() {

if (!(localStorage.getItem("InventoryMatrix"))) {
    
    Inventory = [

	[ 1, 2, 3, 0, 0],
	[ 0, 0, 0, 0, 0],
	[ 0, 2, 0, 0, 0],
	
]

}

else {
    // Obtenemos el texto guardado
    let SavedINVMatrix = localStorage.getItem('InventoryMatrix');

    // Convertimos de vuelta a matriz (si no existe, devolvemos una matriz vacía por seguridad)
    Inventory = SavedINVMatrix ? JSON.parse(SavedINVMatrix) : [];

    ShowInventory()
}

//STO

if (!(localStorage.getItem(`StorageMatrix${MatrixNumber}`))) {
    
    STORAGE = [

	[ 0, 0, 0, 0, 0, 0, 0, 0],
	[ 0, 0, 0, 0, 0, 0, 0, 0],
	[ 0, 0, 0, 0, 0, 0, 0, 0],
	[ 0, 0, 0, 0, 0, 0, 0, 0],
	[ 0, 0, 0, 0, 0, 0, 0, 0],
	[ 0, 0, 0, 0, 0, 0, 0, 0],
	[ 0, 0, 0, 0, 0, 0, 0, 0],
	[ 0, 0, 0, 0, 0, 0, 0, 0]

    ]

}

else {

    SavedSTOMatrix = localStorage.getItem(`StorageMatrix${MatrixNumber}`);
    STORAGE = SavedSTOMatrix ? JSON.parse(SavedSTOMatrix) : [];
    // Convertimos de vuelta a matriz (si no existe, devolvemos una matriz vacía por seguridad)

    ShowStorage()
}

}

function NextMatrix() {

    MatrixNumber += 1

    document.getElementById("MatrixCounter").textContent = MatrixNumber;

    FindMatrix()
    ShowStorage()
}

function PreviousMatrix() {

    if (MatrixNumber - 1 > 0) {
        MatrixNumber -= 1

        document.getElementById("MatrixCounter").textContent = MatrixNumber;

        FindMatrix()
        ShowStorage
    }
}


// INVENTORY

let INVElementClicked;

let INVOldElement 
let INVNewElement

const inventory = document.getElementById("Inventory");

inventory.addEventListener('click', (event) => {
  // Ignora si el clic fue en el contenedor <fieldset> o en el título <legend>
  if (event.target === inventory) return;

  // Asegura seleccionar el <div> con ID (por si luego metes imágenes o texto dentro)
  INVElementClicked = event.target.closest('div[id]');

  console.log(INVElementClicked)

  INVElementClicked.classList.toggle('inventory_border');

  if (!(INVOldElement)) {
    INVOldElement = INVElementClicked

    console.log(1)
  }

  else if (((INVOldElement) && (!(INVNewElement))) && (INVOldElement != INVNewElement)) {
    INVNewElement = INVElementClicked

    let [OldY, OldX] = INVOldElement.id.toString().split('.').map(Number);
    let [NewY, NewX] = INVNewElement.id.toString().split('.').map(Number);

    console.log(INVOldElement.id)
    console.log(INVNewElement.id)
    
    console.log(OldY)
    console.log(OldX)

    console.log(NewY)
    console.log(NewX)
    
    let OldVal = Inventory[OldY][OldX]
    let NewVal = Inventory[NewY][NewX]

    console.log(OldVal)
    console.log(NewVal)

    Inventory[OldY][OldX] = NewVal
    console.log(Inventory[OldY][OldX])
    Inventory[NewY][NewX] = OldVal
    console.log(Inventory[NewY][OldX])

    console.log(Inventory)

    /*let OldBack = OldElement.style.backgroundImage
    let NewBack = NewElement.style.backgroundImage

    NewElement.style.backgroundImage = OldBack;
    NewElement.style.backgroundRepeat = "no-repeat"; // Evita que se repita
    NewElement.style.backgroundSize = "contain";       // Hace que cubra todo el espacio
    NewElement.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)

    OldElement.style.backgroundImage = NewBack;
    OldElement.style.backgroundRepeat = "no-repeat"; // Evita que se repita
    OldElement.style.backgroundSize = "contain";       // Hace que cubra todo el espacio
    OldElement.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)
    */

    INVOldElement.classList.remove('inventory_border');
    INVNewElement.classList.remove('inventory_border');

    INVOldElement = ""
    INVNewElement = ""

    ShowInventory()

    localStorage.setItem('InventoryMatrix', JSON.stringify(Inventory));

    console.log(2)
  }

});

function ShowInventory() {

    for (let y = 0; y < 3; y++) {

        for (let x = 0; x < 5; x++) {

            let ItemID = Inventory[y][x]
            let Element = document.querySelector(`#Inventory #${CSS.escape(y + "." + x)}`);

            if (ItemID == 1) {
                Element.style.backgroundImage = "url('Textures/Bowl.jpeg')";
            }

            else if (ItemID == 2) {
                Element.style.backgroundImage = "url('Textures/sprite.png')";
            }

            else if (ItemID == 3) {
                Element.style.backgroundImage = "url('Textures/IceCar.png')";
            }

            else if (ItemID == 4) {
                Element.style.backgroundImage = "url('Textures/Bread.png')";
            }

            else if (ItemID == 5) {
                Element.style.backgroundImage = "url('Textures/Tree.png')";
            }

            else {
                Element.style.backgroundImage = "";
            }

            Element.style.backgroundRepeat = "no-repeat"; // Evita que se repita
            Element.style.backgroundSize = "contain";       // Hace que cubra todo el espacio
            Element.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)
        
        }
    }
}

// STORAGE

let STOElementClicked;

let STOOldElement 
let STONewElement

const storage = document.getElementById("Storage");

storage.addEventListener('click', (event) => {
  // Ignora si el clic fue en el contenedor <fieldset> o en el título <legend>
  if (event.target === storage) return;

  // Asegura seleccionar el <div> con ID (por si luego metes imágenes o texto dentro)
  STOElementClicked = event.target.closest('div[id]');

  console.log(STOElementClicked)

  STOElementClicked.classList.toggle('inventory_border');

  if (!(STOOldElement)) {
    STOOldElement = STOElementClicked

    console.log(1)
  }

  else if (((STOOldElement) && (!(STONewElement))) && (STOOldElement != STONewElement)) {
    STONewElement = STOElementClicked

    let [OldY, OldX] = STOOldElement.id.toString().split('.').map(Number);
    let [NewY, NewX] = STONewElement.id.toString().split('.').map(Number);

    console.log(STOOldElement.id)
    console.log(STONewElement.id)
    
    console.log(OldY)
    console.log(OldX)

    console.log(NewY)
    console.log(NewX)
    
    let OldVal = STORAGE[OldY][OldX]
    let NewVal = STORAGE[NewY][NewX]

    console.log(OldVal)
    console.log(NewVal)

    STORAGE[OldY][OldX] = NewVal
    console.log(STORAGE[OldY][OldX])
    STORAGE[NewY][NewX] = OldVal
    console.log(STORAGE[NewY][OldX])

    console.log(STORAGE)

    /*let OldBack = OldElement.style.backgroundImage
    let NewBack = NewElement.style.backgroundImage

    NewElement.style.backgroundImage = OldBack;
    NewElement.style.backgroundRepeat = "no-repeat"; // Evita que se repita
    NewElement.style.backgroundSize = "contain";       // Hace que cubra todo el espacio
    NewElement.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)

    OldElement.style.backgroundImage = NewBack;
    OldElement.style.backgroundRepeat = "no-repeat"; // Evita que se repita
    OldElement.style.backgroundSize = "contain";       // Hace que cubra todo el espacio
    OldElement.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)
    */

    STOOldElement.classList.remove('inventory_border');
    STONewElement.classList.remove('inventory_border');

    STOOldElement = ""
    STONewElement = ""

    ShowStorage()

    ChangeMatrix()

    console.log(2)
  }

});

function ShowStorage() {

    for (let y = 0; y < 8; y++) {

        for (let x = 0; x < 8; x++) {

            let ItemID = STORAGE[y][x]
            let Element = document.querySelector(`#Storage #${CSS.escape(y + "." + x)}`);

            if (ItemID == 1) {
                Element.style.backgroundImage = "url('Textures/Bowl.jpeg')";
            }

            else if (ItemID == 2) {
                Element.style.backgroundImage = "url('Textures/sprite.png')";
            }

            else if (ItemID == 3) {
                Element.style.backgroundImage = "url('Textures/IceCar.png')";
            }

            else if (ItemID == 4) {
                Element.style.backgroundImage = "url('Textures/Bread.png')";
            }

            else if (ItemID == 5) {
                Element.style.backgroundImage = "url('Textures/Tree.png')";
            }

            else {
                Element.style.backgroundImage = "";
            }

            Element.style.backgroundRepeat = "no-repeat"; // Evita que se repita
            Element.style.backgroundSize = "contain";       // Hace que cubra todo el espacio
            Element.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)
        
        }
    }
}

function AddToINV(ElementID) {

    let x

    for (let y = 0; y < 3; y++) {

        for (x = 0; x < 5; x++) {

            if (!(Inventory[y][x])) {

                let [OldY, OldX] = ElementID.toString().split('.').map(Number);

                Inventory[y][x] = STORAGE[OldY][OldX]
                
                STORAGE[OldY][OldX] = 0

                ShowInventory()
                ShowStorage()

                localStorage.setItem('InventoryMatrix', JSON.stringify(Inventory));
                ChangeMatrix()

                break;
            }
        }
    }
}

function AddToSTO(ElementID) {

    let x

    for (let y = 0; y < 8; y++) {

        for (x = 0; x < 8; x++) {


            if (!(STORAGE[y][x])) {

                let [OldY, OldX] = ElementID.toString().split('.').map(Number);

                STORAGE[y][x] = Inventory[OldY][OldX]
                
                Inventory[OldY][OldX] = 0

                ShowInventory()
                ShowStorage()

                localStorage.setItem('InventoryMatrix', JSON.stringify(Inventory));
                ChangeMatrix()

                break;
            }
        }
    }
}

function SendToINV() {

    if ((STOOldElement) && (!(STONewElement))) {

        console.log("DDDD")

        AddToINV(STOOldElement.id)

        STOOldElement.classList.remove('inventory_border');
        STOOldElement = false
    }
}

function SendToSTO() {

    if ((INVOldElement) && (!(INVNewElement))) {

        console.log("DDDD")

        AddToSTO(INVOldElement.id)

        INVOldElement.classList.remove('inventory_border');
        INVOldElement = false
    }
}

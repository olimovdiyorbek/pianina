document.addEventListener("keydown", klavyaturaBasildi);

function klavyaturaBasildi(event){
    let pressedKeyboard = event.key;
    console.log(pressedKeyboard);

switch (pressedKeyboard ){
    case "q":
        new Audio("sounds/Q.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "w":
        new Audio("sounds/W.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "e":
        new Audio("sounds/E.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "r":
        new Audio("sounds/R.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "t":
        new Audio("sounds/T.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "y":
        new Audio("sounds/Y.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "u":
        new Audio("sounds/U.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "i":
        new Audio("sounds/I.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "o":
        new Audio("sounds/O.mp3").play();
        break
}
switch (pressedKeyboard ){
    case "p":
        new Audio("sounds/P.mp3").play();
        break
}

// 1. Klaviaturadan bosilganda
document.addEventListener("keydown", (event) => {
    let key = event.key.toLowerCase();
    let button = document.querySelector(`.${key}`); // Klassi harfga teng bo'lgan tugmani topish
    
    if (button) {
        kuyla(key);
    }
});

// 2. Klaviaturadan qo'yib yuborilganda effektni olish
document.addEventListener("keyup", (event) => {
    let key = event.key.toLowerCase();
    let button = document.querySelector(`.${key}`);
    if (button) {
        button.classList.remove("pressed");
    }
});

// 3. Asosiy funksiya (Ovoz va Effekt)
function kuyla(harf) {
    // Effekt qo'shish
    let activeButton = document.querySelector(`.${harf}`);
    if (activeButton) {
        activeButton.classList.add("pressed");
        
        // Agar tugma sichqoncha bilan bosilsa, 100ms dan keyin effektni o'chirish
        setTimeout(() => {
            activeButton.classList.remove("pressed");
        }, 100);
    }


}



}
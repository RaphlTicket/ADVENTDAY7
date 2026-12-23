const firebaseConfig = {
    apiKey: "AIzaSyBd1y0WqH5ziplkJZoltg9fgx06HA8UzdE",
    authDomain: "advent-day-7.firebaseapp.com",
    databaseURL: "https://advent-day-7-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "advent-day-7",
    appId: "1:1074937722881:web:bc9f0c78d8b214f85f2800",
}

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("decors");

const snowman = document.getElementById("snowman");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const mssgButton = document.getElementById("mssgButton");
const resetButton = document.getElementById("resetButton");

const mailDialog = document.getElementById("mailDialog");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readLetter = document.getElementById("readLetter");
const readName = document.getElementById("readName");
const readMessage = document.getElementById("readMessage");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let letterCount = 0;
let placing = false;


function showLetter(decor) {
    const image = document.createElement("img");
    image.src = decor.picture;
    image.className = "decor";
    image.style.left = decor.x + "%";
    image.style.top = decor.y + "%";
 
    image.addEventListener("click", function () {
        readLetter.src = decor.picture;
        readMessage.textContent = decor.message;
        readName.textContent = "from " + decor.name;
        readBox.showModal();
    });
 
    snowman.appendChild(image);
 
    letterCount = letterCount + 1;
    count.textContent = "Decoration: " + letterCount;
}

notebook.on("child_added", function (snapshot) {
    showLetter(snapshot.val());
});

mssgButton.addEventListener("click", function () {
    placing = true;
    snowman.classList.add("placing");
    hint.hidden = false;
    mssgButton.hidden = true;
    resetButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    snowman.classList.remove("placing");
    hint.hidden = true;
    mssgButton.hidden = false;
    resetButton.hidden = true;
}
 
resetButton.addEventListener("click", stopPlacing);


snowman.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = snowman.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    mailDialog.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='decor']:checked").value;
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
 
    messageInput.value = "";
    mailDialog.close();
});

formCancel.addEventListener("click", function () {
    mailDialog.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});
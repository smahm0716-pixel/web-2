var nameBox = document.getElementById("userName");
var helloBtn = document.getElementById("sayHiBtn");
var welcomeMsg = document.getElementById("titleText");

helloBtn.onclick = function() {
  var user = nameBox.value;
  welcomeMsg.textContent = "Hello " + user + "!";
};

var count = 0;
var counterText = document.getElementById("numDisplay");
var addBtn = document.getElementById("plusBtn");
var subBtn = document.getElementById("minusBtn");
var resetBtn = document.getElementById("clearBtn");

addBtn.onclick = function() {
  count = count + 1;
  counterText.textContent = count;
};

subBtn.onclick = function() {
  count = count - 1;
  counterText.textContent = count;
};

resetBtn.onclick = function() {
  count = 0;
  counterText.textContent = count;
};

var blueBtn = document.getElementById("bgBlue");
var pinkBtn = document.getElementById("bgPink");
var whiteBtn = document.getElementById("bgWhite");

blueBtn.onclick = function() {
  document.body.style.backgroundColor = "lightblue";
};

pinkBtn.onclick = function() {
  document.body.style.backgroundColor = "pink";
};

whiteBtn.onclick = function() {
  document.body.style.backgroundColor = "white";
};

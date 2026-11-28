let db;

document.addEventListener("DOMContentLoaded", () => {
  getDB();
  updateTime();
  document.querySelector(".add-message-button").addEventListener("click", () => {
    addMessage();
  });

  document.querySelector(".add-multiple-message-button").addEventListener("click", () => {
    for (let i = 0; i < 960; i++) {
      addMessage();
    }
  });

  document.querySelector(".add-image-button").addEventListener("click", () => {
    addImage();
  });
});

function addMessage() {
  const main = document.querySelector("main");
  const message = document.querySelector(".message");
  let spaceHeight = document.body.offsetHeight;
  let spaceWidth = document.body.offsetWidth;
  const newMessage = message.cloneNode(true);
  const randomFontSize = Math.round(Math.random() * 64 + 16);
  console.log(randomFontSize);
  newMessage.style.fontSize = randomFontSize + 'px'; // Random font size between 16px and 80px
  newMessage.classList.add("duplicate");
  main.appendChild(newMessage);
  newMessage.style.top = Math.round(Math.random() * spaceHeight - (newMessage.offsetHeight * 0.5)) + 'px';
  newMessage.style.left = Math.round(Math.random() * spaceWidth - (newMessage.offsetWidth * 0.5)) + 'px';
  newMessage.style.opacity = 1;
}

function addImage() {
  const main = document.querySelector("main");
  let spaceHeight = document.body.offsetHeight;
  let spaceWidth = document.body.offsetWidth;
  if (unusedImages.length === 0) {
    unusedImages = [...images];
  }
  const randomIndex = Math.floor(Math.random() * unusedImages.length);
  const imageClass = unusedImages[randomIndex];
  const templateImage = document.querySelector(`.${imageClass}.template`);
  const newImage = templateImage.cloneNode(true);
  newImage.classList.remove("template");
  main.appendChild(newImage);
  newImage.style.top = Math.round(Math.random() * spaceHeight - (newImage.offsetHeight * 0.5)) + 'px';
  newImage.style.left = Math.round(Math.random() * spaceWidth - (newImage.offsetWidth * 0.5)) + 'px';
  newImage.style.opacity = 1;
  unusedImages.splice(randomIndex, 1);
}

function updateTime() {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const d = new Date();
  let month = months[d.getMonth()];
  let day = days[d.getDay()];
  let date = d.getDate();
  let year = d.getFullYear();
  let hours = d.getHours();
  let minutes = d.getMinutes();
  let seconds = d.getSeconds();

  // Format the time to be in 12-hour format with AM/PM
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;

  const formattedDate = `${day}, ${month} ${date}, ${year}, ${hours}:${minutes}:${seconds} ${ampm}`;

  document.querySelector(".date-time").textContent = formattedDate;
  setTimeout(updateTime, 1000);
}

function getDB() {
  const request = indexedDB.open("database");
  request.onerror = () => {
    console.error("Database error: " + request.error);
  };
  request.onsuccess = (event) => {
    db = event.target.result;
  };
  request.onupgradeneeded = (event) => {
    db = event.target.result;
    const objectStore = db.createObjectStore("visits", { keyPath: "id", autoIncrement: true });
    objectStore.createIndex("timestamp", "timestamp", { unique: false });
  }
}

function getLastVisit() {

}

const images = ["clock-1", "clock-2", "clock-3", "clock-4", "clock-5"];
let unusedImages = [...images];

const messages = [
  "You are on the clock.",
  "You are still on the clock.",
  "Keep calm.",
  "Back to work.",
  "Another day, another hour.",
  "Time to stop procrastinating.",
  "Time is money.",
  "Work hard.",
];
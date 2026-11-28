let db;
let counter = 0;

document.addEventListener("DOMContentLoaded", () => {
  //getDB();

  /*
  const d = new Date();
  let hours = d.getHours();
  let minutes = d.getMinutes();
  let seconds = d.getSeconds();
  initializeRandomItems(hours, minutes, seconds);
  */

  updateTime();
  document.querySelector(".add-message-button").addEventListener("click", () => {
    addMessage();
  });

  document.querySelector(".add-multiple-message-button").addEventListener("click", () => {
    for (let i = 0; i < 1214; i++) {
      addMessage();
    }
  });

  document.querySelector(".add-image-button").addEventListener("click", () => {
    addImage();
  });

  document.querySelector(".add-multiple-image-button").addEventListener("click", () => {
    for (let i = 0; i < 64; i++) {
      addImage();
    }
  });

  document.querySelector(".submit-time-button").addEventListener("click", () => {
    const hoursValue = document.querySelector("#hours-input").value;
    const minutesValue = document.querySelector("#minutes-input").value;
    let hours = parseInt(hoursValue);
    let minutes = minutesValue ? parseInt(minutesValue) : 0;
    if (hours >= 0 && hours < 25 && minutes >= 0 && minutes < 60) {
      initializeRandomItems(hours, minutes, 0);
    }
  });
});

function addMessage() {
  const generatedItemsContainer = document.querySelector(".generated-items");
  const message = document.querySelector(".message");
  let spaceHeight = document.body.offsetHeight;
  let spaceWidth = document.body.offsetWidth;
  const newMessage = message.cloneNode(true);
  const randomFontSize = Math.round(Math.random() * 64 + 16);
  newMessage.style.fontSize = randomFontSize + 'px'; // Random font size between 16px and 80px
  newMessage.classList.add("generated");
  generatedItemsContainer.appendChild(newMessage);
  newMessage.style.top = Math.round(Math.random() * spaceHeight - (newMessage.offsetHeight * 0.5)) + 'px';
  newMessage.style.left = Math.round(Math.random() * spaceWidth - (newMessage.offsetWidth * 0.5)) + 'px';
  newMessage.style.opacity = 1;
}

function addImage() {
  const generatedItemsContainer = document.querySelector(".generated-items");
  let spaceHeight = document.body.offsetHeight;
  let spaceWidth = document.body.offsetWidth;

  //Create image wrapper and apppend to main
  const imageWrapper = document.createElement("div");
  imageWrapper.classList.add("image-wrapper");
  generatedItemsContainer.appendChild(imageWrapper);

  // Set random size for the image wrapper
  const randomImageSize = Math.round(Math.random() * 250 + 50); // Random size between 100px and 900px
  imageWrapper.style.width = randomImageSize + 'px';
  imageWrapper.style.height = randomImageSize + 'px';

  // Get random image from unusedImages array and mark it as used
  if (unusedImages.length === 0) {
    unusedImages = [...images];
  }
  const randomIndex = Math.floor(Math.random() * unusedImages.length);
  const imageClass = unusedImages[randomIndex];
  unusedImages.splice(randomIndex, 1);

  // Create new image element from template and append to image wrapper
  const templateImage = document.querySelector(`.${imageClass}.template`);
  const newImage = templateImage.cloneNode(true);
  newImage.classList.add("generated");
  newImage.classList.remove("template");
  imageWrapper.appendChild(newImage);

  // Set random position for the image wrapper
  imageWrapper.style.top = Math.round(Math.random() * spaceHeight - (randomImageSize * 0.5)) + 'px';
  imageWrapper.style.left = Math.round(Math.random() * spaceWidth - (randomImageSize * 0.5)) + 'px';
}

function updateTime() {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // Get current date and time
  const d = new Date();
  let month = months[d.getMonth()];
  let day = days[d.getDay()];
  let date = d.getDate();
  let year = d.getFullYear();
  let hours = d.getHours();
  let minutes = d.getMinutes();
  let seconds = d.getSeconds();

  // Update counter and generate random items based on the current time
  //updateCounter(hours, minutes);

  // Format the time to be in 12-hour format with AM/PM
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;

  // Update the date and time string
  const formattedDate = `${day}, ${month} ${date}, ${year}, ${hours}:${minutes}:${seconds} ${ampm}`;
  document.querySelector(".date-time").textContent = formattedDate;

  setTimeout(updateTime, 1000);
}

function updateCounter(hours, minutes) {
  // If current time is between 9AM and 5PM
  if (hours >= 9 && hours < 17) {
    if (hours === 9 && counter === 600) {
      // Every 10 minutes between 9AM and 10AM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hours === 10 && counter === 300) {
      // Every 5 minutes between 10AM and 11AM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hours >= 11 && hours < 15 && counter === 60) {
      // Every 1 minute between 11AM and 3PM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hours === 15 && counter === 30) {
      // Every 30 seconds between 3PM and 4PM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hours === 16 && minutes < 50 && counter === 10) {
      // Every 10 seconds between 4:00PM and 4:50PM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hours === 16 && minutes >= 50) {
      // Every second between 4:50PM and 5:00PM, generate a random item
      generateRandomItem();
      resetCounter();
    }
    // Update counter
    counter = counter + 1;
  }
  return;
}

function resetCounter() {
  // Reset counter to 0
  counter = 0;
}

function generateRandomItem() {
  // 10% chance of generating an image instead of a message
  const generateImage = Math.random() < 0.1;
  if (generateImage) {
    addImage();
  } else {
    addMessage();
  }
}

function initializeRandomItems(hours, minutes, seconds) {
  // Remove any existing generated items
  clearItems();

  // Generate random items based on elapsed time since 9AM
  let numItems = 0;

  if (hours >= 9 && hours < 17) {
    switch (hours) {
      case 9:
        numItems = Math.floor(minutes / 10);
        break;
      case 10:
        numItems = 6 + Math.floor(minutes / 5);
        break;
      case 11:
      case 12:
      case 13:
      case 14:
        numItems = 18 + (60 * (hours - 11)) +  minutes;
        break;
      case 15:
        numItems = 258 + (minutes * 2);
        break;
      case 16:
        if (minutes < 50) {
          numItems = 378 + (minutes * 6);
        } else {
          numItems = 678 + seconds + (60 * (minutes % 10));
        }
        break;
    }
  }

  for (let i = 0; i < numItems; i++) {
    generateRandomItem();
  }
}

function clearItems() {
  const generatedItemsContainer = document.querySelector(".generated-items");
  generatedItemsContainer.textContent = "";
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
let unusedMessages = [...messages];
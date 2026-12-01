// let db;
let counter = 0;
let hours = 0;
let minutes = 0;
let seconds = 0;
let onClock = true;

let hoursValue;
let minutesValue;

document.addEventListener("DOMContentLoaded", () => {
  //getDB();

  const d = new Date();
  hours = d.getHours();
  minutes = d.getMinutes();
  seconds = d.getSeconds();
  onClock = hours >= 9 && hours < 17;
  initializeRandomItems(hours, minutes, seconds);

  updateTime();
  document.querySelector(".add-message-button").addEventListener("click", () => {
    addMessage();
  });

  document.querySelector(".add-image-button").addEventListener("click", () => {
    addImage();
  });

  document.querySelector(".add-item-button").addEventListener("click", () => {
    generateRandomItem();
  });

  document.querySelector(".add-multiple-item-button").addEventListener("click", () => {
    for (let i = 0; i < 100; i++) {
      generateRandomItem();
    }
  });

  document.querySelector(".clear-button").addEventListener("click", () => {
    clearItems();
  });

  document.querySelector(".submit-time-button").addEventListener("click", () => {
    hoursValue = document.querySelector("#hours-input").value;
    minutesValue = document.querySelector("#minutes-input").value;
    if (!hoursValue && !minutesValue) {
      initializeRandomItems(hours, minutes, seconds);
    } else {
      let hoursValueInt = hoursValue ? parseInt(hoursValue) : 0;
      let minutesValueInt = minutesValue ? parseInt(minutesValue) : 0;
      if (hoursValueInt >= 0 && hoursValueInt < 25 && minutesValueInt >= 0 && minutesValueInt < 60) {
        initializeRandomItems(hoursValueInt, minutesValueInt, 0);
      }
    }
  });
});

function addMessage() {
  const generatedItemsContainer = document.querySelector(".generated-items");
  const message = document.querySelector(".message");
  let spaceHeight = document.body.offsetHeight;
  let spaceWidth = document.body.offsetWidth;

  const newMessage = message.cloneNode(true);
  newMessage.classList.remove("content-on");
  newMessage.classList.add("generated");

  // Update active messages
  if (onClock) {
    activeMessages = messages.slice(0, Math.min(messages.length, hours - 8));
  }

  // Get random message from pool of unused messages
  if (unusedMessages.length === 0) {
    unusedMessages = [...activeMessages];
  }
  const randomMessageIndex = Math.floor(Math.random() * unusedMessages.length);
  newMessage.textContent = unusedMessages[randomMessageIndex];
  unusedMessages.splice(randomMessageIndex, 1);

  // Get random font size
  const randomFontSize = Math.round(Math.random() * 64 + 16);
  newMessage.style.fontSize = randomFontSize + 'px'; // Random font size between 16px and 80px

  // Get random font
  const randomFontIndex = Math.floor(Math.random() * fonts.length);
  newMessage.classList.add(fonts[randomFontIndex]);

  // Append message and position
  generatedItemsContainer.appendChild(newMessage);
  newMessage.style.top = `calc(${Math.round(Math.random() * 100)}% - ${Math.round(newMessage.offsetHeight * 0.5)}px)`;
  newMessage.style.left = `calc(${Math.round(Math.random() * 100)}% - ${Math.round(newMessage.offsetWidth * 0.5)}px)`;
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
  imageWrapper.style.top = `calc(${Math.round(Math.random() * 100)}% - ${Math.round(randomImageSize * 0.5)}px)`;
  imageWrapper.style.left = `calc(${Math.round(Math.random() * 100)}% - ${Math.round(randomImageSize * 0.5)}px)`;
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
  hours = d.getHours();
  minutes = d.getMinutes();
  seconds = d.getSeconds();

  if (hours === 9 && minutes === 0 && seconds === 0) {
    openOffice();
  }

  // If time is exactly 5:00:00 PM, start transition
  if (hours === 17 && minutes === 0 && seconds === 0) {
    closeOffice();
  }

  // Update counter and generate random items based on the current time
  updateCounter();

  // Format the time to be in 12-hour format with AM/PM
  const ampm = hours >= 12 ? 'PM' : 'AM';
  let formattedHours = hours % 12;
  formattedHours = formattedHours ? formattedHours : 12; // the hour '0' should be '12'
  let formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
  let formattedSeconds = seconds < 10 ? '0' + seconds : seconds;

  // Update the date and time string
  const formattedDate = `${day}, ${month} ${date}, ${year}, ${formattedHours}:${formattedMinutes}:${formattedSeconds} ${ampm}`;
  document.querySelector(".date-time").textContent = formattedDate;

  setTimeout(updateTime, 1000);
}

function closeOffice() {
  onClock = false;
  document.querySelector(".transition-circle").classList.add("active");
  setTimeout(handleOff, 2000);
}

function handleOff() {
  clearItems();
  document.querySelector(".transition-circle").classList.remove("active");
  document.body.classList.add("off");
  const d = new Date();
  let day = d.getDay();
  const workMessage = document.querySelector("#work-message");
  if (day < 5) {
    workMessage.textContent = "Work will start tomorrow at 9:00 a.m.";
  } else {
    workMessage.textContent = "Work will start on Monday at 9:00 a.m.";
  }
}

function openOffice() {
  onClock = true;
  handleOn();
}

function handleOn() {
  document.body.classList.remove("off");
}

function updateCounter() {
  let hoursCounter = hoursValue ? parseInt(hoursValue) : hours;
  let minutesCounter = hoursValue ? minutesValue ? parseInt(minutesValue) : 0 : minutes;
  // If current time is between 9AM and 5PM
  if (onClock) {
    if (hoursCounter === 9 && counter >= 600) {
      // Every 10 minutes between 9AM and 10AM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hoursCounter === 10 && counter >= 300) {
      // Every 5 minutes between 10AM and 11AM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hoursCounter >= 11 && hours < 15 && counter >= 60) {
      // Every 1 minute between 11AM and 3PM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hoursCounter === 15 && counter >= 30) {
      // Every 30 seconds between 3PM and 4PM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hoursCounter === 16 && minutesCounter < 50 && counter >= 10) {
      // Every 10 seconds between 4:00PM and 4:50PM, generate a random item
      generateRandomItem();
      resetCounter();
    } else if (hoursCounter === 16 && minutesCounter >= 50 && counter >= 1) {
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
  if (hours >= 9 && hours < 17) {
    if (!onClock) {
      openOffice();
    }
    // Remove any existing generated items
    clearItems();

    // Generate random items based on elapsed time since 9AM
    let numItems = 0;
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
    for (let i = 0; i < numItems; i++) {
      generateRandomItem();
    }
  } else {
    if (onClock) {
      closeOffice();
    }
  }
}

function clearItems() {
  const generatedItemsContainer = document.querySelector(".generated-items");
  generatedItemsContainer.textContent = "";
}

// function getDB() {
//   const request = indexedDB.open("database");
//   request.onerror = () => {
//     console.error("Database error: " + request.error);
//   };
//   request.onsuccess = (event) => {
//     db = event.target.result;
//   };
//   request.onupgradeneeded = (event) => {
//     db = event.target.result;
//     const objectStore = db.createObjectStore("visits", { keyPath: "id", autoIncrement: true });
//     objectStore.createIndex("timestamp", "timestamp", { unique: false });
//   }
// }

// function getLastVisit() {

// }

const images = ["clock-1", "clock-2", "clock-3", "clock-4", "clock-5"];
let unusedImages = [...images];

const messages = [
  "You are on the clock.",
  "You are still on the clock.",
  "Another day, another hour.",
  "Work hard.",
  "Keep calm.",
  "Time to stop procrastinating.",
  "Back to work.",
  "Time is money.",
];
let activeMessages = [
  "You are on the clock.",
];
let unusedMessages = [...activeMessages];

const fonts = [
  "times-bold",
  "anton-regular",
  "courier-prime-regular"
]
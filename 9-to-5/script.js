let db;

let counter = 0;
let hours = 0;
let minutes = 0;
let seconds = 0;
let onClock = true;

let hoursValue;
let minutesValue;

let lastViewedDate;

document.addEventListener("DOMContentLoaded", () => {

  // Get current time
  const d = new Date();
  lastViewedDate = d;
  hours = d.getHours();
  minutes = d.getMinutes();
  seconds = d.getSeconds();

  // If current time is outside of working hours, set initial state to off
  onClock = hours >= 9 && hours < 17;
  if (!onClock) {
    handleOff();
  }

  // Initialize items based on current time
  initializeItems(d);

  // Start the clock
  updateTime();

  /* Test button click handlers */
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

  /* Handle switching tabs */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      // If tab is hidden, set last viewed date to current date
      lastViewedDate = new Date();
    } else {
      // If tab is not hidden, update state based on current date
      const d = new Date();
      updateRandomItems(d, lastViewedDate);
    }
  });
});

// Creates a new message and adds it to the items container
function addMessage() {
  const generatedItemsContainer = document.querySelector(".generated-items");
  const message = document.querySelector(".message");

  // Clone the template message
  const newMessage = message.cloneNode(true);
  newMessage.classList.remove("content-on");
  newMessage.classList.add("generated");

  // Update active messages based on current time
  if (hours >= 9 && hours < 17) {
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

  // Append message and position message
  generatedItemsContainer.appendChild(newMessage);
  newMessage.style.top = `calc(${Math.round(Math.random() * 100)}% - ${Math.round(newMessage.offsetHeight * 0.5)}px)`;
  newMessage.style.left = `calc(${Math.round(Math.random() * 100)}% - ${Math.round(newMessage.offsetWidth * 0.5)}px)`;
  newMessage.style.opacity = 1;

  // Add new message to database
  if (db) {
    const transaction = db.transaction("items", "readwrite");
    transaction.oncomplete = () => {
      //...
    }
    transaction.onerror = () => {
      //...
    }
    const objectStore = transaction.objectStore("items");
    const request = objectStore.add({
      date: new Date().toDateString(),
      html: newMessage.outerHTML,
    })
    request.onsuccess = () => { 
      //...
    }
    request.onerror = () => {
      console.log("Error adding message to DB");
    }
  } else {
    console.log("Error finding DB");
  }
}

// Creates a new image and adds it to the items container
function addImage() {
  const generatedItemsContainer = document.querySelector(".generated-items");

  // Create image wrapper and apppend to container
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

  // Add image wrapper to database
  if (db) {
    const transaction = db.transaction("items", "readwrite");
    transaction.oncomplete = () => {
      //...
    }
    transaction.onerror = () => {
      //...
    }
    const objectStore = transaction.objectStore("items");
    const request = objectStore.add({
      date: new Date().toDateString(),
      html: imageWrapper.outerHTML,
    })
    request.onsuccess = () => { 
      //...
    }
    request.onerror = () => {
      console.log("Error adding message to DB");
    }
  } else {
    console.log("Error finding DB");
  }
}

// Update clock, counter, state based on user's current time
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

  // If time is exactly 9:00:00 AM, start transition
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

  // After 1 second, recall function
  setTimeout(updateTime, 1000);
}

/* Transitions from open to closed */
function closeOffice() {
  document.querySelector(".transition-circle").classList.add("active");
  setTimeout(handleOff, 2000);
}

/* Clears all items and update content for off screen based on current day */
function handleOff() {
  onClock = false;
  clearItems(() => {
    document.querySelector(".transition-circle").classList.remove("active");
    document.body.classList.add("off");
    const d = new Date();
    let day = d.getDay();
    const workMessage = document.querySelector("#work-message");
    if (day < 5) { // TRUE if day is not Friday nor Saturday
      workMessage.textContent = "Work will start at 9:00 a.m.";
    } else {
      workMessage.textContent = "Work will start at 9:00 a.m. on Monday.";
    }
  });
}

/* Transitions from closed to open */
function openOffice() {
  const transitionCircle = document.querySelector(".transition-circle");
  transitionCircle.classList.add("white");
  transitionCircle.classList.add("active");
  setTimeout(handleOn, 2000);
}

/* Changes look of website to show on status */
function handleOn() {
  onClock = true;
  const transitionCircle = document.querySelector(".transition-circle");
  transitionCircle.classList.remove("white");
  transitionCircle.classList.remove("active");
  document.body.classList.remove("off");
}

/* Determines whether or not to generate an item based on counter value */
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
    } else if (hoursCounter >= 11 && hoursCounter < 15 && counter >= 60) {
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

/* Resets counter value to 0 */
function resetCounter() {
  counter = 0;
}

/* Generates either an item or an image */
function generateRandomItem() {
  // 10% chance of generating an image instead of a message
  const generateImage = Math.random() < 0.1;
  if (generateImage) {
    addImage();
  } else {
    addMessage();
  }
}

/* Initialize database value and populate container with items */
function initializeItems(date) {
  const generatedItemsContainer = document.querySelector(".generated-items");
  let request = window.indexedDB.open("items", 1);
  request.onerror = () => {
    console.log("Error accessing database");
  };
  // Create database
  request.onupgradeneeded = (event) => {
    db = event.target.result;
    const objectStore = db.createObjectStore("items", { keyPath: "id", autoIncrement: true });
    objectStore.createIndex("date", "date", { unique: false });
    objectStore.createIndex("html", "html", { unique: false });
  }
  // Access database
  request.onsuccess = (event) => {
    db = event.target.result;
    const hours = date.getHours();
    let firstChecked = false;
    let keepData = false;
    if (hours >= 9 && hours < 17) {
      if (!onClock) {
        handleOn();
      }
      // Iterate through items database and add to generatedItemsContainer
      const objectStore = db.transaction("items").objectStore("items");
      objectStore.openCursor().onsuccess = (event) => {
        const cursor = event.target.result;
        if (cursor) {
          // If first item has not been checked
          if (!firstChecked) {
            // True if current date string does not match date of first item in database
            if (date.toDateString() !== cursor.value.date) {
              // Clear database
              const clearRequest = db.transaction("items", "readwrite").objectStore("items").clear();
              clearRequest.onsuccess = () => {
                // Initialize container with randomly generated items
                initializeRandomItems(hours, date.getMinutes(), date.getSeconds());
              }
            } else {
              // If data matches current date, add this item to the container and continue
              keepData = true;
              generatedItemsContainer.innerHTML += cursor.value.html;
              cursor.continue();
            }
            // Mark first item as checked
            firstChecked = true;
          } else if (keepData) {
            // Add rest of the items to the container
            generatedItemsContainer.innerHTML += cursor.value.html;
            cursor.continue();
          }
        }
        // If the container is empty, initialize container with randomly generated items
        if (generatedItemsContainer.children.length === 0) {
          initializeRandomItems(hours, date.getMinutes(), date.getSeconds());
        }
      }
    } else {
      if (onClock) {
        handleOff();
      }
    }
  }
}

/* Initializes state by generating an amount of items based on inputted time */
function initializeRandomItems(hours, minutes, seconds) {
  if (hours >= 9 && hours < 17) {
    if (!onClock) {
      handleOn();
    }

    // Remove any existing generated items
    clearItems(() => {
      // Generate random items based on elapsed time since 9AM
      const numItems = getNumItems(hours, minutes, seconds);
      for (let i = 0; i < numItems; i++) {
        generateRandomItem();
      }
    });
    
  } else {
    if (onClock) {
      handleOff();
    }
  }
}

/* Updates state by generating amount of items in elapsed time since last viewed date */
function updateRandomItems(currentDate, lastViewedDate) {
  let currentDateHours, currentDateMinutes, currentDateSeconds, lastViewedDateHours, lastViewedDateMinutes, lastViewedDateSeconds;
  currentDateHours = currentDate.getHours();
  currentDateMinutes = currentDate.getMinutes();
  currentDateSeconds = currentDate.getSeconds();
  lastViewedDateHours = lastViewedDate.getHours();
  lastViewedDateMinutes = lastViewedDate.getMinutes();
  lastViewedDateSeconds = lastViewedDate.getSeconds();
  if (currentDateHours >= 9 && currentDateHours < 17) {
    // True if current day does not match last viewed day OR last viewed time is outside of working hours
    if ((currentDate.toDateString() !== lastViewedDate.toDateString()) || (lastViewedDateHours < 9 || lastViewedDateHours >= 17)) {
      lastViewedDateHours = 9;
      lastViewedDateMinutes = 0;
      lastViewedDateSeconds = 0;
    } 
    if (!onClock) {
      handleOn();
      // Clear existing items 
      clearItems(() => {
        // Generate random items based on elapsed time since last viewed date
        const numItems = getNumItems(currentDateHours, currentDateMinutes, currentDateSeconds) - getNumItems(lastViewedDateHours, lastViewedDateMinutes, lastViewedDateSeconds);
        for (let i = 0; i < numItems; i++) {
          generateRandomItem();
        }
      })
    } else {
      // Generate random items based on elapsed time since last viewed date
      const numItems = getNumItems(currentDateHours, currentDateMinutes, currentDateSeconds) - getNumItems(lastViewedDateHours, lastViewedDateMinutes, lastViewedDateSeconds);
      for (let i = 0; i < numItems; i++) {
        generateRandomItem();
      }
    }
  } else {
    if (onClock) {
      handleOff();
    }
  }
}

/* Returns number of items that should exist in container based on inputted time */
function getNumItems(hours, minutes, seconds) {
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
  return numItems;
}

/* Clears the items container */
function clearItems(callback) {
  if (db) {
    const transaction = db.transaction("items", "readwrite");
    const objectStore = transaction.objectStore("items");
    const request = objectStore.clear();
    request.onsuccess = () => {
      const generatedItemsContainer = document.querySelector(".generated-items");
      generatedItemsContainer.textContent = "";
      callback?.();
    }
  } else {
    const generatedItemsContainer = document.querySelector(".generated-items");
    generatedItemsContainer.textContent = "";
    callback?.();
  }
}

/* *** DATA *** */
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
  "times-regular",
  "times-bold",
  "arial-regular",
  "arial-bold",
  "calibri-regular",
  "calibri-bold",
  "aptos-regular",
  "aptos-bold",
]
// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyD1QXP8VgCTADGWiSK6rRGoSFae8LO3Ypc",
    authDomain: "shadownetchat.firebaseapp.com",
    databaseURL: "https://shadownetchat-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "shadownetchat",
    storageBucket: "shadownetchat.firebasestorage.app",
    messagingSenderId: "30436525751",
    appId: "1:30436525751:web:38ab2838a7249b508eef32",
    measurementId: "G-HZLTKPXDKF"
};

// Initialize Firebase only if config is somewhat valid to avoid immediate errors 
// when the user hasn't set it yet.
let database;
try {
    firebase.initializeApp(firebaseConfig);
    database = firebase.database();
} catch (e) {
    console.warn("Firebase not properly configured yet. Please update firebaseConfig.");
}

// DOM Elements
const usernameInput = document.getElementById('usernameInput');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const sosBtn = document.getElementById('sosBtn');
const messageArea = document.getElementById('messageArea');

// SOS Modal Elements
const sosModal = document.getElementById('sosModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const customSmsNumber = document.getElementById('customSmsNumber');
const sendSmsBtn = document.getElementById('sendSmsBtn');
const sendWaBtn = document.getElementById('sendWaBtn');

// Mesh Prototype Elements
const p2pCallBtn = document.getElementById('p2pCallBtn');
const p2pMsgBtn = document.getElementById('p2pMsgBtn');
const meshContactNumber = document.getElementById('meshContactNumber');
const meshCountryCode = document.getElementById('meshCountryCode');

// Generate a random default username
usernameInput.value = "User_" + Math.floor(Math.random() * 10000);

// Function to format timestamp
function formatTime(timestamp) {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    return `${month}/${day}/${year} ${hours}:${minutes} ${ampm}`;
}

// Function to append a message to the UI
function displayMessage(messageData, messageKey) {
    const msgElement = document.createElement('div');
    msgElement.classList.add('message');
    if (messageKey) {
        msgElement.dataset.id = messageKey;
    }
    msgElement.dataset.timestamp = messageData.timestamp;

    if (messageData.isSos) {
        msgElement.classList.add('sos-message');
    }

    const header = document.createElement('div');
    header.classList.add('message-header');

    const userSpan = document.createElement('span');
    userSpan.classList.add('message-user');
    userSpan.textContent = messageData.user;

    const timeSpan = document.createElement('span');
    timeSpan.classList.add('message-time');
    timeSpan.textContent = messageData.timestamp ? formatTime(messageData.timestamp) : '';

    header.appendChild(userSpan);
    header.appendChild(timeSpan);

    // Add delete button if the message belongs to the current user
    const currentUser = usernameInput.value.trim();
    if (messageKey && messageData.user === currentUser) {
        const deleteBtn = document.createElement('span');
        deleteBtn.innerHTML = '🗑️';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.title = 'Delete message';
        deleteBtn.addEventListener('click', () => {
            if (confirm("Delete this message?")) {
                database.ref('messages').child(messageKey).remove();
            }
        });
        header.appendChild(deleteBtn);
    }

    const textDiv = document.createElement('div');
    textDiv.classList.add('message-text');
    textDiv.textContent = messageData.text;

    msgElement.appendChild(header);
    msgElement.appendChild(textDiv);

    messageArea.appendChild(msgElement);

    // Auto-scroll to the latest message
    messageArea.scrollTop = messageArea.scrollHeight;
}

// Function to send a standard message
function sendMessage() {
    const user = usernameInput.value.trim();
    const text = messageInput.value.trim();

    // Prevent empty messages
    if (text === "") return;
    if (user === "") {
        alert("Please enter a username First!");
        return;
    }

    const newMessage = {
        user: user,
        text: text,
        timestamp: Date.now(),
        isSos: false
    };

    // Push to Firebase Realtime Database
    if (database && firebaseConfig.apiKey !== "YOUR_API_KEY") {
        database.ref('messages').push(newMessage);
    } else {
        // Fallback local display if Firebase isn't configured for demo purposes
        displayMessage(newMessage, 'local-' + Date.now());
    }

    // Clear input field after sending
    messageInput.value = "";
    messageInput.focus();
}


// 2 hours in milliseconds
const EXPIRATION_TIME_MS = 2 * 60 * 60 * 1000;

// Listen for new messages from Firebase
if (database && firebaseConfig.apiKey !== "YOUR_API_KEY") {

    database.ref('messages').on('child_added', (snapshot) => {
        const messageData = snapshot.val();
        const timeSinceSent = Date.now() - messageData.timestamp;

        if (timeSinceSent > EXPIRATION_TIME_MS) {
            // Message is too old, silently delete it from the database
            database.ref('messages').child(snapshot.key).remove();
        } else {
            // Display normal message
            displayMessage(messageData, snapshot.key);

            // Set a timer to delete this message exactly when it turns 2 hours old
            setTimeout(() => {
                database.ref('messages').child(snapshot.key).remove();
            }, EXPIRATION_TIME_MS - timeSinceSent);
        }
    });

    database.ref('messages').on('child_removed', (snapshot) => {
        const messageKey = snapshot.key;
        const msgElement = document.querySelector(`.message[data-id="${messageKey}"]`);
        if (msgElement) {
            msgElement.remove();
        }
    });
}

// Event Listeners
sendBtn.addEventListener('click', sendMessage);

// Allow pressing 'Enter' to send
messageInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// SOS Modal logic
sosBtn.addEventListener('click', () => {
    sosModal.classList.remove('hidden');
    sosModal.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
    sosModal.classList.add('hidden');
    sosModal.style.display = 'none';
});


sendSmsBtn.addEventListener('click', () => {
    const code = document.getElementById('countryCode').value;
    let num = customSmsNumber.value.trim();
    if (num.length >= 7) {
        let fullNum = code + num.replace(/\D/g, '');
        const msg = encodeURIComponent("🚨 URGENT: I need help! This is an SOS emergency and my location might be compromised!");
        const isIOS = /iPad|iPhone|iPod/.test(navigator.platform) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        const separator = isIOS ? '&' : '?';
        const link = document.createElement('a');
        link.href = `sms:+${fullNum}${separator}body=${msg}`;
        link.click();
    } else {
        alert("Please enter a valid phone number.");
    }
});

sendWaBtn.addEventListener('click', () => {
    const code = document.getElementById('countryCode').value;
    let num = customSmsNumber.value.trim();
    if (num.length >= 7) {
        let fullNum = code + num.replace(/\D/g, '');
        const msg = encodeURIComponent("🚨 URGENT: I need help! This is an SOS emergency and my location might be compromised!");
        window.open(`https://wa.me/${fullNum}?text=${msg}`, '_blank');
    } else {
        alert("Please enter a valid phone number.");
    }
});

// Mesh P2P Prototype Listeners
p2pCallBtn.addEventListener('click', () => {
    const num = meshContactNumber.value;
    const code = meshCountryCode.value;
    if (num) {
        alert('Prototype: Initiating secure Peer-to-Peer audio call to ' + code + num + ' over mesh network. Bypassing cell towers...');
    } else {
        alert('Please enter a number to call via mesh.');
    }
});

p2pMsgBtn.addEventListener('click', () => {
    const num = meshContactNumber.value;
    const code = meshCountryCode.value;
    if (num) {
        alert('Prototype: Opening encrypted Peer-to-Peer direct message channel to ' + code + num + ' over mesh.');
    } else {
        alert('Please enter a number to message via mesh.');
    }
});

// Periodically check for expired messages that might have missed their timeout (e.g. device sleep)
setInterval(() => {
    const now = Date.now();
    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => {
        const timestamp = parseInt(msg.dataset.timestamp, 10);
        if (timestamp && (now - timestamp > EXPIRATION_TIME_MS)) {
            const messageKey = msg.dataset.id;
            if (messageKey && database && firebaseConfig.apiKey !== "YOUR_API_KEY") {
                database.ref('messages').child(messageKey).remove();
            } else {
                msg.remove(); // Local fallback
            }
        }
    });
}, 60000); // Check every minute

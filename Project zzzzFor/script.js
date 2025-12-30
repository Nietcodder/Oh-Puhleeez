/* ================================
   CONTACT FORM – EMAILJS
================================ */

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const msg = document.getElementById("formMsg");

  emailjs
    .send(
      "service_qlplumg",   // Your Service ID
      "template_o0oeg8w",  // Your Template ID
      {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value,
      }
    )
    .then(() => {
      msg.style.color = "#a5f3fc";
      msg.textContent = "Message sent successfully!";
      document.getElementById("contactForm").reset();
    })
    .catch((error) => {
      msg.style.color = "red";
      msg.textContent = "Failed to send message. Please try again.";
      console.error("EmailJS Error:", error);
    });
});



//    AI CHATBOT – DUMMY LOGIC

// Elements
const openChat = document.getElementById("openChat");
const closeChat = document.getElementById("closeChat");
const chatbot = document.querySelector(".chatbot-container");
const sendBtn = document.getElementById("sendMsg");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

// Open / Close chatbot
openChat.addEventListener("click", () => {
  chatbot.style.display = "flex";
});

closeChat.addEventListener("click", () => {
  chatbot.style.display = "none";
});

// Send message
sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  // Simulate thinking delay
  setTimeout(() => {
    const reply = getBotReply(text);
    addMessage(reply, "bot");
  }, 700);
}

// Add message to UI
function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = type === "user" ? "user-msg" : "bot-msg";
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Simple dummy AI responses
function getBotReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes("course")) {
    return "We offer IPMAT, CUET, and CLAT preparation with experienced mentors.";
  }

  if (msg.includes("fee") || msg.includes("price")) {
    return "Our fees are affordable and flexible. You can book a free demo to know more.";
  }

  if (msg.includes("demo")) {
    return "You can book a free demo using the contact form below.";
  }

  if (msg.includes("result") || msg.includes("selection")) {
    return "We have helped 500+ students secure admissions in top colleges.";
  }

  if (msg.includes("contact") || msg.includes("call")) {
    return "Please leave your details in the contact form and our team will call you back.";
  }

  return "That’s a good question! Please contact us for detailed guidance.";
}

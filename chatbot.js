const currentStudent = JSON.parse(localStorage.getItem("currentStudent") || "null");

const userEmail = currentStudent?.email || "";
if (!userEmail) {
    alert("Please login first to use the AI Career Assistant.");
    window.location.href = "login.html";
}

let conversationId = localStorage.getItem("conversationId_" + userEmail) || "";

const input = document.getElementById("userMessage");
const chatMessages = document.getElementById("chatMessages");
const sendButton = document.getElementById("sendButton");

function formatReply(text) {
    let reply = text.replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;");

    reply = reply.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    reply = reply.replace(/^###\s*(.*)$/gm, "<strong>$1</strong>");
    reply = reply.replace(/^##\s*(.*)$/gm, "<strong>$1</strong>");
    reply = reply.replace(/^#\s*(.*)$/gm, "<strong>$1</strong>");
    reply = reply.replace(/^(\d+)\.\s*(.*)$/gm, "<strong>$1.</strong> $2");
    reply = reply.replace(/^-\s*(.*)$/gm, "• $1");
    reply = reply.replace(/\n/g, "<br>");

    return reply;
}

function addMessage(role, content) {
    const div = document.createElement("div");

    div.className = role === "user"
        ? "user-message"
        : "bot-message";

    div.innerHTML = formatReply(content);

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return div;
}

// Load old messages when chatbot opens
async function loadChatHistory() {
    chatMessages.innerHTML = "";

    if (!conversationId) {
        addMessage(
            "assistant",
            "Hello! 👋 Welcome to AI Career Assistant. How can I help you with your career today?"
        );
        return;
    }

    try {
        const response = await fetch(
   "http://127.0.0.1:5000/chat/history?conversation_id=" +
encodeURIComponent(conversationId) +
"&email=" + encodeURIComponent(userEmail)
        );

        if (!response.ok) {
            throw new Error("Unable to load chat history.");
        }

        const data = await response.json();

        if (!data.messages || data.messages.length === 0) {
            addMessage(
                "assistant",
                "Hello! 👋 Welcome to AI Career Assistant. How can I help you with your career today?"
            );
            return;
        }

        data.messages.forEach(item => {
            addMessage(item.role, item.content);
        });

    } catch (error) {
        console.error("History Error:", error);

        addMessage(
            "assistant",
            "Welcome back! You can ask your career questions here."
        );
    }
}


async function sendMessage() {
    const message = input.value.trim();

    if (!message || sendButton.disabled) {
        return;
    }

    addMessage("user", message);

    input.value = "";
    sendButton.disabled = true;

    const loadingDiv = document.createElement("div");
    loadingDiv.className = "bot-message";
    loadingDiv.textContent = "Thinking...";
    chatMessages.appendChild(loadingDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    const controller = new AbortController();
    const timeout = setTimeout(
        () => controller.abort(),
        190000
    );

    try {
        const response = await fetch(
            "http://127.0.0.1:5000/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                
body: JSON.stringify({
    message: message,
    email: userEmail,
    conversation_id: conversationId
}),                signal: controller.signal
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Server error.");
        }

        conversationId = data.conversation_id;
       localStorage.setItem("conversationId_" + userEmail, conversationId);

        loadingDiv.innerHTML = formatReply(
            data.reply || "No response received."
        );

    } catch (error) {
        if (error.name === "AbortError") {
            loadingDiv.textContent =
                "Response is taking too long. Please try again.";
        } else {
            loadingDiv.textContent = error.message;
        }

    } finally {
        clearTimeout(timeout);
        sendButton.disabled = false;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}


// Press Enter to send
input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});


// Load conversation when page opens
loadChatHistory();

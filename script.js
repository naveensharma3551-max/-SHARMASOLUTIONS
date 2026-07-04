require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// CHECK KEY
console.log("KEY CHECK:", process.env.OPENAI_API_KEY ? "LOADED" : "MISSING");

// OPENAI CLIENT
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// CHAT API
app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: `
You are Sharma Solutions AI assistant.
Answer ONLY about:
CCTV cameras, Hikvision, CP Plus, Dahua,
DVR, NVR, networking, biometric systems,
home security, installation and pricing.
Be short, clear, professional.
                    `
                },
                {
                    role: "user",
                    content: message
                }
            ]
        });

        res.json({
            reply: response.choices[0].message.content
        });

    } catch (err) {
        console.log(err);
        res.json({ reply: "Server error" });
    }
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
const chatButton = document.getElementById("chatButton");
const chatWindow = document.getElementById("chatWindow");
const closeChat = document.getElementById("closeChat");

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

// OPEN CLOSE CHAT
chatButton.onclick = () => chatWindow.classList.remove("hidden");
closeChat.onclick = () => chatWindow.classList.add("hidden");

// ADD MESSAGE
function addMessage(text, sender) {
    const div = document.createElement("div");

    div.style.margin = "10px";
    div.style.padding = "10px";
    div.style.borderRadius = "10px";
    div.style.maxWidth = "80%";

    div.style.background = sender === "user" ? "#0b63ce" : "#eee";
    div.style.color = sender === "user" ? "white" : "#000";
    div.style.marginLeft = sender === "user" ? "auto" : "0";

    div.innerText = text;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// BOT CALL
async function botReply(message) {
    addMessage("Thinking...", "bot");

    try {
        const res = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });

        const data = await res.json();

        chatMessages.lastChild.remove();
        addMessage(data.reply, "bot");

    } catch (err) {
        chatMessages.lastChild.remove();
        addMessage("Server error", "bot");
    }
}

// SEND BUTTON
sendBtn.onclick = () => {
    const msg = userInput.value;
    if (!msg) return;

    addMessage(msg, "user");
    userInput.value = "";

    botReply(msg);
};

sendBtn.onclick = () => {
    const msg = userInput.value;
    if (!msg) return;

    addMessage(msg, "user");
    userInput.value = "";

    botReply(msg);
};

document.getElementById("authClose").onclick = () => {
    modal.hidden = true;
};

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = authEmail.value;
    const password = authPassword.value;

    if(signup){

        const { error } = await supabase.auth.signUp({
            email,
            password
        });

        if(error){
            message.innerHTML = error.message;
        }else{
            message.innerHTML="Verification email sent.";
        }

    }else{

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if(error){
            message.innerHTML = error.message;
        }else{
            modal.hidden=true;
            checkUser();
        }

    }

});

googleBtn.onclick = async ()=>{

await supabase.auth.signInWithOAuth({

provider:"google"

});

};

logoutBtn.onclick=async()=>{

await supabase.auth.signOut();

checkUser();

};

async function checkUser(){

const {data}=await supabase.auth.getUser();

if(data.user){

loginBtn.hidden=true;
signupBtn.hidden=true;
googleBtn.hidden=true;
logoutBtn.hidden=false;

}else{

loginBtn.hidden=false;
signupBtn.hidden=false;
googleBtn.hidden=false;
logoutBtn.hidden=true;

}

}

checkUser();
const chatButton=document.getElementById("chatButton");
const chatWindow=document.getElementById("chatWindow");
const closeChat=document.getElementById("closeChat");

chatButton.onclick=()=>{
chatWindow.classList.remove("hidden");
}

closeChat.onclick=()=>{
chatWindow.classList.add("hidden");
}
loginBtn.onclick = () => {
    signup = false;
    modal.hidden = false;
    title.innerText = "Login";
    submit.innerText = "Login";
    nameInput.hidden = true;
};

signupBtn.onclick = () => {
    signup = true;
    modal.hidden = false;
    title.innerText = "Create Account";
    submit.innerText = "Sign Up";
    nameInput.hidden = false;
};
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, sender) {
    const msg = document.createElement("div");

    msg.style.margin = "10px";
    msg.style.padding = "10px";
    msg.style.borderRadius = "10px";
    msg.style.maxWidth = "80%";

    if (sender === "user") {
        msg.style.background = "#0b63ce";
        msg.style.color = "white";
        msg.style.marginLeft = "auto";
    } else {
        msg.style.background = "#eeeeee";
        msg.style.color = "#222";
    }

    msg.innerText = text;

    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, sender) {
    const msg = document.createElement("div");

    msg.style.margin = "10px";
    msg.style.padding = "10px";
    msg.style.borderRadius = "10px";
    msg.style.maxWidth = "80%";

    if (sender === "user") {
        msg.style.background = "#0b63ce";
        msg.style.color = "white";
        msg.style.marginLeft = "auto";
    } else {
        msg.style.background = "#eeeeee";
        msg.style.color = "#222";
    }

    msg.innerText = text;

    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, sender) {
    const msg = document.createElement("div");

    msg.style.margin = "10px";
    msg.style.padding = "10px";
    msg.style.borderRadius = "10px";
    msg.style.maxWidth = "80%";

    if (sender === "user") {
        msg.style.background = "#0b63ce";
        msg.style.color = "white";
        msg.style.marginLeft = "auto";
    } else {
        msg.style.background = "#eeeeee";
        msg.style.color = "#222";
    }

    msg.innerText = text;

    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function botReply(message){

addMessage("Thinking...", "bot");

const res = await fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
});

const data = await res.json();

chatMessages.lastChild.remove(); // remove "Thinking..."

addMessage(data.reply, "bot");
}
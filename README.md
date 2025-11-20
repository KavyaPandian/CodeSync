# 🚀 CodeSync — Real-Time Collaborative Code Editor

A powerful real-time collaborative code editor built by using  
**React, Node.js, Express, Socket.io, and CodeMirror**.  
Users can join rooms, collaborate in real-time, switch languages, and execute code using JDoodle API.

🔗 **Live Demo:** https://codesynclabs.vercel.app/


## ✨ Features

### 🧑‍💻 Real-Time Collaboration
- Live, instant code syncing using Socket.io  
- Supports multiple users editing the same document  
- Automatic SYNC for new users  

### 🏠 Room System
- Create or join rooms using unique Room IDs  
- Copy Room ID button  
- Active members list inside each room  

### 🧮 Multi-Language Support (via JDoodle)
Supports code execution for:
- Python3
- Java
- C
- C++
- JavaScript (NodeJS)
- Ruby
- Go
- Scala
- Bash
- SQL
- Pascal
- C#
- PHP
- Swift
- Rust
- R

### 🖥 Code Editor
- Built using **CodeMirror**
- Syntax highlighting
- Clean UI
- Smooth and real-time updates

### 🛠 Additional Features
- Console output through JDoodle API  
- Responsive layout  
- Leave Room functionality  
- Error-free real-time syncing  

---

## 🛠 Tech Stack

### **Frontend**
- React.js  
- CodeMirror  
- Socket.io-client  
- Axios  

### **Backend**
- Node.js  
- Express.js  
- Socket.io  
- JDoodle Code Execution API  

### **Deployment**
- **Frontend:** Vercel  
- **Backend:** Render / Railway  

---

## 📦 Installation & Setup (Local Development)

### 1️⃣ Clone the repository
```bash
git clone https://github.com/KavyaPandian/codesync.git
cd codesync

🚀 Backend Setup
2️⃣ Install server dependencies
cd server
npm install

3️⃣ Create .env file
jDoodle_clientId=YOUR_CLIENT_ID
jDoodle_clientSecret=YOUR_CLIENT_SECRET
PORT=5000

4️⃣ Start backend
npm start

💻 Frontend Setup
5️⃣ Install client dependencies
cd ../client
npm install

6️⃣ Start frontend
npm start


Open app at:
👉 http://localhost:3000/

🔗 Environment Variables
Variable	Description
jDoodle_clientId	JDoodle API Client ID
jDoodle_clientSecret	JDoodle API Client Secret
PORT	Backend port (default 5000)
📂 Project Structure
codesync/
│
├── client/            # React frontend
│   ├── src/
│   └── public/
│
├── server/            # Node.js backend
│   ├── index.js
│   ├── Actions.js
│   └── package.json
│
└── README.md

🔥 Upcoming Enhancements

Light/Dark mode

Multi-file editor (like VSCode tabs)

Chat inside room

Authentication (Login/Signup)

Better console formatting

Code snippet history

🤝 Connect with Me

👤 Author: Kavya Pandian

🔗 LinkedIn:
https://www.linkedin.com/in/kavyapandian

💻 GitHub:
https://github.com/KavyaPandian

⭐ Show Your Support

If you like this project, please ⭐ star the repository and share it!
Your support motivates me to build more awesome projects ❤️

📜 License

MIT License © 2024 Kavya Pandian

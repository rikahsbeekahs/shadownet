# ShadowNet 🌐

**ShadowNet** is a decentralized, resilient communication concept designed to keep people connected when traditional infrastructure fails.

## ⏱️ 30-Second Elevator Pitch
*Imagine you're caught in a natural disaster, a large festival, or an area with zero cellular service. Your loved ones are unreachable, and emergency services are cut off. ShadowNet is a decentralized communication lifeline. It transforms everyday smartphones into a massive, human-powered mesh network. By seamlessly bouncing encrypted messages off nearby devices via Bluetooth and Wi-Fi Direct, ShadowNet ensures that your critical SOS signals and messages always find a way out, bypassing the need for cell towers or internet providers entirely.*

## Expected Problem Statement
During natural disasters, emergencies, or infrastructure failures, traditional localized communication systems (cellular networks, internet ISPs) are often the first to go down. This leaves people unable to reach out for help, coordinate rescue efforts, or check on loved ones. 

## The Solution
ShadowNet aims to solve this by providing a decentralized communication network. Instead of relying on central towers, it envisions a system where devices connect directly to each other, passing messages along a human-powered mesh network until they reach their destination.

## Current Implementation (Phase 1)
Currently, ShadowNet is built as a lightweight, real-time web application.
- **Tech Stack:** Plain HTML, CSS, Vanilla JavaScript, and Firebase Realtime Database (v8).
- **Features:**
  - Real-time instant messaging across all connected devices.
  - SOS Emergency Broadcast system to immediately alert all users in the network channel.
  - Auto-scrolling, timestamps, and empty-message prevention.
  - Clean, dark-mode inspired UI without requiring heavy external CSS frameworks.

## Future Scope & Implementation Path (Offline Mesh Architecture)
The true vision of ShadowNet is to operate completely **offline** without ISP or cellular dependency. 

**The Transition Path (Web to Native):**
1. **Phase 1 (Current): PWA & Firebase Sync.** The app is an installable Progressive Web App (PWA) using Firebase. It can load offline via Service Workers and will sync database messages the moment an internet connection is found.
2. **Phase 2 (Local LAN): WebRTC Integration.** Integrating `WebRTC` data channels to allow browsers on the same local disconnected Wi-Fi router to exchange messages peer-to-peer.
3. **Phase 3 (True Mesh): Native SDKs.** Web browsers heavily restrict direct hardware access. To achieve a true "in the woods" self-healing mesh, ShadowNet will utilize native Android/iOS APIs (like Android's `Wi-Fi Direct` and `Bluetooth Low Energy (BLE) peripheral mode`). 
   - **Multi-hop Routing:** If User A needs to reach User C, but they are out of range, User B's device automatically acts as a silent router, receiving the encrypted packet and forwarding it to C.
   - **SOS Flooding:** An SOS broadcast triggers a high-priority packet flood via BLE, ensuring every ShadowNet device within a mile vibrates with the alert in seconds, without a single byte of traditional internet data.

## AI-Based Development (Google Antigravity Concept)
ShadowNet is a collaborative project conceptualized and built with the assistance of advanced AI through the **Google Antigravity pattern**. This demonstrates how complex ideas—ranging from UI design and real-time database integration to the theoretical architecture of offline mesh networks—can be rapidly prototyped, structured, and scaled by human-AI pair programming.

## Setup Instructions
1. Open `app.js` and replace `firebaseConfig` with your Firebase project keys.
2. Open `index.html` in any modern web browser.
3. Start chatting! (Ensure your Firebase Realtime database rules are set to `true` for simple testing: `.read: true, .write: true`).

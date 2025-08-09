Dogmate is a mobile and web application that connects dog owners, breeders, and buyers.
Users can search for dog breeds, apply for dogs they want to buy, or arrange crossbreeding with male or female dogs.
The app includes a secure escrow-based payment system where funds are only released after successful delivery or confirmation.

🚀 Features
Browse Dog Listings – Search for various breeds with images, descriptions, and prices.

Crossbreeding Requests – Connect with other dog owners for breeding arrangements.

Secure Escrow Payment – Payments are held securely until delivery is confirmed.

User Profiles – Manage personal information, dog listings, and transaction history.

Messaging System – Chat with potential buyers, sellers, or breeding partners.

Responsive Design – Works on both mobile and desktop.
🛠 Tech Stack
Frontend: React Native (Expo) / React.js

Backend: Node.js + Express

Database: MongoDB

Payments: Escrow API integration (e.g., Paystack, Flutterwave)

Version Control: Git & GitHub
📂 Project Structure (Mobile)
Dogmate/
│── app/
│   ├── index.tsx          # Home screen  
│   ├── signin.tsx         # Sign in screen  
│   ├── join.tsx           # Sign up screen  
│   ├── (home)/            # Tab navigation screens  
│── assets/                # Images and icons  
│── styles/                # Styling files  
│── constants/             # Colors, fonts, and constants  
│── app.json               # Expo config  
│── package.json           # Dependencies and scripts  
Getting Started
Prerequisites
Node.js installed

Expo CLI installed (npm install -g expo-cli)

Installation
bash
Copy
Edit
# Clone the repository
git clone https://github.com/YOUR_USERNAME/dogmate.git  

# Navigate to project folder
cd dogmate  

# Install dependencies
npm install  

# Start development server
npx expo start  
Run on Device
Press a to run on Android emulator.

Press i to run on iOS simulator (Mac only).

Or scan the QR code using the Expo Go app.

📌 Roadmap
 Implement backend API.

 Add user profile and settings.

 Enable payment integration.

 Add dog listing form for sellers.

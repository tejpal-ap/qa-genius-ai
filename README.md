# 🧪 AI Test Case & QA Helper

> **Transform feature descriptions into comprehensive test cases instantly using AI**

A modern, production-ready React application that leverages the Groq AI API to generate structured test cases, edge cases, and Cypress test outlines from natural language feature descriptions.

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.0-purple?logo=vite)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5.12-blue?logo=antdesign)
![Groq](https://img.shields.io/badge/Groq-Llama%203-green)

---

## ✨ Features

### Core Functionality
- **🎯 AI-Powered Generation**: Convert feature descriptions to structured test cases using Groq's Llama 3 model
- **📝 Comprehensive Output**: Generate positive, negative, and edge case test scenarios
- **🔧 Cypress Outlines**: Get ready-to-use Cypress test code templates
- **📋 Copy to Clipboard**: One-click copying for all generated content

### User Experience
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices
- **📚 History Tracking**: Access your last 5 generations stored locally
- **⚡ Real-time Feedback**: Loading states and error handling
- **🎨 Beautiful UI**: Modern SaaS-style interface with Ant Design

### Technical Highlights
- **🔒 Type-Safe**: Full TypeScript with strict mode enabled
- **🏗️ Clean Architecture**: Modular component structure
- **🧩 Reusable Code**: Separated services, utilities, and types
- **📦 Production Ready**: Optimized build configuration

---

## 🖼️ Screenshots

### Main Interface
```
[Screenshot placeholder - Add your screenshot here]
```

### Generated Test Cases
```
[Screenshot placeholder - Add your screenshot here]
```

### History Drawer
```
[Screenshot placeholder - Add your screenshot here]
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 18 |
| **Language** | TypeScript (strict mode) |
| **Build Tool** | Vite 5 |
| **UI Library** | Ant Design 5 |
| **Icons** | Ant Design Icons |
| **AI API** | Groq (Llama 3.1-8B) |
| **Styling** | CSS3 with Custom Properties |
| **Storage** | localStorage |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher (or yarn/pnpm)
- **Groq API Key** (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example file
   cp env.example.txt .env
   
   # Edit .env and add your Groq API key
   # VITE_GROQ_API_KEY=your_actual_api_key_here
   ```

4. **Get your FREE Groq API key**
   - Visit [console.groq.com](https://console.groq.com)
   - Sign up for a free account
   - Navigate to API Keys section
   - Create a new API key
   - Copy and paste into your `.env` file

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   - Navigate to `http://localhost:3000`

---

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── FeatureForm.tsx   # Feature description input form
│   ├── OutputTabs.tsx    # Tabbed test case display
│   ├── HistoryDrawer.tsx # History slide-out panel
│   └── Loader.tsx        # Loading overlay component
│
├── services/             # External API integrations
│   └── aiService.ts      # Groq API communication
│
├── utils/                # Utility functions
│   └── promptBuilder.ts  # AI prompt construction
│
├── pages/                # Page components
│   └── Home.tsx          # Main application page
│
├── types/                # TypeScript definitions
│   └── ai.ts             # AI-related interfaces
│
├── App.tsx               # Root component with theme
├── main.tsx              # Application entry point
├── index.css             # Global styles
└── vite-env.d.ts         # Vite type declarations
```

---

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GROQ_API_KEY` | Your Groq API key | ✅ Yes |

### API Configuration

The application uses these default settings for the Groq API:

```typescript
MODEL: 'llama-3.1-8b-instant'  // Fast, capable model
MAX_TOKENS: 4096               // Maximum response length
TEMPERATURE: 0.3               // Balanced creativity/consistency
```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint checks |

---

## 🎯 Usage Guide

### Generating Test Cases

1. **Enter Feature Description**
   - Describe your feature in detail
   - Include user actions, expected behaviors, and edge cases
   - More detail = better test cases

2. **Click Generate**
   - Wait for AI processing (typically 2-5 seconds)
   - View progress in loading overlay

3. **Review Results**
   - Navigate tabs to see different test case types
   - Copy individual sections as needed

### Example Input

```
User login functionality with email and password.

The user should be able to:
- Enter email address in a text field
- Enter password in a password field (masked)
- Click login button to submit
- See success message and redirect to dashboard on valid credentials
- See error message on invalid credentials
- Reset password via "Forgot Password" link
```

### Example Output (Positive Test Cases)

- Verify user can successfully log in with valid email and password
- Verify success message is displayed after successful login
- Verify user is redirected to dashboard after successful login
- Verify password field masks the input characters
- Verify "Forgot Password" link is visible and clickable

---

## 🏗️ Architecture

### Component Flow

```
App.tsx (Theme Provider)
    └── Home.tsx (State Management)
            ├── FeatureForm.tsx (Input)
            ├── OutputTabs.tsx (Display)
            ├── HistoryDrawer.tsx (History)
            └── Loader.tsx (Loading)
```

### Data Flow

```
User Input → FeatureForm → Home (state) → aiService → Groq API
                                ↓
                          OutputTabs ← Response Parsing
                                ↓
                          History Storage (localStorage)
```

---

## 🔒 Security Considerations

⚠️ **Important**: This is a client-side application. Your API key is visible in browser developer tools.

**For Production Use:**
- Consider implementing a backend proxy
- Use server-side API calls
- Implement rate limiting
- Add user authentication

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Deploy to Platforms

**Vercel:**
```bash
npx vercel
```

**Netlify:**
```bash
npx netlify deploy --prod
```

**GitHub Pages:**
- Configure `vite.config.ts` with base path
- Push to gh-pages branch

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- **Groq** for providing free AI API access
- **Meta** for Llama 3 open-source model
- **Ant Design** for beautiful UI components
- **Vite** for blazing-fast development experience

---

## 📧 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/issues) page
2. Open a new issue with detailed description
3. Include steps to reproduce any bugs

---

**Built with ❤️ by developers, for developers**

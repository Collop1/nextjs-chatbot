## App
Gemini chatbot using Nexjs.

Create .env.local in the root folder and add:
GEMINI_API_KEY=your_api_key_here
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent


## Architecture

```mermaid
graph TD
    Client[Client Browser]
    FE[Frontend Pages]
    API[Next.js API Routes]
    GEMCTRL[GeminiController]
    GEMDAO[GeminiDAO]
    UTILS[Utilities]
    ERR[Error Handling]

    Client --> FE
    FE --> API
    API --> GEMCTRL
    GEMCTRL --> GEMDAO
    GEMCTRL --> UTILS
    
    FE -- "Error" --> ERR
    API -- "Error" --> ERR
    GEMCTRL -- "Error" --> ERR

    style Client fill:#f9f,stroke:#333
    style FE fill:#bbf,stroke:#333
    style API fill:#bfb,stroke:#333
    style GEMCTRL fill:#fbf,stroke:#333
    style GEMDAO fill:#bff,stroke:#333
    style UTILS fill:#fbb,stroke:#333
    style ERR fill:#ff9,stroke:#333
```

### Component Description

- **Frontend Pages**: React components and pages that handle UI rendering
- **Next.js API Routes**: API endpoints handling client requests (`/api/*`)
- **Controllers**: Business logic and request processing
- **DAO (Data Access Objects)**: Database operations and data models
- **Error Handling**: Global error management (`error.js`)
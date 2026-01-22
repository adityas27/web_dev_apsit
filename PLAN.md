**Session 1: The Foundation (Static Web)**

    Concepts: How the Internet works (Request/Response), DNS, and HTTP Status Codes (200, 404, 500).

    HTML: Semantic structure (<nav>, <section>, <footer>).

    CSS: The Box Model (Margin, Border, Padding) and Flexbox basics.

    JavaScript: DOM Basics (document.querySelector), variables, and clicking events.

    Goal: Build a "Static Personal Landing Page" using the 3-file method (HTML/CSS/JS).

**Session 2: Modern Styling & Logic (Tailwind & ES6)**

    Tailwind CSS: Introduce Utility-First styling. Move away from custom CSS files and style directly in HTML.

    JS for React: Prep students for the "React way" of thinking:

        Arrow Functions: const greet = () => { ... }

        Template Literals: `User: ${name}`

        Array Methods: .map() and .filter() (Critical for rendering lists).
    
    Setting up React App and re implementing it in ReactJS

    Goal: Re-build the Session 1 landing page using Tailwind and dynamic JS arrays.

**Session 3: The Frontend Engine (React + Vite)**

    Tooling: Initialize a project with Vite.

    Components: Thinking in "Lego blocks" (Props and Composition).

    State Management: The useState hook for interactivity.

    Side Effects: Introduction to useEffect for fetching data from a public API (e.g., JSONPlaceholder).

    Goal: Create a "Live Dashboard" that displays data fetched from an external source.

**Session 4: The Backend Engine (FastAPI)**

    The API: Why we need a backend (Databases & Logic).

    FastAPI Setup: Writing your first route (@app.get("/")) in under 5 lines.

    Schemas (Pydantic): Defining how data should look (Type hinting).

    Database: Connect to a simple SQLite database using an ORM (SQLAlchemy).

    CRUD Logic: Implementing Create, Read, Update, and Delete routes.

    Goal: A working API that stores and returns "Tasks" or "Contact Form" submissions.

**Session 5: The "Handshake" & Global Launch**

    CORS: The most important lesson—enabling the Frontend to talk to the Backend safely.

    Integration: Replace the public API in the React app with the FastAPI URL.

    Deployment: * Frontend: Connect GitHub to Vercel.

        Backend: Deploy the FastAPI server to Render.

        Env Variables: Using .env files to hide API keys and URLs.

    Goal: A live, public URL where anyone can visit their full-stack application.
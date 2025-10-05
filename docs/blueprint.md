# **App Name**: SmartOps Dashboard

## Core Features:

- Dashboard Overview: Displays key sustainability metrics and live alerts for large infrastructure projects, using metric cards and interactive charts.
- Real-time Monitoring: Provides a real-time view of sensor data through a table/grid and detailed modals, utilizing SSE/WebSocket for live updates.
- Predictive Analysis: Offers forecasts based on sensor data with confidence bands, allowing users to select horizons and switch between sensors. LLM may use a tool to reason about whether current values need a short-term forecast, or a longer-term forecast is warranted.
- Digital Twin / Site Map: Presents a Leaflet map with sensor markers, clustering, and status color coding, with a placeholder for an optional 3D viewer.
- KPI / SDG Reporting: Visualizes progress towards SDG goals using progress bars and enables exporting data in PDF/CSV formats.
- Alert Management: Manages alerts with pagination, filtering, quick actions, and detailed incident timelines.
- User Authentication and Theme Customization: Provides a frontend-only user authentication system using Firebase, theme toggling between dark and light modes, and role-based access control.

## Style Guidelines:

- Primary color: HSL(195, 70%, 40%) - RGB(27, 161, 187), a vibrant cyan to represent sustainability and technological innovation.
- Background color: HSL(195, 20%, 95%) - RGB(240, 250, 252), a very light cyan to provide a clean, modern backdrop.
- Accent color: HSL(165, 60%, 45%) - RGB(28, 179, 135), an analogous green to the primary, offering a refreshing contrast for calls to action.
- Headline font: 'Space Grotesk', a modern sans-serif for headlines and titles, offering a tech-forward feel. Body font: 'Inter', a grotesque sans-serif that ensures readability and a neutral tone for content.
- Use minimalist line icons to represent data points and interactive elements. Icons should maintain consistent styling and alignment, following a grid layout.
- Implement a modern, high-impact layout with whitespace, subtle gradients, glassmorphism accents, and depth. Employ section snapping for guided storytelling and a parallax hero effect.
- Incorporate smooth animations and micro-interactions, scroll-based reveals, animated tiles with hover/tilt, crossfades for toggles, and a scale-in animation for the QR code modal.
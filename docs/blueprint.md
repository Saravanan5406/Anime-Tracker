# **App Name**: TrackVerse

## Core Features:

- Watchlist Management: Organize shows under categories: Watching, Completed, On Hold, Dropped, Plan to Watch.
- Progress Tracking: Log watched episodes and track progress; show total number of episodes and remaining episodes.
- Basic Community Interaction: Users can create/join clubs, view posts and interact through simple 'like' functionality; limited to viewing, creating, and liking; simplified to reduce MVP scope.
- Theme Toggle: Switch between Dark & Light modes for comfortable viewing.
- AI Recommendations Tool: Based on viewing history, the LLM decides which show recommendations should appear; the LLM has access to show descriptions, user preference settings, and can search for shows which match that data. Only minimal viewing history (less than 5 shows) needs to be logged to make a basic recommendation.
- Streaming Links: Provide direct links to platforms (e.g. TMDB API or JustWatch API) where each show can be streamed.
- Search and Filter: Enable users to search shows by title, and filter by genre, release year, and language; direct integration with external APIs will be utilized.

## Style Guidelines:

- Primary color: Indigo (#4B0082) to evoke a sense of sophistication and intrigue, fitting for both anime and TV series.
- Background color: Very light gray (#F0F0F0), nearly white, providing a clean and modern backdrop that ensures readability and focus on content; desaturated to 20% of Indigo.
- Accent color: Cyan (#00FFFF) for interactive elements like buttons and links, offering a vibrant contrast against the indigo and enhancing user engagement.
- Font: 'Inter', a grotesque-style sans-serif; suited to headlines and body text alike.
- Use consistent, minimalist icons from a set like FontAwesome to represent categories and actions. Ensure they are clear and easily recognizable.
- Employ a grid-based layout for responsiveness, ensuring that content is well-organized and adapts seamlessly across devices.
- Subtle transitions and animations for loading states and user interactions, creating a polished and engaging experience.
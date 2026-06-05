// ==========================================
// 💝 YOUR WRAPPED 2026 CONFIGURATION
// Edit the values below to customize the experience.
// ==========================================

export const config = {
  // 🎨 THEME & COLORS
  theme: {
    // Used for gradients and accents throughout the app
    colors: {
      primary: '#ec4899', // Pink
      secondary: '#a855f7', // Purple
      accent: '#f59e0b', // Amber/Gold for medals
      gradientStart: '#ec4899',
      gradientEnd: '#8b5cf6'
    },
    // 🎵 Background music — plays a YouTube video silently in the background.
    // Just paste the VIDEO ID (the part after "v=" in a YouTube URL).
    // Default below is Ed Sheeran - "Perfect" (Official Music Video).
    // It autoplays muted, then turns the sound on the first time she taps the screen.
    youtubeId: '2Vv-BfVoq4g' // 👈 Ed Sheeran "Perfect"
  },

  // 🎬 1. OPENING SCREEN
  opening: {
    title: 'Your Wrapped 2026',
    subtext:
    'Based on extensive research, emotional analysis, and an unhealthy amount of thinking about you.',
    buttonText: 'View Results'
  },

  // 🥇 2. TOP PERSON OF THE YEAR
  topPerson: {
    sectionTitle: 'Top Person of the Year',
    stats: [
    { label: 'Most Beautiful Smile', value: 'Hilda' },
    { label: 'Best Conversations', value: 'Hilda' },
    { label: 'Favorite Notification', value: 'Hilda' },
    { label: 'Most Frequently Mentioned Person', value: 'Hilda' },
    { label: 'Most Time Spent Thinking About', value: 'Hilda' }]

  },

  // 📅 3. YEAR IN REVIEW (Timeline)
  yearInReview: {
    sectionTitle: 'Month in Review',
    moments: [
    {
      date: 'The Beginning, 16th May 2026',
      title: 'The first time we met',
      description:
      "I didn't know it then, but my life was about to get a lot better.",
      // 👈 EDIT ME: Replace with your own photo URL
      photoUrl:
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop'
    },
    {
      date: 'That Day we spent together',
      title:
      'The whole day felt like 1 second to me, the movie we watched, the food, the sex😉, Oh the sex',
      description: 'Many more to come Love',
      photoUrl:
      'https://images.unsplash.com/photo-1693462467023-a60e9b74c434?q=80&w=662&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      date: 'The Realization',
      title: 'My Favorite Part of the year',
      description:
      'If I had to name my favorite part of this year, it would be the chapter where you and I crossed paths',
      photoUrl:
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop'
    },
    {
      date: 'Every Day Since',
      title: 'The moment your smile completely ruined my ability to think',
      description: "Seriously, it's not fair how cute you are.",
      photoUrl:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop'
    }]

  },

  // 📊 4. DATA INSIGHTS
  dataInsights: {
    sectionTitle: 'Data Insights',
    stats: [
    { label: 'Thoughts About You', value: 99.8, type: 'percent' as const },
    { label: 'Attempts To Act Cool', value: 2, type: 'percent' as const },
    { label: 'Success Rate', value: 0, type: 'percent' as const },
    {
      label: 'Times I Smiled Reading Your Message',
      value: 'Too Many To Count',
      type: 'text' as const
    }]

  },

  // 🎧 5. LISTENING HABITS
  listeningHabits: {
    sectionTitle: 'Listening Habits',
    coverPhotoUrl:
    'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=800&auto=format&fit=crop', // 👈 EDIT ME
    stats: [
    { label: 'Most Played Person', value: 'You' },
    { label: 'Longest Conversation', value: 'With You' },
    { label: 'Favorite Voice', value: 'Babe, Language' },
    { label: 'Repeat Count', value: 'Infinite' }]

  },

  // 💌 6. REASONS I LIKE YOU (Story-style tap through)
  reasons: {
    sectionTitle: 'Top Reasons Why',
    items: [
    'You make ordinary days feel special.',
    'I lose track of time talking to you.',
    'You make me laugh without even trying.',
    'Being around you feels incredibly easy.',
    'I genuinely look forward to seeing you.',
    'You have the most contagious energy.',
    "You're just... you. And that's my favorite thing."]

  },

  // ⏳ 7. FINAL BUILD-UP
  finalBuildUp: {
    lines: [
    'After reviewing all available data...',
    'After countless conversations...',
    'After a completely unbiased investigation...',
    'The results are clear.',
    "The person I'd most like to spend my time with...",
    '...is you.',
    ' you made me love you so now you have to deal with me being obsessed with you'],

    buttonText: 'View Final Results'
  },

  // 💖 8. FINAL REVEAL
  finalReveal: {
    title: 'Hilda Williams, Will You Be My Girlfriend?',
    subtitle: "I'd really like the answer to be yes ❤️",
    buttonYes1: 'Yes ❤️',
    buttonYes2: 'Absolutely Yes ❤️',
    successMessage: 'Best decision of 2026.'
  }
};
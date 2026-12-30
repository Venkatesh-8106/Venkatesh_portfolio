/**
 * ADD OR EDIT PROJECTS HERE.
 *
 * - `github` and `demo` are the project's real URLs.
 * - Leave a URL as an empty string ('') while it doesn't exist. The matching
 *   button is hidden automatically, so no fake links are ever shown.
 * - `icon` must be a key from the `projectIcons` map in components/Projects.jsx
 *   (sprout, cloud, code). `gradient` sets the thumbnail colours.
 */
export const projects = [
  {
    id: 'college-digital-permission',
    title: 'College Digital Permission System',
    icon: 'permission',
    thumbnail: '/college-permission.svg',
    thumbnailAlt: 'Illustration of a digital college permission approval workflow',
    category: 'C4GT Hub Project',
    featured: true,
    gradient: 'from-cyan-500/30 via-blue-500/20 to-violet-600/30',
    description:
      'A digital platform designed to simplify and manage college permission and approval processes. I contributed to the project as part of my C4GT Hub experience.',
    features: ['Digital permission workflows', 'College approval management'],
    tech: [
      'JavaScript',
      'React',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Axios',
      'JWT',
      'bcrypt',
      'Multer',
      'QRCode',
    ],
    github: 'https://github.com/Charan4311/College-Digital-Permission.git',
    demo: 'https://college-digital-permission-frontend.onrender.com/',
  },
  {
    id: 'crop-production',
    title: 'Crop Production and Estimation System',
    icon: 'sprout',
    gradient: 'from-emerald-500/30 via-cyan-500/20 to-blue-600/30',
    description:
      'Developed a web-based system to estimate and predict crop production using machine learning and agricultural data analysis.',
    features: [
      'Crop production prediction',
      'Agricultural data analysis',
      'Interactive frontend',
      'Data visualization',
    ],
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'MongoDB', 'Machine Learning'],
    github: 'https://github.com/Venkatesh-8106/crop-production.git',
    demo: '', // Crop Production deployment URL
  },
  {
    id: 'weather-app',
    title: 'SkyCast – Weather Application',
    icon: 'cloud',
    category: 'Progressive Web App',
    gradient: 'from-sky-500/30 via-blue-500/20 to-violet-600/30',
    description:
      'Built and deployed an installable weather app for desktop and mobile using Java 17 and Spring Boot. It provides live weather, forecasts, air quality, interactive maps, and official alerts.',
    features: [
      'Installable PWA with app icon and offline screen',
      'Live weather, 7-day forecasts, rain probability and AQI',
      'City and neighbourhood search with GPS and animated maps',
      'Nearby cities and official NDMA / NWS weather warnings',
      'Opt-in browser notifications while the app is open',
    ],
    tech: [
      'Java 17',
      'Spring Boot',
      'Maven',
      'HTML5',
      'CSS3',
      'JavaScript',
      'PWA',
      'Service Worker',
      'Notifications API',
      'Open-Meteo',
      'OpenWeatherMap',
      'Leaflet.js',
      'OpenStreetMap',
      'Geolocation API',
      'GeoNames',
    ],
    github: 'https://github.com/Venkatesh-8106/weather-report',
    demo: 'https://atmosvanta.vercel.app/',
  },
]

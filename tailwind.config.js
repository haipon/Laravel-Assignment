/** @type {import('tailwindcss').Config} */
module.exports = {
  
  // 1. Content Paths (replaces the @source directives)
  // These paths tell Tailwind where to look for CSS classes to generate (JIT mode).
  content: [
    // Your application files
    '../**/*.blade.php', 
    '../**/*.js', 

    // Specific Laravel paths you listed (usually not needed unless you override them)
    '../../vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
    '../../storage/framework/views/*.php',
  ],
  
  // 2. Theme Overrides (replaces the @theme directive)
  theme: {
    extend: {
      // Overrides the default sans font family with your specified list
      fontFamily: {
        sans: [
          'Instrument Sans', 
          'ui-sans-serif', 
          'system-ui', 
          'sans-serif', 
          'Apple Color Emoji', 
          'Segoe UI Emoji',
          'Segoe UI Symbol', 
          'Noto Color Emoji'
        ],
      },
    },
  },
  
  plugins: [],
}

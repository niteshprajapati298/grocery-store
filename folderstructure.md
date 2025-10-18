src/
 ┣ 📂 components/                     # Reusable and shared UI building blocks
 ┃ ┣ 📂 common/                      # Common layout elements (used across pages)
 ┃ ┃ ┣ Navbar.jsx                    # Main navigation bar
 ┃ ┃ ┣ Footer.jsx                    # Global footer
 ┃ ┃ ┣ Sidebar.jsx                   # Sidebar for dashboard / admin
 ┃ ┃ ┗ SectionHeader.jsx             # Common section title component
 ┃ ┣ 📂 ui/                          # Atomic reusable UI components (design system)
 ┃ ┃ ┣ Button.jsx                    # Primary, secondary, outline, etc.
 ┃ ┃ ┣ Input.jsx                     # Custom input field with validation props
 ┃ ┃ ┣ Card.jsx                      # Simple container for displaying content
 ┃ ┃ ┣ Modal.jsx                     # Generic modal dialog
 ┃ ┃ ┣ Spinner.jsx                   # Loading spinner animation
 ┃ ┃ ┗ Tooltip.jsx                   # Tooltip for hints
 ┃ ┗ 📂 layout/                      # Page-level layout wrappers
 ┃    ┣ MainLayout.jsx               # Default layout (header + footer)
 ┃    ┣ DashboardLayout.jsx          # Layout for dashboard pages
 ┃    ┗ AuthLayout.jsx               # Minimal layout for login/register pages

 ┣ 📂 features/                       # Each feature has its own self-contained module
 ┃ ┣ 📂 auth/
 ┃ ┃ ┣ 📂 components/
 ┃ ┃ ┃ ┣ LoginForm.jsx               # Handles login UI and validation
 ┃ ┃ ┃ ┗ RegisterForm.jsx            # Handles signup UI
 ┃ ┃ ┣ 📂 hooks/
 ┃ ┃ ┃ ┗ useAuth.js                  # Custom hook for login/logout logic
 ┃ ┃ ┣ 📂 services/
 ┃ ┃ ┃ ┗ authService.js              # API functions for authentication
 ┃ ┃ ┗ index.js                      # Barrel file (exports everything)
 ┃ ┣ 📂 dashboard/
 ┃ ┃ ┣ 📂 components/
 ┃ ┃ ┃ ┣ DashboardStats.jsx          # Analytics cards
 ┃ ┃ ┃ ┣ ActivityLog.jsx             # Recent activity feed
 ┃ ┃ ┃ ┗ Chart.jsx                   # Dashboard chart component
 ┃ ┃ ┣ 📂 hooks/
 ┃ ┃ ┃ ┗ useDashboardData.js         # Data fetching logic
 ┃ ┃ ┗ 📂 services/
 ┃ ┃    ┗ dashboardService.js        # Dashboard API calls
 ┃ ┗ 📂 blog/
 ┃    ┣ 📂 components/
 ┃    ┃ ┣ BlogCard.jsx               # Blog preview card
 ┃    ┃ ┣ BlogList.jsx               # Blog listing page
 ┃    ┃ ┗ BlogDetails.jsx            # Single blog page
 ┃    ┣ 📂 hooks/
 ┃    ┃ ┗ useBlogPosts.js            # Hook for fetching blog data
 ┃    ┗ 📂 services/
 ┃       ┗ blogService.js            # API layer for blogs

 ┣ 📂 hooks/                          # App-wide reusable custom hooks
 ┃ ┣ useWindowSize.js                # Track window size for responsiveness
 ┃ ┣ useLocalStorage.js              # Simplify local storage operations
 ┃ ┣ useToggle.js                    # Simple toggle boolean state
 ┃ ┗ useFetch.js                     # Generic data fetching hook

 ┣ 📂 contexts/                       # React Context API providers
 ┃ ┣ AuthContext.jsx                 # Auth state & provider
 ┃ ┣ ThemeContext.jsx                # Light/dark mode
 ┃ ┗ VideoContext.jsx                # For video-related logic (if any)

 ┣ 📂 lib/                            # Shared logic, utilities, config
 ┃ ┣ 📂 api/
 ┃ ┃ ┣ client.js                     # Axios / fetch client setup
 ┃ ┃ ┣ auth.js                       # Authentication API calls
 ┃ ┃ ┣ blog.js                       # Blog-related APIs
 ┃ ┃ ┗ dashboard.js                  # Dashboard API calls
 ┃ ┣ 📂 utils/
 ┃ ┃ ┣ formatDate.js                 # Format timestamps
 ┃ ┃ ┣ slugify.js                    # Convert text to URL slug
 ┃ ┃ ┗ debounce.js                   # Delay function calls
 ┃ ┣ 📂 constants/
 ┃ ┃ ┣ routes.js                     # All route paths in one place
 ┃ ┃ ┗ messages.js                   # Static text/constants
 ┃ ┣ 📂 seo/
 ┃ ┃ ┗ seoConfig.js                  # Default SEO settings for each page
 ┃ ┗ config.js                       # App-wide config / env setup

 ┣ 📂 pages/                          # Page-level routing (Next.js or React Router)
 ┃ ┣ index.jsx                       # Home page
 ┃ ┣ about.jsx                       # About page
 ┃ ┣ contact.jsx                     # Contact page
 ┃ ┗ 📂 blog/
 ┃    ┣ index.jsx                    # Blog list page
 ┃    ┗ [slug].jsx                   # Dynamic blog details page

 ┣ 📂 assets/                         # Static assets like images, videos, icons
 ┃ ┣ 📂 images/
 ┃ ┃ ┣ logo.svg
 ┃ ┃ ┣ hero-bg.jpg
 ┃ ┃ ┗ user-placeholder.png
 ┃ ┣ 📂 icons/
 ┃ ┃ ┣ check.svg
 ┃ ┃ ┣ arrow-right.svg
 ┃ ┃ ┗ close.svg
 ┃ ┗ 📂 videos/
 ┃    ┗ promo.mp4

 ┣ 📂 styles/                         # Global and reusable styles
 ┃ ┣ globals.css                      # Global base styles (resets, typography)
 ┃ ┣ variables.css                    # CSS variables (colors, font-sizes)
 ┃ ┣ tailwind.css                     # Tailwind directives and config
 ┃ ┗ mixins.css                       # Common CSS mixins (for custom media queries, etc.)

 ┣ 📂 tests/                          # Unit & integration tests
 ┃ ┣ components.test.js
 ┃ ┣ hooks.test.js
 ┃ ┗ features/
 ┃    ┗ blog.test.js

 ┣ main.jsx                           # React entry point
 ┣ App.jsx                            # App layout and routing setup
 ┗ index.css                          # Imports tailwind + global styles




.env.local              # Environment variables (API URLs, secrets)
.eslintrc.json          # ESLint configuration for linting rules
.prettierrc             # Prettier configuration for code formatting
.editorconfig           # Ensures consistent editor settings
tailwind.config.js      # Tailwind custom configuration
postcss.config.js       # PostCSS plugins (for Tailwind)
vite.config.js / next.config.js   # Project build configuration
package.json            # Dependencies and scripts
README.md               # Project documentation

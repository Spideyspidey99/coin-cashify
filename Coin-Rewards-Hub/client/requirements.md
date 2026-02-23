## Packages
framer-motion | Page transitions, bottom nav indicators, and interactive elements
date-fns | Formatting withdrawal history dates
lucide-react | Standard icon set for navigation and actions

## Notes
- App uses Replit Auth. Ensure users are redirected to /api/login when unauthenticated.
- Bottom navigation layout is fixed at the bottom, requires padding-bottom on main content.
- Fake ad watching implemented via a simple setTimeout and framer-motion overlay.
- Minimum withdrawal is 100 coins (1 Rupee).

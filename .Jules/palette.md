## 2024-05-22 - Dynamic Accessibility Labels for State-Dependent Buttons
**Learning:** For components like Voice Assistant buttons that change function based on state (e.g., Mic -> Stop), static accessibility labels are insufficient. Users need to know the *current* action the button performs.
**Action:** Always use conditional logic for `accessibilityLabel` when the button's icon or function changes (e.g., `state === 'listening' ? 'Stop Recording' : 'Start Voice Assistant'`). Also consider `accessibilityState` (like `busy`) for processing states.

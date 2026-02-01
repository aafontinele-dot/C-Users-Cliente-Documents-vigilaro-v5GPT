## 2025-05-21 - Accessibility for Dual Interaction
**Learning:** Components with multiple gestures (tap vs long-press) are invisible to screen readers without explicit hints.
**Action:** Always add `accessibilityHint` describing the secondary action (e.g., "Long press for...") when using `onLongPress`.

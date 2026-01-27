## 2024-05-22 - Accessibility for Gesture-Based Actions
**Learning:** Components that rely on gestures like "press and hold" (long press) are invisible to screen reader users without explicit hints. Visual cues like progress rings are not enough.
**Action:** Always add `accessibilityHint` explaining the gesture required (e.g., "Hold for 3 seconds") and `accessibilityLabel` to identify the control clearly.

## 2025-02-18 - Accessibility for Dual-Interaction Components
**Learning:** Components with both tap and long-press interactions (like the VoiceAssistantFAB) create ambiguity for screen reader users if not explicitly described.
**Action:** Always use `accessibilityHint` to describe secondary actions (e.g., "Hold for continuous conversation mode") when `accessibilityLabel` only covers the primary action.

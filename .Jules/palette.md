## 2025-05-23 - [Accessible Disabled States for Terms]
**Learning:** When disabling a "Agree" button until scroll, visual cues (grey button) are insufficient for screen readers. Users need to know *why* it's disabled.
**Action:** Add `accessibilityHint="Role até o fim para habilitar o botão"` and dynamic `accessibilityLabel` to explain the state.

## 2025-05-23 - [Modal Accessibility]
**Learning:** React Native Modals do not trap screen reader focus by default on all platforms.
**Action:** Always add `accessibilityViewIsModal={true}` to the top-level View or Modal component to prevent background interaction.

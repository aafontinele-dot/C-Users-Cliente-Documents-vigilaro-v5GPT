## 2025-10-26 - Missing Accessibility Labels on Icon Buttons
**Learning:** Icon-only buttons (like FABs and close buttons) frequently lack `accessibilityLabel` and `accessibilityRole`, making them invisible or confusing to screen reader users.
**Action:** Always verify icon-only buttons have descriptive `accessibilityLabel` and correct `accessibilityRole`. Use `accessibilityHint` for complex interactions like long-press.

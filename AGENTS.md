# Homepage checks

- When changing fonts, first-screen content, shared styles, or third-party scripts, compare the affected page before and after on a cold mobile load. Use the same viewport and throttling; report transferred bytes, Largest Contentful Paint (LCP), and Cumulative Layout Shift (CLS). When updating Inter, follow [README → Fonts](README.md#fonts).
- When changing responsive layouts or controls, check the affected page at 320px wide, in phone landscape, and on both sides of each changed breakpoint. Check for horizontal overflow, clipped content, and controls that are hard to tap.

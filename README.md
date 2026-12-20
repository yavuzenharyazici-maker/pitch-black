# Pitch Black

A pitch-black dark theme for the Claude desktop app. The page is true `#000000`, other surfaces rise only a few percent above it, and every gray is neutral, with no blue tint. Text is soft white, accents are muted. Dark only.

## Install

```
/plugin install pitch-black --marketplace yavuzenharyazici-maker/pitch-black
```

Open a new session, or send a message, and the theme applies. The terminal and editors draw no themes; it needs the desktop app.

## Change it

The colors are in `hooks/register.tsx`: the `anchors` set the surfaces and text, `roles` set the accents. `hooks/make-colors.js` builds the full palette from them and lists contrast problems.

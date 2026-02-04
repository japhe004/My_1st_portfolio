# 🎬 Animation Reference Guide

## Available CSS Animations

### 1. **zoomIn** (0.8s)
- Scale from 0.9 to 1.0
- Translate from 20px down to 0
- Opacity fade from 0 to 1
- Used on: All sections
- Effect: Entrance zoom with drop

### 2. **glowEffect** (2s, infinite)
- Animates box-shadow from subtle to intense glow
- Pulse effect around sections
- Used on: Profile, Resume, Contact sections
- Effect: Continuous breathing glow

### 3. **slideInLeft** (0.8s)
- Translate from -50px to 0 (left to right)
- Opacity fade from 0 to 1
- Used on: Header, h3 elements
- Effect: Slide entrance from left

### 4. **fadeInUp** (0.6-0.8s)
- Translate from 30px down to 0
- Opacity fade from 0 to 1
- Used on: Header h2, Menu, Social icons, Footer
- Effect: Fade and rise entrance

### 5. **pulse** (1s, infinite)
- Scale from 1.0 to 1.05 and back
- Used on: Thumbs-up button
- Effect: Continuous subtle pulse

## Hover Effects

### Sections
```
On Hover:
- translateY(-5px) - Lifts up
- Enhanced glow effect
- Stronger shadow
```

### Menu Items
```
On Hover:
- translateY(-3px) - Lifts up
- Enhanced shadow
- Gradient background shift
```

### Active Menu Items
```
When Active:
- Height: 62px
- Shadow with inset highlight
- Gradient background color
- translateY(-3px) - Slightly lifted
```

### Social Links
```
On Hover:
- scale(1.2) - Enlarge
- rotate(10deg) - Rotate
- Enhanced background
- Stronger border color
```

### Profile Image
```
On Hover:
- scale(1.05) - Enlarge
- rotate(-2deg) - Slight rotation
- brightness(1.1) - Brighten
- Enhanced shadow
```

### Form Inputs
```
On Focus:
- border-color: brighter
- background: darker
- box-shadow: glow effect
- translateY(-2px) - Lift up
```

### Footer Links
```
On Hover:
- Color change to darker
- ::after pseudo-element animates width
- Creates animated underline
```

## Transition Times

| Element | Time | Effect |
|---------|------|--------|
| All interactive elements | 0.3s | Smooth color/transform transitions |
| Social icons | 0.3s | Hover effects |
| Form inputs | 0.3s | Focus effects |
| Buttons | 0.3s | Hover/click effects |
| Tables | 0.3s | Row hover effects |

## Animation Delays

Used for staggered entrance animations:

- Header: 0s
- Header h2: 0.2s
- Menu: 0.4s
- Social icons: 0.1s, 0.2s, 0.3s, 0.4s, 0.5s (each icon)
- Footer: 0.5s

## Easing Functions

| Easing | Used For | Effect |
|--------|----------|--------|
| `cubic-bezier(0.34, 1.56, 0.64, 1)` | Section zoom-in | Spring bounce effect |
| `ease-out` | Fade animations | Smooth deceleration |
| `ease-in-out` | Glow effects | Smooth acceleration/deceleration |
| `ease` | Default transitions | Natural feel |

## CSS Keyframes Syntax

```css
@keyframes animationName {
  0% {
    /* Start state */
  }
  50% {
    /* Middle state (optional) */
  }
  100% {
    /* End state */
  }
}
```

## JavaScript Animation Triggers

### Interactive.js provides:
1. Menu click animations (fade transitions)
2. Scroll-triggered animations (Intersection Observer)
3. Form focus animations
4. Mouse position tracking effects
5. Social link hover enhancements

## Browser Compatibility

All animations use:
- CSS transforms (GPU accelerated)
- CSS opacity (GPU accelerated)
- CSS transitions
- CSS @keyframes

✅ Works on: Chrome, Firefox, Safari, Edge, and modern mobile browsers

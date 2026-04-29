# Project Specification: "CalmTech" (The Autism-Friendly Website)

## Objective
Create a 3-page e-commerce website (index.html, product.html, checkout.html) with CSS and JS. This project must strictly adhere to all autism-friendly web design guidelines, focusing on predictable layouts, calm sensory inputs, and clear communication.

## Global Rules to Follow (Apply to all pages)
* **Visuals & Contrast:** Use an off-white background (e.g., `#f8f5ee`). Use a muted, low-saturation palette (sage greens, dusty blues). Ensure text contrast is in the "sweet spot" of 7:1 to 12:1. 
* **Typography:** Use `Atkinson Hyperlegible` or a clean sans-serif. Body text must be 18px with a line-height of 1.6. Left-align all text (never justify). Limit line lengths to 60-75 characters.
* **Icons (Slide 13):** Every single icon must be paired with a visible text label (e.g., an icon of a cart next to the word "Cart").
* **Personalization (Slide 18):** Include a visible "Accessibility Settings" panel allowing the user to toggle Dark Mode and High Contrast mode. 

## Page-Specific Requirements

### 1. Home Page (`index.html`)
* **Motion:** No autoplaying videos or carousels. Use a static hero image. Ensure any CSS transitions are short (max 300ms fade) and strictly respect the `prefers-reduced-motion` media query.
* **Navigation:** Ensure the navigation menu is completely predictable, always in the same place, and linear. No hidden hover-menus.

### 2. Product Page (`product.html`)
* **Language (Slide 15):** Write the description using plain, concrete language (B1 reading level). Use short sentences and active voice. Strictly avoid idioms, metaphors, or sarcasm.
* **Layout:** Chunk the content logically with clear `<h2>` and `<h3>` tags and generous whitespace.

### 3. Checkout Form (`checkout.html`)
* **Layout (Slide 17):** Use a strict single-column layout for the form so the eyes move predictably top to bottom.
* **Labels:** Every input must have a visible label positioned above the field. Include helpful format text below the field (e.g., "Format: MM/YY").
* **Validation & Errors (Slide 16):** Validate fields only "on blur" (when the user finishes and clicks away), not on every keystroke. Error messages must be specific and actionable (e.g., "We couldn't process this because the card number is missing 2 digits."). 
* **Review:** Include a "Confirm-before-commit" summary screen allowing the user to review their order before final submission. No time limits.
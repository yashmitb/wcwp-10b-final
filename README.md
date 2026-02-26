# Project Structure

The website has been reorganized into separate modular pages for easier maintenance and better organization.

## File Organization

```
WCWP 10B FINAL/
├── index.html          — Home page (Hero + Intro section)
├── annotated.html      — Annotated Amazon page breakdown
├── essay.html          — Full research essay with subsections
├── interview.html      — Confidential interview transcript
├── data.html           — Statistics and data visualizations
├── game.html           — Interactive game (already existed)
│
├── css/
│   ├── main.css        — Main stylesheet (all pages)
│   └── game.css        — Game-specific styles
│
├── js/
│   ├── main.js         — Main JavaScript (scroll effects, animations)
│   └── game.js         — Game logic and round data
│
├── includes/
│   ├── header.html     — Shared header (reference only)
│   └── footer.html     — Shared footer (reference only)
│
└── README.md           — This file
```

## Page Descriptions

### index.html
- **Content**: Hero section + introduction with call-to-action buttons
- **Navigation**: Links to all main sections (Essay, Annotated, Interview, Data, Game)
- **Purpose**: Landing page - gives overview and directs users to specific content

### annotated.html
- **Content**: Interactive Amazon results page with annotations
- **Features**: Hover-over hotspots revealing how each element manipulates users
- **Purpose**: Visual breakdown of Amazon's design tricks

### essay.html
- **Content**: Full research essay with 6 subsections:
  1. Surface vs. Reality
  2. The Private Label Problem
  3. The Ad Auction
  4. What It Costs Small Sellers
  5. Badges & Trust Theater
  6. Conclusion
- **Features**: Table of contents, scroll-reveal animations
- **Purpose**: In-depth written analysis and argument

### interview.html
- **Content**: Confidential interview transcript with former Amazon employee
- **Features**: Redacted document styling, anonymity protections
- **Purpose**: First-hand testimony from inside Amazon

### data.html
- **Content**: Key statistics and data visualizations
- **Features**: 
  - 4 stat cards with bold numbers
  - Animated bar chart showing search result composition
- **Purpose**: Evidence-based argument support

### game.html
- **Content**: Interactive 5-round game testing player awareness
- **Difficulty**: Escalates from Easy to Boss level
- **Purpose**: Engagement + demonstration of manipulation tactics

## Shared Resources

All pages use the same:
- **CSS**: `css/main.css` - Single stylesheet for consistent styling
- **JavaScript**: `js/main.js` - Handles scroll effects, animations, reveal animations
- **Header & Navigation**: Consistent across all pages
- **Footer**: Consistent across all pages

## Benefits of This Structure

1. **Modularity**: Each section is self-contained and easy to update
2. **Maintainability**: Changes to styling are made once in main.css
3. **Performance**: Users only load what they need
4. **Clarity**: Clear separation of concerns (home, annotated page, essay, interview, data)
5. **Navigation**: Easy cross-linking between related content

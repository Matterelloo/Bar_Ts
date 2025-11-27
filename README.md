# Bar QR Website

## Overview
The Bar QR Website is a mobile-friendly web application designed for a bar, allowing customers to access the menu and reviews by scanning a QR code. The website supports multiple languages, making it accessible to a diverse clientele.

## Features
- **Homepage**: Displays the bar's name and a language selector. It features three main sections: Food, Drinks, and Reviews, each represented as buttons.
- **Food Page**: Contains two categories: Lunch and Aperitivo, with a list of 10 food items for each category.
- **Drinks Page**: Includes two categories: Alcoholic drinks and Non-alcoholic drinks, each with a list of 10 drink items.
- **Reviews Page**: Provides a form for users to leave internal reviews and links to external review platforms like Google Reviews and TripAdvisor.
- **Language Support**: The website supports five languages: Italian, English, German, French, and Slovenian. Users can switch languages at any time.

## Project Structure
```
bar-qr-website
├── index.html
├── food.html
├── drinks.html
├── reviews.html
├── assets
│   ├── css
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js
│   │   ├── main.js
│   │   ├── lang-switcher.js
│   │   ├── menu-data.js
│   │   └── reviews.js
│   ├── lang
│   │   ├── it.json
│   │   ├── en.json
│   │   ├── de.json
│   │   ├── fr.json
│   │   └── sl.json
│   └── img
└── README.md
```

## Setup Instructions
1. Clone the repository or download the project files.
2. Open the `index.html` file in a web browser to view the homepage.
3. Use the language selector to switch between languages.
4. Navigate through the Food, Drinks, and Reviews sections using the buttons on the homepage.

## Technologies Used
- HTML
- CSS
- JavaScript
- JSON for language translations

## Future Enhancements
- Add more food and drink items.
- Improve the design with custom graphics and images.
- Implement user authentication for reviews.
- Optimize for SEO and performance.
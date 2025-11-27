// This file implements the language switching functionality, allowing users to change the language of the website dynamically.

document.addEventListener('DOMContentLoaded', function() {
    const languageDropdown = document.getElementById('language-dropdown');
    const currentLanguage = localStorage.getItem('language') || 'it'; // Default to Italian

    // Load the selected language on page load
    loadLanguage(currentLanguage);

    languageDropdown.addEventListener('change', function() {
        const selectedLanguage = this.value;
        localStorage.setItem('language', selectedLanguage);
        loadLanguage(selectedLanguage);
    });

    function loadLanguage(language) {
        fetch(`assets/lang/${language}.json`)
            .then(response => response.json())
            .then(translations => {
                document.getElementById('site-title').innerText = translations.siteTitle;
                document.getElementById('food-title').innerText = translations.foodTitle;
                document.getElementById('drinks-title').innerText = translations.drinksTitle;
                document.getElementById('reviews-title').innerText = translations.reviewsTitle;
                // Add more elements to translate as needed
            })
            .catch(error => console.error('Error loading language file:', error));
    }
});
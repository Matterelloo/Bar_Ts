// This file contains the main JavaScript functionality for the website, including event listeners and dynamic content loading.

document.addEventListener('DOMContentLoaded', function() {
    const languageDropdown = document.getElementById('language-dropdown');
    
    // Load the default language (Italian)
    loadLanguage('it');

    // Event listener for language change
    languageDropdown.addEventListener('change', function() {
        const selectedLanguage = this.value;
        loadLanguage(selectedLanguage);
    });

    function loadLanguage(lang) {
        fetch(`assets/lang/${lang}.json`)
            .then(response => response.json())
            .then(data => {
                document.getElementById('site-title').innerText = data.siteTitle;
                document.getElementById('food-title').innerText = data.foodTitle;
                document.getElementById('drinks-title').innerText = data.drinksTitle;
                document.getElementById('reviews-title').innerText = data.reviewsTitle;
            })
            .catch(error => console.error('Error loading language file:', error));
    }
});
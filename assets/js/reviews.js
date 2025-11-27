// This file manages the functionality related to the reviews, including form submission and displaying existing reviews.

document.addEventListener('DOMContentLoaded', function() {
    const reviewForm = document.getElementById('review-form');
    const reviewList = document.getElementById('review-list');
    const languageDropdown = document.getElementById('language-dropdown');

    // Load existing reviews from local storage
    loadReviews();

    // Handle form submission
    reviewForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const reviewText = document.getElementById('review-text').value;
        const reviewRating = document.getElementById('review-rating').value;

        if (reviewText && reviewRating) {
            const review = {
                text: reviewText,
                rating: reviewRating,
                date: new Date().toLocaleString()
            };
            saveReview(review);
            displayReview(review);
            reviewForm.reset();
        }
    });

    // Load reviews from local storage
    function loadReviews() {
        const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
        reviews.forEach(displayReview);
    }

    // Save review to local storage
    function saveReview(review) {
        const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
        reviews.push(review);
        localStorage.setItem('reviews', JSON.stringify(reviews));
    }

    // Display a single review
    function displayReview(review) {
        const reviewItem = document.createElement('div');
        reviewItem.classList.add('review-item');
        reviewItem.innerHTML = `
            <p><strong>Rating:</strong> ${review.rating} ★</p>
            <p>${review.text}</p>
            <p><small>${review.date}</small></p>
        `;
        reviewList.appendChild(reviewItem);
    }

    // Language switcher functionality
    languageDropdown.addEventListener('change', function() {
        const selectedLanguage = this.value;
        loadLanguage(selectedLanguage);
    });

    function loadLanguage(language) {
        fetch(`assets/lang/${language}.json`)
            .then(response => response.json())
            .then(translations => {
                document.getElementById('reviews-title').innerText = translations.reviewsTitle;
                document.getElementById('review-text-label').innerText = translations.reviewTextLabel;
                document.getElementById('review-rating-label').innerText = translations.reviewRatingLabel;
                document.getElementById('submit-review').innerText = translations.submitReview;
                // Add more translations as needed
            });
    }
});
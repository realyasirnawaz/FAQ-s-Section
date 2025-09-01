document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other active items if you want only one open at a time
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = '0';
                    otherAnswer.style.padding = '0 25px';
                }
            });

            // Toggle the clicked item
            item.classList.toggle('active');
            const answer = item.querySelector('.faq-answer');

            if (item.classList.contains('active')) {
                // Set max-height to the scrollHeight to allow for dynamic content
                answer.style.maxHeight = answer.scrollHeight + 40 + 'px'; // +40 for padding
                answer.style.padding = '10px 25px 20px';
            } else {
                answer.style.maxHeight = '0';
                answer.style.padding = '0 25px';
            }
        });
    });
});
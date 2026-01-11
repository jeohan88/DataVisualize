/**
 * Animations Module
 * Handles all Anime.js animations for the dashboard
 */

class AnimationController {
    constructor() {
        this.timeline = null;
    }

    /**
     * Initialize page load animations
     */
    initPageLoadAnimations() {
        // Create main timeline
        this.timeline = anime.timeline({
            easing: 'easeOutExpo',
            duration: 750
        });

        // Animate header
        this.timeline.add({
            targets: '.dashboard-header',
            opacity: [0, 1],
            translateY: [-30, 0],
            duration: 600,
            easing: 'easeOutCubic'
        });

        // Animate metric cards with stagger
        this.timeline.add({
            targets: '.metric-card',
            translateY: [-50, 0],
            opacity: [0, 1],
            delay: anime.stagger(100),
            duration: 600,
            easing: 'easeOutBack'
        }, '-=300');
    }

    /**
     * Animate metric card values counting up
     * @param {Object} stats - Statistics object with values to animate
     */
    animateMetricValues(stats) {
        // Total Records counter
        this.animateCounter(
            '#card-total-records .metric-value',
            0,
            stats.totalRecords,
            1000,
            0
        );

        // Average Charges counter
        this.animateCounter(
            '#card-avg-charges .metric-value',
            0,
            stats.avgCharges,
            1200,
            0,
            '$',
            '',
            true
        );

        // Smoker Premium counter
        this.animateCounter(
            '#card-smoker-premium .metric-value',
            0,
            stats.smokerPremium,
            1400,
            0,
            '',
            '%'
        );

        // Age Range (no animation, just set text)
        setTimeout(() => {
            const ageCard = document.querySelector('#card-age-range .metric-value');
            if (ageCard) {
                ageCard.textContent = `${stats.ageRange.min}-${stats.ageRange.max} years`;
            }
        }, 1600);
    }

    /**
     * Animate a counter from start to end value
     * @param {string} selector - CSS selector for the element
     * @param {number} start - Start value
     * @param {number} end - End value
     * @param {number} delay - Delay before animation starts
     * @param {number} decimals - Number of decimal places
     * @param {string} prefix - Prefix to add (e.g., '$')
     * @param {string} suffix - Suffix to add (e.g., '%')
     * @param {boolean} useCommas - Whether to format with commas
     */
    animateCounter(selector, start, end, delay, decimals = 0, prefix = '', suffix = '', useCommas = false) {
        const element = document.querySelector(selector);
        if (!element) return;

        const obj = { value: start };

        anime({
            targets: obj,
            value: end,
            duration: 2000,
            delay: delay,
            easing: 'easeOutExpo',
            round: decimals === 0 ? 1 : Math.pow(10, decimals),
            update: () => {
                let displayValue = obj.value.toFixed(decimals);

                if (useCommas) {
                    displayValue = this.formatNumberWithCommas(displayValue);
                }

                element.textContent = `${prefix}${displayValue}${suffix}`;
            }
        });
    }

    /**
     * Format number with commas for thousands
     * @param {number|string} num - Number to format
     * @returns {string} Formatted number
     */
    formatNumberWithCommas(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    /**
     * Add hover pulse animation to metric cards
     */
    addCardHoverAnimations() {
        const cards = document.querySelectorAll('.metric-card');

        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                anime({
                    targets: card,
                    scale: 1.02,
                    duration: 300,
                    easing: 'easeOutCubic'
                });

                // Pulse the icon
                const icon = card.querySelector('.metric-icon');
                if (icon) {
                    anime({
                        targets: icon,
                        scale: [1, 1.1, 1],
                        duration: 600,
                        easing: 'easeInOutQuad'
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                anime({
                    targets: card,
                    scale: 1,
                    duration: 300,
                    easing: 'easeOutCubic'
                });
            });
        });
    }

    /**
     * Add continuous breathing animation to cards
     */
    addBreathingAnimation() {
        anime({
            targets: '.metric-card',
            scale: [1, 1.01, 1],
            duration: 3000,
            easing: 'easeInOutSine',
            loop: true,
            delay: anime.stagger(200)
        });
    }

    /**
     * Animate chart container fade in
     * @param {string} selector - Chart container selector
     */
    animateChartFadeIn(selector) {
        anime({
            targets: selector,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 800,
            easing: 'easeOutCubic'
        });
    }

    /**
     * Create ripple effect on click
     * @param {Event} event - Click event
     * @param {HTMLElement} element - Element to create ripple on
     */
    createRippleEffect(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        element.appendChild(ripple);

        anime({
            targets: ripple,
            scale: [0, 2],
            opacity: [0.5, 0],
            duration: 600,
            easing: 'easeOutCubic',
            complete: () => ripple.remove()
        });
    }

    /**
     * Show loading skeleton animation
     * @param {string} selector - Container selector
     */
    showLoadingSkeleton(selector) {
        const container = document.querySelector(selector);
        if (!container) return;

        container.classList.add('skeleton');
    }

    /**
     * Hide loading skeleton animation
     * @param {string} selector - Container selector
     */
    hideLoadingSkeleton(selector) {
        const container = document.querySelector(selector);
        if (!container) return;

        anime({
            targets: container,
            opacity: [0.5, 1],
            duration: 400,
            easing: 'easeOutCubic',
            complete: () => {
                container.classList.remove('skeleton');
            }
        });
    }
}

// Export for use in other modules
window.AnimationController = AnimationController;

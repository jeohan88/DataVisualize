/**
 * Main Application Entry Point
 * Initializes the dashboard and coordinates all modules
 */

// Global application state
const app = {
    dataLoader: null,
    animationController: null,
    data: null,
    stats: null
};

/**
 * Initialize the dashboard application
 */
async function initDashboard() {
    try {
        console.log('Initializing Medical Charges Dashboard...');

        // Initialize modules
        app.dataLoader = new DataLoader();
        app.animationController = new AnimationController();

        // Start page load animations
        app.animationController.initPageLoadAnimations();

        // Load data
        console.log('Loading data...');
        app.data = await app.dataLoader.loadData();
        app.stats = app.dataLoader.getStats();

        console.log('Data loaded successfully:', {
            records: app.data.length,
            stats: app.stats
        });

        // Animate metric values
        app.animationController.animateMetricValues(app.stats);

        // Add interactive animations
        setTimeout(() => {
            app.animationController.addCardHoverAnimations();
        }, 2000);

        // Optional: Add subtle breathing animation (can be disabled if too distracting)
        // app.animationController.addBreathingAnimation();

        console.log('Dashboard initialized successfully!');

    } catch (error) {
        console.error('Error initializing dashboard:', error);
        showErrorMessage('Failed to load dashboard. Please check the console for details.');
    }
}

/**
 * Display error message to user
 * @param {string} message - Error message to display
 */
function showErrorMessage(message) {
    const container = document.querySelector('.dashboard-container');
    if (!container) return;

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = `
        background: rgba(239, 68, 68, 0.1);
        border: 1px solid rgba(239, 68, 68, 0.3);
        border-radius: 1rem;
        padding: 1.5rem;
        margin: 2rem 0;
        color: #fca5a5;
        text-align: center;
        font-size: 1.1rem;
    `;
    errorDiv.textContent = message;

    container.insertBefore(errorDiv, container.firstChild);
}

/**
 * Update dashboard with filtered data
 * @param {Object} filters - Filter criteria
 */
function updateDashboard(filters) {
    const filteredData = app.dataLoader.filterData(filters);
    console.log('Dashboard updated with filters:', filters, 'Records:', filteredData.length);

    // TODO: Update all charts with filtered data
    // This will be implemented when charts are added
}

/**
 * Export data as CSV
 */
function exportData() {
    if (!app.data) {
        console.error('No data available to export');
        return;
    }

    const csv = d3.csvFormat(app.data);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'medical-charges-export.csv';
    link.click();
    URL.revokeObjectURL(url);
}

/**
 * Get current application state
 * @returns {Object} Current app state
 */
function getAppState() {
    return {
        data: app.data,
        stats: app.stats,
        recordCount: app.data ? app.data.length : 0
    };
}

// Initialize dashboard when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    // DOM is already ready
    initDashboard();
}

// Export functions for global access
window.app = app;
window.updateDashboard = updateDashboard;
window.exportData = exportData;
window.getAppState = getAppState;

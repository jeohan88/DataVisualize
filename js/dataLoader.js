/**
 * Data Loader Module
 * Handles CSV data loading and parsing using D3.js
 */

class DataLoader {
    constructor() {
        this.data = null;
        this.stats = null;
    }

    /**
     * Load and parse the medical charges CSV file
     * @returns {Promise<Array>} Parsed data array
     */
    async loadData() {
        try {
            const rawData = await d3.csv('medical-charges.csv');
            
            // Parse and convert data types
            this.data = rawData.map(d => ({
                age: +d.age,
                sex: d.sex,
                bmi: +d.bmi,
                children: +d.children,
                smoker: d.smoker === 'yes',
                region: d.region,
                charges: +d.charges
            }));

            // Calculate statistics
            this.calculateStats();
            
            return this.data;
        } catch (error) {
            console.error('Error loading data:', error);
            throw error;
        }
    }

    /**
     * Calculate key statistics from the data
     */
    calculateStats() {
        if (!this.data || this.data.length === 0) {
            console.error('No data available for statistics calculation');
            return;
        }

        // Total records
        const totalRecords = this.data.length;

        // Average charges
        const avgCharges = d3.mean(this.data, d => d.charges);

        // Smoker vs Non-smoker charges
        const smokerCharges = this.data.filter(d => d.smoker);
        const nonSmokerCharges = this.data.filter(d => !d.smoker);
        
        const avgSmokerCharges = d3.mean(smokerCharges, d => d.charges);
        const avgNonSmokerCharges = d3.mean(nonSmokerCharges, d => d.charges);
        
        // Smoker premium percentage
        const smokerPremium = ((avgSmokerCharges - avgNonSmokerCharges) / avgNonSmokerCharges) * 100;

        // Age range
        const minAge = d3.min(this.data, d => d.age);
        const maxAge = d3.max(this.data, d => d.age);

        // BMI range
        const minBMI = d3.min(this.data, d => d.bmi);
        const maxBMI = d3.max(this.data, d => d.bmi);

        // Charges range
        const minCharges = d3.min(this.data, d => d.charges);
        const maxCharges = d3.max(this.data, d => d.charges);

        this.stats = {
            totalRecords,
            avgCharges: Math.round(avgCharges),
            smokerPremium: Math.round(smokerPremium),
            ageRange: { min: minAge, max: maxAge },
            bmiRange: { min: minBMI.toFixed(2), max: maxBMI.toFixed(2) },
            chargesRange: { min: Math.round(minCharges), max: Math.round(maxCharges) },
            avgSmokerCharges: Math.round(avgSmokerCharges),
            avgNonSmokerCharges: Math.round(avgNonSmokerCharges),
            smokerCount: smokerCharges.length,
            nonSmokerCount: nonSmokerCharges.length
        };

        console.log('Statistics calculated:', this.stats);
    }

    /**
     * Get calculated statistics
     * @returns {Object} Statistics object
     */
    getStats() {
        return this.stats;
    }

    /**
     * Get raw data
     * @returns {Array} Data array
     */
    getData() {
        return this.data;
    }

    /**
     * Filter data based on criteria
     * @param {Object} filters - Filter criteria
     * @returns {Array} Filtered data
     */
    filterData(filters) {
        let filtered = [...this.data];

        if (filters.ageRange) {
            filtered = filtered.filter(d => 
                d.age >= filters.ageRange[0] && d.age <= filters.ageRange[1]
            );
        }

        if (filters.bmiRange) {
            filtered = filtered.filter(d => 
                d.bmi >= filters.bmiRange[0] && d.bmi <= filters.bmiRange[1]
            );
        }

        if (filters.sex && filters.sex.length > 0) {
            filtered = filtered.filter(d => filters.sex.includes(d.sex));
        }

        if (filters.smoker !== undefined && filters.smoker !== null) {
            filtered = filtered.filter(d => d.smoker === filters.smoker);
        }

        if (filters.regions && filters.regions.length > 0) {
            filtered = filtered.filter(d => filters.regions.includes(d.region));
        }

        return filtered;
    }
}

// Export for use in other modules
window.DataLoader = DataLoader;

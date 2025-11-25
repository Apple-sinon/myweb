document.addEventListener('DOMContentLoaded', () => {
    const toggleUsageButton = document.getElementById('toggle-usage');
    const usageChart = document.getElementById('usage-chart');

    let isWeekly = true;

    toggleUsageButton.addEventListener('click', () => {
        isWeekly = !isWeekly;
        toggleUsageButton.textContent = isWeekly ? '切換至本月' : '切換至本週';
        updateUsageChart();
    });

    function updateUsageChart() {
        usageChart.textContent = isWeekly ? '本週用電量：50 kWh' : '本月用電量：200 kWh';
    }

    updateUsageChart();
});
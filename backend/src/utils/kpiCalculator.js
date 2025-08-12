const calculateProfit = (revenue, costs) => {
    return revenue - costs;
};

const calculateEfficiency = (deliveredOrders, totalOrders) => {
    if (totalOrders === 0) return 0;
    return (deliveredOrders / totalOrders) * 100;
};

const applyPenalties = (baseKPI, penalties) => {
    return baseKPI - penalties;
};

module.exports = {
    calculateProfit,
    calculateEfficiency,
    applyPenalties
};

export const commodityPrices = [
    { symbol: "WHEAT", name: "Wheat", price: 245.50, change: 2.3, unit: "₹/quintal", category: "grains", volume: "12,450 tons" },
    { symbol: "RICE", name: "Rice", price: 189.75, change: -1.2, unit: "₹/quintal", category: "grains", volume: "18,670 tons" },
    { symbol: "CORN", name: "Corn/Maize", price: 167.25, change: 0.8, unit: "₹/quintal", category: "grains", volume: "9,230 tons" },
    { symbol: "COTTON", name: "Cotton", price: 5890.00, change: 5.2, unit: "₹/quintal", category: "fiber", volume: "3,450 bales" },
    { symbol: "SUGARCANE", name: "Sugarcane", price: 325.50, change: -0.5, unit: "₹/quintal", category: "cash_crops", volume: "45,670 tons" },
    { symbol: "SOYBEAN", name: "Soybeans", price: 4250.75, change: 3.1, unit: "₹/quintal", category: "oilseeds", volume: "7,890 tons" },
    { symbol: "ONION", name: "Onions", price: 1850.25, change: 8.7, unit: "₹/quintal", category: "vegetables", volume: "5,670 tons" },
    { symbol: "TOMATO", name: "Tomatoes", price: 2450.50, change: -12.3, unit: "₹/quintal", category: "vegetables", volume: "8,920 tons" },
    { symbol: "POTATO", name: "Potatoes", price: 1560.75, change: 2.1, unit: "₹/quintal", category: "vegetables", volume: "15,430 tons" },
    { symbol: "TURMERIC", name: "Turmeric", price: 8950.00, change: 4.5, unit: "₹/quintal", category: "spices", volume: "2,340 tons" },
    { symbol: "UREA", name: "Urea Fertilizer", price: 266.50, change: 1.2, unit: "₹/bag", category: "fertilizers", volume: "25,670 bags" },
    { symbol: "DAP", name: "DAP Fertilizer", price: 1350.75, change: -0.8, unit: "₹/bag", category: "fertilizers", volume: "18,450 bags" }
]

export const agriculturalIndicators = [
    { title: "Agricultural GDP Growth", value: "3.2%", change: 0.5, period: "Annual" },
    { title: "Crop Production Index", value: "124.5", change: 2.1, period: "Annual" },
    { title: "Food Inflation Rate", value: "5.8%", change: -0.3, period: "Monthly" },
    { title: "Fertilizer Consumption", value: "28.5 MT", change: 1.8, period: "Annual" },
    { title: "Agricultural Employment", value: "42.7%", change: -0.2, period: "Annual" },
    { title: "Irrigation Coverage", value: "52.1%", change: 1.2, period: "Annual" }
]

export const cropCalendar = {
    1: { season: 'Rabi', crops: ['Wheat', 'Barley', 'Mustard'], activity: 'Harvesting' },
    2: { season: 'Rabi', crops: ['Wheat', 'Gram', 'Pea'], activity: 'Harvesting' },
    3: { season: 'Rabi', crops: ['Wheat', 'Barley', 'Mustard'], activity: 'Harvesting' },
    4: { season: 'Zaid', crops: ['Fodder', 'Sugarcane'], activity: 'Sowing' },
    5: { season: 'Zaid', crops: ['Rice', 'Cotton'], activity: 'Land Preparation' },
    6: { season: 'Kharif', crops: ['Rice', 'Cotton', 'Sugarcane'], activity: 'Sowing' },
    7: { season: 'Kharif', crops: ['Rice', 'Cotton', 'Maize'], activity: 'Growing' },
    8: { season: 'Kharif', crops: ['Rice', 'Cotton', 'Pulses'], activity: 'Growing' },
    9: { season: 'Kharif', crops: ['Rice', 'Cotton'], activity: 'Flowering' },
    10: { season: 'Kharif', crops: ['Rice', 'Cotton', 'Sugarcane'], activity: 'Harvesting' },
    11: { season: 'Rabi', crops: ['Wheat', 'Barley'], activity: 'Sowing' },
    12: { season: 'Rabi', crops: ['Wheat', 'Gram'], activity: 'Growing' }
}

export const recommendations = {
    clay: {
        primary: 'DAP (Diammonium Phosphate)',
        secondary: 'Potash',
        organic: 'Compost',
        npk_ratio: '10:26:26',
        application_rate: '150-200 kg/hectare'
    },
    sandy: {
        primary: 'Urea',
        secondary: 'Super Phosphate',
        organic: 'Farmyard Manure',
        npk_ratio: '20:10:10',
        application_rate: '100-150 kg/hectare'
    },
    loamy: {
        primary: 'NPK Complex',
        secondary: 'Zinc Sulphate',
        organic: 'Vermicompost',
        npk_ratio: '12:32:16',
        application_rate: '120-180 kg/hectare'
    },
    black: {
        primary: 'Single Super Phosphate',
        secondary: 'Muriate of Potash',
        organic: 'Green Manure',
        npk_ratio: '8:24:24',
        application_rate: '80-120 kg/hectare'
    }
}

export const pestAlerts = {
    rice: [
        { pest: 'Brown Plant Hopper', severity: 'High', treatment: 'Imidacloprid spray', season: 'Kharif' },
        { pest: 'Stem Borer', severity: 'Medium', treatment: 'Cartap Hydrochloride', season: 'All' }
    ],
    wheat: [
        { pest: 'Aphids', severity: 'Medium', treatment: 'Dimethoate spray', season: 'Rabi' },
        { pest: 'Rust Disease', severity: 'High', treatment: 'Propiconazole', season: 'Winter' }
    ],
    cotton: [
        { pest: 'Bollworm', severity: 'High', treatment: 'Bt Cotton varieties', season: 'Kharif' },
        { pest: 'White Fly', severity: 'Medium', treatment: 'Thiamethoxam', season: 'Summer' }
    ],
    tomato: [
        { pest: 'Late Blight', severity: 'High', treatment: 'Copper fungicide', season: 'Monsoon' },
        { pest: 'Fruit Borer', severity: 'Medium', treatment: 'Spinosad spray', season: 'All' }
    ]
}
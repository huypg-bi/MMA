export const getCaloriesColor = (calories) => {
    if (calories > 1300) return "#c62828";
    if (calories >= 901) return "#f9a825";
    if (calories >= 700) return "#2e7d32";
    return "#666";
}

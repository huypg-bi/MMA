import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

export const RatingStars = ({ rating, maxStars = 5, size = 14, color = "#f5a623" }) => {
    const filled = Math.round(rating);

    return (
        <View style={{ flexDirection: "row" }}>
            {Array.from({ length: maxStars }).map((_, index) => (
                <Ionicons
                    key={index}
                    name={index < filled ? "star" : "star-outline"}
                    size={size}
                    color={color}
                />
            ))}
        </View>
    );
}

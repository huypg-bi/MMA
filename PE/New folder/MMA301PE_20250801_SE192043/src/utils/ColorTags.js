import { Text, View } from "react-native";
import { colorTagsStyles as styles } from "../styles/colorTags";

const ColorTags = ({ colors }) => {
  if (!Array.isArray(colors) || colors.length === 0) return null;

  return (
    <View style={styles.row}>
      {colors.map((color) => (
        <View key={color} style={styles.tag}>
          <Text style={styles.tagText}>{color}</Text>
        </View>
      ))}
    </View>
  );
};

export default ColorTags;

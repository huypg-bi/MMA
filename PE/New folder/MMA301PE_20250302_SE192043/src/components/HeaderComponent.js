import { Text, TouchableOpacity, View } from "react-native";
import { headerComponentStyles as styles } from "../styles/headerComponent";

const HeaderComponent = ({ handleGoBack }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Jewelry Details</Text>
    </View>
  );
};

export default HeaderComponent;

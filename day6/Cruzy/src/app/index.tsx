import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export default function HomeScreen() {
  return (
    <WebView
      source={{ uri: "https://frontend-nine-ebon-hdkcemx4h5.vercel.app" }}
      style={styles.webview}
    />
  );
}

const styles = StyleSheet.create({
  webview: { flex: 1 },
});

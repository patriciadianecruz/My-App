import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";

const siteUrl = process.env.EXPO_PUBLIC_WEB_URL;

export default function App() {
  if (!siteUrl || !siteUrl.startsWith("https://")) {
    return (
      <View style={styles.message}>
        <StatusBar style="dark" />
        <Text style={styles.title}>Website URL needed</Text>
        <Text style={styles.body}>
          Deploy the Next.js site, then set EXPO_PUBLIC_WEB_URL to its HTTPS URL
          before building this Android app.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <WebView
        source={{ uri: siteUrl }}
        style={styles.webview}
        originWhitelist={["https://*"]}
        javaScriptEnabled
        domStorageEnabled
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        startInLoadingState
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  webview: { flex: 1 },
  message: {
    flex: 1,
    justifyContent: "center",
    padding: 28,
    backgroundColor: "#f7f7f3",
  },
  title: { marginBottom: 12, color: "#292b26", fontSize: 22, fontWeight: "700" },
  body: { color: "#666a60", fontSize: 16, lineHeight: 24 },
});

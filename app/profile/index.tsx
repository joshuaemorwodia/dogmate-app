import { Image, StyleSheet, Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <Image source={{ uri: "https://i.pravatar.cc/150?img=3" }} style={styles.avatar} />
      <Text style={styles.name}>Joshua Emorwodia</Text>
      <Text style={styles.email}>joshuaemorwodia@gmail.com</Text>
      <Text style={styles.section}>My Dogs</Text>
      <Text>- German Shepherd</Text>
      <Text>- Golden Retriever</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20, backgroundColor: "#fff" },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 20, fontWeight: "bold" },
  email: { color: "gray" },
  section: { fontSize: 18, marginTop: 20, fontWeight: "bold" }
});

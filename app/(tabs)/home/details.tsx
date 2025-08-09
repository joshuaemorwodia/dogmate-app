import { useLocalSearchParams } from "expo-router";
import { Button, Image, StyleSheet, Text, View } from "react-native";

export default function Details() {
  const { name, price, location, image, description } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.meta}>{price} 400. {location}</Text>
      <Text style={styles.desc}>{description}</Text>
      <Button title="Request" onPress={() => alert("Request sent!")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  image: { width: "100%", height: 250, borderRadius: 10 },
  name: { fontSize: 22, fontWeight: "bold", marginVertical: 10 },
  meta: { color: "gray", marginBottom: 10 },
  desc: { fontSize: 16, marginBottom: 20 }
});

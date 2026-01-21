import { View, Text, TextInput, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    ambilTodo();
  }, []);

  const ambilTodo = async () => {
    const data = await AsyncStorage.getItem("todos");
  };

  const simpanTodo = async () => {
    const dataBaru = [...todos, input];
    await AsyncStorage.setItem("todos", JSON.stringify(dataBaru));
    setTodos(dataBaru);
    setInput("");
  };

  const hapusTodo = async (index) => {
    const dataBaru = todos.filter((_, i) => i !== index);
    await AsyncStorage.setItem("todos", JSON.stringify(dataBaru));
    setTodos(dataBaru);
  };

  return (
    <SafeAreaView style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Todo List</Text>

      <TextInput
        placeholder="Masukkan todo"
        value={input}
        onChangeText={setInput}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <Button title="Tambah" onPress={simpanTodo} />

      {todos.map((item, index) => (
        <View key={index} style={{ marginTop: 10 }}>
          <Text>{index + 1}. {item}</Text>
          <Button title="Hapus" onPress={() => hapusTodo(index)} />
        </View>
      ))}
    </SafeAreaView>
  );
}

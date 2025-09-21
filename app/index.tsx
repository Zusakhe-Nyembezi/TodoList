import { Ionicons } from "@expo/vector-icons";
import Checkbox from 'expo-checkbox';
import { useEffect, useState } from "react";
import { FlatList, Image, Keyboard, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from '@react-native-async-storage/async-storage';
import Profile from "./profile";

type ToDoType = {
  id: number;
  title: string;
  done: boolean;
}

const Index = ({ navigation } : { navigation: any }) => {
  
  //  const toDoData = [
  //   { id: 1, title: "Todo 1", done: false },
  //   { id: 2, title: "Todo 2", done: false },
  //   { id: 3, title: "Todo 3", done: false },
  //   { id: 4, title: "Todo 4", done: false },
  //   { id: 5, title: "Todo 5", done: false },    
  //   { id: 6, title: "Todo 6", done: false },
  // ];
   
  const [todos, setTodos] = useState<ToDoType[]>([]);
  const [todoText, setTodoText] = useState<string>(''); 
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [oldTodos, setOldTodos] = useState<ToDoType[]>([]);


  useEffect(() => {
    const getTodos = async () => {
      try {
        const todos = await AsyncStorage.getItem('my-todos');

        if (todos !== null) {
          setTodos(JSON.parse(todos));
          setOldTodos(JSON.parse(todos));
        }
      } catch (error) { 
        console.log(error);
      }
    };
    getTodos();
  }, []);

  const onSearch = (query: string) => {
    if (query === '') {
      setTodos(oldTodos);
      return;
    }
    const filteredTodos = todos.filter((todo) => 
      todo.title.toLowerCase().includes(query.toLowerCase())
    ); 
    setTodos(filteredTodos);
  }

  useEffect(() => {
    onSearch(searchQuery);
  }, [searchQuery]);
  
  const addTodo = async () => {
    try {
    const newTodo ={
      id: Math.random(),
      title: todoText,
      done: false,
    };
    todos.push(newTodo);
    setTodos(todos);
    setOldTodos(todos);
    await AsyncStorage.setItem('my-todo', JSON.stringify(todos));
    setTodoText(''); 
    Keyboard.dismiss();
    } catch (error) { 
      console.log('Error saving todo:', error);
    }
  }

  const deleteTodo = async (id: number) => {
    try {
      const newTodos = todos.filter((todo) => todo.id !== id); 
      await AsyncStorage.setItem('my-todos', JSON.stringify(newTodos));
      setTodos(newTodos);
      setOldTodos(newTodos);
    } catch (error) {
      console.log(error);
    }
  }

  const handleDone = async (id: number) => {
    try {
      const newTodos = todos.map((todo) => {
        if (todo.id === id) {
          todo.done = !todo.done;
        }
        return todo;
      });
      await AsyncStorage.setItem('my-todos', JSON.stringify(newTodos));
      setTodos(newTodos);
      setOldTodos(newTodos);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" style={styles.menu} size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.title}>To do list</Text>
        <TouchableOpacity onPress={() => {Profile}}>
          <Image source={require('../assets/images/profile.png')} style={styles.image} />
        </TouchableOpacity> 
      </View>

      <View style={styles.SearchBar}>
        <Ionicons name="search" size={24} color="black " style={styles.searchIcon} />
        <TextInput  
          placeholder="Search" 
          style={styles.searchInput} 
          clearButtonMode="always"
          value={searchQuery}
          onChangeText={(text) => setSearchQuery(text)}
        />      
      </View>
      <FlatList data={[...todos].reverse()} keyExtractor={(item) => item.id.toString()} renderItem={({item}) => (
        <ToDoItem todo={item} deleteTodo={deleteTodo} handleTodo={handleDone} /> 
      )}/>

      <KeyboardAvoidingView style={styles.footer} behavior="padding">
        <TextInput 
          style={styles.newItem} 
          onChangeText={(text) => setTodoText(text)} 
          placeholder="Add new item"
          autoCorrect={false}
        />
        <TouchableOpacity style={styles.addItem} onPress={() => addTodo()}>
          <Ionicons name="add-circle"  size={54} color="#859cb6" />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const ToDoItem = ({ todo, deleteTodo, handleTodo } : { todo: ToDoType, deleteTodo: ( id: number ) => void; handleTodo: ( id: number ) => void }) => {
  return (
    <View style={styles.toDoContainer}>
      <View style={styles.toDoItem}>
        <Checkbox 
          style={styles.checkbox}  
          value={todo.done}  
          onValueChange={() => handleTodo( todo.id )}
          color={todo.done ? '#859cb6' : undefined}
        />
        <Text style={[ styles.toDoText, todo.done && { textDecorationLine: 'line-through' }]}>{ todo.title }</Text>
      </View>

      <TouchableOpacity onPress={() => { deleteTodo( todo.id ); alert("Deleted '" + todo.title +"'" )}}>
        <Ionicons name="trash" size={24} color="tomato" /> 
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    backgroundColor: "#fff",
  },
  header: {
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    marginLeft: 20,
    fontFamily: 'American Typewriter',
  },
  menu: {
    marginLeft: 20,
  },
  image: {
    width: 50, 
    height: 50, 
    borderRadius: 50,
    marginRight: 20,
  },
  SearchBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#859cb6',
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    marginHorizontal: 20,
    alignItems: 'center',
    height: 40,
    gap: 10,
  },  
  searchIcon: {
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: 40,
    color: 'black ',
  },
  toDoContainer: {
    backgroundColor: 'aliceblue',
    padding: 16,
    margin: 5,
    marginHorizontal: 20,
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  toDoItem: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  toDoText: {
    fontSize: 16,
    color: 'teal',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  newItem: {
    backgroundColor: '#859cb6',
    borderRadius: 10, 
    flex: 1,
    padding: 16,
    marginLeft: 20,
    fontSize: 16,
    color: 'black',
  },
  addItem: {
    padding: 8,
    marginLeft: 5,
    
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: 'white',
  },
});

export default Index;
import React, {useState} from 'react';
import {StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList} from 'react-native';
import {SimpleLineIcons} from '@expo/vector-icons'
import Tarefa from './src/tarefas'

export default function App() {
  const [tarefa,setTarefa] = useState('');
  const [list,setList] = useState([]);

  function guardarTarefa(){
    if(tarefa === ''){
      return;
    }
    const dados = {
      key: Date.now(),
      item: tarefa
    }
    setList(oldArray => [dados,...oldArray])
    setTarefa('')
  }

  function handleDelete(item){
    let filtraItem = list.filter((tarefa) =>{
      return (tarefa.item !== item)
    })
    setList(filtraItem)
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tarefas</Text>
      <View style={styles.containerInput}>
        <TextInput placeholder='Digite sua Tarefa' style={styles.input} value={tarefa} onChangeText={(text) => setTarefa(text)}/>
        <TouchableOpacity style={styles.button} onPress={guardarTarefa}>
          <SimpleLineIcons name='check' size={24} color='#000'/>
        </TouchableOpacity>
      </View>
      <FlatList data={list} keyExtractor={(item) => item.key} renderItem={({item}) => <Tarefa data = {item} deleteItem = {() => handleDelete(item.item)}/>} style={styles.lista}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: "#22272e",
    paddingTop: 28,
  },
  titulo:{
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: '5%',
    paddingStart: '5%',
    marginBottom: 12,
  },
  containerInput:{
    flexDirection: 'row',
    width: '100%',
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  input:{
    width: '75%',
    backgroundColor: '#fbfbfb',
    height: 44,
    borderRadius: 4,
    paddingHorizontal: 8,
  },
  button:{
    width: '15%',
    height: 44,
    backgroundColor: '#73f7ff',
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  lista:{
    flex: 1,
    backgroundColor: '#fff',
    paddingStart: '4%',
    paddingEnd: '4%',
  }
})

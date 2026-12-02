import { useState } from 'react';
import {
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export default function HomeScreen() {
  const [taskName, setTaskName] = useState('');
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Organizar meus estudos', completed: false },
    { id: '2', title: 'Fazer atividade da escola', completed: false },
    { id: '3', title: 'Arrumar meu quarto', completed: true },
  ]);

  function addTask() {
    if (taskName.trim() === '') return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: taskName.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskName('');
    Keyboard.dismiss();
  }

  function toggleTask(id: string) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>MyTasks.</Text>
        <Text style={styles.subtitle}>Organize sua rotina, um dia de cada vez.</Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Minhas tarefas</Text>
        <Text style={styles.summaryText}>
          {completedCount} de {tasks.length} concluídas
        </Text>
      </View>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma nova tarefa..."
          placeholderTextColor="#999"
          value={taskName}
          onChangeText={setTaskName}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Minha lista</Text>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhuma tarefa por enquanto.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.task}
            onPress={() => toggleTask(item.id)}
          >
            <View style={[styles.check, item.completed && styles.checked]}>
              {item.completed && <Text style={styles.checkText}>✓</Text>}
            </View>

            <Text
              style={[
                styles.taskText,
                item.completed && styles.completedText,
              ]}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FC',
    paddingHorizontal: 22,
  },
  header: {
    marginTop: 25,
    marginBottom: 30,
  },
  logo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#4056A1',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 7,
  },
  summary: {
    backgroundColor: '#4056A1',
    padding: 22,
    borderRadius: 18,
    marginBottom: 25,
  },
  summaryTitle: {
    color: '#FFF',
    fontSize: 21,
    fontWeight: 'bold',
  },
  summaryText: {
    color: '#E1E6FF',
    marginTop: 8,
    fontSize: 14,
  },
  inputArea: {
    flexDirection: 'row',
    marginBottom: 28,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 52,
    fontSize: 14,
  },
  addButton: {
    backgroundColor: '#4056A1',
    width: 52,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 30,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#252B40',
    marginBottom: 15,
  },
  list: {
    paddingBottom: 30,
  },
  task: {
    backgroundColor: '#FFF',
    padding: 17,
    borderRadius: 13,
    marginBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
  },
  check: {
    width: 23,
    height: 23,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#4056A1',
    marginRight: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: '#4056A1',
  },
  checkText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  taskText: {
    color: '#333',
    fontSize: 15,
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  empty: {
    color: '#777',
    textAlign: 'center',
    marginTop: 25,
  },
});
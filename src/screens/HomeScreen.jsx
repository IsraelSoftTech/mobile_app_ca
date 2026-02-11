import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useTasks } from '../context/TaskContext';
import { useNavigation } from '@react-navigation/native';
import styles from './HomeScreen.styles';

const FILTER_ALL = 'all';
const FILTER_COMPLETED = 'completed';
const FILTER_PENDING = 'pending';

export default function HomeScreen() {
  const { tasks, loading, toggleTask, deleteTask } = useTasks();
  const navigation = useNavigation();
  const [filter, setFilter] = useState(FILTER_ALL);

  const filteredTasks = useMemo(() => {
    if (filter === FILTER_COMPLETED) return tasks.filter((t) => t.completed);
    if (filter === FILTER_PENDING) return tasks.filter((t) => !t.completed);
    return tasks;
  }, [tasks, filter]);

  const handleDelete = (id, title) => {
    const message = `Delete "${title}"?`;
    if (Platform.OS === 'web') {
      if (window.confirm(message)) {
        deleteTask(id);
      }
      return;
    }
    Alert.alert('Delete Task', message, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTask(id) },
    ]);
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const renderTask = ({ item }) => (
    <View style={styles.taskCard}>
      <TouchableOpacity
        style={styles.taskMain}
        onPress={() => toggleTask(item.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, item.completed && styles.checkboxDone]}>
          {item.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <View style={styles.taskContent}>
          <Text
            style={[styles.taskTitle, item.completed && styles.taskTitleDone]}
            numberOfLines={2}
          >
            {item.title}
          </Text>
          <Text style={styles.taskMeta}>
            {item.completed ? 'Completed' : 'Pending'} •{' '}
            {item.createdAt ? formatDate(item.createdAt) : '—'}
          </Text>
        </View>
      </TouchableOpacity>
      <View style={styles.taskActions}>
        <TouchableOpacity
          onPress={() => navigation.navigate('EditTask', { task: item })}
          style={styles.actionBtn}
        >
          <Text style={styles.actionBtnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDelete(item.id, item.title)}
          style={[styles.actionBtn, styles.actionBtnDanger]}
        >
          <Text style={styles.actionBtnTextDanger}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddTask')}
        >
          <Text style={styles.addButtonText}>+ Add Task</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {[
          [FILTER_ALL, 'All'],
          [FILTER_PENDING, 'Pending'],
          [FILTER_COMPLETED, 'Completed'],
        ].map(([key, label]) => (
          <TouchableOpacity
            key={key}
            style={[styles.filterChip, filter === key && styles.filterChipActive]}
            onPress={() => setFilter(key)}
          >
            <Text
              style={[
                styles.filterChipText,
                filter === key && styles.filterChipTextActive,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {filter !== FILTER_ALL
              ? `No ${filter} tasks.`
              : 'No tasks yet. Tap "Add Task" to create one.'}
          </Text>
        }
      />
    </View>
  );
}

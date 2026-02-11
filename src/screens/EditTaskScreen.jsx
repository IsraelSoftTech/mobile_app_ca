import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTasks } from '../context/TaskContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import styles from './EditTaskScreen.styles';

export default function EditTaskScreen() {
  const route = useRoute();
  const { task } = route.params || {};
  const [title, setTitle] = useState(task?.title ?? '');
  const [error, setError] = useState('');
  const { updateTask } = useTasks();
  const navigation = useNavigation();

  useEffect(() => {
    if (task?.title) setTitle(task.title);
  }, [task?.title]);

  const handleSave = () => {
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Task title must not be empty');
      return;
    }
    if (!task?.id) {
      navigation.goBack();
      return;
    }
    setError('');
    updateTask(task.id, trimmed);
    navigation.goBack();
  };

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Task not found.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <View style={styles.inner}>
        <Text style={styles.label}>Task title</Text>
        <TextInput
          style={[styles.input, error ? styles.inputError : null]}
          placeholder="Enter task title"
          placeholderTextColor="#94a3b8"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (error) setError('');
          }}
          autoFocus
          maxLength={200}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>Save</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

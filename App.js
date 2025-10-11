import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';

const Tab = createBottomTabNavigator();

// -------------- ACTIVITY 1: Content Editor --------------
function ContentEditor() {
  const defaultMessage = 'This is the editable paragraph. Use the controls below to change me!';
  const defaultColor = '#1E293B';
  const [visible, setVisible] = useState(true);
  const [message, setMessage] = useState(defaultMessage);
  const [color, setColor] = useState(defaultColor);
  const [customMsg, setCustomMsg] = useState('');
  const [customColor, setCustomColor] = useState('');

  return (
    <LinearGradient colors={['#60A5FA', '#3B82F6']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Activity 1 — Content Editor</Text>

        <View style={styles.card}>
          {visible ? (
            <Text style={[styles.paragraph, { color }]}>{message}</Text>
          ) : (
            <Text style={styles.hiddenText}>(Paragraph hidden)</Text>
          )}

          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#2563EB' }]} onPress={() => setVisible(v => !v)}>
              <Text style={styles.buttonText}>{visible ? 'Hide' : 'Show'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#16A34A' }]} onPress={() => setMessage('You changed the text!')}>
              <Text style={styles.buttonText}>Change Text</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#DC2626' }]} onPress={() => setColor('#DC2626')}>
              <Text style={styles.buttonText}>Change Color</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#9CA3AF' }]} onPress={() => { setMessage(defaultMessage); setColor(defaultColor); setVisible(true); }}>
              <Text style={styles.buttonText}>Reset</Text>
            </TouchableOpacity>
          </View>

          <TextInput style={styles.input} placeholder="Custom message" value={customMsg} onChangeText={setCustomMsg} />
          <TouchableOpacity style={[styles.button, { backgroundColor: '#7C3AED' }]} onPress={() => setMessage(customMsg)}>
            <Text style={styles.buttonText}>Apply Message</Text>
          </TouchableOpacity>

          <TextInput style={styles.input} placeholder="Custom color (e.g. red or #00ff99)" value={customColor} onChangeText={setCustomColor} />
          <TouchableOpacity style={[styles.button, { backgroundColor: '#F59E0B' }]} onPress={() => setColor(customColor)}>
            <Text style={styles.buttonText}>Apply Color</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

// -------------- ACTIVITY 2: Form Validator --------------
function FormValidator() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedMsg, setSubmittedMsg] = useState('');

  useEffect(() => {
    const newErrors = {};
    if (name.trim() === '') newErrors.name = 'Name required';
    if (!email.includes('@')) newErrors.email = 'Invalid email';
    if (!age || isNaN(Number(age)) || Number(age) <= 0) newErrors.age = 'Age must be > 0';
    setErrors(newErrors);
  }, [name, email, age]);

  function handleSubmit() {
    if (Object.keys(errors).length === 0 && name && email && age) {
      setSubmittedMsg(`Submitted: ${name}, ${email}, ${age}`);
    } else {
      setSubmittedMsg('');
    }
  }

  return (
    <LinearGradient colors={['#F59E0B', '#FBBF24']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Activity 2 — Mini Form Validator</Text>

        <View style={styles.card}>
          <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
          {errors.name && <Text style={styles.error}>{errors.name}</Text>}

          <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />
          {errors.email && <Text style={styles.error}>{errors.email}</Text>}

          <TextInput style={styles.input} placeholder="Age" keyboardType="numeric" value={age} onChangeText={setAge} />
          {errors.age && <Text style={styles.error}>{errors.age}</Text>}

          <TouchableOpacity style={[styles.button, { backgroundColor: '#10B981' }]} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>

          {submittedMsg ? <Text style={styles.success}>{submittedMsg}</Text> : null}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

// -------------- ACTIVITY 3: Click Counter Game --------------
function ClickCounterGame() {
  const [timeLeft, setTimeLeft] = useState(10);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const intervalRef = useRef(null);

  function startGame() {
    setRunning(true);
    setScore(0);
    setTimeLeft(10);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  function addPoints(p) {
    if (running) setScore(s => s + p);
  }

  return (
    <LinearGradient colors={['#EC4899', '#8B5CF6']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Activity 3 — Click Counter Game</Text>

        <View style={styles.card}>
          <Text style={styles.score}>Time left: {timeLeft}s</Text>
          <Text style={styles.score}>Score: {score}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#3B82F6' }]} onPress={startGame}>
              <Text style={styles.buttonText}>Start</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#9CA3AF' }]} onPress={() => { setRunning(false); clearInterval(intervalRef.current); setScore(0); setTimeLeft(10); }}>
              <Text style={styles.buttonText}>Reset</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.pointBtn, { backgroundColor: '#2563EB' }]} onPress={() => addPoints(1)}>
              <Text style={styles.buttonText}>+1</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.pointBtn, { backgroundColor: '#F43F5E' }]} onPress={() => addPoints(2)}>
              <Text style={styles.buttonText}>+2</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.pointBtn, { backgroundColor: '#10B981' }]} onPress={() => addPoints(5)}>
              <Text style={styles.buttonText}>+5</Text>
            </TouchableOpacity>
          </View>

          {!running && timeLeft === 0 && <Text style={styles.success}>Game Over! Final Score: {score}</Text>}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

// -------------- MAIN APP NAVIGATION --------------
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: '#1E293B' }, tabBarActiveTintColor: '#FACC15' }}>
        <Tab.Screen name="Editor" component={ContentEditor} />
        <Tab.Screen name="Form" component={FormValidator} />
        <Tab.Screen name="Counter" component={ClickCounterGame} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// -------------- STYLES --------------
const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContainer: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700', color: 'white', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: 'white', borderRadius: 20, padding: 20, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, elevation: 4 },
  paragraph: { fontSize: 16, marginBottom: 12 },
  hiddenText: { color: '#9CA3AF', fontStyle: 'italic', marginBottom: 12 },
  buttonRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginBottom: 12 },
  button: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, margin: 5 },
  pointBtn: { paddingVertical: 14, paddingHorizontal: 20, borderRadius: 12, margin: 5 },
  buttonText: { color: 'white', fontWeight: '600' },
  input: { backgroundColor: '#F3F4F6', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 10 },
  error: { color: '#DC2626', marginBottom: 6 },
  success: { color: '#16A34A', marginTop: 10, textAlign: 'center', fontWeight: '600' },
  score: { fontSize: 18, fontWeight: '600', textAlign: 'center', marginBottom: 6 },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const questions = [
  { question: "When solving problems, you usually:", options: [
      { text: "Analyze data and logical systems", type: "ICT" },
      { text: "Think creatively and design visually", type: "Design" },
      { text: "Plan and structure spaces or buildings", type: "Architecture" },
      { text: "Lead teams and manage projects", type: "Business" },
      { text: "Communicate ideas effectively to others", type: "Communication" },
    ],
  },
  { question: "Which activity excites you most?", options: [
      { text: "Coding or building software", type: "ICT" },
      { text: "Designing a brand, poster, or logo", type: "Design" },
      { text: "Creating architectural or interior plans", type: "Architecture" },
      { text: "Launching or managing a business", type: "Business" },
      { text: "Hosting events or presenting media content", type: "Communication" },
    ],
  },
  { question: "You enjoy working:", options: [
      { text: "With technology and digital tools", type: "ICT" },
      { text: "With colors, creativity, and art", type: "Design" },
      { text: "With structures, layouts, and physical spaces", type: "Architecture" },
      { text: "With people, strategies, and finance", type: "Business" },
      { text: "With media, speech, or writing", type: "Communication" },
    ],
  },
  { question: "Your main strength is:", options: [
      { text: "Logical thinking and problem solving", type: "ICT" },
      { text: "Creativity and imagination", type: "Design" },
      { text: "Visualization and spatial awareness", type: "Architecture" },
      { text: "Leadership and decision-making", type: "Business" },
      { text: "Persuasion and communication", type: "Communication" },
    ],
  },
];

const faculties = [
  { key: "ICT", name: "Faculty of ICT", personality: "The Digital Architect" },
  { key: "Design", name: "Faculty of Design", personality: "The Creative Visionary" },
  { key: "Architecture", name: "Faculty of Architecture", personality: "The Master Builder" },
  { key: "Business", name: "Faculty of Business", personality: "The Strategic Leader" },
  { key: "Communication", name: "Faculty of Communication", personality: "The Influencer" },
];

export default function Quiz({ navigation }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ ICT: 0, Design: 0, Architecture: 0, Business: 0, Communication: 0 });
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (type) => {
    setSelectedOption(type);
    setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));
    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 200);
  };

  const getResults = () => {
    const resultArray = faculties.map(f => {
      const percentage = Math.round((scores[f.key] / questions.length) * 100);
      return { ...f, percentage };
    });
    return resultArray.filter(f => f.percentage > 0);
  };

  if (showResult) {
    const results = getResults();
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor="#121212" />
        <ScrollView contentContainerStyle={styles.resultContainer}>
          <Text style={styles.header}>You Qualify For These Faculties</Text>

          {results.map(f => (
            <View key={f.key} style={styles.card}>
              <Text style={styles.facultyName}>{f.name}</Text>
              <Text style={styles.personality}>{f.personality}</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${f.percentage}%` }]} />
              </View>
              <Text style={styles.percentage}>{f.percentage}% compatible</Text>
              <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Faculties')}>
                <Text style={styles.buttonText}>Explore Faculty</Text>
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity style={[styles.button, { backgroundColor: '#444' }]} onPress={() => {
            setCurrentQuestion(0);
            setScores({ ICT: 0, Design: 0, Architecture: 0, Business: 0, Communication: 0 });
            setShowResult(false);
            setSelectedOption(null);
          }}>
            <Text style={styles.buttonText}>Retake Quiz</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <ScrollView contentContainerStyle={styles.quizContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(currentQuestion / questions.length) * 100}%` }]} />
        </View>

        <Text style={styles.question}>{questions[currentQuestion].question}</Text>

        {questions[currentQuestion].options.map(option => {
          const isSelected = selectedOption === option.type;
          return (
            <TouchableOpacity
              key={option.type}
              style={[styles.optionButton, isSelected && styles.selectedOption]}
              onPress={() => handleAnswer(option.type)}
            >
              <Text style={styles.optionText}>{option.text}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#121212' },
  quizContainer: { flexGrow: 1, justifyContent: 'center', padding: 25 },
  progressBar: { height: 10, backgroundColor: '#333', borderRadius: 20, marginBottom: 20 },
  progressFill: { height: 10, backgroundColor: '#FFD700', borderRadius: 20 },
  question: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  optionButton: { backgroundColor: '#2A2C36', padding: 16, borderRadius: 15, marginBottom: 12, borderWidth: 2, borderColor: '#2A2C36' },
  selectedOption: { borderColor: '#FFD700', backgroundColor: '#333' },
  optionText: { color: '#fff', fontSize: 16 },

  resultContainer: { 
    flexGrow: 1, 
    alignItems: 'center', 
    padding: 25 
  },
  header: {
     fontSize: 26, 
     fontWeight: 'bold', 
     color: '#FFD700', 
     marginBottom: 20, 
     textAlign: 'center'
     },
  card: { backgroundColor: '#1E1E1E', borderRadius: 15, width: '100%', padding: 20, marginBottom: 15, alignItems: 'center' },
  facultyName: { fontSize: 18, color: '#fff', fontWeight: 'bold', marginBottom: 5 },
  personality: { fontSize: 16, color: '#ccc', marginBottom: 10, textAlign: 'center' },
  percentage: { fontSize: 14, color: '#fff', marginTop: 5, marginBottom: 10 },
  button: { backgroundColor: '#4A90E2', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 30, marginTop: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
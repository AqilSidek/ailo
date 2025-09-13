import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Text,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  TextInput,
  Chip,
  FAB,
  Portal,
  Modal,
  List,
  Divider,
  Surface,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { findVitaminsForSymptoms, commonSymptoms } from '../data/vitaminDatabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({ navigation }) => {
  const [symptoms, setSymptoms] = useState([]);
  const [currentSymptom, setCurrentSymptom] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [showSymptomModal, setShowSymptomModal] = useState(false);
  const [filteredSymptoms, setFilteredSymptoms] = useState([]);
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  useEffect(() => {
    // Show disclaimer on first load
    setShowDisclaimer(true);
  }, []);

  const handleAddSymptom = () => {
    if (currentSymptom.trim() && !symptoms.includes(currentSymptom.trim())) {
      setSymptoms([...symptoms, currentSymptom.trim()]);
      setCurrentSymptom('');
    }
  };

  const handleRemoveSymptom = (symptomToRemove) => {
    setSymptoms(symptoms.filter(symptom => symptom !== symptomToRemove));
  };

  const handleSymptomSearch = (text) => {
    setCurrentSymptom(text);
    if (text.length > 1) {
      const filtered = commonSymptoms.filter(symptom =>
        symptom.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredSymptoms(filtered.slice(0, 10)); // Limit to 10 suggestions
    } else {
      setFilteredSymptoms([]);
    }
  };

  const handleSymptomSelect = (symptom) => {
    if (!symptoms.includes(symptom)) {
      setSymptoms([...symptoms, symptom]);
    }
    setCurrentSymptom('');
    setFilteredSymptoms([]);
    setShowSymptomModal(false);
  };

  const getRecommendations = async () => {
    if (symptoms.length === 0) {
      Alert.alert('No Symptoms', 'Please add at least one symptom to get recommendations.');
      return;
    }

    const results = findVitaminsForSymptoms(symptoms);
    setRecommendations(results);
    
    // Save to history
    try {
      const historyEntry = {
        symptoms: [...symptoms],
        recommendations: results,
      };
      await saveToHistory(historyEntry);
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  };

  const saveToHistory = async (recommendation) => {
    try {
      const existingHistory = await AsyncStorage.getItem('recommendationHistory');
      const history = existingHistory ? JSON.parse(existingHistory) : [];
      
      const historyEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        symptoms: recommendation.symptoms,
        recommendations: recommendation.recommendations,
      };
      
      const updatedHistory = [historyEntry, ...history];
      await AsyncStorage.setItem('recommendationHistory', JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  };

  const clearAll = () => {
    setSymptoms([]);
    setRecommendations([]);
    setCurrentSymptom('');
  };

  const renderSymptomChip = (symptom) => (
    <Chip
      key={symptom}
      mode="outlined"
      onClose={() => handleRemoveSymptom(symptom)}
      style={styles.chip}
    >
      {symptom}
    </Chip>
  );

  const renderRecommendation = (vitamin) => (
    <Card key={vitamin.id} style={styles.recommendationCard}>
      <Card.Content>
        <Title style={styles.vitaminTitle}>{vitamin.name}</Title>
        <Paragraph style={styles.vitaminType}>{vitamin.type.toUpperCase()}</Paragraph>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommended Dosage:</Text>
          <Text style={styles.dosageText}>Daily: {vitamin.dosage.daily}</Text>
          <Text style={styles.dosageText}>For Deficiency: {vitamin.dosage.deficiency}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Benefits:</Text>
          {vitamin.benefits.map((benefit, index) => (
            <Text key={index} style={styles.benefitText}>• {benefit}</Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Matching Symptoms:</Text>
          {vitamin.matchingSymptoms.map((symptom, index) => (
            <Chip key={index} mode="flat" style={styles.matchingChip}>
              {symptom}
            </Chip>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Natural Sources:</Text>
          <Text style={styles.sourcesText}>{vitamin.sources.join(', ')}</Text>
        </View>

        {vitamin.warnings.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.warningTitle}>⚠️ Important Warnings:</Text>
            {vitamin.warnings.map((warning, index) => (
              <Text key={index} style={styles.warningText}>• {warning}</Text>
            ))}
          </View>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#4CAF50', '#8BC34A']}
        style={styles.header}
      >
        <Title style={styles.headerTitle}>Vitamin Recommender</Title>
        <Paragraph style={styles.headerSubtitle}>
          Get personalized vitamin recommendations based on your symptoms
        </Paragraph>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.inputCard}>
          <Card.Content>
            <Title>Enter Your Symptoms</Title>
            <Paragraph>
              Add symptoms you're experiencing to get personalized vitamin recommendations
            </Paragraph>
            
            <View style={styles.inputContainer}>
              <TextInput
                label="Add a symptom"
                value={currentSymptom}
                onChangeText={handleSymptomSearch}
                onFocus={() => setShowSymptomModal(true)}
                style={styles.textInput}
                right={
                  <TextInput.Icon
                    icon="plus"
                    onPress={handleAddSymptom}
                  />
                }
              />
            </View>

            {symptoms.length > 0 && (
              <View style={styles.symptomsContainer}>
                <Text style={styles.symptomsTitle}>Your Symptoms:</Text>
                <View style={styles.chipsContainer}>
                  {symptoms.map(renderSymptomChip)}
                </View>
              </View>
            )}

            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                onPress={getRecommendations}
                style={styles.recommendButton}
                disabled={symptoms.length === 0}
              >
                Get Recommendations
              </Button>
              <Button
                mode="outlined"
                onPress={clearAll}
                style={styles.clearButton}
              >
                Clear All
              </Button>
            </View>
          </Card.Content>
        </Card>

        {recommendations.length > 0 && (
          <View style={styles.resultsContainer}>
            <Title style={styles.resultsTitle}>
              Recommendations ({recommendations.length})
            </Title>
            {recommendations.map(renderRecommendation)}
          </View>
        )}
      </ScrollView>

      <Portal>
        <Modal
          visible={showSymptomModal}
          onDismiss={() => setShowSymptomModal(false)}
          contentContainerStyle={styles.modalContainer}
        >
          <Surface style={styles.modalSurface}>
            <Title>Select a Symptom</Title>
            <TextInput
              label="Search symptoms"
              value={currentSymptom}
              onChangeText={handleSymptomSearch}
              style={styles.modalInput}
            />
            
            <ScrollView style={styles.symptomsList}>
              {filteredSymptoms.map((symptom, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSymptomSelect(symptom)}
                  style={styles.symptomItem}
                >
                  <List.Item
                    title={symptom}
                    left={props => <List.Icon {...props} icon="medical-bag" />}
                  />
                  <Divider />
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            <Button
              mode="contained"
              onPress={() => setShowSymptomModal(false)}
              style={styles.closeButton}
            >
              Close
            </Button>
          </Surface>
        </Modal>

        <Modal
          visible={showDisclaimer}
          onDismiss={() => setShowDisclaimer(false)}
          contentContainerStyle={styles.disclaimerModal}
        >
          <Surface style={styles.disclaimerSurface}>
            <Title style={styles.disclaimerTitle}>⚠️ Medical Disclaimer</Title>
            <ScrollView style={styles.disclaimerContent}>
              <Paragraph style={styles.disclaimerText}>
                This app provides general information about vitamins and supplements based on symptoms. 
                It is NOT a substitute for professional medical advice, diagnosis, or treatment.
              </Paragraph>
              <Paragraph style={styles.disclaimerText}>
                Always consult with a qualified healthcare provider before starting any supplement regimen, 
                especially if you have existing medical conditions or are taking medications.
              </Paragraph>
              <Paragraph style={styles.disclaimerText}>
                The recommendations provided are for informational purposes only and should not be 
                considered as medical advice.
              </Paragraph>
            </ScrollView>
            <Button
              mode="contained"
              onPress={() => setShowDisclaimer(false)}
              style={styles.acknowledgeButton}
            >
              I Understand
            </Button>
          </Surface>
        </Modal>
      </Portal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'white',
    fontSize: 14,
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  inputCard: {
    marginBottom: 16,
    elevation: 4,
  },
  inputContainer: {
    marginVertical: 16,
  },
  textInput: {
    backgroundColor: 'white',
  },
  symptomsContainer: {
    marginTop: 16,
  },
  symptomsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 12,
  },
  recommendButton: {
    flex: 1,
  },
  clearButton: {
    flex: 1,
  },
  resultsContainer: {
    marginTop: 16,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#4CAF50',
  },
  recommendationCard: {
    marginBottom: 16,
    elevation: 4,
  },
  vitaminTitle: {
    color: '#4CAF50',
    fontSize: 20,
    fontWeight: 'bold',
  },
  vitaminType: {
    color: '#757575',
    fontSize: 12,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#424242',
  },
  dosageText: {
    fontSize: 14,
    marginBottom: 4,
    color: '#616161',
  },
  benefitText: {
    fontSize: 14,
    marginBottom: 4,
    color: '#616161',
  },
  matchingChip: {
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#E8F5E8',
  },
  sourcesText: {
    fontSize: 14,
    color: '#616161',
    fontStyle: 'italic',
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#F44336',
  },
  warningText: {
    fontSize: 14,
    marginBottom: 4,
    color: '#D32F2F',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    margin: 20,
  },
  modalSurface: {
    padding: 20,
    borderRadius: 8,
    maxHeight: '80%',
  },
  modalInput: {
    marginVertical: 16,
    backgroundColor: 'white',
  },
  symptomsList: {
    maxHeight: 300,
  },
  symptomItem: {
    backgroundColor: 'white',
  },
  closeButton: {
    marginTop: 16,
  },
  disclaimerModal: {
    flex: 1,
    justifyContent: 'center',
    margin: 20,
  },
  disclaimerSurface: {
    padding: 20,
    borderRadius: 8,
    maxHeight: '80%',
  },
  disclaimerTitle: {
    color: '#F44336',
    textAlign: 'center',
    marginBottom: 16,
  },
  disclaimerContent: {
    maxHeight: 300,
  },
  disclaimerText: {
    marginBottom: 12,
    lineHeight: 20,
  },
  acknowledgeButton: {
    marginTop: 16,
  },
});

export default HomeScreen;

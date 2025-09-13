import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  List,
  Chip,
  Surface,
  Portal,
  Modal,
  Text,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';

const HistoryScreen = () => {
  const [recommendationHistory, setRecommendationHistory] = useState([]);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const savedHistory = await AsyncStorage.getItem('recommendationHistory');
      if (savedHistory) {
        setRecommendationHistory(JSON.parse(savedHistory));
      }
    } catch (error) {
      console.error('Error loading history:', error);
    }
  };

  const saveHistory = async (newRecommendation) => {
    try {
      const historyEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        symptoms: newRecommendation.symptoms,
        recommendations: newRecommendation.recommendations,
      };
      
      const updatedHistory = [historyEntry, ...recommendationHistory];
      setRecommendationHistory(updatedHistory);
      await AsyncStorage.setItem('recommendationHistory', JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('Error saving history:', error);
    }
  };

  const clearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all recommendation history?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            setRecommendationHistory([]);
            await AsyncStorage.removeItem('recommendationHistory');
          },
        },
      ]
    );
  };

  const deleteRecommendation = (id) => {
    Alert.alert(
      'Delete Recommendation',
      'Are you sure you want to delete this recommendation?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updatedHistory = recommendationHistory.filter(item => item.id !== id);
            setRecommendationHistory(updatedHistory);
            await AsyncStorage.setItem('recommendationHistory', JSON.stringify(updatedHistory));
          },
        },
      ]
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  };

  const renderRecommendationItem = (item) => (
    <Card key={item.id} style={styles.historyCard}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <Title style={styles.dateTitle}>{formatDate(item.date)}</Title>
          <Button
            mode="text"
            onPress={() => deleteRecommendation(item.id)}
            textColor="#F44336"
          >
            Delete
          </Button>
        </View>
        
        <View style={styles.symptomsSection}>
          <Text style={styles.sectionTitle}>Symptoms:</Text>
          <View style={styles.chipsContainer}>
            {item.symptoms.map((symptom, index) => (
              <Chip key={index} mode="outlined" style={styles.symptomChip}>
                {symptom}
              </Chip>
            ))}
          </View>
        </View>

        <View style={styles.recommendationsSection}>
          <Text style={styles.sectionTitle}>
            Recommendations ({item.recommendations.length}):
          </Text>
          {item.recommendations.slice(0, 3).map((vitamin, index) => (
            <Text key={index} style={styles.vitaminName}>
              • {vitamin.name}
            </Text>
          ))}
          {item.recommendations.length > 3 && (
            <Text style={styles.moreText}>
              +{item.recommendations.length - 3} more...
            </Text>
          )}
        </View>

        <Button
          mode="outlined"
          onPress={() => {
            setSelectedRecommendation(item);
            setShowDetailModal(true);
          }}
          style={styles.viewDetailsButton}
        >
          View Details
        </Button>
      </Card.Content>
    </Card>
  );

  const renderDetailModal = () => (
    <Portal>
      <Modal
        visible={showDetailModal}
        onDismiss={() => setShowDetailModal(false)}
        contentContainerStyle={styles.modalContainer}
      >
        <Surface style={styles.modalSurface}>
          <Title>Recommendation Details</Title>
          <Text style={styles.modalDate}>
            {selectedRecommendation && formatDate(selectedRecommendation.date)}
          </Text>
          
          <ScrollView style={styles.modalContent}>
            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>Symptoms:</Text>
              <View style={styles.modalChipsContainer}>
                {selectedRecommendation?.symptoms.map((symptom, index) => (
                  <Chip key={index} mode="outlined" style={styles.modalChip}>
                    {symptom}
                  </Chip>
                ))}
              </View>
            </View>

            <View style={styles.modalSection}>
              <Text style={styles.modalSectionTitle}>Recommendations:</Text>
              {selectedRecommendation?.recommendations.map((vitamin, index) => (
                <Card key={index} style={styles.vitaminCard}>
                  <Card.Content>
                    <Title style={styles.vitaminTitle}>{vitamin.name}</Title>
                    <Text style={styles.vitaminType}>{vitamin.type.toUpperCase()}</Text>
                    
                    <View style={styles.vitaminDetails}>
                      <Text style={styles.detailLabel}>Daily Dosage:</Text>
                      <Text style={styles.detailValue}>{vitamin.dosage.daily}</Text>
                    </View>

                    <View style={styles.vitaminDetails}>
                      <Text style={styles.detailLabel}>Key Benefits:</Text>
                      <Text style={styles.detailValue}>
                        {vitamin.benefits.slice(0, 3).join(', ')}
                      </Text>
                    </View>

                    <View style={styles.vitaminDetails}>
                      <Text style={styles.detailLabel}>Matching Symptoms:</Text>
                      <View style={styles.matchingChipsContainer}>
                        {vitamin.matchingSymptoms.map((symptom, idx) => (
                          <Chip key={idx} mode="flat" style={styles.matchingChip}>
                            {symptom}
                          </Chip>
                        ))}
                      </View>
                    </View>
                  </Card.Content>
                </Card>
              ))}
            </View>
          </ScrollView>
          
          <Button
            mode="contained"
            onPress={() => setShowDetailModal(false)}
            style={styles.closeButton}
          >
            Close
          </Button>
        </Surface>
      </Modal>
    </Portal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#4CAF50', '#8BC34A']}
        style={styles.header}
      >
        <Title style={styles.headerTitle}>Recommendation History</Title>
        <Paragraph style={styles.headerSubtitle}>
          View your past vitamin recommendations
        </Paragraph>
      </LinearGradient>

      <View style={styles.headerActions}>
        <Button
          mode="outlined"
          onPress={clearHistory}
          disabled={recommendationHistory.length === 0}
          textColor="#F44336"
        >
          Clear All History
        </Button>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {recommendationHistory.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content style={styles.emptyContent}>
              <Title style={styles.emptyTitle}>No History Yet</Title>
              <Paragraph style={styles.emptyText}>
                Your vitamin recommendations will appear here after you get your first recommendations.
              </Paragraph>
            </Card.Content>
          </Card>
        ) : (
          recommendationHistory.map(renderRecommendationItem)
        )}
      </ScrollView>

      {renderDetailModal()}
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
  headerActions: {
    padding: 16,
    paddingTop: 8,
  },
  content: {
    flex: 1,
    padding: 16,
    paddingTop: 0,
  },
  historyCard: {
    marginBottom: 16,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateTitle: {
    fontSize: 16,
    color: '#4CAF50',
  },
  symptomsSection: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#424242',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  symptomChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  recommendationsSection: {
    marginBottom: 16,
  },
  vitaminName: {
    fontSize: 14,
    marginBottom: 4,
    color: '#616161',
  },
  moreText: {
    fontSize: 12,
    color: '#757575',
    fontStyle: 'italic',
  },
  viewDetailsButton: {
    alignSelf: 'flex-start',
  },
  emptyCard: {
    marginTop: 32,
    elevation: 2,
  },
  emptyContent: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyTitle: {
    color: '#757575',
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#9E9E9E',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    margin: 20,
  },
  modalSurface: {
    padding: 20,
    borderRadius: 8,
    maxHeight: '90%',
  },
  modalDate: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 16,
  },
  modalContent: {
    maxHeight: 400,
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#424242',
  },
  modalChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modalChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  vitaminCard: {
    marginBottom: 12,
    elevation: 2,
  },
  vitaminTitle: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  vitaminType: {
    color: '#757575',
    fontSize: 10,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  vitaminDetails: {
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#424242',
  },
  detailValue: {
    fontSize: 12,
    color: '#616161',
  },
  matchingChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  matchingChip: {
    marginRight: 4,
    marginBottom: 4,
    backgroundColor: '#E8F5E8',
  },
  closeButton: {
    marginTop: 16,
  },
});

export default HistoryScreen;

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
  TextInput,
  Button,
  Switch,
  List,
  Divider,
  Surface,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient';

const ProfileScreen = () => {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    gender: '',
    medicalConditions: [],
    currentMedications: [],
    allergies: [],
    pregnancyStatus: false,
    breastfeeding: false,
  });
  const [newCondition, setNewCondition] = useState('');
  const [newMedication, setNewMedication] = useState('');
  const [newAllergy, setNewAllergy] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem('userProfile');
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const saveProfile = async () => {
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
      Alert.alert('Success', 'Profile saved successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      Alert.alert('Error', 'Failed to save profile');
    }
  };

  const addCondition = () => {
    if (newCondition.trim() && !profile.medicalConditions.includes(newCondition.trim())) {
      setProfile({
        ...profile,
        medicalConditions: [...profile.medicalConditions, newCondition.trim()]
      });
      setNewCondition('');
    }
  };

  const removeCondition = (condition) => {
    setProfile({
      ...profile,
      medicalConditions: profile.medicalConditions.filter(c => c !== condition)
    });
  };

  const addMedication = () => {
    if (newMedication.trim() && !profile.currentMedications.includes(newMedication.trim())) {
      setProfile({
        ...profile,
        currentMedications: [...profile.currentMedications, newMedication.trim()]
      });
      setNewMedication('');
    }
  };

  const removeMedication = (medication) => {
    setProfile({
      ...profile,
      currentMedications: profile.currentMedications.filter(m => m !== medication)
    });
  };

  const addAllergy = () => {
    if (newAllergy.trim() && !profile.allergies.includes(newAllergy.trim())) {
      setProfile({
        ...profile,
        allergies: [...profile.allergies, newAllergy.trim()]
      });
      setNewAllergy('');
    }
  };

  const removeAllergy = (allergy) => {
    setProfile({
      ...profile,
      allergies: profile.allergies.filter(a => a !== allergy)
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#4CAF50', '#8BC34A']}
        style={styles.header}
      >
        <Title style={styles.headerTitle}>Your Health Profile</Title>
        <Paragraph style={styles.headerSubtitle}>
          Keep your health information updated for better recommendations
        </Paragraph>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>Basic Information</Title>
            
            <TextInput
              label="Name"
              value={profile.name}
              onChangeText={(text) => setProfile({...profile, name: text})}
              style={styles.input}
            />
            
            <TextInput
              label="Age"
              value={profile.age}
              onChangeText={(text) => setProfile({...profile, age: text})}
              keyboardType="numeric"
              style={styles.input}
            />
            
            <TextInput
              label="Gender"
              value={profile.gender}
              onChangeText={(text) => setProfile({...profile, gender: text})}
              style={styles.input}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Medical Conditions</Title>
            <Paragraph>List any medical conditions you have</Paragraph>
            
            <View style={styles.addContainer}>
              <TextInput
                label="Add condition"
                value={newCondition}
                onChangeText={setNewCondition}
                style={styles.addInput}
                right={
                  <TextInput.Icon
                    icon="plus"
                    onPress={addCondition}
                  />
                }
              />
            </View>

            {profile.medicalConditions.map((condition, index) => (
              <List.Item
                key={index}
                title={condition}
                left={props => <List.Icon {...props} icon="medical-bag" />}
                right={props => (
                  <List.Icon
                    {...props}
                    icon="close"
                    onPress={() => removeCondition(condition)}
                  />
                )}
              />
            ))}
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Current Medications</Title>
            <Paragraph>List medications you're currently taking</Paragraph>
            
            <View style={styles.addContainer}>
              <TextInput
                label="Add medication"
                value={newMedication}
                onChangeText={setNewMedication}
                style={styles.addInput}
                right={
                  <TextInput.Icon
                    icon="plus"
                    onPress={addMedication}
                  />
                }
              />
            </View>

            {profile.currentMedications.map((medication, index) => (
              <List.Item
                key={index}
                title={medication}
                left={props => <List.Icon {...props} icon="pill" />}
                right={props => (
                  <List.Icon
                    {...props}
                    icon="close"
                    onPress={() => removeMedication(medication)}
                  />
                )}
              />
            ))}
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Allergies</Title>
            <Paragraph>List any allergies you have</Paragraph>
            
            <View style={styles.addContainer}>
              <TextInput
                label="Add allergy"
                value={newAllergy}
                onChangeText={setNewAllergy}
                style={styles.addInput}
                right={
                  <TextInput.Icon
                    icon="plus"
                    onPress={addAllergy}
                  />
                }
              />
            </View>

            {profile.allergies.map((allergy, index) => (
              <List.Item
                key={index}
                title={allergy}
                left={props => <List.Icon {...props} icon="alert-circle" />}
                right={props => (
                  <List.Icon
                    {...props}
                    icon="close"
                    onPress={() => removeAllergy(allergy)}
                  />
                )}
              />
            ))}
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Special Conditions</Title>
            
            <View style={styles.switchContainer}>
              <Paragraph>Pregnant</Paragraph>
              <Switch
                value={profile.pregnancyStatus}
                onValueChange={(value) => setProfile({...profile, pregnancyStatus: value})}
              />
            </View>
            
            <View style={styles.switchContainer}>
              <Paragraph>Breastfeeding</Paragraph>
              <Switch
                value={profile.breastfeeding}
                onValueChange={(value) => setProfile({...profile, breastfeeding: value})}
              />
            </View>
          </Card.Content>
        </Card>

        <Button
          mode="contained"
          onPress={saveProfile}
          style={styles.saveButton}
        >
          Save Profile
        </Button>
      </ScrollView>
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
  card: {
    marginBottom: 16,
    elevation: 4,
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  addContainer: {
    marginVertical: 16,
  },
  addInput: {
    backgroundColor: 'white',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  saveButton: {
    marginTop: 16,
    marginBottom: 32,
  },
});

export default ProfileScreen;

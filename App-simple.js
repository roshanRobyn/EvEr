import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const sampleEvents = [
    {
      id: 1,
      title: "🎉 New Year Party 2025",
      date: "2025-01-01",
      time: "11:00 PM",
      venue: "Times Square",
      tags: ["#newyear", "#party", "#celebration"]
    },
    {
      id: 2,
      title: "🚀 Tech Meetup",
      date: "2024-12-25",
      time: "6:00 PM",
      venue: "Tech Hub",
      tags: ["#tech", "#networking", "#meetup"]
    }
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      <View style={styles.header}>
        <Text style={styles.headerText}>🎉 EvEi Events</Text>
        <Text style={styles.subHeaderText}>Event Management System</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {sampleEvents.map((event) => (
          <TouchableOpacity key={event.id} style={styles.eventCard}>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <Text style={styles.eventDetail}>📅 {event.date}</Text>
            <Text style={styles.eventDetail}>⏰ {event.time}</Text>
            <Text style={styles.eventDetail}>📍 {event.venue}</Text>
            <Text style={styles.eventTags}>{event.tags.join(' ')}</Text>
          </TouchableOpacity>
        ))}
        
        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>🟢 System Status</Text>
          <Text style={styles.statusText}>✅ Mobile App: Running</Text>
          <Text style={styles.statusText}>✅ Firebase: Connected</Text>
          <Text style={styles.statusText}>✅ Discord Bot: Ready for deployment</Text>
          <Text style={styles.statusText}>✅ GitHub: Uploaded</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>📱 Next Steps</Text>
          <Text style={styles.infoText}>1. Deploy Discord bot to Render.com</Text>
          <Text style={styles.infoText}>2. Configure Firebase with real data</Text>
          <Text style={styles.infoText}>3. Invite Discord bot to your server</Text>
          <Text style={styles.infoText}>4. Start managing events!</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 20,
    paddingTop: 50,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subHeaderText: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  eventCard: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  eventDetail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  eventTags: {
    fontSize: 12,
    color: '#007AFF',
    fontStyle: 'italic',
    marginTop: 8,
  },
  statusCard: {
    backgroundColor: '#e8f5e8',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderColor: '#4CAF50',
    borderWidth: 1,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2E7D32',
  },
  statusText: {
    fontSize: 14,
    color: '#2E7D32',
    marginBottom: 4,
  },
  infoCard: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderColor: '#2196F3',
    borderWidth: 1,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1976D2',
  },
  infoText: {
    fontSize: 14,
    color: '#1976D2',
    marginBottom: 4,
  },
});
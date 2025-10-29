// src/screens/ScheduleScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card, List } from 'react-native-paper';

export default function ScheduleScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.title}>MRT Schedules</Text>
            <Text style={styles.subtitle}>
              Real-time schedule information coming soon
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Lines</Text>
          </Card.Content>
          <List.Section>
            <List.Item
              title="Kajang Line"
              description="View schedule"
              left={props => <List.Icon {...props} icon="train" color="#00A651" />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
            />
            <List.Item
              title="Ampang / Sri Petaling Line"
              description="View schedule"
              left={props => <List.Icon {...props} icon="train" color="#F7941D" />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
            />
            <List.Item
              title="Kelana Jaya Line"
              description="View schedule"
              left={props => <List.Icon {...props} icon="train" color="#ED1C24" />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
            />
          </List.Section>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
});

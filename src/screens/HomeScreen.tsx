
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  RefreshControl,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import SessionCard from '../components/SessionCard';
import { sessions } from '../data/sessions';
import type { TutoringCategory } from '../types/tutoring';

const categories: ('All' | TutoringCategory)[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

type CategoryFilter = 'All' | TutoringCategory;

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
     const [refreshing, setRefreshing] = useState(false);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const query = searchText.trim().toLowerCase();

  const filteredSessions = sessions.filter((session) => {
    const matchesSearch =
      session.subject.toLowerCase().includes(query) ||
      session.tutor.toLowerCase().includes(query) ||
      session.description.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' ||
      session.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.logo}>TutorHub</Text>
        <Text style={styles.subtitle}>
          Learn together. Grow together.
        </Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search sessions, subjects, or tutors..."
        placeholderTextColor="#667085"
        value={searchText}
        onChangeText={setSearchText}
        autoCapitalize="none"
      />

      <Text style={styles.sectionTitle}>Browse by Category</Text>

      <View style={styles.categoryContainer}>
        {categories.map((category) => (
          <Pressable
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.selectedChip,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category &&
                  styles.selectedCategoryText,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionTitle}>
        Tutoring Sessions ({filteredSessions.length})
      </Text>

      <FlatList
        data={filteredSessions}
        refreshing={refreshing}
onRefresh={() => {
  setRefreshing(true);
  setSearchText('');
  setSelectedCategory('All');
  setRefreshing(false);
}}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            onPress={() =>
              navigation.navigate('SessionDetails', {
                sessionId: item.id,
              })
            }
          />
          
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>
            No sessions match your search.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingTop: 15,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 20,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#3157A4',
  },
  subtitle: {
    fontSize: 14,
    color: '#667085',
    marginTop: 5,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 20,
    color: '#202939',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#202939',
    marginBottom: 12,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 22,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D5DD',
  },
  selectedChip: {
    backgroundColor: '#3157A4',
    borderColor: '#3157A4',
  },
  categoryText: {
    color: '#475467',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingBottom: 30,
  },
  emptyMessage: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    color: '#667085',
    textAlign: 'center',
    lineHeight: 21,
  },
});


import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/AppNavigator';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { useFilterStore } from '@/store/filterStore';
import SessionCard from '@/components/SessionCard';
import StatusView from '@/components/StatusView';
import { useSessions } from '@/hooks/useSessions';
import { filterSessions } from '@/utils/filterSessions';
import type { TutoringCategory } from '@/types/tutoring';
import { useBookings } from '@/hooks/useBookings';
import { hasConflict } from '@/utils/hasConflict';

const categories: ('All' | TutoringCategory)[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export default function HomeScreen() {
  const searchText = useFilterStore((state) => state.searchText);
  const setSearchText = useFilterStore((state) => state.setSearchText);
  const selectedCategory = useFilterStore(
    (state) => state.selectedCategory,
  );
  const clearFilters = useFilterStore((state) => state.clearFilters);
  const setSelectedCategory = useFilterStore(
    (state) => state.setSelectedCategory,
  );


  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const {
    sessions,
    loading,
    error,
    refetch,
    isRefetching,
  } = useSessions();
  const { data: bookings } = useBookings();

const bookedSessions = (bookings ?? [])
  .map((booking) =>
    sessions.find((item) => item.id === booking.session_id),
  )
  .filter(
    (item): item is (typeof sessions)[number] =>
      item !== undefined,
  );
  const filteredSessions = filterSessions(sessions, {
    searchText,
    selectedCategory,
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

        <Pressable
          onPress={clearFilters}
          style={styles.clearButton}
        >
          <Text style={styles.clearButtonText}>Clear Filters</Text>
        </Pressable>
      </View>

      {loading ? (
        <StatusView
          loading
          message="Loading tutoring sessions..."
        />
      ) : error ? (
        <StatusView
          message={error}
          onRetry={() => {
            void refetch();
          }}
          retrying={isRefetching}
        />
      ) : (
        <FlatList
          data={filteredSessions}
          ListHeaderComponent={
            <Text style={styles.sectionTitle}>
              Tutoring Sessions ({filteredSessions.length})
            </Text>
          }
          refreshing={isRefetching}
          onRefresh={() => {
            void refetch();
          }}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
  <SessionCard
    session={item}
    booked={(bookings ?? []).some(
      (booking) => booking.session_id === item.id,
    )}
    conflict={
      hasConflict(
        item,
        bookedSessions.filter(
          (bookedSession) => bookedSession.id !== item.id,
        ),
      ) !== null
    }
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
      )}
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
  clearButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3157A4',
    marginBottom: 16,
  },
  clearButtonText: {
    color: '#3157A4',
    fontSize: 13,
    fontWeight: '600',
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

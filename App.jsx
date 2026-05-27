import React, { useEffect, useState, useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';

import { COLORS } from './src/styles/colors';
import { loadChildren, saveChildren, loadSelectedChildId, saveSelectedChildId } from './src/services/storageService';
import { getAgeMonths } from './src/utils/ageUtils';
import { computeStats } from './src/services/vaccineService';
import VaccineDetail from './src/components/vaccine/VaccineDetail';

import HomeScreen from './src/screens/Home';
import CalendarScreen from './src/screens/VaccinationCalendar';
import RegisterScreen from './src/screens/ChildRegistration';
import InsightsScreen from './src/screens/Insights';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Home:        ['home',         'home-outline'],
  Calendário:  ['calendar',     'calendar-outline'],
  Cadastro:    ['person-add',   'person-add-outline'],
  Informações: ['information-circle', 'information-circle-outline'],
};

export default function App() {
  const [children, setChildren] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState(null);
  const [selectedVaccine, setSelectedVaccine] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // Load from AsyncStorage on mount
  useEffect(() => {
    async function init() {
      const kids = await loadChildren();
      const id   = await loadSelectedChildId();
      setChildren(kids || []);
      setSelectedChildId(id || kids?.[0]?.id || null);
      setLoaded(true);
    }
    init();
  }, []);

  // Persist on changes
  useEffect(() => { if (loaded) saveChildren(children); }, [children]);
  useEffect(() => { if (loaded && selectedChildId) saveSelectedChildId(selectedChildId); }, [selectedChildId]);

  const selectedChild = useMemo(
    () => children.find((c) => c.id === selectedChildId) || children[0] || null,
    [children, selectedChildId]
  );

  const handleToggleTaken = (vaccineId) => {
    setChildren((prev) =>
      prev.map((child) =>
        child.id === selectedChild?.id
          ? {
              ...child,
              takenIds: child.takenIds.includes(vaccineId)
                ? child.takenIds.filter((id) => id !== vaccineId)
                : [...child.takenIds, vaccineId],
            }
          : child
      )
    );
  };

  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.onSurfaceVariant,
            tabBarStyle: {
              backgroundColor: COLORS.surfaceContainerLowest,
              borderTopColor: COLORS.surfaceContainerHigh,
              height: 60,
              paddingBottom: 8,
            },
            tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
            tabBarIcon: ({ focused, color, size }) => {
              const [filled, outline] = TAB_ICONS[route.name] || ['apps', 'apps-outline'];
              return <Ionicons name={focused ? filled : outline} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Home">
            {(props) => (
              <SafeAreaView style={styles.safe}>
                <HomeScreen
                  {...props}
                  child={selectedChild}
                  onAddChild={() => props.navigation.navigate('Cadastro')}
                />
              </SafeAreaView>
            )}
          </Tab.Screen>

          <Tab.Screen name="Calendário">
            {(props) => (
              <SafeAreaView style={styles.safe}>
                <CalendarScreen
                  {...props}
                  child={selectedChild}
                  onToggleTaken={handleToggleTaken}
                  setSelectedVaccine={setSelectedVaccine}
                />
              </SafeAreaView>
            )}
          </Tab.Screen>

          <Tab.Screen name="Cadastro">
            {(props) => (
              <SafeAreaView style={styles.safe}>
                <RegisterScreen
                  {...props}
                  children={children}
                  selectedChildId={selectedChildId}
                  setSelectedChildId={setSelectedChildId}
                  setChildren={setChildren}
                />
              </SafeAreaView>
            )}
          </Tab.Screen>

          <Tab.Screen name="Informações">
            {(props) => (
              <SafeAreaView style={styles.safe}>
                <InsightsScreen {...props} />
              </SafeAreaView>
            )}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>

      {selectedVaccine && (
        <VaccineDetail
          item={selectedVaccine}
          onClose={() => setSelectedVaccine(null)}
          onToggleTaken={handleToggleTaken}
          takenIds={selectedChild?.takenIds || []}
        />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.surface },
});

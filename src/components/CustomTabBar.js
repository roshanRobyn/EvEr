import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CustomTabBar = ({ state, descriptors, navigation }) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const getIconName = (routeName, focused) => {
    switch (routeName) {
      case 'Home':
        return focused ? 'home' : 'home-outline';
      case 'Explore':
        return focused ? 'search' : 'search-outline';
      case 'Profile':
        return focused ? 'person' : 'person-outline';
      case 'Host':
        return focused ? 'settings' : 'settings-outline';
      default:
        return 'home-outline';
    }
  };

  const getTabLabel = (routeName) => {
    switch (routeName) {
      case 'Home':
        return 'Home';
      case 'Explore':
        return 'Search';
      case 'Profile':
        return 'Profile';
      case 'Host':
        return 'Host';
      default:
        return routeName;
    }
  };

  return (
    <View style={[
      styles.tabBar,
      { 
        paddingBottom: insets.bottom + 8,
        backgroundColor: 'transparent',
      }
    ]}>
      <View style={[styles.tabContainer, { 
        backgroundColor: theme.cardBackground, // Charcoal background
        borderWidth: 1,
        borderColor: theme.border, // Pumpkin border
      }]}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tabItem}
            >
              {isFocused ? (
                // Active tab with pill background - Pumpkin background with Charcoal text
                <Animated.View style={[
                  styles.activeTab,
                  { backgroundColor: theme.buttonPrimary } // Pumpkin background
                ]}>
                  <Ionicons
                    name={getIconName(route.name, isFocused)}
                    size={20}
                    color={theme.textInverse} // Charcoal text
                    style={styles.activeIcon}
                  />
                  <Text style={[styles.activeLabel, { color: theme.textInverse }]}>
                    {getTabLabel(route.name)}
                  </Text>
                </Animated.View>
              ) : (
                // Inactive tab with just icon - Pumpkin color
                <View style={styles.inactiveTab}>
                  <Ionicons
                    name={getIconName(route.name, isFocused)}
                    size={24}
                    color={theme.textSecondary} // Lighter pumpkin
                  />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activeIcon: {
    marginRight: 6,
  },
  activeLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  inactiveTab: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
});

export default CustomTabBar;
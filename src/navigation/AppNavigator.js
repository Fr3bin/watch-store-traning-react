import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CartHeaderButton from '../components/CartHeaderButton';
import CartScreen from '../screens/CartScreen';
import DetailsScreen from '../screens/DetailsScreen';
import HomeScreen from '../screens/HomeScreen';
import LandingScreen from '../screens/LandingScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Landing"
      screenOptions={{
        headerShadowVisible: true,
        contentStyle: { backgroundColor: '#f1f5f9' },
      }}
    >
      <Stack.Screen
        name="Landing"
        component={LandingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'Watch Store',
          headerRight: () => <CartHeaderButton navigation={navigation} />,
          headerBackVisible: false,
        })}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={({ navigation }) => ({
          title: 'Watch details',
          headerRight: () => <CartHeaderButton navigation={navigation} />,
        })}
      />
      <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Cart' }} />
    </Stack.Navigator>
  );
}

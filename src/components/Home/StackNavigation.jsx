import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./Home";
import Login from './Login'
import Signup from './Signup'
import ProductCart from "./ProductCart";

const Stack = createNativeStackNavigator()

const StackNavigation = () => {
    return (  
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="Signup" component={Signup} />
                <Stack.Screen name="MyCart" component={ProductCart} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default StackNavigation;


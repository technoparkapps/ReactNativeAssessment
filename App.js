// import { useState, Component } from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// const Stack = createNativeStackNavigator();
// export default function App() {
//   return (
//     <NavigationContainer>
//       {GlobalVariables.setAdminModule(true)}
//       <Stack.Navigator
//         screenOptions={{
//           headerStyle: {
//             backgroundColor: 'green',
//           },
//           headerTintColor: '#fff',
//         }}>
//         <Stack.Screen name="HomeScreen" component={Home}/>
//         <Stack.Screen name="CartScreen" component={CartScreen}/> 
//         <Stack.Screen name="Snacks" component={Snacks}/>
//         <Stack.Screen name="Start" component={Start}/>
//         <Stack.Screen name="Dashboard" component={DashboardScreen} />
//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="Message" component={MessageScreen} />
//         <Stack.Screen name='MOMDetails' component={MOMDetails} />
//         <Stack.Screen name='EMPDetails' component={EMPDetails} />
//         <Stack.Screen name='FinanceDetails' component={FinanceDetails}/>
//         <Stack.Screen name="ProjectDetails" component={ProjectDetails}/>
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }


import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import Calculator from './Calulator';
import TwoSum from './TwoSum';
import NavbarWithDropdown from "./AdaptiveNavbar";

const LIST = ['Option A', 'Option B', 'Option C'];
export default function App() {
 
  return (
    <SafeAreaView>
      <ScrollView>
         <TwoSum />
        <NavbarWithDropdown />
        <Calculator />
        {/* <ModalDropdown data={ LIST } /> */}
      </ScrollView>
    </SafeAreaView>
  );
}

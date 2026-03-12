import React, { Component } from 'react'
import { Text, View } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Maps from '../../page/Maps';

export default class navigation extends Component {
  render() {

    const tab = createBottomTabNavigator();

    return (
        <NavigationContainer>
            <tab.Navigator>
                <tab.Screen name="Maps " component={Maps} />
            </tab.Navigator>
        </NavigationContainer>
    )
  }
}



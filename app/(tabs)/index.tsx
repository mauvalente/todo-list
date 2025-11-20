import { Text, TouchableOpacity, View } from 'react-native';

import React from 'react';
import TodoDash from './todo-dash';
import TodoManager from './todo-manager';


export default function HomeScreen() {

  const [showTodoManager, setShowTodoManager] = React.useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ backgroundColor: '#000', paddingVertical: 12, paddingHorizontal: 16, height: 82, justifyContent: 'flex-end'}}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>Todo-List</Text>
          <TouchableOpacity onPress={() => setShowTodoManager(!showTodoManager)}>
            <Text style={{ color: '#fff', fontSize: 24 }}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
        {showTodoManager ? (
          <TodoManager />
        ) : (
          <TodoDash />
        )}
    </View>
  );
}


import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

type TodoList = {
    id: string;
    title: string;
    items: TodoItem[];
}

type TodoItem = {
    id: string;
    text: string;
    completed: boolean;
};

export default function TodoManager() {
    const [items, setItems] = React.useState<TodoItem[]>([]);
    const [inputText, setInputText] = React.useState('');
    const [titulo, setTitulo] = React.useState('');

    const addItem = () => {
        const trimmed = inputText.trim();
        if (!trimmed) return;
        const newItem: TodoItem = {
            id: Date.now().toString() + Math.random().toString(36).slice(2),
            text: trimmed,
            completed: false,
        };
        setItems(prev => [newItem, ...prev]);
        setInputText('');
    };

    const toggleItem = (id: string) => {
        setItems(prev => prev.map(it => (it.id === id ? { ...it, completed: !it.completed } : it)));
    };

    const removeItem = (id: string) => {
        setItems(prev => prev.filter(it => it.id !== id));
    };

    return (
        <>
            <View style={{ paddingLeft: 16, paddingRight: 16, paddingTop: 8, paddingBottom: 8, backgroundColor: '#f0f0f0' }}>
                <TextInput
                    placeholder="Título"
                    onEndEditing={(e: any) => setTitulo(e.nativeEvent.text)}
                    style={{
                        borderWidth: 1,
                        borderColor: '#ccc',
                        paddingVertical: 8,
                        paddingHorizontal: 12,
                        borderRadius: 6,
                        backgroundColor: '#fff',
                    }}
                />
            </View>

            <View style={{ flexDirection: 'row', padding: 16, paddingTop: 8, alignItems: 'center' }}>
                <TextInput
                    placeholder="Digite uma tarefa"
                    value={inputText}
                    onChangeText={setInputText}
                    style={{
                        flex: 1,
                        borderWidth: 1,
                        borderColor: '#ccc',
                        paddingVertical: 8,
                        paddingHorizontal: 12,
                        borderRadius: 6,
                        backgroundColor: '#fff',
                    }}
                />
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={addItem}
                    style={{
                        marginLeft: 8,
                        backgroundColor: '#000',
                        paddingVertical: 10,
                        paddingHorizontal: 14,
                        borderRadius: 6,
                    }}
                >
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>adicionar</Text>
                </TouchableOpacity>
            </View>

            <View style={{ flex: 1 }}>
                <ScrollView
                    contentContainerStyle={{ paddingTop: 8, paddingHorizontal: 16, paddingBottom: 120 }}
                    showsVerticalScrollIndicator={true}
                >
                    {items.map(item => (
                        <View
                            key={item.id}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                paddingVertical: 12,
                                paddingHorizontal: 12,
                                backgroundColor: '#f7f7f7',
                                borderRadius: 8,
                                borderWidth: 1,
                                borderColor: '#e6e6e6',
                                marginBottom: 8,
                            }}
                        >
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => toggleItem(item.id)}
                                style={{
                                    width: 22,
                                    height: 22,
                                    borderRadius: 4,
                                    borderWidth: 1,
                                    borderColor: '#ccc',
                                    backgroundColor: item.completed ? '#000' : '#fff',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {item.completed ? <Text style={{ color: '#fff', fontSize: 14 }}>✓</Text> : null}
                            </TouchableOpacity>

                            <Text style={{ marginLeft: 12, flex: 1, fontSize: 16, color: '#111', textDecorationLine: item.completed ? 'line-through' : 'none' }}>
                                {item.text}
                            </Text>

                            <TouchableOpacity activeOpacity={0.8} onPress={() => removeItem(item.id)}>
                                <Text style={{ fontSize: 18 }}>🗑️</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </ScrollView>
            </View>

            <View
                style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: 16,
                    backgroundColor: '#fff',
                    borderTopWidth: 1,
                    borderTopColor: '#e6e6e6',
                }}
            >
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                        const todoList: TodoList = {
                            id: Date.now().toString(),
                            title: titulo,
                            items: items,
                        };
                        console.log('Todo List Saved:', todoList);
                        (async () => {
                            try {
                                const STORAGE_KEY = '@todo_lists';
                                const existing = await AsyncStorage.getItem(STORAGE_KEY);
                                const lists: TodoList[] = existing ? JSON.parse(existing) : [];
                                lists.unshift(todoList);
                                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
                                console.log('Todo list adicionada ao AsyncStorage:', todoList.id);
                            } catch (err) {
                                console.error('Erro ao salvar todoList no AsyncStorage:', err);
                            }
                        })();
                    }}
                    style={{
                        backgroundColor: '#000',
                        paddingVertical: 10,
                        paddingHorizontal: 14,
                        borderRadius: 6,
                        alignItems: 'center',
                    }}
                >
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>Salvar</Text>
                </TouchableOpacity>
            </View>
        </>
    );
}
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useCallback, useEffect, useState } from "react";

import {
    ActivityIndicator,
    Alert,
    FlatList,
    ListRenderItemInfo,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";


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

export default function TodoDash() {

    const [loading, setLoading] = useState<boolean>(true);


    const STORAGE_KEY = '@todo_lists';

    const [lists, setLists] = useState<TodoList[]>([]);

    const loadLists = useCallback(async () => {
        setLoading(true);
        try {
            const raw = await AsyncStorage.getItem(STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            setLists(Array.isArray(parsed) ? parsed : []);
        } catch (error) {
            console.error(error);
            Alert.alert("Erro", "Não foi possível carregar as listas.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadLists();
    }, [loadLists]);

    const handleDelete = useCallback(
        (id: string) => {
            Alert.alert("Confirmar", "Deseja excluir esta lista?", [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const newLists = lists.filter((l) => l.id !== id);
                            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newLists));
                            setLists(newLists);
                        } catch (error) {
                            console.error(error);
                            Alert.alert("Erro", "Não foi possível excluir a lista.");
                        }
                    },
                },
            ]);
        },
        [lists]
    );



    const styles = StyleSheet.create({
        container: {
            flex: 1,
            padding: 16,
        },
        row: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 12,
            paddingHorizontal: 8,
        },
        title: {
            fontSize: 16,
            flex: 1,
        },
        trashPress: {
            padding: 8,
            marginLeft: 12,
        },
        pressed: {
            opacity: 0.6,
        },
        trash: {
            fontSize: 18,
        },
        separator: {
            height: 1,
            backgroundColor: "#e0e0e0",
        },
        empty: {
            textAlign: "center",
            marginTop: 24,
            color: "#666",
        },
    });


    const renderItem = ({ item }: ListRenderItemInfo<TodoList>) => (
        <View style={styles.row}>
            <Text style={styles.title}>{item.title}</Text>
            <Pressable onPress={() => handleDelete(item.id)} style={({ pressed }) => [styles.trashPress, pressed && styles.pressed]}>
                <Text style={styles.trash}>🗑️</Text>
            </Pressable>
        </View>
    );

    return (
        <View style={styles.container}>
            {loading ? (
                <ActivityIndicator size="large" />
            ) : (
                <FlatList
                    data={lists}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    ItemSeparatorComponent={() => <View style={styles.separator} />}
                    ListEmptyComponent={<Text style={styles.empty}>Nenhuma lista encontrada.</Text>}
                />
            )}
        </View>
    );
}

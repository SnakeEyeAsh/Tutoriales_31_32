import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { Avatar, Button, Card, IconButton, Menu, Text } from 'react-native-paper';

export default function Tarjetas() {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View className="flex-1 justify-center px-4">
      <Card mode="elevated" elevation={2} onPress={() => console.log('Card pulsado')}>
        <Card.Cover
          source={{
            uri: 'https://imgs.search.brave.com/KHgsiFBARLATwl9yz5V4QF7lobmgaY3ltuycvQS2mRo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMi8w/OS8wMi8xMi80Mi9h/bGhhbWJyYS03NDI3/NTExXzY0MC5qcGc',
          }}
          resizeMode="stretch"
        />
        <Card.Title
          title="Título de la tarjeta"
          subtitle="Subtítulo de la tarjeta"
          left={() => <Avatar.Icon size={40} icon={'account'} />}
          right={() => (
            <Menu
              visible={menuVisible}
              onDismiss={() => setMenuVisible(false)}
              anchor={<IconButton icon={'dots-vertical'} onPress={() => setMenuVisible(true)} />}>
              <Menu.Item
                title="Editar"
                leadingIcon="pencil"
                onPress={() => {
                  setMenuVisible(false);
                  console.log('Editar pulsado');
                }}></Menu.Item>
              <Menu.Item
                title="Borrar"
                leadingIcon="delete"
                onPress={() => {
                  setMenuVisible(false);
                  console.log('Borrar pulsado');
                }}></Menu.Item>
            </Menu>
          )}
        />

        <Card.Content>
          <Text variant={'bodyMedium'}>Descrpcion del contenido de la tarjeta</Text>
        </Card.Content>
        <Card.Actions>
          <Button>Cancelar</Button>
          <Button>Aceptar</Button>
        </Card.Actions>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({});

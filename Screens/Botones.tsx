import { StyleSheet, useColorScheme, View } from 'react-native';
import React, { useState } from 'react';
import { Avatar, Button, Chip, FAB, IconButton, Switch, Text } from 'react-native-paper';

export default function Botones() {
  const scheme = useColorScheme();
  const [switchActivado, setSwitchActivado] = useState(false);
  const [menuDesplegado, setMenuDesplegado] = useState(false);
  return (
    <View>
      <Text variant="titleMedium">Botones de texto</Text>
      <View className="flex-row flex-wrap px-4">
        <Button onPress={() => console.log('Pulsado')}>Aceptar</Button>
        <Button onPress={() => console.log('Pulsado 2')} disabled={true}>
          Deshabiltado
        </Button>
        <Button onPress={() => console.log('Pulsado 2')} disabled={true} icon={'camera'}>
          Deshabiltado
        </Button>
        <Button onPress={() => console.log('Pulsado 2')} loading={true}>
          Deshabiltado
        </Button>
      </View>
      <Text variant="titleMedium">Botones de Lineas</Text>
      <View className="flex-row flex-wrap px-4">
        <Button mode={'outlined'} onPress={() => console.log('Pulsado')}>
          Aceptar
        </Button>
        <Button mode={'outlined'} onPress={() => console.log('Pulsado 2')} disabled={true}>
          Deshabiltado
        </Button>
        <Button
          mode={'outlined'}
          onPress={() => console.log('Pulsado 2')}
          disabled={true}
          icon={'camera'}>
          Deshabiltado
        </Button>
        <Button mode={'outlined'} onPress={() => console.log('Pulsado 2')} loading={true}>
          Deshabiltado
        </Button>
      </View>
      <Text variant="titleMedium">Botones conatined</Text>
      <View className="flex-row flex-wrap px-4">
        <Button mode={'contained'} onPress={() => console.log('Pulsado')}>
          Aceptar
        </Button>
        <Button mode={'contained'} onPress={() => console.log('Pulsado 2')} disabled={true}>
          Deshabiltado
        </Button>
        <Button
          mode={'contained'}
          onPress={() => console.log('Pulsado 2')}
          disabled={true}
          icon={'camera'}>
          Deshabiltado
        </Button>
        <Button mode={'contained'} onPress={() => console.log('Pulsado 2')} loading={true}>
          Deshabiltado
        </Button>
      </View>
      <Text variant="titleMedium">Botones Tonales</Text>
      <View className="flex-row flex-wrap px-4">
        <Button mode={'contained-tonal'} onPress={() => console.log('Pulsado')}>
          Aceptar
        </Button>
        <Button mode={'contained-tonal'} onPress={() => console.log('Pulsado 2')} disabled={true}>
          Deshabiltado
        </Button>
        <Button
          mode={'contained-tonal'}
          onPress={() => console.log('Pulsado 2')}
          disabled={true}
          icon={'camera'}>
          Deshabiltado
        </Button>
        <Button mode={'contained-tonal'} onPress={() => console.log('Pulsado 2')} loading={true}>
          Deshabiltado
        </Button>
      </View>
      <Text variant="titleMedium">Otros botones</Text>
      <View className="flex-row flex-wrap px-4">
        <IconButton mode="contained" icon={'camera'}></IconButton>
        <Switch value={switchActivado} onValueChange={setSwitchActivado} />
      </View>
      <Text variant="titleMedium">Avatares</Text>
      <View className="flex-row flex-wrap px-4">
        <Avatar.Image source={require('.././assets/favicon.png')} size={48} />
        <Avatar.Icon icon={'account'} size={48} />
        <Avatar.Text label="RMF" size={48} />
      </View>
      <Text variant="titleMedium">Chip</Text>
      <View className="flex-row flex-wrap px-4">
        <Chip>Normal</Chip>
        <Chip selected={true}>seleccionado</Chip>
        <Chip icon={'camera'}>con icono</Chip>
        <Chip onPress={() => console.log('pulsado el chip')}>pulsable</Chip>
        <Chip onPress={() => console.log('cerrando el chip')}>pulsable</Chip>
      </View>
      <Text variant="titleMedium">Fab</Text>
      <View className="flex-row flex-wrap px-4">
        <FAB
          icon="plus"
          label="añadir"
          onPress={() => console.log('FAB pulsado')}
          style={styles.fab}
        />
        <FAB.Group
          open={menuDesplegado}
          visible={true}
          icon={menuDesplegado? "minus":"aplus"}
          onStateChange={() => setMenuDesplegado(!menuDesplegado)}
          backdropColor='rgba(0,0,0,0.4)'
          actions={[
            { icon: 'email', label: 'Correo', onPress: () => console.log('Correo pulsado') },
            { icon: 'camera', label: 'Cámara', onPress: () => console.log('Cámara pulsada') },
            { icon: 'share', label: 'Reenviar', onPress: () => console.log('Reenviar pulsado') },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    margin: 16,
    left: 0,
    bottom: -150,
  },
});

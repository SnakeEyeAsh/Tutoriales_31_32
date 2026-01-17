import { StyleSheet, View } from 'react-native';
import React from 'react';
import { Divider, List, Text } from 'react-native-paper';

export default function Listas() {
  return (
    <View className="flex-1 justify-center px-4">
      <List.Section>
        <List.Subheader>
          <Text variant="titleLarge">Ciclo Formativos Ofertados</Text>
        </List.Subheader>
        <Divider/>
         <List.Subheader>
          <Text variant="titleMedium">Grado Superior</Text>
        </List.Subheader>
        <List.Item
          title="CFGS Aplicacion Multiplataforma"
          description="Ciclo Formativo de Grado Superior"
          left={() => <List.Icon icon={'school'} />}
        />
        <List.Item
          title="CFGS Aplicacion Web"
          description="Ciclo Formativo de Grado Superior"
          left={() => <List.Icon icon={'school'} />}
        />
        <Divider />
         <List.Subheader>
          <Text variant="titleMedium">Grado Medio</Text>
        </List.Subheader>
        <List.Item
          title="CFGS Sistemas Microinformaticos y Redes"
          description="Ciclo Formativo de Grado Superior"
          left={() => <List.Icon icon={'school'} />}
        />
      </List.Section>
    </View>
  );
}

const styles = StyleSheet.create({});

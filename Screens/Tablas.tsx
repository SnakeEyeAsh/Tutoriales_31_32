import { StyleSheet, Text, View } from 'react-native';
import React, { use, useState } from 'react';
import { DataTable, useTheme } from 'react-native-paper';

export default function Tablas() {
  const tema = useTheme();
  const styles = StyleSheet.create({
  cabecera: {
    backgroundColor: tema.colors.primaryContainer,
    borderRadius: 8,
  },
  filaPar: {
    marginVertical: 4,
    borderRadius: 8,
    backgroundColor: tema.colors.surface,
  },
  filaImpar: {
    marginVertical: 4,
    borderRadius: 8,
    backgroundColor: tema.colors.surfaceVariant,
  },
});


  return (
    <View className="flex-1 justify-center px-12">
      <DataTable>
        <DataTable.Header>
          <DataTable.Title>Nombre</DataTable.Title>
          <DataTable.Title>Apellidos</DataTable.Title>
          <DataTable.Title numeric>Edad</DataTable.Title>
        </DataTable.Header>

        <DataTable.Row>
          <DataTable.Cell>Ana</DataTable.Cell>
          <DataTable.Cell>Pérez Gómez</DataTable.Cell>
          <DataTable.Cell numeric>25</DataTable.Cell>
        </DataTable.Row>

        <DataTable.Row>
          <DataTable.Cell>Carlos</DataTable.Cell>
          <DataTable.Cell>López Ruiz</DataTable.Cell>
          <DataTable.Cell numeric>32</DataTable.Cell>
        </DataTable.Row>

        <DataTable.Row>
          <DataTable.Cell>María</DataTable.Cell>
          <DataTable.Cell>Sánchez Torres</DataTable.Cell>
          <DataTable.Cell numeric>28</DataTable.Cell>
        </DataTable.Row>
      </DataTable>
    </View>
  );
}



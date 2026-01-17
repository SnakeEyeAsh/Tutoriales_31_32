//tutorial:32 no hacer 10,11,14,21,22,23
//tutorial:31 5,6,7 
import "./global.css"
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import React from 'react';
import { temaClaro } from 'themes/TemaClaro';
import { MD3DarkTheme, PaperProvider } from 'react-native-paper';
import { TemaOscuro } from "themes/TemaOscuro";
import Botones from "Screens/Botones";
import Formularios from "Screens/Formularios";

export default function App() {
  const modoActivo = useColorScheme()
  return (
    <PaperProvider theme={modoActivo==="light"?temaClaro:TemaOscuro}>
      <View>
        <Formularios/>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({});

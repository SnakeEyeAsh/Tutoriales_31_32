import { StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { Checkbox, HelperText, RadioButton, Searchbar, Text, TextInput } from 'react-native-paper';
import RadioButtonGroup from 'react-native-paper/lib/typescript/components/RadioButton/RadioButtonGroup';

export default function Formularios() {
  const [edad, setEadad] = useState('');
  const [errorEdad, setErrorEdad] = useState('');
  const [contraseñaOculta, setCOntraseñaOculta] = useState(true);
  const [textoBusqueda, setTextoBusqueda] = useState('');
  const [terminosLeidos, setTerminosLeidos] = useState(false);
  const [cursoElegido, setCursoElegido] = useState('');

  function validarEdad() {
    const validadorEdad = /^\d+$/;
    setErrorEdad(validadorEdad.test(edad) ? '' : 'La edad debe ser un número válido');
  }

  return (
    <View className="flex-1 justify-center">
      <Text variant="titleLarge">Formulario</Text>
      <TextInput label={'Nombre'} mode="flat"></TextInput>
      <TextInput
        label={'Edad'}
        value={edad}
        onChangeText={setEadad}
        mode="outlined"
        left={<TextInput.Icon icon="numeric" />}
        right={<TextInput.Affix text="años" />}
        onBlur={validarEdad}></TextInput>
      <HelperText type="error" visible={errorEdad !== ''}>
        {errorEdad}
      </HelperText>
      <TextInput
        mode="outlined"
        secureTextEntry={contraseñaOculta}
        right={
          <TextInput.Icon
            icon={contraseñaOculta ? 'eye-off' : 'eye'}
            onPress={() => setCOntraseñaOculta(!contraseñaOculta)}
          />
        }></TextInput>
      <Searchbar
        value={textoBusqueda}
        onChangeText={setTextoBusqueda}
        placeholder="Buscar Cursos"
      />
      <View className="mt-4 flex-row items-center">
        <Text>He leido y acepto los terminos</Text>
        <Checkbox
          status={terminosLeidos ? 'checked' : 'unchecked'}
          onPress={() => setTerminosLeidos(!terminosLeidos)}
        />
      </View>
      <RadioButton.Group value={cursoElegido} onValueChange={setCursoElegido}>
        <View className="flex-row items-center">
          <RadioButton value="1dam" />
          <Text>1º Desarrollo Multiplataforma</Text>
        </View>

        <View className="flex-row items-center">
          <RadioButton value="2dam" />
          <Text>2º Desarrollo Multiplataforma</Text>
        </View>

        <View className="flex-row items-center">
          <RadioButton value="otro" />
          <Text>Otro curso</Text>
        </View>
      </RadioButton.Group>
      <TextInput
      mode='outlined' label="Observaciones" style={{height:120}}
      maxLength={200} multiline={true} numberOfLines={4}/>
    </View>
  );
}

const styles = StyleSheet.create({});

import { StyleSheet, View } from "react-native";
import React, { useState } from "react";
import {
  Button,
  Dialog,
  Portal,
  Text,
  TextInput,
} from "react-native-paper";

type FormularioNuevaAsignaturaProps = {
  visible: boolean;
  onPressAceptar: (nombre: string) => void;
  onPressCancelar: () => void;
};

export default function FormularioNuevaAsignatura({
  visible,
  onPressAceptar,
  onPressCancelar,
}: FormularioNuevaAsignaturaProps) {
  const [nombreAsignatura, setNombreAsignatura] = useState("");
  return (
    <Portal>
      <Dialog visible={visible}>
        <Dialog.Icon icon="book-open-variant" />
        <Dialog.Title>Nueva asignatura</Dialog.Title>
        <Dialog.Content>
          <Text variant={"bodyMedium"}>
            Introduce el nombre de la asignatura que quieres añadir:
          </Text>
          <TextInput
            placeholder="Nombre de la asignatura"
            mode="outlined"
            left={<TextInput.Icon icon="book-education-outline" />}
            value={nombreAsignatura}
            onChangeText={setNombreAsignatura}
          />
        </Dialog.Content>
        <Dialog.Actions>
          <Button mode="text" onPress={onPressCancelar}>
            Cancelar
          </Button>
          <Button
            mode="contained"
            icon="check"
            onPress={() => onPressAceptar(nombreAsignatura)}
          >
            Aceptar
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}

const styles = StyleSheet.create({});

import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Alert,
} from "react-native";
import React, { use, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Picker } from "@react-native-picker/picker";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
export default function App() {
  function mostrarAlerta() {
    Alert.alert("FAB Pulsado", " ", [
      { text: "cancelar", onPress: () => console.log("Cancelar pulsado") },
      { text: "aceptar", onPress: () => console.log("Aceptar pulsado") },
    ]);
  }
  const [estudios, setEstudios] = useState("ne");
  return (
    <View>
      <ScrollView>
        <SafeAreaView>
          <View>
            <Image
              style={styles.imagenRegistro}
              source={require("./assets/register_now.png")}
            ></Image>

            <View style={styles.contenedorSecundario}>
              <View style={styles.contenedorFormulario}>
                <TextInput
                  placeholder="Nombre"
                  maxLength={100}
                  style={styles.cuadroTexto}
                ></TextInput>
                <TextInput
                  placeholder="Apellidos"
                  maxLength={100}
                  style={styles.cuadroTexto}
                ></TextInput>
                <TextInput
                  placeholder="Teléfono"
                  maxLength={9}
                  keyboardType="numeric"
                  style={styles.cuadroTexto}
                ></TextInput>
                <TextInput
                  placeholder="Correo Electrónico"
                  maxLength={100}
                  keyboardType="email-address"
                  style={styles.cuadroTexto}
                ></TextInput>
                <TextInput
                  placeholder="Contraseña"
                  maxLength={12}
                  secureTextEntry={true}
                  style={styles.cuadroTexto}
                ></TextInput>
                <TextInput
                  placeholder="Observaciones"
                  maxLength={100}
                  multiline={true}
                  numberOfLines={5}
                  style={[
                    styles.cuadroTexto,
                    styles.anchuraObservaciones,
                    { height: 100 },
                  ]}
                ></TextInput>
                <View style={styles.contenedorPicker}>
                  <Picker
                    selectedValue={estudios}
                    onValueChange={(itemValue) => setEstudios(itemValue)}
                  >
                    <Picker.Item label="--Nivel de estudios--" value="ne" />
                    <Picker.Item label="Secundaria" value="eso" />
                    <Picker.Item label="Bachillerato" value="bh" />
                    <Picker.Item label="Ciclo de FP" value="fp" />
                    <Picker.Item label="Universidad" value="uni" />
                    <Picker.Item label="Sin estudios" value="nada" />
                  </Picker>
                </View>
                <Text style={styles.colorGris}>
                  Pulsando el siguiente botón, el usuario se hace responsable de
                  hacer un uso correcto del portal, sin subir contenidos que
                  supongan un incumplimiento de las leyes de protección de datos
                  ni de la propiedad intelectual.
                </Text>

                <BouncyCheckbox
                  size={16}
                  fillColor="red"
                  unFillColor="white"
                  text="He leído y acepto los términos"
                  textStyle={{ textDecorationLine: "none" }}
                ></BouncyCheckbox>

                <Pressable
                  style={({ pressed }) =>
                    pressed ? styles.estiloBotonPulsado : styles.estiloBoton
                  }
                >
                  <Text style={styles.textoBoton}>Registrar</Text>
                </Pressable>

                <Text style={styles.colorGris}>
                  Al pulsar el botón sus datos personales serán proporcionados a
                  nuestro proveedor de publicidad, que insertará anuncios de
                  suinterés durante el uso de la aplicación. Para dejar de ver
                  anuncios, deberá adquirir la versión de pago de la app en la{" "}
                  {Platform.OS === "android" ? "Play Store" : "Apple Store"}
                </Text>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
      <Pressable
        style={({ pressed }) =>
          pressed
            ? [styles.fab, { backgroundColor: "orange" }]
            : [styles.fab, { backgroundColor: "#cc7000" }]
        }
        onPress={mostrarAlerta}
      >
        <MaterialIcons name="share" style={styles.textoFab} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  imagenRegistro: {
    width: "100%",
    height: 230,
  },

  contenedorSecundario: {
    backgroundColor: "#f5f3f3ff",
    width: "100%",
    padding: 12,
  },

  contenedorFormulario: {
    backgroundColor: "white",
    gap: 20,
    padding: 20,
  },

  cuadroTexto: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderColor: "#e7e5e5ff",
    borderWidth: 1,
    borderRadius: 8,
  },

  anchuraObservaciones: {
    width: "100%",
  },

  contenedorPicker: {
    borderColor: "#e7e5e5ff",
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },

  colorGris: {
    color: "#8c8c8c",
  },

  estiloBoton: {
    marginTop: 24,
    paddingVertical: 10,
    width: 150,
    backgroundColor: "#e45151ff",
    borderRadius: 25,
  },

  textoBoton: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  estiloBotonPulsado: {
    marginTop: 24,
    paddingVertical: 16,
    width: 150,
    backgroundColor: "#c13b3b",
    borderRadius: 25,
  },

  fab: {
    position: "absolute",
    bottom: 40,
    right: 30,
    borderRadius: "50%",
    width: 56,
    height: 56,
  },

  textoFab: {
    color: "white",
    fontSize: 24,
    margin: "auto",
  },
});

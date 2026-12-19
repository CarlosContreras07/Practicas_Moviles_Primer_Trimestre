import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useFonts } from "expo-font";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
export default function App() {
  useFonts({
    Feast: require("./assets/Feast.ttf"),
  });

  return (
    <View style={styles.contenedorPrincipal}>
      <View style={styles.toolbar}>
        <View style={styles.hamburguesa}>
          <MaterialIcons name="menu" size={24} color={"white"} />
          <Text style={styles.textoFeast}>DEPORTES</Text>
          <MaterialIcons name="person" size={24} color={"white"} />
        </View>
        <ScrollView horizontal={true}>
          <View style={styles.toolbar2}>
            <Text style={styles.botonRedondeado}>Fútbol</Text>
            <Text style={styles.botonRedondeado}>Baloncesto</Text>
            <Text style={styles.botonRedondeado}>Tenis</Text>
            <Text style={styles.botonRedondeado}>Fórmula 1</Text>
            <Text style={styles.botonRedondeado}>NBA</Text>
            <Text style={styles.botonRedondeado}>Otros Deportes</Text>
          </View>
        </ScrollView>
      </View>

      <View style={{ flex: 1 }}>
        <ScrollView>
          <View>
            <Image
              style={styles.imagenPartido}
              source={require("./assets/partido1.jpg")}
            ></Image>
            <View style={{ flexDirection: "row" }}>
              <View style={styles.grisClaro}>
                <Image
                  style={styles.escudo}
                  source={require("./assets/granada.png")}
                ></Image>
                <Text style={styles.textoEquipo}>Granada CF</Text>
              </View>

              <View style={styles.grisOscuro}>
                <View style={styles.estiloFlexOscuro}>
                  <Text
                    style={[
                      styles.dentroOscuro1,
                      {
                        borderRightWidth: 1,
                        borderRightColor: "white",
                        width: "50%",
                      },
                    ]}
                  >
                    2
                  </Text>
                  <Text style={[styles.dentroOscuro1, { width: "50%" }]}>
                    0
                  </Text>
                </View>
                <View style={styles.dentroOscuro2}>
                  <Text style={styles.estiloFinalizado}>FINALIZADO</Text>
                </View>
              </View>

              <View style={styles.grisClaro}>
                <Image
                  style={styles.escudo}
                  source={require("./assets/deportivo.png")}
                ></Image>
                <Text style={styles.textoEquipo}>Deportivo</Text>
              </View>
            </View>
          </View>
          <Text style={styles.estiloTexto}>
            El Granada vuelve a los puestos de ascenso.
          </Text>
          <View>
            <Image
              style={styles.imagenPartido}
              source={require("./assets/partido2.jpg")}
            ></Image>

            <View style={{ flexDirection: "row" }}>
              <View style={styles.grisClaro}>
                <Image
                  style={styles.escudo}
                  source={require("./assets/sevilla.png")}
                ></Image>
                <Text style={styles.textoEquipo}>Sevilla</Text>
              </View>

              <View style={styles.marcadorJuego}>
                <View style={styles.estiloFlexOscuro}>
                  <Text
                    style={[
                      styles.dentroOscuro1,
                      {
                        borderRightWidth: 1,
                        borderRightColor: "white",
                        width: "50%",
                      },
                    ]}
                  >
                    0
                  </Text>
                  <Text style={[styles.dentroOscuro1, { width: "50%" }]}>
                    0
                  </Text>
                </View>
                <View
                  style={[styles.dentroOscuro2, { backgroundColor: "#ce0000" }]}
                >
                  <Text style={styles.estiloJuego}>EN JUEGO</Text>
                </View>
              </View>

              <View style={styles.grisClaro}>
                <Image
                  style={styles.escudo}
                  source={require("./assets/betis.png")}
                ></Image>
                <Text style={styles.textoEquipo}>Betis</Text>
              </View>
            </View>
          </View>

          <Text style={styles.estiloTexto}>
            Sin goles en el derby sevillano.
          </Text>

          <View>
            <Image
              style={styles.imagenPartido}
              source={require("./assets/partido3.jpg")}
            ></Image>

            <View style={{ flexDirection: "row" }}>
              <View style={styles.grisClaro}>
                <Image
                  style={styles.escudo}
                  source={require("./assets/valladolid.png")}
                ></Image>
                <Text style={styles.textoEquipo}>Valladolid</Text>
              </View>

              <View style={styles.marcadorJuego}>
                <View style={styles.estiloFlexOscuro}>
                  <Text
                    style={[
                      styles.dentroOscuro1,
                      {
                        borderRightWidth: 1,
                        borderRightColor: "white",
                        width: "50%",
                      },
                    ]}
                  >
                    5
                  </Text>
                  <Text style={[styles.dentroOscuro1, { width: "50%" }]}>
                    4
                  </Text>
                </View>
                <View
                  style={[styles.dentroOscuro2, { backgroundColor: "#ce0000" }]}
                >
                  <Text style={styles.estiloJuego}>EN JUEGO</Text>
                </View>
              </View>

              <View style={styles.grisClaro}>
                <Image
                  style={styles.escudo}
                  source={require("./assets/getafe.png")}
                ></Image>
                <Text style={styles.textoEquipo}>Getafe</Text>
              </View>
            </View>
          </View>

          <Text style={styles.estiloTexto}>
            Partidazo con muchos goles en pucela.
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
  },

  toolbar: {
    backgroundColor: "#e21818",
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 40,
  },

  hamburguesa: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: 10,
  },

  toolbar2: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    color: "white",
  },

  iconMenu: {
    fontSize: 24,
    color: "white",
  },

  textoFeast: {
    fontFamily: "Feast",
    color: "white",
    fontSize: 45,
  },

  botonRedondeado: {
    borderWidth: 1,
    color: "white",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderColor: "white",
    marginLeft: 10,
  },

  imagenPartido: {
    width: "100%",
    height: 230,
  },

  grisClaro: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
  },

  grisOscuro: {
    backgroundColor: "#363434",
    flex: 2,
    flexDirection: "column",
  },

  escudo: {
    height: 48,
    width: 48,
  },

  textoEquipo: { color: "#adadad", fontWeight: "bold", fontSize: 14 },
  dentroOscuro1: {
    padding: 10,
    color: "white",
    fontWeight: "bold",
    fontSize: 32,
    textAlign: "center",
  },
  dentroOscuro2: {
    padding: 5,
    color: "white",
    fontWeight: "bold",
    alignItems: "center",
    justifyContent: "center",
  },

  estiloFlexOscuro: {
    flexDirection: "row",
    padding: 10,
  },

  estiloFinalizado: {
    fontWeight: "bold",
    color: "white",
  },

  estiloTexto: {
    fontSize: 25,
    fontWeight: "bold",
    padding: 10,
  },

  marcadorJuego: {
    backgroundColor: "#e21818",
    flex: 2,
    flexDirection: "column",
  },

  estiloJuego: {
    fontWeight: "bold",
    color: "white",
  },
});

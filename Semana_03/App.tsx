import {
  ColorSchemeName,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import {
  Appbar,
  Avatar,
  Badge,
  Card,
  MD3LightTheme,
  PaperProvider,
  Searchbar,
  SegmentedButtons,
  useTheme,
  Text,
  Chip,
  ProgressBar,
  Button,
  Surface,
  List,
  Divider,
  Icon,
  TextInput,
  FAB,
} from "react-native-paper";
import { temaClaro } from "./themes/TemaClaro";
import { temaOscuro } from "./themes/TemaOscuro";

export function getRootComponent() {
  const stringColor: ColorSchemeName = useColorScheme();
  const temaActivo = stringColor === "light" ? temaClaro : temaOscuro;
  return (
    <PaperProvider theme={temaActivo}>
      <App />
    </PaperProvider>
  );
}

export default function App() {
  const tema = useTheme();

  return (
    <View
      style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
    >
      <Appbar.Header
        elevated={true}
        style={{ backgroundColor: tema.colors.primary }}
      >
        <Appbar.Action
          icon={"menu"}
          iconColor={tema.colors.onPrimary}
        ></Appbar.Action>

        <Appbar.Content
          title={"Excursiones Roberto"}
          titleStyle={[
            styles.estiloAppbarContent,
            { color: tema.colors.onPrimary },
          ]}
        ></Appbar.Content>

        <Appbar.Action
          icon={"bell-outline"}
          iconColor={tema.colors.onPrimary}
        ></Appbar.Action>

        <Avatar.Icon
          icon={"account"}
          size={36}
          style={[
            { marginRight: 12 },
            { backgroundColor: tema.colors.secondary },
          ]}
        ></Avatar.Icon>
      </Appbar.Header>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.estiloEj9}>
          <Searchbar
            style={[
              styles.estiloSearchbar,
              { backgroundColor: tema.colors.background },
              { borderColor: tema.colors.outline },
            ]}
            placeholder={"Buscar ofertas"}
            iconColor={tema.colors.onSurface}
            placeholderTextColor={tema.colors.onSurfaceVariant}
          ></Searchbar>

          <SegmentedButtons
            style={styles.estiloSegmented}
            value={"ofertas"}
            buttons={[
              { value: "home", label: "Inicio", icon: "home-outline" },
              { value: "ofertas", label: "Ofertas", icon: "chart-line" },
              { value: "settings", label: "Ajustes", icon: "cog-outline" },
            ]}
          ></SegmentedButtons>

          <Card
            style={[
              styles.margenSuperior8,
              { backgroundColor: tema.colors.surface },
            ]}
            mode="elevated"
            elevation={2}
          >
            <Card.Cover
              resizeMode="cover"
              source={require("./assets/alhambra.jpg")}
            ></Card.Cover>
            <Card.Title
              title={"Visita la Alhambra"}
              subtitle={"Granada, España"}
              left={() => (
                <Avatar.Icon
                  style={{ backgroundColor: tema.colors.primaryContainer }}
                  icon={"castle"}
                  size={42}
                ></Avatar.Icon>
              )}
              right={() => (
                <Badge style={styles.estiloBadge}>Alta demanda</Badge>
              )}
            ></Card.Title>
            <Card.Content>
              <Text variant="bodyMedium">
                La Alhambra es un conjunto monumental de origen nazarí situado
                en Granada, reconocido por su impresionante aqrquitectuta,
                jardines y palacios
              </Text>
              <View style={styles.fila}>
                <Chip icon={"check-circle"}>Activo</Chip>
                <Chip icon={"calendar"}>Fechas libres</Chip>
                <Chip icon={"star-outline"}>Favorito</Chip>
              </View>
              <Text variant="labelMedium" style={{ marginTop: 20 }}>
                Plazas libres
              </Text>
              <ProgressBar
                progress={0.72}
                color={tema.colors.primary}
                style={styles.margenSuperior8}
              ></ProgressBar>
            </Card.Content>
            <Card.Actions>
              <Button>Cancelar</Button>
              <Button>Abrir</Button>
            </Card.Actions>
          </Card>
          <Surface
            style={[
              styles.margenSuperior8,
              { backgroundColor: tema.colors.surface },
              { borderRadius: tema.roundness },
            ]}
            elevation={2}
          >
            <List.Item
              title={"Notificaciones"}
              description={"Recibir avisos de nuevas ofertas"}
              left={() => <List.Icon icon={"bell-outline"}></List.Icon>}
            ></List.Item>
            <Divider></Divider>
            <List.Item
              title="Tema"
              description={"Cambiar el tema de colores de la app"}
              left={() => <List.Icon icon={"palette-outline"}></List.Icon>}
            ></List.Item>
          </Surface>
          <TextInput
            mode="outlined"
            label={"presupuesto disponible"}
            style={styles.margenSuperior8}
            left={<TextInput.Icon icon={"cash"}></TextInput.Icon>}
            right={<TextInput.Icon icon={"currency-eur"}></TextInput.Icon>}
          ></TextInput>
          <Button mode="contained-tonal" icon={"tag-outline"}>
            Mostrar ofertas
          </Button>

          <FAB
            icon={"plus"}
            label={"nuevo"}
            color={tema.colors.primary}
            style={[{ backgroundColor: tema.colors.onPrimary }, styles.fab]}
          ></FAB>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },

  estiloAppbarContent: {
    fontWeight: "bold",
  },

  estiloEj9: {
    padding: 16,
    paddingBottom: 100,
    gap: 16,
  },

  estiloSearchbar: {
    marginTop: 8,
    borderRadius: 16,
    borderWidth: 1,
  },

  estiloSegmented: {
    marginTop: 8,
  },

  margenSuperior8: {
    marginTop: 8,
  },

  estiloBadge: {
    marginRight: 16,
  },

  fila: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16,
  },

  fab: {
    bottom: 16,
    right: 16,
    position: "absolute",
  },
});

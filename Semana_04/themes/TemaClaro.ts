import { MD3LightTheme } from "react-native-paper";

export const temaClaro = {
    ...MD3LightTheme,
    colors:{...MD3LightTheme.colors, onSurface:"#0000dd",primary:"#d32fdf", elevation:{...MD3LightTheme.colors.elevation, level2:"#fff4f4"},}

}

import { MD3LightTheme, Surface } from "react-native-paper";


export const temaClaro={
    ...MD3LightTheme,
    roundness:2,
    colors:{
        ...MD3LightTheme.colors,
        primaryContainer:"#6366f1",
        surface:"#dee2ff",
        primary:"#bfc8ff",
        onSurface:"#0f172a"
        
    }
}
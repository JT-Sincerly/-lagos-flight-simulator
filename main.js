
import * as Cesium from "cesium";

const viewer = new Cesium.Viewer("cesiumContainer", {
    animation: false,
    timeline: false,
    sceneModePicker: true,
    baseLayerPicker: true
});

// Lagos Airport coordinates
const longitude = 3.3212;
const latitude = 6.5774;

// Airport marker
viewer.entities.add({
    position: Cesium.Cartesian3.fromDegrees(
        longitude,
        latitude,
        100
    ),
    point: {
        pixelSize: 12,
        color: Cesium.Color.RED
    },
    label: {
        text: "MURTALA MUHAMMED AIRPORT",
        font: "16px sans-serif",
        fillColor: Cesium.Color.WHITE
    }
});

// Camera position
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(
        longitude,
        latitude,
        3000
    )
});

console.log("Lagos Flight Simulator initialized!");

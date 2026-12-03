import * as Cesium from "cesium";

Cesium.Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6IlV0em1tNzBNd3N5ZThVZ00iLCJqdGkiOiI3YWY5MDVlZC05YjZhLTQzYWQtYjYyYS00MGQ2N2FjNWEyNTkiLCJpZCI6NTYxNDQxLCJpc3MiOiJodHRwczovL2FwaS5jZXNpdW0uY29tIiwiYXVkIjoidW5kZWZpbmVkX2RlZmF1bHQiLCJpYXQiOjE3OTYyMzY4NTN9.IwLXvuGAW8en2Ahrl42_DxhvWc2XEEgQYFUU_86TvB8";

// SAFARI WEBGL COMPATIBILITY FIX
const fixWebGL = (WebGLType) => {
    if (!WebGLType) return;

    const original = WebGLType.prototype.getParameter;

    WebGLType.prototype.getParameter = function (parameter) {
        const result = original.call(this, parameter);

        // Fix missing line-width range
        if (parameter === 0x846E &&
            (!result || result.length < 2)) {
            return new Float32Array([1, 1]);
        }

        return result;
    };
};

fixWebGL(window.WebGLRenderingContext);
fixWebGL(window.WebGL2RenderingContext);

// CREATE CESIUM MAP
const viewer = new Cesium.Viewer("cesiumContainer", {
    terrain: Cesium.Terrain.fromWorldTerrain(),
    baseLayer: Cesium.ImageryLayer.fromWorldImagery(),
    animation: false,
    timeline: false,
    sceneModePicker: true,
    baseLayerPicker: true
});

// ADD 3D BUILDINGS
const buildings = await Cesium.createOsmBuildingsAsync();
viewer.scene.primitives.add(buildings);

// LAGOS AIRPORT
const longitude = 3.3212;
const latitude = 6.5774;

viewer.entities.add({
    position: Cesium.Cartesian3.fromDegrees(
        longitude, latitude, 100
    ),
    point: {
        pixelSize: 12,
        color: Cesium.Color.RED,
        outlineColor: Cesium.Color.WHITE,
        outlineWidth: 3
    },
    label: {
        text: "MURTALA MUHAMMED AIRPORT",
        font: "16px sans-serif",
        fillColor: Cesium.Color.WHITE,
        outlineColor: Cesium.Color.BLACK,
        outlineWidth: 3,
        style: Cesium.LabelStyle.FILL_AND_OUTLINE
    }
});

// BOEING 737-100 AIRCRAFT

const aircraftPosition = Cesium.Cartesian3.fromDegrees(
    3.3212,
    6.5774,
    45
);

viewer.entities.add({
    name: "Boeing 737-100",

    position: aircraftPosition,

    model: {
        uri: "/aircraft/boeing737-100.glb",
        scale: 1,
        minimumPixelSize: 80,
        maximumScale: 200
    }
});

console.log("Boeing 737-100 loading...");
// CAMERA POSITION

viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(
        longitude,
        latitude,
        1500
    ),
    orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-35),
        roll: 0
    },
    duration: 5
});
// CAMERA

viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(
        longitude,
        latitude,
        3000
    ),
    orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-35),
        roll: 0
    },
    duration: 5
});

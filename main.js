import * as Cesium from "cesium";

// CESIUM ACCESS TOKEN
Cesium.Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6IlV0em1tNzBNd3N5ZThVZ00iLCJqdGkiOiI3YWY5MDVlZC05YjZhLTQzYWQtYjYyYS00MGQ2N2FjNWEyNTkiLCJpZCI6NTYxNDQxLCJpc3MiOiJodHRwczovL2FwaS5jZXNpdW0uY29tIiwiYXVkIjoidW5kZWZpbmVkX2RlZmF1bHQiLCJpYXQiOjE3OTYyMzY4NTN9.IwLXvuGAW8en2Ahrl42_DxhvWc2XEEgQYFUU_86TvB8";

// Original WebGL compatibility patch
const fixWebGL = (WebGLType) => {
    if (!WebGLType) return;

    const original = WebGLType.prototype.getParameter;

    WebGLType.prototype.getParameter = function (parameter) {
        const result = original.call(this, parameter);

        if (parameter === 0x846E &&
            (!result || result.length < 2)) {
            return new Float32Array([1, 1]);
        }

        return result;
    };
};

fixWebGL(window.WebGLRenderingContext);
fixWebGL(window.WebGL2RenderingContext);

// Lagos airport coordinates
const longitude = 3.3212;
const latitude = 6.5774;

// Start simulator
const viewer = new Cesium.Viewer("cesiumContainer", {
    terrain: Cesium.Terrain.fromWorldTerrain(),
    baseLayer: Cesium.ImageryLayer.fromWorldImagery(),
    animation: false,
    timeline: false,
    sceneModePicker: true,
    baseLayerPicker: true,
    geocoder: false,
    homeButton: true,
    navigationHelpButton: true
});

// Load 3D buildings
async function loadBuildings() {
    try {
        const buildings = await Cesium.createOsmBuildingsAsync();
        viewer.scene.primitives.add(buildings);
        console.log("3D buildings loaded.");
    } catch (error) {
        console.error("Building loading error:", error);
    }
}

loadBuildings();

// Airport marker
viewer.entities.add({
    name: "Murtala Muhammed International Airport",
    position: Cesium.Cartesian3.fromDegrees(longitude, latitude, 100),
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

// Camera position
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, 3000),
    orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-35),
        roll: 0
    },
    duration: 5
});

console.log("LAGOS SIMULATOR READY!");

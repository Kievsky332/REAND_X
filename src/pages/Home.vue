<template>
    <div class="search-settings">
        <h1 class="bg" id="bg">Выберите точку и радиус поиска</h1>

        <div ref="mapElement" class="search-map"></div>

        <p v-if="selectedPoint" class="selected-coordinates">
            Точка: {{ selectedPoint.latitude }}, {{ selectedPoint.longitude }}
        </p>

        <label class="radius-control">
            Радиус: {{ radius }} км
            <input v-model="radius" type="range" min="1" max="100" step="1">
        </label>

        <router-link
            :to="{
                name: 'generate',
                query: selectedPoint
                    ? {
                        latitude: selectedPoint.latitude,
                        longitude: selectedPoint.longitude,
                        radius,
                    }
                    : {},
            }"
        >
            <button id="btn" type="button">Генерировать</button>
        </router-link>
    </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Map, Marker, setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';

setWorkerUrl(maplibreWorkerUrl);

const mapElement = ref(null);
const selectedPoint = ref({
    latitude: '55.755831',
    longitude: '37.617673',
});
const radius = ref(10);
let map;
let marker;

function createRadiusPolygon(longitude, latitude, radiusKm) {
    const points = [];
    const earthRadius = 6371;

    for (let index = 0; index <= 64; index += 1) {
        const angle = (index / 64) * Math.PI * 2;
        const latitudeOffset = (radiusKm / earthRadius) * Math.cos(angle);
        const longitudeOffset =
            ((radiusKm / earthRadius) * Math.sin(angle)) /
            Math.cos((latitude * Math.PI) / 180);

        points.push([
            longitude + (longitudeOffset * 180) / Math.PI,
            latitude + (latitudeOffset * 180) / Math.PI,
        ]);
    }

    points.push(points[0]);

    return {
        type: 'Feature',
        geometry: {
            type: 'Polygon',
            coordinates: [points],
        },
    };
}

function updateRadius() {
    if (!map || !selectedPoint.value) {
        return;
    }

    if (!map.getSource('search-radius')) {
        return;
    }

    const latitude = Number(selectedPoint.value.latitude);
    const longitude = Number(selectedPoint.value.longitude);
    const polygon = createRadiusPolygon(longitude, latitude, Number(radius.value));

    map.getSource('search-radius').setData(polygon);

}

watch(radius, updateRadius);

onMounted(() => {
    map = new Map({
        container: mapElement.value,
        style: {
            version: 8,
            sources: {
                osm: {
                    type: 'raster',
                    tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
                    tileSize: 256,
                    attribution: '&copy; OpenStreetMap',
                },
            },
            layers: [
                {
                    id: 'osm',
                    type: 'raster',
                    source: 'osm',
                },
            ],
        },
        center: [37.617673, 55.755831],
        zoom: 10,
    });

    map.on('load', () => {
        map.addSource('search-radius', {
            type: 'geojson',
            data: {
                type: 'Feature',
                geometry: {
                    type: 'Polygon',
                    coordinates: [[]],
                },
            },
        });

        map.addLayer({
            id: 'search-radius-fill',
            type: 'fill',
            source: 'search-radius',
            paint: {
                'fill-color': '#d739ff',
                'fill-opacity': 0.2,
            },
        });
        map.addLayer({
            id: 'search-radius-border',
            type: 'line',
            source: 'search-radius',
            paint: {
                'line-color': '#d739ff',
                'line-width': 2,
            },
        });

        marker = new Marker({ color: '#d739ff' })
            .setLngLat([37.617673, 55.755831])
            .addTo(map);

        updateRadius();
        map.once('idle', updateRadius);
        map.resize();
    });

    map.on('click', (event) => {
        selectedPoint.value = {
            latitude: event.lngLat.lat.toFixed(6),
            longitude: event.lngLat.lng.toFixed(6),
        };

        if (marker) {
            marker.remove();
        }

        marker = new Marker({ color: '#d739ff' })
            .setLngLat(event.lngLat)
            .addTo(map);

        updateRadius();
    });
});

onBeforeUnmount(() => {
    if (marker) {
        marker.remove();
    }
    if (map) {
        map.remove();
    }
});
</script>
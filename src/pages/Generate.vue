<template>
    <div v-if="isLoading" class="page-loading">
        <h1>Генерация{{ loadingDots }}</h1>
    </div>

    <div v-else id="some_flex">
        <div id="maps">
            <iframe :src="mapUrl" allowfullscreen="false" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
            <h1 id="coordinates" class="bg">{{ coordinates }}</h1>
        </div>
        <div id="hr"></div>
        <div id="btns">
            <button class="btn" @click="copyCoordinates">
                {{ isCopied ? 'Скопировано' : 'Копировать' }}
            </button><br>
            <button class="btn" id="btn-small" @click="startGeneration">Сгенерировать</button>
        </div>
    </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const isLoading = ref(true);
const loadingDots = ref('.');
let dotsTimer;
let pageTimer;
let copyTimer;
const isCopied = ref(false);
const centerLatitude = Number(route.query.latitude) || 55.755831;
const centerLongitude = Number(route.query.longitude) || 37.617673;
const radiusInKm = Math.max(1, Number(route.query.radius) || 10);
const coordinates = ref(`${centerLatitude}, ${centerLongitude}`);

const mapUrl = computed(() => {
    const [latitude, longitude] = coordinates.value.split(',').map(Number);
    return `https://www.google.com/maps?q=${latitude},${longitude}&z=12&output=embed`;
});

function generateCoordinates() {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.sqrt(Math.random()) * radiusInKm;

    const latitudeOffset = (distance / 111.32) * Math.cos(angle);
    const longitudeOffset =
        (distance / (111.32 * Math.cos(centerLatitude * Math.PI / 180))) *
        Math.sin(angle);

    const latitude = centerLatitude + latitudeOffset;
    const longitude =
        ((centerLongitude + longitudeOffset + 180) % 360 + 360) % 360 - 180;

    coordinates.value = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
}

async function copyCoordinates() {
    const coordinatesDiv = document.getElementById('coordinates');
    await navigator.clipboard.writeText(coordinatesDiv.textContent);
    isCopied.value = true;
    clearTimeout(copyTimer);

    copyTimer = setTimeout(() => {
        isCopied.value = false;
    }, 2000);
}

function startGeneration() {
    isLoading.value = true;
    loadingDots.value = '.';
    clearInterval(dotsTimer);
    clearTimeout(pageTimer);
    generateCoordinates();

    dotsTimer = setInterval(() => {
        loadingDots.value = loadingDots.value.length === 3 ? '.' : `${loadingDots.value}.`;
    }, 500);

    pageTimer = setTimeout(() => {
        isLoading.value = false;
    }, 3000);
}

onMounted(() => {
    startGeneration();
});

onBeforeUnmount(() => {
    clearInterval(dotsTimer);
    clearTimeout(pageTimer);
    clearTimeout(copyTimer);
});
</script>
import { scenes, scenesPool } from './scenes.js';
import { sceneImage } from './images.js';
let currentSceneId = 'devil';

function showScene(sceneId) {
  const scene = scenes[sceneId];
  currentSceneId = sceneId;
  if (!scene) {
    console.error('Сцену не знайдено:', sceneId);
    return;
  }
  showDescription(sceneId);
  showResource(sceneId);
  const imgElement = document.getElementById('sceneImage');

  if (scene.image) {
    imgElement.src = sceneImage[sceneId] || '';
    imgElement.alt = scene.title || 'Scene Image';
  } else {
    console.error(`Image for scene "${sceneId}" not found.`);
  }
}

function startGame() {
  showScene(currentSceneId);
}

let coinsCounter = 3;

function showResource(sceneId) {
  const scene = scenes[sceneId];
  const sceneEfecte = scene.choices.yes.effects.coins;
  const coinsElem = document.getElementById('coins');
  const currentNumber = coinsCounter + sceneEfecte;
  coinsCounter = currentNumber;
  if (!scene.choices.yes.effects.coins) {
    console.error('немає ефекту:', sceneId);
    return;
  }
  console.log(`for scene "${sceneId}":`, scene.choices.yes.effects);
  if (scene && scene.choices.yes.effects.coins) {
    coinsElem.textContent = currentNumber;
  }
}

let lastRandomSceneId = null;
function getRandomSceneId() {
  let availableScenes = scenesPool.filter(
    sceneId => sceneId !== lastRandomSceneId
  );

  if (availableScenes.length === 0) {
    availableScenes = [...scenesPool];
  }

  const randomIndex = Math.floor(Math.random() * availableScenes.length);

  lastRandomSceneId = availableScenes[randomIndex];

  return lastRandomSceneId;
}

function showDescription(sceneId) {
  const scene = scenes[sceneId];
  if (!scene.description) {
    console.error('текст не знайдено:', sceneId);
    return;
  }
  console.log(`Description for scene "${sceneId}":`, scene.description);
  if (scene && scene.description) {
    const descriptionElement = document.getElementById('sceneDescription');
    descriptionElement.textContent = scene.description;
  }
}

function chooseyes() {
  const currentScene = scenes[currentSceneId];
  if (currentScene?.choices?.yes) {
    const nextSceneId = currentScene.choices.yes.next;
    if (nextSceneId === 'random') {
      showScene(getRandomSceneId());
    } else if (nextSceneId) {
      showScene(nextSceneId);
    }
  } else {
    console.error(`No 'yes' choice available for scene "${currentSceneId}".`);
  }
}

function chooseno() {
  const currentScene = scenes[currentSceneId];

  if (currentScene?.choices?.no) {
    const nextSceneId = currentScene.choices.no.next;

    if (nextSceneId === 'random') {
      showScene(getRandomSceneId());
    } else if (nextSceneId) {
      showScene(nextSceneId);
    }
  } else {
    console.error(`No 'no' choice available for scene "${currentSceneId}".`);
  }
}

export { startGame, chooseyes, chooseno, showScene };

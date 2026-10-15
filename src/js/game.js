import { scenes, scenesPool } from './scenes.js';
import { sceneImage } from './images.js';
let currentSceneId = 'devil';

function startGame() {
  showScene(currentSceneId);
}

function showScene(sceneId) {
  const scene = scenes[sceneId];

  if (!scene) {
    console.error('Сцену не знайдено:', sceneId);
    return;
  }

  currentSceneId = sceneId;

  const imgElement = document.getElementById('sceneImage');

  if (scene.image) {
    imgElement.src = sceneImage[sceneId] || '';
    imgElement.alt = scene.title || 'Scene Image';
    console.log('це текст сцени:', imgElement.alt);
  } else {
    console.error(`Image for scene "${sceneId}" not found.`);
  }
}

function chooseyes() {
  const currentScene = scenes[currentSceneId];

  if (currentScene && currentScene.choices && currentScene.choices.yes) {
    const nextSceneId = currentScene.choices.yes.next;
    if (nextSceneId) {
      currentSceneId = nextSceneId;
      showScene(currentSceneId);
    } else {
      console.log("No next scene defined for 'yes' choice.");
    }
  } else {
    console.error(`No 'yes' choice available for scene "${currentSceneId}".`);
  }
}

function chooseno() {
  const currentScene = scenes[currentSceneId];
  if (currentScene && currentScene.choices && currentScene.choices.no) {
    const nextSceneId = currentScene.choices.no.next;
    if (nextSceneId) {
      currentSceneId = nextSceneId;
      showScene(currentSceneId);
    } else {
      console.log("No next scene defined for 'no' choice.");
    }
  } else {
    console.error(`No 'no' choice available for scene "${currentSceneId}".`);
  }
}

export { startGame, chooseyes, chooseno, showimg, changeImg };

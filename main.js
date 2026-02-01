import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// Loader with centered logo and progress bar   
function logo() {
    var logo = document.createElement('img');
    logo.src = "logo.png";
    logo.alt = "Logo";
    var logo-container = document.getElementIdBy("logo-container");
    logo-container.appendChild(logoimg)
    logo.style.position = 'fixed';
    logo.style.top = '50%';
    logo.style.left = '50%';
    logo.style.transform = 'translate(-50%, -50%)';
}

function progressbar() {
  const style = document.createElement('progressbarstyle');
  window.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const loaderOverlay = document.getElementById('loader-overlay');

    progressbarstyle.innerHTML = `
       #loader-overlay {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: #ffffff; z-index: 9999;
        display: flex; justify-content: center; align-items: center;
        flex-direction: column;
       }
      .progress-container {
          width: 50%; height: 20px;
          background-color: #e0e0e0; border-radius: 10px;
          overflow: hidden;
      }
      #progress-bar {
          width: 0%; height: 100%;
          background-color: #4caf50;
          transition: width 0.2s ease-out; /* Smooth movement */
          position: absolute;
          top: 50%; /* Moves top edge to the middle */
          left: 50%;
          transform: translate(-50%, calc(-50% + 45px))
      }
      #progress-text {
          margin-top: 10px; font-family: sans-serif;
      }

    `}
                          
    document.head.appendChild(progressbarstyle);

    // Get all resource-intensive elements (images, scripts, styles)
    const assets = document.querySelectorAll('img, script, link[rel="stylesheet"]');
    let totalAssets = assets.length;
    let loadedAssets = 0;

    if (totalAssets === 0) {
        completeLoader();
        return;
    }

    function assetLoaded() {
        loadedAssets++;
        let percent = Math.floor((loadedAssets / totalAssets) * 100);
        progressBar.style.width = percent + '%';
        progressText.innerText = percent + '%';

        if (loadedAssets === totalAssets) {
            completeLoader();
        }
    }

    function completeLoader() {
        // Smoothly fade out the loader
        loaderOverlay.style.transition = 'opacity 0.5s';
        loaderOverlay.style.opacity = '0';
        setTimeout(() => loaderOverlay.style.display = 'none', 500);
    }

    // Attach listeners to assets
    assets.forEach(asset => {
        // Check if already cached/loaded
        if (asset.complete || asset.readyState === 4) {
            assetLoaded();
        } else {
            asset.addEventListener('load', assetLoaded);
            asset.addEventListener('error', assetLoaded); // Count errors too
        }
    }
}

function start() {
    logo();
    progressbar();
}

start();
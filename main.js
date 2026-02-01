import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* ============================
   LOGO
============================ */

function logo() {
    const logo = document.createElement('img');
    logo.src = "logo.png";
    logo.alt = "Logo";

    // FIX: invalid variable name "logo-container"
    const logoContainer = document.getElementById("logo-container");

    if (!logoContainer) {
        console.error("Missing #logo-container in HTML");
        return;
    }

    logoContainer.appendChild(logo);

    logo.style.position = 'fixed';
    logo.style.top = '50%';
    logo.style.left = '50%';
    logo.style.transform = 'translate(-50%, -50%)';
}

/* ============================
   PROGRESS BAR
============================ */

function progressbar() {
    const style = document.createElement('style'); // FIX: invalid tag name
    style.innerHTML = `
       #loader-overlay {
            position: fixed; 
            top: 0; left: 0; 
            width: 100%; height: 100%;
            background: #ffffff; 
            z-index: 9999;
            display: flex; 
            justify-content: center; 
            align-items: center;
            flex-direction: column;
       }

      .progress-container {
          width: 50%; 
          height: 20px;
          background-color: #e0e0e0; 
          border-radius: 10px;
          overflow: hidden;
          position: relative;
      }

      #progress-bar {
          width: 0%; 
          height: 100%;
          background-color: #4caf50;
          transition: width 0.2s ease-out;
      }

      #progress-text {
          margin-top: 10px; 
          font-family: sans-serif;
          text-align: center;
      }
    `;

    document.head.appendChild(style);

    window.addEventListener('DOMContentLoaded', () => {
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');
        const loaderOverlay = document.getElementById('loader-overlay');

        if (!progressBar || !progressText || !loaderOverlay) {
            console.error("Missing loader elements in HTML");
            return;
        }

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
            loaderOverlay.style.transition = 'opacity 0.5s';
            loaderOverlay.style.opacity = '0';
            setTimeout(() => loaderOverlay.style.display = 'none', 500);
        }

        assets.forEach(asset => {
            if (asset.complete || asset.readyState === 4) {
                assetLoaded();
            } else {
                asset.addEventListener('load', assetLoaded);
                asset.addEventListener('error', assetLoaded);
            }
        });
    });
}

/* ============================
   START LOADER
============================ */

function start() {
    logo();
    progressbar();
}

start();

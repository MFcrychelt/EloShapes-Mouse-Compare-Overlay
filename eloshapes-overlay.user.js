// ==UserScript==
// @name         EloShapes Mouse Compare Overlay
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  Mouse overlay with size comparison
// @description:ru Наложение вашей картинки мыши для сравнения формы с сайтом eloshapes.com
// @author       M.F.crychelt
// @match        https://www.eloshapes.com/mouse/compare*
// @grant        none
// @homepageURL  https://github.com/MFcrychelt/eloshapes-mouse-overlay
// @supportURL   https://github.com/MFcrychelt/eloshapes-mouse-overlay/issues
// @updateURL    https://github.com/MFcrychelt/eloshapes-mouse-overlay/raw/main/eloshapes-overlay.user.js
// @downloadURL  https://github.com/MFcrychelt/eloshapes-mouse-overlay/raw/main/eloshapes-overlay.user.js
// @license      MIT
// @icon         https://raw.githubusercontent.com/MFcrychelt/eloshapes-mouse-overlay/main/icon.png
// @icon64       https://raw.githubusercontent.com/MFcrychelt/eloshapes-mouse-overlay/main/icon64.png
// ==/UserScript==

(function() {
    'use strict';

    //Change your direct link to image here
    const customImageUrl = 'https://i.ibb.co/8LKhDbms/mice-kontur-tochka.png';
    const STORAGE_KEY = 'eloshapes_overlay_settings_v3';

    // Переводы
    const translations = {
        ru: {
            title: '🖱️ Сравнение мышей',
            hideOverlay: '👁️ Скрыть оверлей',
            showOverlay: '👁️ Показать оверлей',
            mouseSizes: '📐 Размеры мышей (мм)',
            baseMouse: '🎯 Мышь на сайте:',
            yourMouse: '🖱️ Твоя мышь:',
            topView: '🔝 Вид сверху',
            sideView: '➡️ Вид сбоку',
            topViewTip: 'Масштаб по длине и ширине',
            sideViewTip: 'Масштаб по длине и высоте',
            scaleX: '↔️ Масштаб X (длина):',
            scaleY: '↕️ Масштаб Y (шир/выс):',
            baseSize: '📏 Базовый размер:',
            horizOffset: '↔️ Гориз. сдвиг:',
            vertOffset: '↕️ Верт. сдвиг:',
            opacity: '👻 Прозрачность:',
            saturation: '🎨 Насыщенность:',
            contrast: '◐ Контрастность:',
            reset: '🔄 Сбросить всё',
            resetConfirm: 'Сбросить все настройки?',
            imageError: 'Ошибка загрузки фото!',
            length: 'Д',
            width: 'Ш',
            height: 'В'
        },
        en: {
            title: '🖱️ Mouse Comparison',
            hideOverlay: '👁️ Hide Overlay',
            showOverlay: '👁️ Show Overlay',
            mouseSizes: '📐 Mouse Sizes (mm)',
            baseMouse: '🎯 Site mouse:',
            yourMouse: '🖱️ Your mouse:',
            topView: '🔝 Top View',
            sideView: '➡️ Side View',
            topViewTip: 'Scale by length and width',
            sideViewTip: 'Scale by length and height',
            scaleX: '↔️ Scale X (length):',
            scaleY: '↕️ Scale Y (w/h):',
            baseSize: '📏 Base Size:',
            horizOffset: '↔️ Horiz. Offset:',
            vertOffset: '↕️ Vert. Offset:',
            opacity: '👻 Opacity:',
            saturation: '🎨 Saturation:',
            contrast: '◐ Contrast:',
            reset: '🔄 Reset All',
            resetConfirm: 'Reset all settings?',
            imageError: 'Image loading error!',
            length: 'L',
            width: 'W',
            height: 'H'
        }
    };

    // Defaults (LAMZU MAYA X vs SBM-712G-K)
    const defaultSettings = {
        language: 'ru',
        baseLength: 124,
        baseWidth: 65,
        baseHeight: 40,
        myLength: 110,
        myWidth: 57,
        myHeight: 37,
        overlayWidth: 680,
        scaleX: 100,
        scaleY: 100,
        opacity: 0.9,
        horizontalOffset: -85,
        verticalOffset: 50,
        saturation: 100,
        contrast: 100,
        visible: true
    };

    let settings = loadSettings();
    let overlay = null;
    let img = null;
    let controls = null;
    let created = false;

    let uiElements = {};

    function t(key) {
        return translations[settings.language][key] || key;
    }

    function loadSettings() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                return { ...defaultSettings, ...JSON.parse(saved) };
            }
        } catch (e) {
            console.warn('Settings load error:', e);
        }
        return { ...defaultSettings };
    }

    function saveSettings() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch (e) {
            console.warn('Settings save error:', e);
        }
    }

    function updateOverlay() {
        if (!overlay || !img) return;
        
        overlay.style.width = settings.overlayWidth + 'px';
        overlay.style.opacity = settings.opacity;
        overlay.style.transform = `
            translate(calc(-50% + ${settings.horizontalOffset}px), calc(-50% + ${settings.verticalOffset}px))
            scaleX(${settings.scaleX / 100})
            scaleY(${settings.scaleY / 100})
        `;
        img.style.filter = `saturate(${settings.saturation}%) contrast(${settings.contrast}%)`;
        
        saveSettings();
    }

    function updateLanguage() {
        if (!uiElements.title) return;

        uiElements.title.innerHTML = `<strong>${t('title')}</strong>`;
        uiElements.toggleBtn.textContent = settings.visible ? t('hideOverlay') : t('showOverlay');
        uiElements.sizesTitle.innerHTML = `<strong>${t('mouseSizes')}</strong>`;
        uiElements.baseMouseLabel.textContent = t('baseMouse');
        uiElements.yourMouseLabel.textContent = t('yourMouse');
        uiElements.topViewBtn.textContent = t('topView');
        uiElements.topViewBtn.title = t('topViewTip');
        uiElements.sideViewBtn.textContent = t('sideView');
        uiElements.sideViewBtn.title = t('sideViewTip');
        uiElements.scaleXLabel.textContent = t('scaleX');
        uiElements.scaleYLabel.textContent = t('scaleY');
        uiElements.baseSizeLabel.textContent = t('baseSize');
        uiElements.horizLabel.textContent = t('horizOffset');
        uiElements.vertLabel.textContent = t('vertOffset');
        uiElements.opacityLabel.textContent = t('opacity');
        uiElements.saturationLabel.textContent = t('saturation');
        uiElements.contrastLabel.textContent = t('contrast');
        uiElements.resetBtn.textContent = t('reset');

        uiElements.baseLengthLabel.textContent = t('length') + ':';
        uiElements.baseWidthLabel.textContent = t('width') + ':';
        uiElements.baseHeightLabel.textContent = t('height') + ':';
        uiElements.myLengthLabel.textContent = t('length') + ':';
        uiElements.myWidthLabel.textContent = t('width') + ':';
        uiElements.myHeightLabel.textContent = t('height') + ':';

        saveSettings();
    }

    function createLabel(textKey) {
        const label = document.createElement('div');
        label.textContent = t(textKey);
        label.style.marginTop = '10px';
        label.style.marginBottom = '4px';
        label.style.fontWeight = 'bold';
        label.style.fontSize = '12px';
        return label;
    }

    // Sliders
    function createSliderWithValue(min, max, step, value, unit, onChange) {
        const container = document.createElement('div');
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.gap = '8px';

        const slider = document.createElement('input');
        slider.type = 'range';
        slider.min = min;
        slider.max = max;
        slider.step = step;
        slider.value = value;
        slider.style.flex = '1';
        slider.style.cursor = 'pointer';

        const valueDisplay = document.createElement('span');
        valueDisplay.style.minWidth = '50px';
        valueDisplay.style.textAlign = 'right';
        valueDisplay.style.fontFamily = 'monospace';
        valueDisplay.style.fontSize = '12px';
        valueDisplay.style.color = '#ff9944';
        valueDisplay.textContent = value + unit;

        slider.addEventListener('input', (e) => {
            const newValue = parseFloat(e.target.value);
            valueDisplay.textContent = (Number.isInteger(newValue) ? newValue : newValue.toFixed(2)) + unit;
            onChange(newValue);
        });

        container.slider = slider;
        container.valueDisplay = valueDisplay;
        container.unit = unit;

        container.appendChild(slider);
        container.appendChild(valueDisplay);
        return container;
    }

    // Text fields
    function createNumberInput(value, onChange) {
        const input = document.createElement('input');
        input.type = 'number';
        input.value = value;
        input.style.cssText = `
            width: 50px; padding: 4px; border: 1px solid #555;
            border-radius: 4px; background: #222; color: white;
            font-size: 12px; text-align: center;
        `;
        input.addEventListener('change', () => {
            onChange(parseFloat(input.value) || 0);
        });
        return input;
    }

    // Language
    function createLanguageToggle() {
        const container = document.createElement('div');
        container.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 8px;
            margin-bottom: 10px;
        `;

        const ruLabel = document.createElement('span');
        ruLabel.textContent = 'RU';
        ruLabel.style.cssText = `font-size: 12px; font-weight: bold; color: ${settings.language === 'ru' ? '#fff' : '#666'};`;

        const toggleContainer = document.createElement('label');
        toggleContainer.style.cssText = `
            position: relative;
            display: inline-block;
            width: 44px;
            height: 24px;
            cursor: pointer;
        `;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = settings.language === 'en';
        checkbox.style.cssText = 'opacity: 0; width: 0; height: 0;';

        const slider = document.createElement('span');
        slider.style.cssText = `
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background-color: ${settings.language === 'en' ? '#00bcd4' : '#555'};
            border-radius: 24px;
            transition: 0.3s;
        `;

        const knob = document.createElement('span');
        knob.style.cssText = `
            position: absolute;
            content: '';
            height: 18px;
            width: 18px;
            left: ${settings.language === 'en' ? '23px' : '3px'};
            bottom: 3px;
            background-color: white;
            border-radius: 50%;
            transition: 0.3s;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        `;

        slider.appendChild(knob);
        toggleContainer.appendChild(checkbox);
        toggleContainer.appendChild(slider);

        const enLabel = document.createElement('span');
        enLabel.textContent = 'EN';
        enLabel.style.cssText = `font-size: 12px; font-weight: bold; color: ${settings.language === 'en' ? '#fff' : '#666'};`;

        checkbox.addEventListener('change', () => {
            settings.language = checkbox.checked ? 'en' : 'ru';
            
            slider.style.backgroundColor = checkbox.checked ? '#00bcd4' : '#555';
            knob.style.left = checkbox.checked ? '23px' : '3px';
            ruLabel.style.color = checkbox.checked ? '#666' : '#fff';
            enLabel.style.color = checkbox.checked ? '#fff' : '#666';
            
            updateLanguage();
        });

        container.appendChild(ruLabel);
        container.appendChild(toggleContainer);
        container.appendChild(enLabel);

        return container;
    }

    function createOverlay() {
        if (created) return;
        created = true;

        overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            z-index: 9999;
            pointer-events: none;
            transform-origin: center center;
        `;
        overlay.style.display = settings.visible ? 'block' : 'none';

        img = document.createElement('img');
        img.src = customImageUrl;
        img.style.cssText = `
            width: 100%;
            height: auto;
            object-fit: contain;
            background: transparent;
            border: 3px solid #ff6600;
            border-radius: 12px;
            box-shadow: 0 0 40px rgba(255,102,0,0.7);
        `;
        img.onerror = () => alert(t('imageError'));

        overlay.appendChild(img);
        document.body.appendChild(overlay);
        updateOverlay();

        // Controls
        controls = document.createElement('div');
        controls.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            z-index: 10000;
            background: rgba(0,0,0,0.95);
            color: white;
            padding: 12px;
            border-radius: 12px;
            font-family: Arial, sans-serif;
            pointer-events: auto;
            width: 290px;
            box-shadow: 0 0 20px black;
            max-height: 95vh;
            overflow-y: auto;
            font-size: 13px;
        `;

        controls.appendChild(createLanguageToggle());

        uiElements.title = document.createElement('div');
        uiElements.title.innerHTML = `<strong>${t('title')}</strong>`;
        uiElements.title.style.marginBottom = '8px';
        controls.appendChild(uiElements.title);

        // Show button
        uiElements.toggleBtn = document.createElement('button');
        uiElements.toggleBtn.textContent = settings.visible ? t('hideOverlay') : t('showOverlay');
        uiElements.toggleBtn.style.cssText = `
            display: block; width: 100%; margin-bottom: 8px; padding: 8px;
            background: #ff6600; border: none; color: white;
            font-size: 14px; cursor: pointer; border-radius: 6px;
        `;
        uiElements.toggleBtn.addEventListener('click', () => {
            settings.visible = !settings.visible;
            overlay.style.display = settings.visible ? 'block' : 'none';
            uiElements.toggleBtn.textContent = settings.visible ? t('hideOverlay') : t('showOverlay');
            saveSettings();
        });
        controls.appendChild(uiElements.toggleBtn);

        uiElements.sizesTitle = document.createElement('div');
        uiElements.sizesTitle.innerHTML = `<strong>${t('mouseSizes')}</strong>`;
        uiElements.sizesTitle.style.cssText = 'margin-top: 10px; margin-bottom: 5px; color: #4CAF50;';
        controls.appendChild(uiElements.sizesTitle);

        const baseMouseContainer = document.createElement('div');
        baseMouseContainer.style.cssText = 'margin: 8px 0; padding: 8px; background: #1a1a1a; border-radius: 6px;';
        
        uiElements.baseMouseLabel = document.createElement('div');
        uiElements.baseMouseLabel.textContent = t('baseMouse');
        uiElements.baseMouseLabel.style.cssText = 'font-size: 11px; color: #aaa; margin-bottom: 6px;';
        baseMouseContainer.appendChild(uiElements.baseMouseLabel);

        const baseRow = document.createElement('div');
        baseRow.style.cssText = 'display: flex; gap: 5px; align-items: center; font-size: 11px;';
        
        uiElements.baseLengthLabel = document.createElement('span');
        uiElements.baseLengthLabel.textContent = t('length') + ':';
        baseRow.appendChild(uiElements.baseLengthLabel);
        baseRow.appendChild(createNumberInput(settings.baseLength, (v) => { settings.baseLength = v; saveSettings(); }));
        
        uiElements.baseWidthLabel = document.createElement('span');
        uiElements.baseWidthLabel.textContent = t('width') + ':';
        baseRow.appendChild(uiElements.baseWidthLabel);
        baseRow.appendChild(createNumberInput(settings.baseWidth, (v) => { settings.baseWidth = v; saveSettings(); }));
        
        uiElements.baseHeightLabel = document.createElement('span');
        uiElements.baseHeightLabel.textContent = t('height') + ':';
        baseRow.appendChild(uiElements.baseHeightLabel);
        baseRow.appendChild(createNumberInput(settings.baseHeight, (v) => { settings.baseHeight = v; saveSettings(); }));

        baseMouseContainer.appendChild(baseRow);
        controls.appendChild(baseMouseContainer);


        const myMouseContainer = document.createElement('div');
        myMouseContainer.style.cssText = 'margin: 8px 0; padding: 8px; background: #1a1a1a; border-radius: 6px;';
        
        uiElements.yourMouseLabel = document.createElement('div');
        uiElements.yourMouseLabel.textContent = t('yourMouse');
        uiElements.yourMouseLabel.style.cssText = 'font-size: 11px; color: #aaa; margin-bottom: 6px;';
        myMouseContainer.appendChild(uiElements.yourMouseLabel);

        const myRow = document.createElement('div');
        myRow.style.cssText = 'display: flex; gap: 5px; align-items: center; font-size: 11px;';
        
        uiElements.myLengthLabel = document.createElement('span');
        uiElements.myLengthLabel.textContent = t('length') + ':';
        myRow.appendChild(uiElements.myLengthLabel);
        myRow.appendChild(createNumberInput(settings.myLength, (v) => { settings.myLength = v; saveSettings(); }));
        
        uiElements.myWidthLabel = document.createElement('span');
        uiElements.myWidthLabel.textContent = t('width') + ':';
        myRow.appendChild(uiElements.myWidthLabel);
        myRow.appendChild(createNumberInput(settings.myWidth, (v) => { settings.myWidth = v; saveSettings(); }));
        
        uiElements.myHeightLabel = document.createElement('span');
        uiElements.myHeightLabel.textContent = t('height') + ':';
        myRow.appendChild(uiElements.myHeightLabel);
        myRow.appendChild(createNumberInput(settings.myHeight, (v) => { settings.myHeight = v; saveSettings(); }));

        myMouseContainer.appendChild(myRow);
        controls.appendChild(myMouseContainer);


        const autoScaleRow = document.createElement('div');
        autoScaleRow.style.cssText = 'display: flex; gap: 5px; margin: 10px 0;';

        let scaleXSlider, scaleYSlider;

        uiElements.topViewBtn = document.createElement('button');
        uiElements.topViewBtn.textContent = t('topView');
        uiElements.topViewBtn.title = t('topViewTip');
        uiElements.topViewBtn.style.cssText = `
            flex: 1; padding: 8px; background: #2196F3; border: none;
            color: white; font-size: 12px; cursor: pointer; border-radius: 4px;
        `;
        uiElements.topViewBtn.addEventListener('click', () => {
            settings.scaleX = Math.round((settings.myLength / settings.baseLength) * 100);
            settings.scaleY = Math.round((settings.myWidth / settings.baseWidth) * 100);
            updateSliderDisplay(scaleXSlider, settings.scaleX);
            updateSliderDisplay(scaleYSlider, settings.scaleY);
            updateOverlay();
        });

        uiElements.sideViewBtn = document.createElement('button');
        uiElements.sideViewBtn.textContent = t('sideView');
        uiElements.sideViewBtn.title = t('sideViewTip');
        uiElements.sideViewBtn.style.cssText = `
            flex: 1; padding: 8px; background: #9C27B0; border: none;
            color: white; font-size: 12px; cursor: pointer; border-radius: 4px;
        `;
        uiElements.sideViewBtn.addEventListener('click', () => {
            settings.scaleX = Math.round((settings.myLength / settings.baseLength) * 100);
            settings.scaleY = Math.round((settings.myHeight / settings.baseHeight) * 100);
            updateSliderDisplay(scaleXSlider, settings.scaleX);
            updateSliderDisplay(scaleYSlider, settings.scaleY);
            updateOverlay();
        });

        autoScaleRow.appendChild(uiElements.topViewBtn);
        autoScaleRow.appendChild(uiElements.sideViewBtn);
        controls.appendChild(autoScaleRow);

        function updateSliderDisplay(sliderContainer, value) {
            if (sliderContainer && sliderContainer.slider) {
                sliderContainer.slider.value = value;
                sliderContainer.valueDisplay.textContent = value + sliderContainer.unit;
            }
        }


        const separator1 = document.createElement('hr');
        separator1.style.cssText = 'border: none; border-top: 1px solid #333; margin: 10px 0;';
        controls.appendChild(separator1);

        uiElements.scaleXLabel = createLabel('scaleX');
        controls.appendChild(uiElements.scaleXLabel);
        scaleXSlider = createSliderWithValue('50', '150', '1', settings.scaleX, '%', (val) => {
            settings.scaleX = val;
            updateOverlay();
        });
        controls.appendChild(scaleXSlider);

        uiElements.scaleYLabel = createLabel('scaleY');
        controls.appendChild(uiElements.scaleYLabel);
        scaleYSlider = createSliderWithValue('50', '150', '1', settings.scaleY, '%', (val) => {
            settings.scaleY = val;
            updateOverlay();
        });
        controls.appendChild(scaleYSlider);

        uiElements.baseSizeLabel = createLabel('baseSize');
        controls.appendChild(uiElements.baseSizeLabel);
        controls.appendChild(createSliderWithValue('200', '1000', '10', settings.overlayWidth, ' px', (val) => {
            settings.overlayWidth = val;
            updateOverlay();
        }));

        uiElements.horizLabel = createLabel('horizOffset');
        controls.appendChild(uiElements.horizLabel);
        controls.appendChild(createSliderWithValue('-500', '500', '5', settings.horizontalOffset, ' px', (val) => {
            settings.horizontalOffset = val;
            updateOverlay();
        }));

        uiElements.vertLabel = createLabel('vertOffset');
        controls.appendChild(uiElements.vertLabel);
        controls.appendChild(createSliderWithValue('-500', '500', '5', settings.verticalOffset, ' px', (val) => {
            settings.verticalOffset = val;
            updateOverlay();
        }));

        const separator2 = document.createElement('hr');
        separator2.style.cssText = 'border: none; border-top: 1px solid #333; margin: 10px 0;';
        controls.appendChild(separator2);

        uiElements.opacityLabel = createLabel('opacity');
        controls.appendChild(uiElements.opacityLabel);
        controls.appendChild(createSliderWithValue('0', '1', '0.05', settings.opacity, '', (val) => {
            settings.opacity = val;
            updateOverlay();
        }));

        uiElements.saturationLabel = createLabel('saturation');
        controls.appendChild(uiElements.saturationLabel);
        controls.appendChild(createSliderWithValue('0', '300', '5', settings.saturation, '%', (val) => {
            settings.saturation = val;
            updateOverlay();
        }));

        uiElements.contrastLabel = createLabel('contrast');
        controls.appendChild(uiElements.contrastLabel);
        controls.appendChild(createSliderWithValue('50', '200', '5', settings.contrast, '%', (val) => {
            settings.contrast = val;
            updateOverlay();
        }));

        uiElements.resetBtn = document.createElement('button');
        uiElements.resetBtn.textContent = t('reset');
        uiElements.resetBtn.style.cssText = `
            display: block; width: 100%; margin-top: 12px; padding: 8px;
            background: #444; border: 1px solid #666; color: white;
            font-size: 13px; cursor: pointer; border-radius: 6px;
        `;
        uiElements.resetBtn.addEventListener('click', () => {
            if (confirm(t('resetConfirm'))) {
                localStorage.removeItem(STORAGE_KEY);
                location.reload();
            }
        });
        controls.appendChild(uiElements.resetBtn);

        document.body.appendChild(controls);
    }

    window.addEventListener('load', () => {
        setTimeout(createOverlay, 2000);
    });
})();
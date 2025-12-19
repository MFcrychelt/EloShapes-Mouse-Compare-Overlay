# 🖱️ EloShapes Mouse Overlay

[![Version](https://img.shields.io/badge/version-1.0-blue.svg)](https://github.com/your-username/eloshapes-mouse-overlay)
![License](https://img.shields.io/badge/license-MIT-green.svg)
[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-Required-red.svg)](https://tampermonkey.net/)
[![Script](https://img.shields.io/badge/Install-Tampermonkey-brightgreen?style=for-the-badge&logo=tampermonkey)](../../raw/main/eloshapes-overlay.user.js)

[🇷🇺 Русский](#-русский) | [🇬🇧 English](#-english)

# 🇷🇺 Русский

## Описание

**EloShapes Mouse Overlay** — скрипт для Tampermonkey, который накладывает **ваше фото мыши** поверх силуэтов на [eloshapes.com/mouse/compare](https://www.eloshapes.com/mouse/compare).

## Функционал

| Функция | Описание |
|---------|----------|
| **Умный масштаб** | Автоматический расчет по введенным размерам |
| **Раздельный X/Y** | Независимая подгонка длины и ширины |
| **Позиционирование** | Точное смещение по осям |
| **Прозрачность** | 0-100% с плавной регулировкой |
| **Насыщенность** | 0-300% яркости |
| **Контраст** | 50-200% чёткости |
| **Автосохранение** | Настройки сохраняются в браузере |


## Пример

![Demo Screenshot](assets/demo.png)

*Сравнение мышей с SBM-712G-K*

## Установка

### 1. Установите Tampermonkey

| Браузер | Ссылка |
|---------|--------|
| [Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) | Chrome Web Store |
| [Firefox](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/) | Add-ons |
| [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) | Edge Add-ons |
| [Opera](https://addons.opera.com/en/extensions/details/tampermonkey-beta/) | Opera Add-ons |

### 2. Установите скрипт

**Быстро:**  
[![Install](https://img.shields.io/badge/Install-Tampermonkey-green?style=for-the-badge&logo=tampermonkey)](../../raw/main/eloshapes-overlay.user.js)

**Вручную:**
```bash
1. Tampermonkey → "Создать новый скрипт"
2. Скопировать содержимое eloshapes-overlay.user.js
3. Ctrl+S
```

## Использование

1. **Откройте** [eloshapes.com/mouse/compare](https://www.eloshapes.com/mouse/compare)
2. Выберите мышь для сравнения
3. **Укажите URL вашей мыши в скрипте** (строка 15):
```javascript
const customImageUrl = 'https://ваша-ссылка.png';
```

4. Настройте масштаб, позицию

## Настройка изображения



✅ Вид сверху, **только контур мыши**

✅ Прозрачный

✅ Размер 800x800+ пикселей

✅ PNG/JPG без сжатия


## Лицензия

Этот проект распространяется под лицензией MIT - смотрите файл [LICENSE](LICENSE) для деталей.

# 🖱️ EloShapes Mouse Overlay

![Version](https://img.shields.io/badge/version-1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
[![Tampermonkey](https://img.shields.io/badge/Install-Tampermonkey-brightgreen?style=for-the-badge&logo=tampermonkey)](https://tampermonkey.net/)

***

# 🇬🇧 English

## Description

**EloShapes Mouse Overlay** — Tampermonkey userscript that overlays **your mouse photo** on top of silhouettes at [eloshapes.com/mouse/compare](https://www.eloshapes.com/mouse/compare).

Quick shape comparison without guessing!

## Features

| Feature | Description |
|---------|-------------|
| **Smart Scale** | Automatic calculation from input sizes |
| **Separate X/Y** | Independent length and width fitting |
| **Positioning** | Precise axis offset |
| **Opacity** | 0-100% smooth adjustment |
| **Saturation** | 0-300% brightness |
| **Contrast** | 50-200% clarity |
| **Auto-save** | Settings saved in browser |

## Demo

![Demo Screenshot](assets/demo.png)

*Mouse comparison with SBM-712G-K*

## Installation

### 1. Install Tampermonkey

| Browser | Link |
|---------|------|
| [Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) | Chrome Web Store |
| [Firefox](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/) | Add-ons |
| [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) | Edge Add-ons |
| [Opera](https://addons.opera.com/en/extensions/details/tampermonkey-beta/) | Opera Add-ons |

### 2. Install Script

**Quick:**  
[![Install](https://img.shields.io/badge/Install-Tampermonkey-green?style=for-the-badge&logo=tampermonkey)](../../raw/main/eloshapes-overlay.user.js)

**Manual:**
```bash
1. Tampermonkey → "Create new script"
2. Copy eloshapes-overlay.user.js content
3. Ctrl+S
```

## Usage

1. **Open** [eloshapes.com/mouse/compare](https://www.eloshapes.com/mouse/compare)
2. Select mouse for comparison
3. **Set your mouse URL in script** (line 15):
```javascript
const customImageUrl = 'https://your-link.png';
```

4. Adjust scale, position

## Image Setup

✅ Top view, **mouse outline image only**

✅ **Transparent background**

✅ 800x800+ pixels size

✅ PNG/JPG without compression

## License

This project is licensed under the MIT License.

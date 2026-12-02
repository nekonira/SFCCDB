const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('=== ADDING LUKE SHAW【夢の劇場の魂】SSR CARD ===');

// 1. Image conversion to base64 JS
const imagePath = "C:\\Users\\nekon\\.gemini\\antigravity\\brain\\ca1cbd15-ad97-4181-8cd3-0acb982f4e00\\.user_uploaded\\media_1796185788030_c4966959.jpg";
const imageJsPath = path.join(__dirname, 'src', 'data', 'lukeShawTheatreSoulCardImage.js');

const bytes = fs.readFileSync(imagePath);
const base64 = bytes.toString('base64');
const dataUrl = `data:image/jpeg;base64,${base64}`;
const imageJsContent = `window.LUKE_SHAW_THEATRE_SOUL_CARD_IMAGE = ${JSON.stringify(dataUrl)};\n`;

fs.writeFileSync(imageJsPath, imageJsContent, 'utf-8');
console.log('1. lukeShawTheatreSoulCardImage.js created. Size:', fs.statSync(imageJsPath).size);

// 2. Add card object to specialCardsData.js (using exact historical SSR stage values)
const scPath = path.join(__dirname, 'src', 'data', 'specialCardsData.js');
let scCode = fs.readFileSync(scPath, 'utf-8');

if (!scCode.includes("id: 'card_luke_shaw_theatre_soul_ssr'")) {
  const endIdx = scCode.lastIndexOf('];');
  if (endIdx === -1) {
    console.error("Could not find ]; at end of specialCardsData.js!");
    process.exit(1);
  }

  const cardSnippet = `,
  {
    id: 'card_luke_shaw_theatre_soul_ssr',
    rank: 'SSR',
    cardType: '守備的FB',
    category: '守備的FB',
    name: 'ルーク・ショー【夢の劇場の魂】',
    getImageUrl: () => window.LUKE_SHAW_THEATRE_SOUL_CARD_IMAGE || '',
    skill: {
      type: 'アビリティ',
      name: 'ハードタックラー',
      rank: '銀',
      description: '発動条件：好調　/　タックル・コンタクトUP'
    },
    playstyleBonus: {
      style: '守備的FB',
      displayText: '守備的FB 40% UP',
      percent: 40,
      bonuses: [
        {
          style: '守備的FB',
          percent: 40
        }
      ]
    },
    stages: {
      '無凸': {
        'タックル': 38.9,
        'スタミナ': 25,
        '敏捷性': 22.4,
        '突破力': 7.9,
        'キック精度': 4.6,
        'マーク': 1.9,
        'ショートパス': 0.6,
        '走力': 0.6
      },
      '1凸': {
        'タックル': 43.9,
        'スタミナ': 28.2,
        '敏捷性': 25.3,
        '突破力': 8.9,
        'キック精度': 5.2,
        'マーク': 2.2,
        'ショートパス': 0.7,
        '走力': 0.7
      },
      '2凸': {
        'タックル': 48.9,
        'スタミナ': 31.5,
        '敏捷性': 28.2,
        '突破力': 9.9,
        'キック精度': 5.8,
        'マーク': 2.4,
        'ショートパス': 0.8,
        '走力': 0.8
      },
      '3凸': {
        'タックル': 53.9,
        'スタミナ': 34.7,
        '敏捷性': 31.1,
        '突破力': 10.9,
        'キック精度': 6.4,
        'マーク': 2.7,
        'ショートパス': 0.9,
        '走力': 0.9
      },
      '完凸': {
        'タックル': 59,
        'スタミナ': 38,
        '敏捷性': 34,
        '突破力': 12,
        'キック精度': 7,
        'マーク': 3,
        'ショートパス': 1,
        '走力': 1
      }
    }
  }
];\n`;

  scCode = scCode.substring(0, endIdx).trimEnd() + cardSnippet;
  fs.writeFileSync(scPath, scCode, 'utf-8');
  console.log('2. specialCardsData.js updated with card_luke_shaw_theatre_soul_ssr.');
} else {
  console.log('2. card_luke_shaw_theatre_soul_ssr already exists in specialCardsData.js.');
}

// 3. Update index.html
const indexPath = path.join(__dirname, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf-8');

if (!indexContent.includes('lukeShawTheatreSoulCardImage.js')) {
  indexContent = indexContent.replace(
    '<script src="./src/data/lukeshawImage.js"></script>',
    '<script src="./src/data/lukeshawImage.js"></script>\n  <script src="./src/data/lukeShawTheatreSoulCardImage.js"></script>'
  );
  const ts = Date.now().toString();
  indexContent = indexContent.replace(/specialCardsData\.js\?v=\d+/, `specialCardsData.js?v=${ts}`);
  fs.writeFileSync(indexPath, indexContent, 'utf-8');
  console.log('3. index.html updated with script tag and cache buster.');
}

// 4. Verification
const sandbox = { window: {} };
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(imageJsPath, 'utf-8'), sandbox);
vm.runInContext(fs.readFileSync(scPath, 'utf-8'), sandbox);

const card = sandbox.window.OFFICIAL_SPECIAL_CARDS.find(c => c.id === 'card_luke_shaw_theatre_soul_ssr');
console.log('4. Verification of card:', card ? `${card.name} (${card.rank}, skill: ${card.skill.name} [${card.skill.rank}])` : 'MISSING');
console.log('5. Total OFFICIAL_SPECIAL_CARDS:', sandbox.window.OFFICIAL_SPECIAL_CARDS.length);
console.log('6. Verification of image URL:', card && card.getImageUrl() ? 'LOADED (' + card.getImageUrl().length + ' chars)' : 'MISSING');

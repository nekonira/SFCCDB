const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('=== ADDING MANUEL NEUER【故郷の地で見せた威厳】SSR CARD ===');

// 1. Image conversion to base64 JS
const imagePath = "C:\\Users\\nekon\\.gemini\\antigravity\\brain\\ca1cbd15-ad97-4181-8cd3-0acb982f4e00\\.user_uploaded\\media_1796185290501_10b66534.jpg";
const imageJsPath = path.join(__dirname, 'src', 'data', 'neuerDignityCardImage.js');

const bytes = fs.readFileSync(imagePath);
const base64 = bytes.toString('base64');
const dataUrl = `data:image/jpeg;base64,${base64}`;
const imageJsContent = `window.NEUER_DIGNITY_CARD_IMAGE = ${JSON.stringify(dataUrl)};\n`;

fs.writeFileSync(imageJsPath, imageJsContent, 'utf-8');
console.log('1. neuerDignityCardImage.js created. Size:', fs.statSync(imageJsPath).size);

// 2. Calculate stages from 完凸 using verified SSR growth ratios
const maxStats = {
  'セービング': 54,
  'ショートパス': 26,
  'キープ力': 25,
  'ボールタッチ': 25,
  '反応速度': 24,
  '1対1': 18,
  'キック精度': 2,
  '走力': 1
};

const ratios = {
  '無凸': 0.659,
  '1凸': 0.7445,
  '2凸': 0.8295,
  '3凸': 0.9145
};

const calcStage = (ratio) => {
  const res = {};
  for (const [k, v] of Object.entries(maxStats)) {
    res[k] = Math.floor(v * ratio * 10) / 10;
  }
  return res;
};

const stages = {
  '無凸': calcStage(ratios['無凸']),
  '1凸': calcStage(ratios['1凸']),
  '2凸': calcStage(ratios['2凸']),
  '3凸': calcStage(ratios['3凸']),
  '完凸': maxStats
};

// 3. Add card object to specialCardsData.js
const scPath = path.join(__dirname, 'src', 'data', 'specialCardsData.js');
let scCode = fs.readFileSync(scPath, 'utf-8');

if (!scCode.includes("id: 'card_neuer_dignity_ssr'")) {
  const endIdx = scCode.lastIndexOf('];');
  if (endIdx === -1) {
    console.error("Could not find ]; at end of specialCardsData.js!");
    process.exit(1);
  }

  const cardObj = {
    id: 'card_neuer_dignity_ssr',
    rank: 'SSR',
    cardType: 'スイーパーGK',
    category: 'スイーパーGK',
    name: 'マヌエル・ノイアー【故郷の地で見せた威厳】',
    skill: {
      type: 'スキル',
      name: '鬼神の飛び出し',
      rank: '金',
      description: '発動エリア：後中　/　発動条件：GKの飛び出し時　/　1対1・反応速度・セービングUP'
    },
    playstyleBonus: {
      style: 'スイーパーGK',
      displayText: 'スイーパーGK 50% UP',
      percent: 50,
      bonuses: [
        {
          style: 'スイーパーGK',
          percent: 50
        }
      ]
    },
    stages
  };

  const formatStage = (obj) => {
    const lines = Object.entries(obj).map(([k, v]) => `        '${k}': ${v}`);
    return `{\n${lines.join(',\n')}\n      }`;
  };

  const cardSnippet = `,
  {
    id: '${cardObj.id}',
    rank: '${cardObj.rank}',
    cardType: '${cardObj.cardType}',
    category: '${cardObj.category}',
    name: '${cardObj.name}',
    getImageUrl: () => window.NEUER_DIGNITY_CARD_IMAGE || '',
    skill: {
      type: '${cardObj.skill.type}',
      name: '${cardObj.skill.name}',
      rank: '${cardObj.skill.rank}',
      description: '${cardObj.skill.description}'
    },
    playstyleBonus: {
      style: '${cardObj.playstyleBonus.style}',
      displayText: '${cardObj.playstyleBonus.displayText}',
      percent: ${cardObj.playstyleBonus.percent},
      bonuses: [
        {
          style: '${cardObj.playstyleBonus.bonuses[0].style}',
          percent: ${cardObj.playstyleBonus.bonuses[0].percent}
        }
      ]
    },
    stages: {
      '無凸': ${formatStage(stages['無凸'])},
      '1凸': ${formatStage(stages['1凸'])},
      '2凸': ${formatStage(stages['2凸'])},
      '3凸': ${formatStage(stages['3凸'])},
      '完凸': ${formatStage(stages['完凸'])}
    }
  }
];\n`;

  scCode = scCode.substring(0, endIdx).trimEnd() + cardSnippet;
  fs.writeFileSync(scPath, scCode, 'utf-8');
  console.log('2. specialCardsData.js updated with card_neuer_dignity_ssr.');
} else {
  console.log('2. card_neuer_dignity_ssr already exists in specialCardsData.js.');
}

// 4. Update index.html
const indexPath = path.join(__dirname, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf-8');

if (!indexContent.includes('neuerDignityCardImage.js')) {
  indexContent = indexContent.replace(
    '<script src="./src/data/nelsonSemedo2026Image.js"></script>',
    '<script src="./src/data/nelsonSemedo2026Image.js"></script>\n  <script src="./src/data/neuerDignityCardImage.js"></script>'
  );
  const ts = Date.now().toString();
  indexContent = indexContent.replace(/specialCardsData\.js\?v=\d+/, `specialCardsData.js?v=${ts}`);
  fs.writeFileSync(indexPath, indexContent, 'utf-8');
  console.log('3. index.html updated with script tag and cache buster.');
}

// 5. Verification
const sandbox = { window: {} };
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(imageJsPath, 'utf-8'), sandbox);
vm.runInContext(fs.readFileSync(scPath, 'utf-8'), sandbox);

const card = sandbox.window.OFFICIAL_SPECIAL_CARDS.find(c => c.id === 'card_neuer_dignity_ssr');
console.log('4. Verification of card:', card ? `${card.name} (${card.rank}, skill: ${card.skill.name} [${card.skill.rank}])` : 'MISSING');
console.log('5. Calculated stages:', JSON.stringify(card.stages));
console.log('6. Total OFFICIAL_SPECIAL_CARDS:', sandbox.window.OFFICIAL_SPECIAL_CARDS.length);
console.log('7. Verification of image URL:', card && card.getImageUrl() ? 'LOADED (' + card.getImageUrl().length + ' chars)' : 'MISSING');

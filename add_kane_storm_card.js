const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('=== ADDING HARRY KANE【ミュンヘンに吹く嵐】SSR CARD ===');

// 1. Image conversion to base64 JS
const imagePath = "C:\\Users\\nekon\\.gemini\\antigravity\\brain\\ca1cbd15-ad97-4181-8cd3-0acb982f4e00\\.user_uploaded\\media_1796184725578_f2be8e26.jpg";
const imageJsPath = path.join(__dirname, 'src', 'data', 'kaneStormCardImage.js');

const bytes = fs.readFileSync(imagePath);
const base64 = bytes.toString('base64');
const dataUrl = `data:image/jpeg;base64,${base64}`;
const imageJsContent = `window.KANE_STORM_CARD_IMAGE = ${JSON.stringify(dataUrl)};\n`;

fs.writeFileSync(imageJsPath, imageJsContent, 'utf-8');
console.log('1. kaneStormCardImage.js created. Size:', fs.statSync(imageJsPath).size);

// 2. Add card object to specialCardsData.js
const scPath = path.join(__dirname, 'src', 'data', 'specialCardsData.js');
let scCode = fs.readFileSync(scPath, 'utf-8');

if (!scCode.includes("id: 'card_kane_storm_ssr'")) {
  const endIdx = scCode.lastIndexOf('];');
  if (endIdx === -1) {
    console.error("Could not find ]; at end of specialCardsData.js!");
    process.exit(1);
  }

  const cardSnippet = `,
  {
    id: 'card_kane_storm_ssr',
    rank: 'SSR',
    cardType: 'ポストプレーヤー',
    category: 'ポストプレーヤー',
    name: 'ハリー・ケイン【ミュンヘンに吹く嵐】',
    getImageUrl: () => window.KANE_STORM_CARD_IMAGE || '',
    skill: {
      type: 'アビリティ',
      name: '爆撃機',
      rank: '虹',
      description: '発動条件：好調　/　決定力・キック力・ジャンプUP'
    },
    playstyleBonus: {
      style: 'ポストプレーヤー',
      displayText: 'ポストプレーヤー 20% UP',
      percent: 20,
      bonuses: [
        {
          style: 'ポストプレーヤー',
          percent: 20
        }
      ]
    },
    stages: {
      '無凸': {
        'コンタクト': 39.5,
        'キック力': 23.7,
        '決定力': 18.4,
        'ジャンプ': 11.2,
        'スタミナ': 9.8,
        'ボールタッチ': 5.2,
        '敏捷性': 5.2,
        'キック精度': 1.9
      },
      '1凸': {
        'コンタクト': 44.6,
        'キック力': 26.8,
        '決定力': 20.8,
        'ジャンプ': 12.6,
        'スタミナ': 11.1,
        'ボールタッチ': 5.9,
        '敏捷性': 5.9,
        'キック精度': 2.2
      },
      '2凸': {
        'コンタクト': 49.7,
        'キック力': 29.8,
        '決定力': 23.2,
        'ジャンプ': 14.1,
        'スタミナ': 12.4,
        'ボールタッチ': 6.6,
        '敏捷性': 6.6,
        'キック精度': 2.4
      },
      '3凸': {
        'コンタクト': 54.8,
        'キック力': 32.9,
        '決定力': 25.6,
        'ジャンプ': 15.5,
        'スタミナ': 13.7,
        'ボールタッチ': 7.3,
        '敏捷性': 7.3,
        'キック精度': 2.7
      },
      '完凸': {
        'コンタクト': 60,
        'キック力': 36,
        '決定力': 28,
        'ジャンプ': 17,
        'スタミナ': 15,
        'ボールタッチ': 8,
        '敏捷性': 8,
        'キック精度': 3
      }
    }
  }
];\n`;

  scCode = scCode.substring(0, endIdx).trimEnd() + cardSnippet;
  fs.writeFileSync(scPath, scCode, 'utf-8');
  console.log('2. specialCardsData.js updated with card_kane_storm_ssr.');
} else {
  console.log('2. card_kane_storm_ssr already exists in specialCardsData.js.');
}

// 3. Update index.html
const indexPath = path.join(__dirname, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf-8');

if (!indexContent.includes('kaneStormCardImage.js')) {
  indexContent = indexContent.replace(
    '<script src="./src/data/kaneHurricaneCardImage.js"></script>',
    '<script src="./src/data/kaneHurricaneCardImage.js"></script>\n  <script src="./src/data/kaneStormCardImage.js"></script>'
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

const card = sandbox.window.OFFICIAL_SPECIAL_CARDS.find(c => c.id === 'card_kane_storm_ssr');
console.log('4. Verification of card:', card ? `${card.name} (${card.rank}, skill: ${card.skill.name} [${card.skill.rank}])` : 'MISSING');
console.log('5. Total OFFICIAL_SPECIAL_CARDS:', sandbox.window.OFFICIAL_SPECIAL_CARDS.length);
console.log('6. Verification of image URL:', card && card.getImageUrl() ? 'LOADED (' + card.getImageUrl().length + ' chars)' : 'MISSING');

const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('=== ADDING VICTOR LINDELOF【冷徹なる読みの名手】SSR CARD ===');

// 1. Image conversion to base64 JS
const imagePath = "C:\\Users\\nekon\\.gemini\\antigravity\\brain\\ca1cbd15-ad97-4181-8cd3-0acb982f4e00\\.user_uploaded\\media_1796186175910_e92a1463.jpg";
const imageJsPath = path.join(__dirname, 'src', 'data', 'victorLindelofColdReadCardImage.js');

const bytes = fs.readFileSync(imagePath);
const base64 = bytes.toString('base64');
const dataUrl = `data:image/jpeg;base64,${base64}`;
const imageJsContent = `window.VICTOR_LINDELOF_COLD_READ_CARD_IMAGE = ${JSON.stringify(dataUrl)};\n`;

fs.writeFileSync(imageJsPath, imageJsContent, 'utf-8');
console.log('1. victorLindelofColdReadCardImage.js created. Size:', fs.statSync(imageJsPath).size);

// 2. Add card object to specialCardsData.js (using exact historical SSR stage values)
const scPath = path.join(__dirname, 'src', 'data', 'specialCardsData.js');
let scCode = fs.readFileSync(scPath, 'utf-8');

if (!scCode.includes("id: 'card_victor_lindelof_cold_read_ssr'")) {
  const endIdx = scCode.lastIndexOf('];');
  if (endIdx === -1) {
    console.error("Could not find ]; at end of specialCardsData.js!");
    process.exit(1);
  }

  const cardSnippet = `,
  {
    id: 'card_victor_lindelof_cold_read_ssr',
    rank: 'SSR',
    cardType: '組立CB',
    category: '組立CB',
    name: 'ヴィクトル・リンデロフ【冷徹なる読みの名手】',
    getImageUrl: () => window.VICTOR_LINDELOF_COLD_READ_CARD_IMAGE || '',
    skill: {
      type: 'アビリティ',
      name: '緻密な封空',
      rank: '金',
      description: '発動条件：絶好調　/　キック精度・マーク・ジャンプUP'
    },
    playstyleBonus: {
      style: '組立CB',
      displayText: '組立CB 30% UP',
      percent: 30,
      bonuses: [
        {
          style: '組立CB',
          percent: 30
        }
      ]
    },
    stages: {
      '無凸': {
        'マーク': 40.2,
        'ショートパス': 15.1,
        'ロングパス': 14.5,
        'タックル': 9.8,
        'ジャンプ': 7.9,
        'パスカット': 6.6,
        '走力': 5.9,
        '敏捷性': 5.2
      },
      '1凸': {
        'マーク': 45.4,
        'ショートパス': 17.1,
        'ロングパス': 16.3,
        'タックル': 11.1,
        'ジャンプ': 8.9,
        'パスカット': 7.4,
        '走力': 6.7,
        '敏捷性': 5.9
      },
      '2凸': {
        'マーク': 50.6,
        'ショートパス': 19,
        'ロングパス': 18.2,
        'タックル': 12.4,
        'ジャンプ': 9.9,
        'パスカット': 8.3,
        '走力': 7.4,
        '敏捷性': 6.6
      },
      '3凸': {
        'マーク': 55.8,
        'ショートパス': 21,
        'ロングパス': 20.1,
        'タックル': 13.7,
        'ジャンプ': 10.9,
        'パスカット': 9.1,
        '走力': 8.2,
        '敏捷性': 7.3
      },
      '完凸': {
        'マーク': 61,
        'ショートパス': 23,
        'ロングパス': 22,
        'タックル': 15,
        'ジャンプ': 12,
        'パスカット': 10,
        '走力': 9,
        '敏捷性': 8
      }
    }
  }
];\n`;

  scCode = scCode.substring(0, endIdx).trimEnd() + cardSnippet;
  fs.writeFileSync(scPath, scCode, 'utf-8');
  console.log('2. specialCardsData.js updated with card_victor_lindelof_cold_read_ssr.');
} else {
  console.log('2. card_victor_lindelof_cold_read_ssr already exists in specialCardsData.js.');
}

// 3. Update index.html
const indexPath = path.join(__dirname, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf-8');

if (!indexContent.includes('victorLindelofColdReadCardImage.js')) {
  indexContent = indexContent.replace(
    '<script src="./src/data/verbruggenBlueGullsGuardianGodCardImage.js"></script>',
    '<script src="./src/data/verbruggenBlueGullsGuardianGodCardImage.js"></script>\n  <script src="./src/data/victorLindelofColdReadCardImage.js"></script>'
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

const card = sandbox.window.OFFICIAL_SPECIAL_CARDS.find(c => c.id === 'card_victor_lindelof_cold_read_ssr');
console.log('4. Verification of card:', card ? `${card.name} (${card.rank}, skill: ${card.skill.name} [${card.skill.rank}])` : 'MISSING');
console.log('5. Total OFFICIAL_SPECIAL_CARDS:', sandbox.window.OFFICIAL_SPECIAL_CARDS.length);
console.log('6. Verification of image URL:', card && card.getImageUrl() ? 'LOADED (' + card.getImageUrl().length + ' chars)' : 'MISSING');

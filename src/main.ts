import { Game } from './game';
import { Item } from './types';

const game = new Game();

// DOM Elements
const topRealmEl = document.getElementById('top-realm')!;
const topStonesEl = document.getElementById('top-stones')!;
const topPillsEl = document.getElementById('top-pills')!;

const realmEl = document.getElementById('realm')!;
const cultivationEl = document.getElementById('cultivation')!;
const cultivationMaxEl = document.getElementById('cultivation-max')!;
const attackEl = document.getElementById('attack')!;
const defenseEl = document.getElementById('defense')!;
const hpEl = document.getElementById('hp')!;
const cultivationProgressEl = document.getElementById('cultivation-progress')!;
const cultivationLogEl = document.getElementById('cultivation-log')!;

const monsterNameEl = document.getElementById('monster-name')!;
const monsterHpEl = document.getElementById('monster-hp')!;
const monsterMaxHpEl = document.getElementById('monster-max-hp')!;
const monsterHpBarEl = document.getElementById('monster-hp-bar')!;
const battleLogEl = document.getElementById('battle-log')!;

const inventoryGridEl = document.getElementById('inventory-grid')!;

// Buttons
const btnCultivate = document.getElementById('btn-cultivate')!;
const btnUsePill = document.getElementById('btn-use-pill')!;
const btnBreakthrough = document.getElementById('btn-breakthrough')!;
const btnAttack = document.getElementById('btn-attack')!;
const btnFlee = document.getElementById('btn-flee')!;
const btnNextMonster = document.getElementById('btn-next-monster')!;

// Popups
const breakthroughOverlay = document.getElementById('breakthrough-overlay')!;
const breakthroughRealmEl = document.getElementById('breakthrough-realm')!;
const itemDetailPopup = document.getElementById('item-detail-popup')!;
const itemDetailIcon = document.getElementById('item-detail-icon')!;
const itemDetailName = document.getElementById('item-detail-name')!;
const itemDetailDesc = document.getElementById('item-detail-desc')!;
const btnUseItem = document.getElementById('btn-use-item')!;
const btnCloseItem = document.getElementById('btn-close-item')!;
const toastEl = document.getElementById('toast')!;

let selectedItem: Item | null = null;

// ============== 新的UI效果函数 ==============

// 初始化星空粒子效果
function initStars() {
  const starsContainer = document.getElementById('stars');
  if (!starsContainer) return;
  
  const starCount = 30;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${3 + Math.random() * 3}s`;
    starsContainer.appendChild(star);
  }
}

// 显示飘字提示
function showToast(message: string, type: 'success' | 'error' | 'info' = 'info') {
  toastEl.textContent = message;
  toastEl.className = 'toast';
  if (type !== 'info') {
    toastEl.classList.add(type);
  }
  toastEl.classList.add('show');
  
  setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2000);
}

// 创建突破特效粒子
function createBreakthroughParticles() {
  const particles = ['✨', '⭐', '🌟', '💫', '✦'];
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.textContent = particles[Math.floor(Math.random() * particles.length)];
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 50}%`;
      particle.style.fontSize = `${12 + Math.random() * 16}px`;
      document.body.appendChild(particle);
      
      setTimeout(() => particle.remove(), 1500);
    }, i * 80);
  }
}

// 添加带样式的日志
function addLogEntry(logEl: HTMLElement, message: string, className: string = '') {
  const entry = document.createElement('div');
  entry.className = 'log-entry' + (className ? ` ${className}` : '');
  entry.textContent = message;
  logEl.insertBefore(entry, logEl.firstChild);
  
  // 限制日志数量
  while (logEl.children.length > 50) {
    logEl.removeChild(logEl.lastChild!);
  }
}

// Navigation - 使用底部导航
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    btn.classList.add('active');
    const tabId = btn.getAttribute('data-tab')!;
    document.getElementById(tabId)!.classList.add('active');
  });
});

function updateUI() {
  // 顶部状态栏
  topRealmEl.textContent = game.player.realm;
  topStonesEl.textContent = game.player.spiritStones.toString();
  const pillCount = game.player.inventory
    .filter(i => i.type === 'pill')
    .reduce((sum, i) => sum + i.count, 0);
  topPillsEl.textContent = pillCount.toString();
  
  // 修炼页面
  realmEl.textContent = game.player.realm;
  cultivationEl.textContent = game.player.cultivation.toString();
  cultivationMaxEl.textContent = game.getCultivationRequired().toString();
  attackEl.textContent = game.player.attack.toString();
  defenseEl.textContent = game.player.defense.toString();
  hpEl.textContent = `${game.player.hp}/${game.player.maxHp}`;
  
  const progress = game.getCultivationProgress();
  cultivationProgressEl.style.width = `${progress}%`;
  cultivationProgressEl.textContent = `${Math.floor(progress)}%`;
  
  (btnBreakthrough as HTMLButtonElement).disabled = !game.canBreakthrough();
  
  // 战斗页面
  monsterNameEl.textContent = game.currentMonster.name;
  monsterHpEl.textContent = game.currentMonster.hp.toString();
  monsterMaxHpEl.textContent = game.currentMonster.maxHp.toString();
  monsterHpBarEl.style.width = `${game.getMonsterHpProgress()}%`;
  
  updateInventory();
}

function updateInventory() {
  inventoryGridEl.innerHTML = '';
  
  for (let i = 0; i < 25; i++) {
    const slot = document.createElement('div');
    slot.className = 'inventory-slot';
    
    if (i < game.player.inventory.length) {
      const item: Item = game.player.inventory[i];
      slot.innerHTML = `
        <span class="item-icon">${item.icon}</span>
        <span class="item-count">${item.count}</span>
      `;
      slot.title = item.name;
      
      // 根据品质添加不同的样式
      if (item.rarity === 'rare') {
        slot.classList.add('rare');
      } else if (item.rarity === 'epic') {
        slot.classList.add('epic');
      } else if (item.rarity === 'legendary') {
        slot.classList.add('legendary');
      }
      
      slot.addEventListener('click', () => showItemDetail(item));
    } else {
      slot.classList.add('empty');
    }
    
    inventoryGridEl.appendChild(slot);
  }
}

function showItemDetail(item: Item) {
  selectedItem = item;
  itemDetailIcon.textContent = item.icon;
  itemDetailName.textContent = item.name;
  
  let desc = item.description || '';
  if (item.effect?.cultivation) {
    desc += `\n修为+${item.effect.cultivation}`;
  }
  if (item.effect?.hp) {
    desc += `\n生命+${item.effect.hp}`;
  }
  desc += `\n数量：${item.count}`;
  
  itemDetailDesc.textContent = desc.trim();
  itemDetailPopup.classList.add('show');
}

function hideItemDetail() {
  selectedItem = null;
  itemDetailPopup.classList.remove('show');
}

function showBreakthroughEffect(newRealm: string) {
  breakthroughRealmEl.textContent = newRealm;
  breakthroughOverlay.classList.add('show');
  
  // 创建粒子特效
  createBreakthroughParticles();
  
  // 显示飘字
  showToast(`🎉 突破成功！境界提升至${newRealm}！`, 'success');
  
  setTimeout(() => {
    breakthroughOverlay.classList.remove('show');
  }, 2500);
}

function addCultivationLog(message: string) {
  // 根据消息内容添加不同的样式
  let className = '';
  if (message.includes('获得') || message.includes('恢复')) {
    className = 'gain';
  } else if (message.includes('突破') || message.includes('恭喜')) {
    className = 'levelup';
  }
  
  addLogEntry(cultivationLogEl, `[${new Date().toLocaleTimeString()}] ${message}`, className);
}

function addBattleLog(message: string) {
  let className = '';
  if (message.includes('获得') || message.includes('击败')) {
    className = 'gain';
  } else if (message.includes('伤害')) {
    className = 'damage';
  }
  
  addLogEntry(battleLogEl, `[${new Date().toLocaleTimeString()}] ${message}`, className);
}

function useItem(itemId: string) {
  const item: Item | undefined = game.player.inventory.find(i => i.id === itemId);
  if (!item) return;
  
  if (item.type === 'pill') {
    const result = game.usePill(itemId);
    addCultivationLog(result.message);
    if (item.effect?.cultivation) {
      addCultivationLog(`修为增加了 ${item.effect.cultivation} 点！`);
    }
    if (item.effect?.hp) {
      addCultivationLog(`生命恢复了 ${item.effect.hp} 点！`);
    }
  }
  
  hideItemDetail();
  updateUI();
}

// Event Listeners
btnCultivate.addEventListener('click', () => {
  const gain = game.cultivate();
  addCultivationLog(`打坐修炼，获得 ${gain} 点修为！`);
  updateUI();
});

btnUsePill.addEventListener('click', () => {
  const pill: Item | undefined = game.player.inventory.find(i => i.type === 'pill');
  if (pill) {
    useItem(pill.id);
  } else {
    addCultivationLog('没有丹药了！');
  }
});

btnBreakthrough.addEventListener('click', () => {
  if (!game.canBreakthrough()) return;
  
  const result = game.breakthrough();
  if (result.success && result.newRealm) {
    showBreakthroughEffect(result.newRealm);
    addCultivationLog(`🎉 恭喜突破到 ${result.newRealm}！`);
    addCultivationLog('攻击力、防御力、生命值大幅提升！');
  } else if (!result.success) {
    addCultivationLog('💥 突破失败，修为损失30%...');
  }
  updateUI();
});

btnAttack.addEventListener('click', () => {
  const result = game.attackMonster();
  addBattleLog(`你对${game.currentMonster.name}造成了 ${result.damage} 点伤害！`);
  
  if (result.defeated) {
    addBattleLog(`🎉 击败了${game.currentMonster.name}！`);
    addBattleLog(`获得 ${result.rewards!.spiritStones} 灵石，${result.rewards!.cultivation} 修为！`);
    if (result.rewards!.items) {
      result.rewards!.items.forEach(item => {
        addBattleLog(`获得物品：${item.icon} ${item.name} x${item.count}`);
      });
    }
  } else {
    addBattleLog(`${game.currentMonster.name}对你造成了 ${result.monsterDamage} 点伤害！`);
  }
  
  updateUI();
});

btnFlee.addEventListener('click', () => {
  const success = game.flee();
  if (success) {
    addBattleLog('成功逃跑了！');
    game.nextMonster();
    addBattleLog(`遇到了新的怪物：${game.currentMonster.name}`);
  } else {
    addBattleLog('逃跑失败！');
  }
  updateUI();
});

btnNextMonster.addEventListener('click', () => {
  game.nextMonster();
  addBattleLog(`遇到了新的怪物：${game.currentMonster.name}`);
  updateUI();
});

// Item popup
btnUseItem.addEventListener('click', () => {
  if (selectedItem) {
    useItem(selectedItem.id);
  }
});

btnCloseItem.addEventListener('click', hideItemDetail);
itemDetailPopup.addEventListener('click', (e) => {
  if (e.target === itemDetailPopup) {
    hideItemDetail();
  }
});

// Auto-cultivate simulation
let lastAutoSave = Date.now();
setInterval(() => {
  if (document.visibilityState === 'visible') {
    const gain = Math.floor(game.cultivate() / 5);
    if (gain > 0) {
      game.player.cultivation += gain;
    }
    
    if (Date.now() - lastAutoSave > 30000) {
      game.save();
      lastAutoSave = Date.now();
    }
    
    updateUI();
  }
}, 1000);

// Initialize
async function init() {
  // 初始化星空粒子效果
  initStars();
  
  const loaded = await game.load();
  if (loaded) {
    addCultivationLog('存档加载成功，继续你的修仙之旅！');
  } else {
    addCultivationLog('新的修仙者，欢迎来到修仙世界！');
  }
  
  addBattleLog(`遇到了 ${game.currentMonster.name}，准备战斗！`);
  updateUI();
}

init();

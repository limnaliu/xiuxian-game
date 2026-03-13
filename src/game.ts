import { Player, Monster, Realm, REALMS, MONSTERS, ITEMS, Item, QUESTS, SHOP_ITEMS } from './types';
import localForage from 'localforage';

const SAVE_KEY = 'xiuxian-save';

export class Game {
  player: Player;
  currentMonster: Monster;
  monsterIndex: number;
  monstersDefeated: number = 0;
  totalCultivation: number = 0;
  
  constructor() {
    this.player = this.createNewPlayer();
    this.monsterIndex = 0;
    this.currentMonster = { ...MONSTERS[0] };
  }
  
  createNewPlayer(): Player {
    return {
      name: '修仙者',
      realm: '练气期',
      cultivation: 0,
      cultivationToNext: 100,
      spiritStones: 100,
      xianyu: 0,
      attack: 10,
      defense: 5,
      maxHp: 100,
      hp: 100,
      inventory: [
        { ...ITEMS['spirit-pill'], count: 3 },
        { ...ITEMS['healing-pill'], count: 2 }
      ],
      quests: QUESTS.map(q => ({ questId: q.id, progress: 0, completed: false })),
      completedQuests: [],
      equipment: []
    };
  }
  
  async load(): Promise<boolean> {
    try {
      const saved = await localForage.getItem<Player>(SAVE_KEY);
      if (saved) {
        this.player = saved;
        // 兼容旧存档，初始化缺失字段
        if (!this.player.quests) {
          this.player.quests = QUESTS.map(q => ({ questId: q.id, progress: 0, completed: false }));
        }
        if (!this.player.completedQuests) this.player.completedQuests = [];
        if (!this.player.equipment) this.player.equipment = [];
        if (!this.player.xianyu) this.player.xianyu = 0;
        return true;
      }
    } catch (e) {
      console.error('Load failed:', e);
    }
    return false;
  }
  
  async save(): Promise<void> {
    try {
      await localForage.setItem(SAVE_KEY, this.player);
    } catch (e) {
      console.error('Save failed:', e);
    }
  }
  
  cultivate(): number {
    const realmIndex = REALMS.indexOf(this.player.realm);
    const baseGain = 5 + realmIndex * 3;
    const gain = baseGain + Math.floor(Math.random() * 5);
    this.player.cultivation += gain;
    this.totalCultivation += gain;
    this.updateQuestProgress('cultivate', gain);
    this.save();
    return gain;
  }
  
  canBreakthrough(): boolean {
    return this.player.cultivation >= this.player.cultivationToNext;
  }
  
  breakthrough(): { success: boolean; newRealm?: Realm } {
    if (!this.canBreakthrough()) return { success: false };
    
    const realmIndex = REALMS.indexOf(this.player.realm);
    if (realmIndex >= REALMS.length - 1) return { success: false };
    
    const successChance = 0.6 + realmIndex * 0.05;
    const success = Math.random() < successChance;
    
    if (success) {
      this.player.realm = REALMS[realmIndex + 1];
      this.player.cultivation = 0;
      this.player.cultivationToNext = Math.floor(this.player.cultivationToNext * 2.5);
      this.player.attack += 15;
      this.player.defense += 10;
      this.player.maxHp += 50;
      this.player.hp = this.player.maxHp;
      this.updateQuestProgress('reach_realm', 1, REALMS[realmIndex + 1]);
      this.save();
      return { success: true, newRealm: this.player.realm };
    } else {
      this.player.cultivation = Math.floor(this.player.cultivation * 0.7);
      this.save();
      return { success: false };
    }
  }
  
  usePill(itemId: string): { success: boolean; message: string } {
    const itemIndex = this.player.inventory.findIndex(i => i.id === itemId && i.type === 'pill' && i.count > 0);
    if (itemIndex === -1) return { success: false, message: '没有这种丹药！' };
    
    const item = this.player.inventory[itemIndex];
    if (item.effect) {
      if (item.effect.cultivation) this.player.cultivation += item.effect.cultivation;
      if (item.effect.hp) this.player.hp = Math.min(this.player.maxHp, this.player.hp + item.effect.hp);
      if (item.effect.attack) this.player.attack += item.effect.attack;
      if (item.effect.defense) this.player.defense += item.effect.defense;
    }
    item.count--;
    if (item.count <= 0) this.player.inventory.splice(itemIndex, 1);
    this.save();
    return { success: true, message: `服用了${item.name}！` };
  }
  
  addItem(item: Item): void {
    const existing = this.player.inventory.find(i => i.id === item.id);
    if (existing) existing.count += item.count;
    else this.player.inventory.push({ ...item });
    this.save();
  }
  
  attackMonster(): { damage: number; monsterDamage: number; defeated: boolean; rewards?: any } {
    const damage = Math.max(1, this.player.attack - this.currentMonster.defense + Math.floor(Math.random() * 10));
    this.currentMonster.hp -= damage;
    
    if (this.currentMonster.hp <= 0) {
      const rewards = { ...this.currentMonster.rewards };
      this.player.spiritStones += rewards.spiritStones;
      this.player.cultivation += rewards.cultivation;
      this.totalCultivation += rewards.cultivation;
      this.monstersDefeated++;
      if (rewards.items) rewards.items.forEach(item => this.addItem(item));
      this.updateQuestProgress('battle', 1);
      this.save();
      return { damage, monsterDamage: 0, defeated: true, rewards };
    }
    
    const monsterDamage = Math.max(1, this.currentMonster.attack - this.player.defense + Math.floor(Math.random() * 5));
    this.player.hp -= monsterDamage;
    if (this.player.hp <= 0) {
      this.player.hp = Math.floor(this.player.maxHp * 0.3);
      this.player.spiritStones = Math.floor(this.player.spiritStones * 0.8);
    }
    this.save();
    return { damage, monsterDamage, defeated: false };
  }
  
  flee(): boolean {
    return Math.random() < 0.7;
  }
  
  nextMonster(): void {
    this.monsterIndex = (this.monsterIndex + 1) % MONSTERS.length;
    this.currentMonster = { ...MONSTERS[this.monsterIndex] };
  }
  
  getCultivationProgress(): number {
    return Math.min(100, (this.player.cultivation / this.player.cultivationToNext) * 100);
  }
  
  getCultivationRequired(): number {
    return this.player.cultivationToNext;
  }
  
  getMonsterHpProgress(): number {
    return Math.max(0, (this.currentMonster.hp / this.currentMonster.maxHp) * 100);
  }
  
  updateQuestProgress(type: string, amount: number, target?: string): void {
    if (!this.player.quests) return;
    this.player.quests.forEach(quest => {
      const questDef = QUESTS.find(q => q.id === quest.questId);
      if (!questDef || quest.completed) return;
      if (questDef.requirement.type === type) {
        if (target && questDef.requirement.target && questDef.requirement.target !== target) return;
        quest.progress += amount;
        if (quest.progress >= questDef.requirement.count) {
          quest.completed = true;
          if (!this.player.completedQuests.includes(quest.questId)) {
            this.player.completedQuests.push(quest.questId);
          }
          if (questDef.rewards.spiritStones) this.player.spiritStones += questDef.rewards.spiritStones;
          if (questDef.rewards.xianyu) this.player.xianyu += questDef.rewards.xianyu;
          if (questDef.rewards.cultivation) this.player.cultivation += questDef.rewards.cultivation;
          if (questDef.rewards.items) questDef.rewards.items.forEach(item => this.addItem(item));
        }
      }
    });
  }
  
  buyItem(shopItemId: string): { success: boolean; message: string } {
    if (!this.player.xianyu) this.player.xianyu = 0;
    const shopItem = SHOP_ITEMS.find(item => item.id === shopItemId);
    if (!shopItem) return { success: false, message: '商品不存在！' };
    
    const priceType = shopItem.priceType;
    const playerMoney = priceType === 'spiritStones' ? this.player.spiritStones : this.player.xianyu;
    
    if (playerMoney < shopItem.price) {
      return { success: false, message: `灵石不足！需要${shopItem.price}${priceType === 'spiritStones' ? '灵石' : '仙玉'}` };
    }
    
    if (priceType === 'spiritStones') this.player.spiritStones -= shopItem.price;
    else this.player.xianyu -= shopItem.price;
    
    const newItem: Item = {
      id: shopItem.id.replace('shop_', ''),
      name: shopItem.name,
      icon: shopItem.icon,
      type: shopItem.type as any,
      count: shopItem.count,
      rarity: shopItem.rarity,
      description: shopItem.description,
      effect: shopItem.effect
    };
    this.addItem(newItem);
    this.save();
    return { success: true, message: `购买成功！花费${shopItem.price}${priceType === 'spiritStones' ? '灵石' : '仙玉'}` };
  }
}

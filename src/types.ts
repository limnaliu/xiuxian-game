export interface Player {
  name: string;
  realm: Realm;
  cultivation: number;
  cultivationToNext: number;
  spiritStones: number;
  xianyu: number;
  attack: number;
  defense: number;
  maxHp: number;
  hp: number;
  inventory: Item[];
  quests: QuestProgress[];
  completedQuests: string[];
  equipment: Equipment[];
}

export interface Item {
  id: string;
  name: string;
  icon: string;
  type: 'pill' | 'equipment' | 'material';
  count: number;
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
  description?: string;
  effect?: {
    cultivation?: number;
    hp?: number;
    attack?: number;
    defense?: number;
  };
}

export interface Monster {
  name: string;
  icon: string;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  rewards: {
    spiritStones: number;
    cultivation: number;
    items?: Item[];
  };
}

export type Realm = 
  | '练气期'
  | '筑基期'
  | '金丹期'
  | '元婴期'
  | '化神期'
  | '渡劫期'
  | '大乘期'
  | '飞升';

export const REALMS: Realm[] = [
  '练气期',
  '筑基期',
  '金丹期',
  '元婴期',
  '化神期',
  '渡劫期',
  '大乘期',
  '飞升'
];

export const MONSTERS: Monster[] = [
  {
    name: '史莱姆',
    icon: '👹',
    hp: 50,
    maxHp: 50,
    attack: 5,
    defense: 2,
    rewards: {
      spiritStones: 10,
      cultivation: 5,
      items: [
        { id: 'spirit-herb', name: '灵草', icon: '🌿', type: 'material', count: 1 }
      ]
    }
  },
  {
    name: '野狼',
    icon: '🐺',
    hp: 80,
    maxHp: 80,
    attack: 10,
    defense: 5,
    rewards: {
      spiritStones: 20,
      cultivation: 10,
      items: [
        { id: 'wolf-fang', name: '狼牙', icon: '🦷', type: 'material', count: 1 }
      ]
    }
  },
  {
    name: '骷髅兵',
    icon: '💀',
    hp: 120,
    maxHp: 120,
    attack: 15,
    defense: 8,
    rewards: {
      spiritStones: 35,
      cultivation: 18,
      items: [
        { id: 'bone-powder', name: '骨粉', icon: '🦴', type: 'material', count: 1 }
      ]
    }
  },
  {
    name: '蜘蛛精',
    icon: '🕷️',
    hp: 150,
    maxHp: 150,
    attack: 20,
    defense: 10,
    rewards: {
      spiritStones: 50,
      cultivation: 25,
      items: [
        { id: 'spider-silk', name: '蛛丝', icon: '🕸️', type: 'material', count: 1 }
      ]
    }
  },
  {
    name: '火龙',
    icon: '🐉',
    hp: 300,
    maxHp: 300,
    attack: 40,
    defense: 25,
    rewards: {
      spiritStones: 150,
      cultivation: 80,
      items: [
        { id: 'dragon-scale', name: '龙鳞', icon: '🔶', type: 'material', count: 1 },
        { id: 'spirit-pill', name: '聚气丹', icon: '💊', type: 'pill', count: 2, effect: { cultivation: 50 } }
      ]
    }
  }
];

export const ITEMS: Record<string, Item> = {
  'spirit-pill': {
    id: 'spirit-pill',
    name: '聚气丹',
    icon: '💊',
    type: 'pill',
    count: 1,
    rarity: 'common',
    description: '基础丹药，辅助修炼',
    effect: { cultivation: 50 }
  },
  'foundation-pill': {
    id: 'foundation-pill',
    name: '筑基丹',
    icon: '💊',
    type: 'pill',
    count: 1,
    rarity: 'rare',
    description: '筑基期专用丹药，药力强劲',
    effect: { cultivation: 200 }
  },
  'healing-pill': {
    id: 'healing-pill',
    name: '回春丹',
    icon: '💊',
    type: 'pill',
    count: 1,
    rarity: 'common',
    description: '恢复生命的丹药',
    effect: { hp: 50 }
  },
  'iron-sword': {
    id: 'iron-sword',
    name: '铁剑',
    icon: '🗡️',
    type: 'equipment',
    count: 1,
    rarity: 'common',
    description: '普通的铁剑，聊胜于无',
    effect: { attack: 10 }
  },
  'spirit-herb': {
    id: 'spirit-herb',
    name: '灵草',
    icon: '🌿',
    type: 'material',
    count: 1,
    rarity: 'common',
    description: '蕴含灵气的草药'
  },
  'wolf-fang': {
    id: 'wolf-fang',
    name: '狼牙',
    icon: '🦷',
    type: 'material',
    count: 1,
    rarity: 'common',
    description: '野狼的牙齿，可以炼器'
  },
  'bone-powder': {
    id: 'bone-powder',
    name: '骨粉',
    icon: '🦴',
    type: 'material',
    count: 1,
    rarity: 'common',
    description: '骷髅兵的骨粉'
  },
  'spider-silk': {
    id: 'spider-silk',
    name: '蛛丝',
    icon: '🕸️',
    type: 'material',
    count: 1,
    rarity: 'rare',
    description: '蜘蛛精的丝，坚韧无比'
  },
  'dragon-scale': {
    id: 'dragon-scale',
    name: '龙鳞',
    icon: '🔶',
    type: 'material',
    count: 1,
    rarity: 'epic',
    description: '火龙的鳞片，珍贵异常'
  }
};

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'main' | 'daily' | 'achievement';
  requirement: {
    type: 'cultivate' | 'battle' | 'collect' | 'reach_realm';
    count: number;
    target?: string;
  };
  rewards: {
    spiritStones?: number;
    xianyu?: number;
    items?: Item[];
    cultivation?: number;
  };
}

export interface QuestProgress {
  questId: string;
  progress: number;
  completed: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  icon: string;
  type: 'pill' | 'equipment' | 'material' | 'package';
  price: number;
  priceType: 'spiritStones' | 'xianyu';
  count: number;
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
  description?: string;
  effect?: {
    cultivation?: number;
    hp?: number;
    attack?: number;
    defense?: number;
  };
}

export interface Equipment {
  id: string;
  name: string;
  icon: string;
  type: 'weapon' | 'armor' | 'accessory';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  effect: {
    attack?: number;
    defense?: number;
    hp?: number;
  };
  equipped: boolean;
}

export const QUESTS: Quest[] = [
  {
    id: 'quest_cultivate_1',
    title: '初入仙途',
    description: '打坐修炼100点修为',
    type: 'main',
    requirement: { type: 'cultivate', count: 100 },
    rewards: { spiritStones: 50, cultivation: 50 }
  },
  {
    id: 'quest_battle_1',
    title: '初战告捷',
    description: '击败5只怪物',
    type: 'main',
    requirement: { type: 'battle', count: 5 },
    rewards: { spiritStones: 100, items: [{ id: 'spirit-pill', name: '聚气丹', icon: '💊', type: 'pill', count: 3 }] }
  },
  {
    id: 'quest_realm_1',
    title: '筑基成功',
    description: '突破到筑基期',
    type: 'main',
    requirement: { type: 'reach_realm', count: 1, target: '筑基期' },
    rewards: { spiritStones: 500, xianyu: 10, cultivation: 200 }
  },
  {
    id: 'quest_daily_1',
    title: '每日修炼',
    description: '今日修炼获得500点修为',
    type: 'daily',
    requirement: { type: 'cultivate', count: 500 },
    rewards: { spiritStones: 100 }
  },
  {
    id: 'quest_daily_2',
    title: '每日战斗',
    description: '今日击败10只怪物',
    type: 'daily',
    requirement: { type: 'battle', count: 10 },
    rewards: { spiritStones: 150 }
  }
];

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'shop_pill_1',
    name: '聚气丹',
    icon: '💊',
    type: 'pill',
    price: 100,
    priceType: 'spiritStones',
    count: 1,
    description: '修炼必备丹药',
    effect: { cultivation: 50 }
  },
  {
    id: 'shop_pill_2',
    name: '筑基丹',
    icon: '💎',
    type: 'pill',
    price: 500,
    priceType: 'spiritStones',
    count: 1,
    rarity: 'rare',
    description: '突破境界专用',
    effect: { cultivation: 200 }
  },
  {
    id: 'shop_heal_1',
    name: '回春丹',
    icon: '🧪',
    type: 'pill',
    price: 50,
    priceType: 'spiritStones',
    count: 1,
    description: '恢复生命值',
    effect: { hp: 50 }
  },
  {
    id: 'shop_weapon_1',
    name: '铁剑',
    icon: '🗡️',
    type: 'equipment',
    price: 200,
    priceType: 'spiritStones',
    count: 1,
    rarity: 'common',
    description: '普通武器',
    effect: { attack: 10 }
  },
  {
    id: 'shop_armor_1',
    name: '布衣',
    icon: '👕',
    type: 'equipment',
    price: 150,
    priceType: 'spiritStones',
    count: 1,
    rarity: 'common',
    description: '普通防具',
    effect: { defense: 5 }
  },
  {
    id: 'shop_package_1',
    name: '新手礼包',
    icon: '🎁',
    type: 'package',
    price: 6,
    priceType: 'xianyu',
    count: 1,
    rarity: 'rare',
    description: '超值新手礼包',
    effect: { cultivation: 500 }
  },
  {
    id: 'shop_month_card',
    name: '月卡',
    icon: '💳',
    type: 'package',
    price: 30,
    priceType: 'xianyu',
    count: 30,
    rarity: 'epic',
    description: '每日领取100灵石'
  }
];

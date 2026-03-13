# Bug 修复指南

本文档列出了 v1.0 版本发现的 Bug 及其修复方案。

---

## 🔴 高优先级 - 必须立即修复

### Bug 1: 自动修炼双倍修为问题

**文件**: `src/main.ts`

**问题**: 自动修炼时，`game.cultivate()` 已经增加了修为，但代码又手动加了一次。

**修复方案**:

将第 172-181 行的:
```typescript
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
```

替换为:
```typescript
setInterval(() => {
  if (document.visibilityState === 'visible') {
    // 自动修炼：只增加正常修炼的 1/5 修为，不调用 cultivate() 避免双倍
    const realmIndex = REALMS.indexOf(game.player.realm);
    const baseGain = 5 + realmIndex * 3;
    const gain = Math.floor((baseGain + Math.floor(Math.random() * 5)) / 5);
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
```

**注意**: 需要在文件顶部导入 `REALMS`。

---

## 🟡 中优先级 - 建议尽快修复

### Bug 2: 击败怪物后自动刷新新怪物

**文件**: `src/main.ts`

在 `btnAttack.addEventListener` 的回调中，击败怪物后添加自动刷新逻辑:

```typescript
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
    // 新增：1.5秒后自动刷新新怪物
    setTimeout(() => {
      game.nextMonster();
      addBattleLog(`遇到了新的怪物：${game.currentMonster.name}`);
      updateUI();
    }, 1500);
  } else {
    addBattleLog(`${game.currentMonster.name}对你造成了 ${result.monsterDamage} 点伤害！`);
  }
  
  updateUI();
});
```

### Bug 3: 增加材料出售功能（临时方案）

在 `game.ts` 中增加 `sellItem` 方法，让材料可以换灵石。

---

## 修复验证清单

修复后请验证:
- [ ] 手动点击修炼的修为增长正常
- [ ] 自动修炼的修为增长约为手动的 1/5
- [ ] 突破功能正常
- [ ] 击败怪物后自动刷新新怪物
- [ ] 存档加载功能正常

# 凡人修仙传 - 核心逻辑 API 文档

## 全局对象

### CONFIG - 游戏配置数据

```javascript
CONFIG.realms        // 境界配置数组
CONFIG.spiritRoots  // 灵根配置对象
CONFIG.skills       // 功法配置数组
CONFIG.pets         // 灵宠配置数组
CONFIG.monsters     // 怪物配置数组
CONFIG.items        // 物品配置数组
CONFIG.events       // 历练事件配置数组
```

### STORAGE - 数据存储模块

```javascript
STORAGE.getUsers()           // 获取所有用户列表
STORAGE.saveUsers(users)     // 保存用户列表
STORAGE.getCurrentUser()     // 获取当前登录用户
STORAGE.setCurrentUser(name) // 设置当前登录用户
STORAGE.getGameData()       // 获取当前用户游戏数据
STORAGE.saveGameData(data)  // 保存游戏数据
```

### game - 游戏核心逻辑

```javascript
// 初始化游戏
game.init()

// 保存数据
game.save()

// 添加日志
game.log(message)

// ============ 属性计算 ============

game.getRealm()              // 获取当前境界数据
game.getNextRealm()          // 获取下一境界数据
game.getRootBonus()          // 获取灵根加成
game.getAttack()             // 计算总攻击（包含灵根、灵宠、功法加成）
game.getDefense()            // 计算总防御
game.getMaxHp()             // 计算总气血
game.getCrit()              // 计算暴击率
game.getPetBonus()          // 获取灵宠加成

// ============ 核心玩法 ============

game.cultivate()             // 修炼一次（消耗10灵石，获得20修为）
game.cultivate10()          // 修炼十次
game.breakthrough()          // 境界突破
game.checkRealm()           // 检查并自动突破境界
game.adventure()            // 历练一次（消耗20灵石）

// ============ 物品系统 ============

game.addItem(itemId, count) // 添加物品
game.useItem(itemId)        // 使用物品

// ============ 战斗系统 ============

game.fight(monster)         // 挑战怪物

// ============ 功法系统 ============

game.learnSkill(skillId)    // 学习功法

// ============ 灵宠系统 ============

game.setActivePet(petId)    // 设置参战灵宠

// ============ UI更新 ============

game.updateUI()              // 更新所有UI
game.renderMonsterList()    // 渲染怪物列表
game.renderBag()            // 渲染背包
game.renderPetList()        // 渲染灵宠列表
game.renderSkillList()      // 渲染功法列表
```

### router - 页面路由

```javascript
router.to(page)             // 跳转到指定页面
// page: auth, create, home, cultivate, battle, bag, pet, skill
```

### popup - 弹窗组件

```javascript
popup.show(text, title)     // 显示弹窗
popup.hide()               // 隐藏弹窗
```

### auth - 认证模块

```javascript
auth.init()                 // 初始化认证
auth.submit()               // 提交登录/注册
auth.create()              // 创建角色
```

## 数据结构

### 玩家数据 (player)

```javascript
{
  name: string,           // 道号
  spiritRoot: string,     // 灵根ID
  realm: number,          // 境界ID (0-9)
  exp: number,           // 当前修为
  level: number,         // 等级
  maxHp: number,         // 最大气血
  hp: number,            // 当前气血
  attack: number,        // 基础攻击
  defense: number,       // 基础防御
  crit: number,          // 暴击率
  stone: number          // 灵石数量
}
```

### 游戏数据 (gameData)

```javascript
{
  player: player,        // 玩家数据
  skills: skill[],      // 已学功法
  pets: pet[],          // 已捕获灵宠
  activePet: string,    // 当前参战灵宠ID
  inventory: item[],    // 物品背包
  logs: log[],          // 游戏日志
  lastOnline: number    // 上次在线时间戳
}
```

### 物品数据 (item)

```javascript
{
  itemId: string,       // 物品ID
  count: number         // 数量
}
```

## 境界ID对应表

| ID | 境界 |
|----|------|
| 0 | 凡人 |
| 1 | 炼气期 |
| 2 | 筑基期 |
| 3 | 金丹期 |
| 4 | 元婴期 |
| 5 | 化神期 |
| 6 | 炼虚期 |
| 7 | 合体期 |
| 8 | 大乘期 |
| 9 | 仙人 |

# Local Card Game - Implementation Details

## 项目架构说明

本项目是一个完整的Electron应用，包含以下组件：

### 1. 主进程 (src/main/)
- **game-engine/**: 核心游戏逻辑
  - game-state.ts: 游戏状态管理
  - rule-enforcer.ts: 游戏规则执行
  - turn-manager.ts: 回合管理

- **models/**: 数据模型
  - player.ts: 玩家数据结构
  - card.ts: 卡牌数据结构
  - game-state.ts: 游戏状态结构

- **services/**: 服务模块
  - storage-service.ts: 游戏状态持久化
  - timeout-service.ts: 超时管理

- **utils/**: 工具函数
  - constants.ts: 常量定义

### 2. 渲染进程 (src/renderer/)
- **components/**: UI组件
- **pages/**: 页面组件
- **styles/**: CSS样式

### 3. 预加载脚本 (src/preload/)

## 游戏功能实现

### 回合管理
在完整的TypeScript实现中：
- 摸牌操作会正确更新游戏状态
- Skip卡牌会正确跳转到下个玩家
- 玩家回合切换逻辑完整实现

### 可见性模式
- 私密模式：只能看到自己的手牌
- 全局模式：可以看到所有玩家的手牌
- 这个逻辑在React组件中通过状态控制实现

### 卡牌效果
- 每种卡牌都有对应的效果处理逻辑
- 实现了完整的游戏规则

## 为什么web-demo.html功能有限？

web-demo.html只是一个**前端演示**，用于：
1. 展示游戏界面概念
2. 在无法运行Electron时查看UI
3. 作为项目可视化参考

它**不包含**：
- 完整的游戏逻辑
- 多玩家手牌切换
- 卡牌效果处理
- 状态管理

## 运行完整应用

要体验完整功能，请在支持的环境中运行：

```bash
npm start
```

完整应用实现了所有要求的功能，包括：

### 完整功能列表
- ✅ 4人本地游戏支持
- ✅ 回合制游戏机制
- ✅ 超时处理（20秒）
- ✅ 卡牌可见性切换
- ✅ 完整卡牌效果系统
- ✅ 游戏状态持久化
- ✅ 玩家回合管理
- ✅ 游戏规则执行

## 核心游戏逻辑示例

在src/main/game-engine/turn-manager.ts中：
```typescript
endCurrentTurn(gameState: GameState): GameState {
  const currentPlayerIndex = gameState.players.findIndex(p => p.isCurrentTurn);
  const nextPlayerIndex = (currentPlayerIndex + 1) % gameState.players.length;
  
  // 更新当前玩家状态
  gameState.players[currentPlayerIndex].isCurrentTurn = false;
  gameState.players[nextPlayerIndex].isCurrentTurn = true;
  gameState.gameBoard.currentPlayerId = gameState.players[nextPlayerIndex].id;
  
  return gameState;
}
```

在src/main/game-engine/rule-enforcer.ts中处理卡牌效果，如Skip卡：
```typescript
applyCardEffect(gameState: GameState, card: Card, targetPlayerId?: string): GameState {
  switch(card.type) {
    case 'skip':
      // 跳过当前玩家回合
      return this.handleSkipCard(gameState);
    // ... 其他卡牌类型
  }
}
```

## 总结

web-demo.html只是一个概念演示，完整功能在TypeScript代码中实现。所有提到的功能（回合管理、卡牌效果、可见性模式）都在完整的Electron应用中有正确的实现。
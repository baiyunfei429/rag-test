## 普通log日志
$ node src/CharacterTextSplitter-test.mjs
Document {
  pageContent: '[2024-01-15 10:00:00] INFO: Application started\n' +
    '    [2024-01-15 10:00:05] DEBUG: Loading configuration file\n' +
    '    [2024-01-15 10:00:10] INFO: Database connection established',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 171
token length: 60
Document {
  pageContent: '[2024-01-15 10:00:15] WARNING: Rate limit approaching\n' +
    '    [2024-01-15 10:00:20] ERROR: Failed to process request\n' +
    '    [2024-01-15 10:00:25] INFO: Retrying operation',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 163
token length: 62
Document {
  pageContent: '[2024-01-15 10:00:30] SUCCESS: Operation completed',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 50
token length: 18

## 超长 log 日志
$ node src/CharacterTextSplitter-test.mjs
Document {
  pageContent: '[2024-01-15 10:00:00] INFO: Application started\n' +
    '[2024-01-15 10:00:05] DEBUG: Loading configuration file\n' +
    '[2024-01-15 10:00:10] INFO: Database connection established',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 163
token length: 58
Document {
  pageContent: '[2024-01-15 10:00:15] WARNING: Rate limit approaching\n' +
    '[2024-01-15 10:00:20] ERROR: Failed to process request\n' +
    '[2024-01-15 10:00:25] INFO: Retrying operation',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 155
token length: 60
Document {
  pageContent: '[2024-01-15 10:00:30] SUCCESS: Operation completed',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 50
token length: 18
Document {
  pageContent: '[2026-01-10 14:30:00] INFO: 系统开始执行大规模数据迁移任务，本次迁移涉及核心业务数据库中的用户表、订单表、商品库存表、物流信息表、支付记录表、评论数据表等共计十二个关键业务表，预计处理数据量约500万条记录，数据总大小预估为280GB，迁移过程将采用分批次增量更新策略以减少对生产环境的影响，同时启用双写机制确保数据一致性，任务预计总耗时约3小时15分钟，迁移完成后将自动触发全面的数据一致性校验流程以及性能基准测试，请相关运维人员和DBA团队密切关注系统资源使用情况、网络带宽占用率以及任务执行进度，如遇异常情况请立即启动应急预案并通知技术负责人',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 288
token length: 265

import "dotenv/config";
import "cheerio";
import { LatexTextSplitter, MarkdownTextSplitter, RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Document } from "@langchain/core/documents";
import { getEncoding } from "js-tiktoken";

// const logDocument = new Document({
//   pageContent: `[2024-01-15 10:00:00] INFO: Application started
// [2024-01-15 10:00:05] DEBUG: Loading configuration file
// [2024-01-15 10:00:10] INFO: Database connection established
// [2024-01-15 10:00:15] WARNING: Rate limit approaching
// [2024-01-15 10:00:20] ERROR: Failed to process request
// [2024-01-15 10:00:25] INFO: Retrying operation
// [2024-01-15 10:00:30] SUCCESS: Operation completed
// [2026-01-10 14:30:00] INFO: 系统开始执行大规模数据迁移任务，本次迁移涉及核心业务数据库中的用户表、订单表、商品库存表、物流信息表、支付记录表、评论数据表等共计十二个关键业务表，预计处理数据量约500万条记录，数据总大小预估为280GB，迁移过程将采用分批次增量更新策略以减少对生产环境的影响，同时启用双写机制确保数据一致性，任务预计总耗时约3小时15分钟，迁移完成后将自动触发全面的数据一致性校验流程以及性能基准测试，请相关运维人员和DBA团队密切关注系统资源使用情况、网络带宽占用率以及任务执行进度，如遇异常情况请立即启动应急预案并通知技术负责人
// `
// });
const logDocument = new Document({
  pageContent: `[2024-01-15 10:00:00] INFO: Application started
[2024-01-15 10:00:05] DEBUG: Loading configuration file
[2024-01-15 10:00:10] INFO: Database connection established
[2024-01-15 10:00:15] WARNING: Rate limit approaching
[2024-01-15 10:00:20] ERROR: Failed to process request
[2024-01-15 10:00:25] INFO: Retrying operation
[2024-01-15 10:00:30] SUCCESS: Operation completed
[2026-01-10 14:30:00] INFO: 系统开始执行大规模数据迁移任务，本次迁移涉及核心业务数据库中的用户表、订单表、商品库存表、物流信息表、支付记录表、评论数据表等共计十二个关键业务表，预计处理数据量约500万条记录，数据总大小预估为280GB，迁移过程将采用分批次增量更新策略以减少对生产环境的影响，同时启用双写机制确保数据一致性，任务预计总耗时约3小时15分钟。迁移完成后将自动触发全面的数据一致性校验流程以及性能基准测试，请相关运维人员和DBA团队密切关注系统资源使用情况、网络带宽占用率以及任务执行进度。如遇异常情况请立即启动应急预案并通知技术负责人
`
});
// 按照换行符分割后下面的文本超过 chunk size，就会尝试按照句号逗号分割，然后加上 overlap：

// const logTextSplitter = new RecursiveCharacterTextSplitter({
//   chunkSize: 150,
//   chunkOverlap: 20,
//   separators: ['\n', '。', '，'] // 可以指定多个分隔符,当 “\n” 分割后还是大，就会用 “。” 还是不行再尝试用 “，”,这样就明显好很多
// });

const enc = getEncoding("cl100k_base");

const logTextSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 150,
  chunkOverlap: 20,
  separators: ['\n', '。', '，'],
  lengthFunction: (text) => enc.encode(text).length, // 现在就是按照现在的 token 数量作为分割依据了.这样就完全不需要用 TokenTextSplitter。
});
const splitDocuments = await logTextSplitter.splitDocuments([logDocument]);

// console.log(splitDocuments);

splitDocuments.forEach(document => {
  console.log(document);
  console.log('charater length:', document.pageContent.length);
  console.log('token length:', enc.encode(document.pageContent).length);
});
// 其实看到这里你应该也有答案了，基本就用 RecursiveCharacterTextSplitter 就行。
// 另外两个都有很明显的缺点：CharacterTextSplitter 功能 RecursiveCharacterTextSplitter 里都有
// TokenTextSplitter 严格按照 token，会破坏文档语义，不如 RecursiveCharacterTextSplitter 重写 lengthFunction
// 另外两个(MarkdownTextSplitter 和 LatexTextSplitter)则是 RecursiveCharacterTextSplitter 的子功能。
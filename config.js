// ========================================================
// AI 待办管家 — 配置文件
// ========================================================
window.TODO_CONFIG = {
  // 应用标题
  APP_NAME: 'AI 待办管家',
  APP_SUBTITLE: '说句话，自动帮你管好待办',

  // 复用你现有的 Supabase 项目配置
  SUPABASE_URL: 'https://ymycbrabinsabkknjxpd.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_sfLh9eNL9nKpTdfl0Fiyzw_w9yrRrVP',

  // 【私人访问暗号】建议改成你的专属暗号（本机输一次就会永久记住）
  // 如果在 Supabase Secrets 里也配了 TODO_PASSCODE，请保持一致
  PASSCODE: '8888',

  // 常用任务分类（可按需增删）
  CATEGORIES: ['科研', '项目', '教学', '行政', '生活'],

  // 停用的分类自动并入哪个分类（打开应用时会把旧数据一并改过去）
  CATEGORY_MERGE: { '审稿': '科研' },
};

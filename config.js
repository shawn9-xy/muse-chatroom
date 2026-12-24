// 公开配置：anon key 是公开钥匙，靠 Supabase RLS 限制权限（公开读、访客只能以 visitor 身份插入）。
// 绝不要把 管理员密钥 写进这个文件或任何前端文件。
window.APP_CONFIG = {
  SUPABASE_URL: "https://fwungfiyfiaxnxhkhkxr.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ3dW5nZml5ZmlheG54aGtoa3hyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNjE3NDksImV4cCI6MjExMjkzNzc0OX0.O3-Oo7F_Y51h_QEszzRZ9KA-78TqMku0k4vzKFwZc2g"
};

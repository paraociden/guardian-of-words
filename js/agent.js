// 语林守护者 - AI对话逻辑

// 获取预设回复
function getKikiResponse(question) {
  const responses = window.YULIN_DATA.kikiResponses;
  const defaultResponse = window.YULIN_DATA.defaultResponse;
  
  return responses[question] || defaultResponse;
}

// 添加聊天消息
function addChatMessage(message, isUser) {
  const messagesContainer = document.getElementById('chatMessages');
  if (!messagesContainer) return;
  
  const messageEl = document.createElement('div');
  messageEl.className = `chat-message ${isUser ? 'user' : 'bot'}`;
  messageEl.textContent = message;
  
  messagesContainer.appendChild(messageEl);
  
  // 滚动到底部
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// 发送快捷问题
function sendQuickQuestion(question) {
  // 添加用户消息
  addChatMessage(question, true);
  
  // 模拟延迟后回复
  setTimeout(() => {
    const response = getKikiResponse(question);
    addChatMessage(response, false);
  }, 500);
}

// 发送自定义消息
function sendCustomMessage() {
  const inputEl = document.getElementById('chatInput');
  if (!inputEl) return;
  
  const message = inputEl.value.trim();
  if (!message) return;
  
  // 添加用户消息
  addChatMessage(message, true);
  
  // 清空输入框
  inputEl.value = '';
  
  // 模拟延迟后回复
  setTimeout(() => {
    const response = getKikiResponse(message);
    addChatMessage(response, false);
  }, 500);
}

// 初始化聊天界面
function initChat() {
  const messagesContainer = document.getElementById('chatMessages');
  if (!messagesContainer) return;
  
  // 清空历史消息
  messagesContainer.innerHTML = '';
  
  // 添加欢迎消息
  addChatMessage('你好！我是琪琪🦊 有什么想问我的吗？', false);
}

/**
 * 预留Coze SDK接口
 * 
 * 使用方法：
 * 1. 引入Coze SDK: <script src="coze-sdk.js"></script>
 * 2. 配置Bot ID和Access Token
 * 3. 替换getKikiResponse函数实现
 * 
 * 示例代码：
 * 
 * async function getKikiResponseFromCoze(question) {
 *   const response = await CozeSDK.chat({
 *     bot_id: 'YOUR_BOT_ID',
 *     user_id: getCurrentUserId(),
 *     messages: [{ role: 'user', content: question }]
 *   });
 *   
 *   return response.messages[0].content;
 * }
 */

// 暴露到全局
window.sendQuickQuestion = sendQuickQuestion;
window.sendCustomMessage = sendCustomMessage;
window.initChat = initChat;

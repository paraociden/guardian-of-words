// 语林守护者 - 公共逻辑

// 页面配置
const PAGES = {
  'index.html': { tab: null, title: '语林守护者' },
  'episodes.html': { tab: 'episodes', title: '剧集' },
  'episode.html': { tab: 'episodes', title: '剧集' },
  'world.html': { tab: 'world', title: '世界' },
  'characters.html': { tab: 'characters', title: '角色' },
  'achievements.html': { tab: 'achievements', title: '成就' }
};

// 获取当前页面名称
function getCurrentPage() {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  return page;
}

// 初始化导航栏
function initNavbar() {
  const currentPage = getCurrentPage();
  const pageConfig = PAGES[currentPage];
  
  // 设置当前Tab高亮
  if (pageConfig && pageConfig.tab) {
    const activeTab = document.querySelector(`.nav-tab[data-page="${pageConfig.tab}"]`);
    if (activeTab) {
      activeTab.classList.add('active');
    }
  }
  
  // 初始化登录状态
  updateAuthState();
}

// 更新登录状态
function updateAuthState() {
  const user = getCurrentUser();
  const authContainer = document.getElementById('authContainer');
  
  if (!authContainer) return;
  
  if (user) {
    // 已登录状态
    authContainer.innerHTML = `
      <div class="user-info">
        <span>${user.phoneMasked}</span>
        <button class="auth-btn secondary" onclick="logout()">退出</button>
      </div>
    `;
  } else {
    // 未登录状态
    authContainer.innerHTML = `
      <button class="auth-btn primary" onclick="showLoginModal()">登录/注册</button>
    `;
  }
}

// 获取当前用户
function getCurrentUser() {
  const userStr = localStorage.getItem('yulin_user');
  return userStr ? JSON.parse(userStr) : null;
}

// 登出
function logout() {
  localStorage.removeItem('yulin_user');
  updateAuthState();
  
  // 如果在成就页，刷新页面
  if (getCurrentPage() === 'achievements.html') {
    location.reload();
  }
}

// 显示登录弹窗
function showLoginModal() {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.classList.add('show');
  }
}

// 隐藏登录弹窗
function hideLoginModal() {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.classList.remove('show');
  }
}

// 切换弹窗Tab
function switchModalTab(tabName) {
  const tabs = document.querySelectorAll('.modal-tab');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  tabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.tab === tabName) {
      tab.classList.add('active');
    }
  });
  
  if (tabName === 'login') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
  }
}

// 手风琴初始化
function initAccordion() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const accordion = this.parentElement;
      const isOpen = accordion.classList.contains('open');
      
      // 关闭所有其他手风琴
      document.querySelectorAll('.accordion.open').forEach(acc => {
        if (acc !== accordion) {
          acc.classList.remove('open');
        }
      });
      
      // 切换当前手风琴
      accordion.classList.toggle('open');
    });
  });
}

// 获取URL参数
function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// 显示消息提示
function showToast(message, type = 'info') {
  // 移除已有的toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  // 创建新的toast
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    top: 80px;
    left: 50%;
    transform: translateX(-50%);
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    z-index: 3000;
    animation: fadeIn 0.3s;
    background-color: ${type === 'error' ? '#f44336' : type === 'success' ? '#4CAF50' : '#2196F3'};
    color: white;
  `;
  
  document.body.appendChild(toast);
  
  // 3秒后自动移除
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// 渲染剧集卡片
function renderEpisodeCard(episode, container) {
  const card = document.createElement('div');
  card.className = 'card episode-card';
  card.setAttribute('data-episode-id', episode.id);
  card.style.cursor = 'pointer';
  
  card.innerHTML = `
    <div class="episode-cover" style="background: ${episode.gradient}">
      ${episode.emoji}
    </div>
    <div class="episode-info">
      <h3>${episode.season}${episode.episode} ${episode.title}</h3>
      <p>核心词汇：${episode.coreWord.chinese} ${episode.coreWord.english}</p>
      <p>难度：${'⭐'.repeat(episode.difficulty)}</p>
      <span class="episode-status ${episode.watched ? 'watched' : 'unwatched'}">
        ${episode.watched ? '✅ 已看' : '▶️ 去观看'}
      </span>
    </div>
  `;
  
  // 使用 addEventListener 绑定点击事件
  card.addEventListener('click', function() {
    const episodeId = this.getAttribute('data-episode-id');
    window.location.href = 'episode.html?id=' + episodeId;
  });
  
  container.appendChild(card);
}

// 渲染世界观地点
function renderLocationAccordion(location, container) {
  const accordion = document.createElement('div');
  accordion.className = 'accordion';
  
  let relatedEpisodesHTML = '';
  if (location.relatedEpisodes.length > 0) {
    relatedEpisodesHTML = `
      <div class="related-section">
        <h4 style="margin-bottom: 8px;">相关剧集</h4>
        <div class="related-episodes">
          ${location.relatedEpisodes.map(epId => {
            const ep = window.YULIN_DATA.episodes.find(e => e.id === epId);
            return ep ? `<a href="episode.html?id=${ep.id}" class="related-episode">${ep.season}${ep.episode}</a>` : '';
          }).join('')}
        </div>
      </div>
    `;
  }
  
  // 所有地点统一使用16:9背景，使用图片背景
  // 对中文文件名进行URL编码以确保部署环境兼容
  let bgStyle = '';
  if (location.id === 'library') {
    // 书库大厅使用图片背景
    bgStyle = `background: url('/assets/images/library-hall.jpg') center center / cover no-repeat;`;
  } else if (location.id === 'color-island') {
    // 颜色数字岛使用图片背景
    bgStyle = `background: url('/assets/images/color-island.jpg') center center / cover no-repeat;`;
  } else if (location.id === 'wilderness') {
    // 失语荒野使用图片背景
    bgStyle = `background: url('/assets/images/voiceless-wilds.jpg') center center / cover no-repeat;`;
  } else if (location.id === 'silence-tower') {
    // 沉默塔使用图片背景
    bgStyle = `background: url('/assets/images/silence-tower.jpg') center center / cover no-repeat;`;
  } else {
    bgStyle = `background: ${location.gradient};`;
  }
  
  accordion.innerHTML = `
    <div class="accordion-header">
      <div class="accordion-title">
        <span>${location.emoji}</span>
        <span>${location.name}</span>
        <span class="accordion-summary">${location.summary}</span>
      </div>
      <span class="accordion-arrow">▼</span>
    </div>
    <div class="accordion-content">
      <div class="accordion-body">
        <div class="location-header" style="${bgStyle}">
        </div>
        <p style="margin-bottom: 16px;">${location.emoji} ${location.description}</p>
        <div class="tags">
          ${location.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        ${relatedEpisodesHTML}
      </div>
    </div>
  `;
  
  container.appendChild(accordion);
}

// 渲染角色卡片
function renderCharacterAccordion(character, container) {
  const accordion = document.createElement('div');
  accordion.className = 'accordion';
  
  let transformationsHTML = '';
  if (character.transformations) {
    transformationsHTML = `
      <div style="margin-top: 16px;">
        <h4 style="margin-bottom: 8px;">变形收藏</h4>
        <div class="transformations">
          ${character.transformations.map(t => `
            <span style="margin-right: 12px;">${t.emoji} ${t.name}(${t.episode})</span>
          `).join('')}
        </div>
      </div>
    `;
  }
  
  // 角色头像处理：琪琪、泡泡、塔克、老山羊、罗盘奶奶、狐狸爷爷使用图片
  // 使用和首页角色卡相同的图片（英文文件名）
  let avatarContent = '';
  if (character.id === 'kiki') {
    avatarContent = `<img src="/assets/images/kiki-avatar.png" alt="琪琪" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
  } else if (character.id === 'poppy') {
    avatarContent = `<img src="/assets/images/poppy-avatar.png" alt="泡泡" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
  } else if (character.id === 'tuck') {
    avatarContent = `<img src="/assets/images/tuck-avatar.png" alt="塔克" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
  } else if (character.id === 'old-goat') {
    avatarContent = `<img src="/assets/images/old-goat-avatar.png" alt="记词人老山羊" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
  } else if (character.id === 'compass-grandma') {
    avatarContent = `<img src="/assets/images/compass-grandma-avatar.png" alt="罗盘奶奶" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
  } else if (character.id === 'grandpa-fox') {
    avatarContent = `<img src="/assets/images/fox-grandpa.png" alt="狐狸爷爷" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
  } else {
    avatarContent = character.emoji;
  }
  
  accordion.innerHTML = `
    <div class="accordion-header">
      <div class="accordion-title">
        <span>${character.emoji}</span>
        <span>${character.chineseName ? character.chineseName + '（' + character.name + '）' : character.name}</span>
        <span class="accordion-summary">${character.summary}</span>
      </div>
      <span class="accordion-arrow">▼</span>
    </div>
    <div class="accordion-content">
      <div class="accordion-body">
        <div class="character-avatar">${avatarContent}</div>
        <div class="character-traits">
          ${character.traits.map(trait => `<span class="trait-tag">${trait}</span>`).join('')}
        </div>
        <div class="character-ability">
          <h4>专属能力：${character.ability.name}</h4>
          <p>${character.ability.description}</p>
        </div>
        <p style="margin-bottom: 16px;">${character.background}</p>
        <p style="font-style: italic; color: #666;">${character.quote}</p>
        ${transformationsHTML}
      </div>
    </div>
  `;
  
  container.appendChild(accordion);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initAccordion();
  
  // 绑定弹窗关闭事件
  const modalOverlay = document.querySelector('.modal-overlay');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function(e) {
      if (e.target === this) {
        hideLoginModal();
      }
    });
  }
});

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translate(-50%, -20px); }
    to { opacity: 1; transform: translate(-50%, 0); }
  }
  @keyframes fadeOut {
    from { opacity: 1; transform: translate(-50%, 0); }
    to { opacity: 0; transform: translate(-50%, -20px); }
  }
`;
document.head.appendChild(style);

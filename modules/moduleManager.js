// 模块管理相关功能

export const modules = {
    count: 1,
    activeModule: 'module1',
    data: {
        module1: {
            name: 'user',
            yaml: `# 示例用户模块配置
module: user
fields:
  id:
    type: string
    required: true
    primary: true
  name:
    type: string
    required: true
    maxLength: 100
  email:
    type: string
    required: true
    unique: true
  age:
    type: number
    min: 0
  createdAt:
    type: date
    default: now
methods:
  - name: findByEmail
    parameters:
      - name: email
        type: string
    returns: Promise&lt;User&gt;`,
            generatedCode: {}
        }
    }
};

// 初始化模块
export function initModules() {
    // 可以在这里添加初始化逻辑
}

// 渲染模块标签
export function renderModuleTabs() {
    const moduleTabs = document.getElementById('moduleTabs');
    moduleTabs.innerHTML = '';
    
    for (const key in modules.data) {
        if (modules.data.hasOwnProperty(key)) {
            const module = modules.data[key];
            const isActive = modules.activeModule === key;
            
            const tab = document.createElement('div');
            tab.className = `module-tab ${isActive ? 'active' : ''}`;
            tab.innerHTML = `
                ${module.name}
                <span class="close" data-module="${key}">×</span>
            `;
            
            tab.addEventListener('click', (e) => {
                if (!e.target.classList.contains('close')) {
                    switchModule(key);
                }
            });
            
            moduleTabs.appendChild(tab);
        }
    }
    
    // 添加关闭按钮事件
    document.querySelectorAll('.module-tab .close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const moduleKey = closeBtn.dataset.module;
            deleteModule(moduleKey);
        });
    });
    
    // 更新文本区域内容
    if (modules.activeModule && modules.data[modules.activeModule]) {
        document.getElementById('yamlInput').value = modules.data[modules.activeModule].yaml;
    }
}

// 切换模块
export function switchModule(moduleKey) {
    saveCurrentModuleYaml();
    modules.activeModule = moduleKey;
    renderModuleTabs();
}

// 删除模块
export function deleteModule(moduleKey) {
    if (Object.keys(modules.data).length <= 1) {
        showStatus('至少需要保留一个模块', 'error');
        return;
    }
    
    delete modules.data[moduleKey];
    
    // 切换到另一个模块
    const remainingKeys = Object.keys(modules.data);
    modules.activeModule = remainingKeys[0];
    
    renderModuleTabs();
    updateModuleCount();
    showStatus('模块已删除', 'success');
}

// 添加新模块
export function addNewModule() {
    const newModuleId = `module${++modules.count}`;
    const newModuleName = `module${modules.count}`;
    
    modules.data[newModuleId] = {
        name: newModuleName,
        yaml: `# ${newModuleName} 模块配置
module: ${newModuleName}
fields:
  id:
    type: string
    required: true
    primary: true
  name:
    type: string
    required: true
  createdAt:
    type: date
    default: now`,
        generatedCode: {}
    };
    
    modules.activeModule = newModuleId;
}

// 更新模块计数
export function updateModuleCount() {
    document.getElementById('moduleCount').textContent = 
        `${Object.keys(modules.data).length} 个模块`;
}

// 保存当前模块的YAML配置
export function saveCurrentModuleYaml() {
    if (modules.activeModule && modules.data[modules.activeModule]) {
        modules.data[modules.activeModule].yaml = 
            document.getElementById('yamlInput').value;
    }
}

// 显示状态消息（从utils导入）
import { showStatus } from './utils.js';
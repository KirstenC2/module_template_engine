// 文件导出相关功能

import { modules } from './moduleManager.js';
import { generatePackageJson } from './codeGenerator.js';

// 下载项目
export function downloadProject() {
    // 检查是否有生成的代码
    let hasGeneratedCode = false;
    for (const key in modules.data) {
        if (modules.data[key].generatedCode && 
            Object.keys(modules.data[key].generatedCode).length > 0) {
            hasGeneratedCode = true;
            break;
        }
    }
    
    if (!hasGeneratedCode) {
        throw new Error('请先生成模块再下载');
    }
    
    // 创建ZIP文件
    const zip = new JSZip();
    const srcFolder = zip.folder('src');
    const modulesFolder = srcFolder.folder('modules');
    
    // 添加所有模块文件到ZIP
    for (const key in modules.data) {
        const module = modules.data[key];
        if (module.generatedCode) {
            for (const filePath in module.generatedCode) {
                if (filePath !== 'moduleName') {
                    const fileContent = module.generatedCode[filePath];
                    const relativePath = filePath.replace(`src/modules/${module.name}/`, '');
                    modulesFolder.folder(module.name).file(relativePath, fileContent);
                }
            }
        }
    }
    
    // 添加项目入口文件
    srcFolder.file('index.js', generateMainIndexCode());
    
    // 添加package.json文件
    zip.file('package.json', generatePackageJson());
    
    // 生成ZIP文件并提供下载
    zip.generateAsync({type: 'blob'}).then(function(content) {
        saveAs(content, `node-modules-project.zip`);
    });
    
    return true;
}

// 生成项目入口文件（供下载使用）
function generateMainIndexCode() {
    let requires = '';
    let exports = '';
    
    for (const key in modules.data) {
        const moduleName = modules.data[key].name;
        requires += `const ${moduleName} = require('./modules/${moduleName}');\n`;
        exports += `  ${moduleName},\n`;
    }
    
    return `${requires}
module.exports = {
${exports}};`;
}
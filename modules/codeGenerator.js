// 代码生成相关功能

import { modules } from './moduleManager.js';
import { capitalizeFirstLetter } from './utils.js';

// 生成所有模块
export function generateAllModules() {
    let allCodePreview = '';
    let allFiles = {};
    
    for (const key in modules.data) {
        if (modules.data.hasOwnProperty(key)) {
            const module = modules.data[key];
            const result = generateModuleFromYaml(module.yaml);
            
            module.generatedCode = result.files;
            allCodePreview += `// ===== ${module.name} 模块 =====\n\n`;
            allCodePreview += result.codePreview + '\n\n';
            
            // 合并所有文件
            Object.assign(allFiles, result.files);
        }
    }
    
    // 添加项目入口文件
    const mainIndexCode = generateMainIndexCode();
    allFiles['src/index.js'] = mainIndexCode;
    allCodePreview += `// ===== 项目入口文件 =====\n\n${mainIndexCode}\n\n`;
    
    return {
        codePreview: allCodePreview,
        files: allFiles
    };
}

// 生成项目结构
export function generateProjectStructure(modulesData) {
    let structure = `
        <ul>
            <li class="folder">src</li>
            <li>
                <ul>
                    <li class="file">index.js</li>
                    <li class="folder">modules</li>
                    <li>
                        <ul>`;
    
    for (const key in modulesData) {
        const module = modulesData[key];
        structure += `
                            <li class="folder">${module.name}</li>
                            <li>
                                <ul>
                                    <li class="file">${module.name}.model.js</li>
                                    <li class="file">${module.name}.entity.js</li>
                                    <li class="file">${module.name}.repository.js</li>
                                    <li class="file">${module.name}.service.js</li>
                                    <li class="file">${module.name}.controller.js</li>
                                    <li class="file">${module.name}.mapper.js</li>
                                    <li class="file">index.js</li>
                                </ul>
                            </li>`;
    }
    
    structure += `
                        </ul>
                    </li>
                </ul>
            </li>
            <li class="file">package.json</li>
        </ul>`;
    
    return structure;
}

// 从YAML生成单个模块
function generateModuleFromYaml(yamlInput) {
    const moduleName = yamlInput.includes('module:') ? 
        yamlInput.match(/module:\s*(\w+)/)[1] : 'example';
    
    // 生成各种文件内容
    const modelCode = generateModelCode(moduleName);
    const entityCode = generateEntityCode(moduleName);
    const repositoryCode = generateRepositoryCode(moduleName);
    const serviceCode = generateServiceCode(moduleName);
    const controllerCode = generateControllerCode(moduleName);
    const mapperCode = generateMapperCode(moduleName);
    const indexCode = generateIndexCode(moduleName);
    
    // 组合预览代码
    const codePreview = `// ${moduleName}.model.js\n${modelCode}\n\n// ${moduleName}.entity.js\n${entityCode}\n\n// ${moduleName}.repository.js\n${repositoryCode}\n\n// ${moduleName}.service.js\n${serviceCode}\n\n// ${moduleName}.controller.js\n${controllerCode}\n\n// ${moduleName}.mapper.js\n${mapperCode}`;
    
    // 返回所有文件内容
    const files = {
        moduleName: moduleName,
        [`src/modules/${moduleName}/${moduleName}.model.js`]: modelCode,
        [`src/modules/${moduleName}/${moduleName}.entity.js`]: entityCode,
        [`src/modules/${moduleName}/${moduleName}.repository.js`]: repositoryCode,
        [`src/modules/${moduleName}/${moduleName}.service.js`]: serviceCode,
        [`src/modules/${moduleName}/${moduleName}.controller.js`]: controllerCode,
        [`src/modules/${moduleName}/${moduleName}.mapper.js`]: mapperCode,
        [`src/modules/${moduleName}/index.js`]: indexCode
    };
    
    return {
        codePreview: codePreview,
        files: files
    };
}

// 生成项目入口文件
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

// 生成package.json
export function generatePackageJson() {
    return `{
  "name": "generated-modules-project",
  "version": "1.0.0",
  "description": "Auto-generated Node.js modules project",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js"
  },
  "dependencies": {
    "mongoose": "^6.0.0"
  },
  "devDependencies": {
    "nodemon": "^2.0.0"
  }
}`;
}

// 生成index.js文件
function generateIndexCode(moduleName) {
    return `const ${capitalizeFirstLetter(moduleName)}Controller = require('./${moduleName}.controller');
const ${capitalizeFirstLetter(moduleName)}Service = require('./${moduleName}.service');
const ${capitalizeFirstLetter(moduleName)}Repository = require('./${moduleName}.repository');
const ${capitalizeFirstLetter(moduleName)} = require('./${moduleName}.model');
const ${capitalizeFirstLetter(moduleName)}Entity = require('./${moduleName}.entity');
const ${capitalizeFirstLetter(moduleName)}Mapper = require('./${moduleName}.mapper');

module.exports = {
  ${capitalizeFirstLetter(moduleName)}Controller,
  ${capitalizeFirstLetter(moduleName)}Service,
  ${capitalizeFirstLetter(moduleName)}Repository,
  ${capitalizeFirstLetter(moduleName)},
  ${capitalizeFirstLetter(moduleName)}Entity,
  ${capitalizeFirstLetter(moduleName)}Mapper
};`;
}

// 生成Model代码
function generateModelCode(moduleName) {
    return `const mongoose = require('mongoose');

const ${moduleName}Schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    min: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('${capitalizeFirstLetter(moduleName)}', ${moduleName}Schema);`;
}

// 生成Entity代码
function generateEntityCode(moduleName) {
    return `class ${capitalizeFirstLetter(moduleName)} {
  constructor(id, name, email, age, createdAt) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.age = age;
    this.createdAt = createdAt;
  }

  isAdult() {
    return this.age >= 18;
  }
}

module.exports = ${capitalizeFirstLetter(moduleName)};`;
}

// 生成Repository代码
function generateRepositoryCode(moduleName) {
    return `const ${capitalizeFirstLetter(moduleName)}Model = require('./${moduleName}.model');

class ${capitalizeFirstLetter(moduleName)}Repository {
  async findAll() {
    return await ${capitalizeFirstLetter(moduleName)}Model.find();
  }

  async findById(id) {
    return await ${capitalizeFirstLetter(moduleName)}Model.findById(id);
  }

  async create(${moduleName}Data) {
    const ${moduleName} = new ${capitalizeFirstLetter(moduleName)}Model(${moduleName}Data);
    return await ${moduleName}.save();
  }

  async update(id, ${moduleName}Data) {
    return await ${capitalizeFirstLetter(moduleName)}Model.findByIdAndUpdate(id, ${moduleName}Data, { new: true });
  }

  async delete(id) {
    return await ${capitalizeFirstLetter(moduleName)}Model.findByIdAndDelete(id);
  }

  async findByEmail(email) {
    return await ${capitalizeFirstLetter(moduleName)}Model.findOne({ email });
  }
}

module.exports = ${capitalizeFirstLetter(moduleName)}Repository;`;
}

// 生成Service代码
function generateServiceCode(moduleName) {
    return `const ${capitalizeFirstLetter(moduleName)}Repository = require('./${moduleName}.repository');
const ${capitalizeFirstLetter(moduleName)}Mapper = require('./${moduleName}.mapper');

class ${capitalizeFirstLetter(moduleName)}Service {
  constructor() {
    this.repository = new ${capitalizeFirstLetter(moduleName)}Repository();
  }

  async getAll${capitalizeFirstLetter(moduleName)}s() {
    const ${moduleName}Models = await this.repository.findAll();
    return ${moduleName}Models.map(${capitalizeFirstLetter(moduleName)}Mapper.toEntity);
  }

  async get${capitalizeFirstLetter(moduleName)}ById(id) {
    const ${moduleName}Model = await this.repository.findById(id);
    return ${moduleName}Model ? ${capitalizeFirstLetter(moduleName)}Mapper.toEntity(${moduleName}Model) : null;
  }

  async create${capitalizeFirstLetter(moduleName)}(${moduleName}Data) {
    const ${moduleName}Model = await this.repository.create(${moduleName}Data);
    return ${capitalizeFirstLetter(moduleName)}Mapper.toEntity(${moduleName}Model);
  }

  async update${capitalizeFirstLetter(moduleName)}(id, ${moduleName}Data) {
    const ${moduleName}Model = await this.repository.update(id, ${moduleName}Data);
    return ${moduleName}Model ? ${capitalizeFirstLetter(moduleName)}Mapper.toEntity(${moduleName}Model) : null;
  }

  async delete${capitalizeFirstLetter(moduleName)}(id) {
    return await this.repository.delete(id);
  }

  async findByEmail(email) {
    const ${moduleName}Model = await this.repository.findByEmail(email);
    return ${moduleName}Model ? ${capitalizeFirstLetter(moduleName)}Mapper.toEntity(${moduleName}Model) : null;
  }
}

module.exports = ${capitalizeFirstLetter(moduleName)}Service;`;
}

// 生成Controller代码
function generateControllerCode(moduleName) {
    return `const ${capitalizeFirstLetter(moduleName)}Service = require('./${moduleName}.service');

class ${capitalizeFirstLetter(moduleName)}Controller {
  constructor() {
    this.service = new ${capitalizeFirstLetter(moduleName)}Service();
  }

  async getAll${capitalizeFirstLetter(moduleName)}s(req, res) {
    try {
      const ${moduleName}s = await this.service.getAll${capitalizeFirstLetter(moduleName)}s();
      res.json(${moduleName}s);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async get${capitalizeFirstLetter(moduleName)}ById(req, res) {
    try {
      const ${moduleName} = await this.service.get${capitalizeFirstLetter(moduleName)}ById(req.params.id);
      if (!${moduleName}) {
        return res.status(404).json({ error: '${capitalizeFirstLetter(moduleName)} not found' });
      }
      res.json(${moduleName});
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create${capitalizeFirstLetter(moduleName)}(req, res) {
    try {
      const new${capitalizeFirstLetter(moduleName)} = await this.service.create${capitalizeFirstLetter(moduleName)}(req.body);
      res.status(201).json(new${capitalizeFirstLetter(moduleName)});
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async update${capitalizeFirstLetter(moduleName)}(req, res) {
    try {
      const updated${capitalizeFirstLetter(moduleName)} = await this.service.update${capitalizeFirstLetter(moduleName)}(req.params.id, req.body);
      if (!updated${capitalizeFirstLetter(moduleName)}) {
        return res.status(404).json({ error: '${capitalizeFirstLetter(moduleName)} not found' });
      }
      res.json(updated${capitalizeFirstLetter(moduleName)});
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete${capitalizeFirstLetter(moduleName)}(req, res) {
    try {
      const result = await this.service.delete${capitalizeFirstLetter(moduleName)}(req.params.id);
      if (!result) {
        return res.status(404).json({ error: '${capitalizeFirstLetter(moduleName)} not found' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ${capitalizeFirstLetter(moduleName)}Controller;`;
}

// 生成Mapper代码
function generateMapperCode(moduleName) {
    return `const ${capitalizeFirstLetter(moduleName)}Entity = require('./${moduleName}.entity');

class ${capitalizeFirstLetter(moduleName)}Mapper {
  static toModel(entity) {
    return {
      _id: entity.id,
      name: entity.name,
      email: entity.email,
      age: entity.age,
      createdAt: entity.createdAt
    };
  }

  static toEntity(model) {
    return new ${capitalizeFirstLetter(moduleName)}Entity(
      model._id ? model._id.toString() : null,
      model.name,
      model.email,
      model.age,
      model.createdAt
    );
  }
}

module.exports = ${capitalizeFirstLetter(moduleName)}Mapper;`;
}
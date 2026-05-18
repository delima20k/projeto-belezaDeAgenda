const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

describe('GitHubPagesDeploy', () => {
  it('deve configurar o base path do Vite para o repositório no GitHub Pages', () => {
    const config = fs.readFileSync(path.join(root, 'vite.config.mjs'), 'utf8');

    assert.match(config, /base:\s*'\/projeto-belezaDeAgenda\/'/);
  });

  it('deve publicar a pasta dist via GitHub Actions Pages', () => {
    const workflowPath = '.github/workflows/deploy-github-pages.yml';
    const absoluteWorkflowPath = path.join(root, workflowPath);
    const workflow = fs.readFileSync(absoluteWorkflowPath, 'utf8');

    assert.equal(fs.existsSync(absoluteWorkflowPath), true);
    assert.match(workflow, /npm ci/);
    assert.match(workflow, /npm run build/);
    assert.match(workflow, /path:\s*\.\/dist/);
    assert.match(workflow, /actions\/deploy-pages/);
  });
});

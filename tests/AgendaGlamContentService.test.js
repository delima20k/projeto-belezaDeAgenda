const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { AgendaGlamContentService } = require('../src/services/AgendaGlamContentService.js');

describe('AgendaGlamContentService', () => {
  it('deve fornecer diferenciais premium com ícones e textos', () => {
    const service = new AgendaGlamContentService();
    const features = service.getFeatures();

    assert.equal(features.length, 6);
    assert.equal(features.every((feature) => feature.icon && feature.title && feature.description), true);
  });

  it('deve proteger os dados internos contra mutação externa', () => {
    const service = new AgendaGlamContentService();
    const stats = service.getStats();
    stats[0].value = '0';

    assert.notEqual(service.getStats()[0].value, '0');
  });
  it('deve fornecer cards de produto e menu sem rotulos duplicados', () => {
    const service = new AgendaGlamContentService();
    const productCards = service.getProductCards();
    const menuItems = service.getMenuItems();
    const menuLabels = menuItems.map((item) => item.label);

    assert.equal(productCards.length, 3);
    assert.deepEqual(new Set(menuLabels).size, menuLabels.length);
  });
});

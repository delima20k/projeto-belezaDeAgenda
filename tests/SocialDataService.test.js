const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

class SocialDataServiceModuleLoader {
  static load() {
    const filename = path.join(__dirname, '..', 'src', 'services', 'SocialDataService.js');
    const code = fs.readFileSync(filename, 'utf8');
    const context = vm.createContext({
      module: { exports: {} },
      exports: {},
      window: {}
    });

    vm.runInContext(code, context, { filename });
    return context.module.exports.SocialDataService;
  }
}

describe('SocialDataService', () => {
  it('deve alternar curtida sem permitir contagem negativa', () => {
    const SocialDataService = SocialDataServiceModuleLoader.load();
    const service = new SocialDataService();
    const post = service.getFeed()[0];
    const initialLikes = post.likes;

    const liked = service.toggleLike(post.id);
    const unliked = service.toggleLike(post.id);

    assert.deepEqual([liked.liked, liked.likes, unliked.liked, unliked.likes], [
      true,
      initialLikes + 1,
      false,
      initialLikes
    ]);
  });

  it('deve criar agendamento válido e atualizar fila local', () => {
    const SocialDataService = SocialDataServiceModuleLoader.load();
    const service = new SocialDataService();

    const appointment = service.scheduleAppointment({
      serviceId: 'hair-glow',
      professionalId: 'lia',
      date: '2026-05-18',
      time: '14:30'
    });

    assert.equal(appointment.status, 'confirmed');
    assert.equal(service.getQueue().some((item) => item.id === appointment.queueId), true);
  });

  it('deve rejeitar comentário vazio', () => {
    const SocialDataService = SocialDataServiceModuleLoader.load();
    const service = new SocialDataService();

    assert.throws(() => service.addComment('post-aurora', '   '), /comentário/i);
  });
});

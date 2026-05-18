const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { FirebaseAccessGuard } = require('../src/firebase/FirebaseAccessGuard.js');

describe('FirebaseAccessGuard', () => {
  it('deve bloquear inicialização de Firebase por padrão segundo DELIMA', () => {
    const guard = new FirebaseAccessGuard();

    assert.throws(() => guard.assertCanInitialize(), /Firebase bloqueado/i);
  });

  it('deve permitir configuração apenas quando explicitamente liberada', () => {
    const guard = new FirebaseAccessGuard({ allowFirebase: true });

    assert.equal(guard.assertCanInitialize(), true);
  });
});

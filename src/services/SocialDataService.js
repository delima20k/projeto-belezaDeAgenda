class SocialDataService {
  #posts;
  #stories;
  #queue;
  #messages;
  #appointments;
  #likedPosts;

  constructor() {
    this.#posts = SocialDataService.#createPosts();
    this.#stories = SocialDataService.#createStories();
    this.#queue = SocialDataService.#createQueue();
    this.#messages = SocialDataService.#createMessages();
    this.#appointments = [];
    this.#likedPosts = new Set();
  }

  getFeed() {
    return this.#clone(this.#posts);
  }

  getStories() {
    return this.#clone(this.#stories);
  }

  getQueue() {
    return this.#clone(this.#queue);
  }

  getMessages() {
    return this.#clone(this.#messages);
  }

  getClientProfile() {
    return this.#clone({
      name: 'Marina Costa',
      role: 'Cliente Glow',
      city: 'São Paulo',
      appointments: 18,
      favorites: 7,
      skinTone: 'Primavera clara',
      note: 'Prefere horários de almoço e final de tarde.'
    });
  }

  getSalonProfile() {
    return this.#clone({
      name: 'Maison Aurora',
      rating: 4.96,
      reviews: 842,
      distance: '1,4 km',
      specialty: 'Coloração suave, visagismo e acabamento premium',
      openStatus: 'Aberto até 20:00'
    });
  }

  getServices() {
    return this.#clone([
      { id: 'hair-glow', name: 'Glow Hair Ritual', duration: '75 min', price: 'R$ 180', professionalId: 'lia' },
      { id: 'brow-soft', name: 'Brow Design Soft', duration: '35 min', price: 'R$ 90', professionalId: 'mila' },
      { id: 'barber-clean', name: 'Barba Clean Premium', duration: '45 min', price: 'R$ 75', professionalId: 'noah' }
    ]);
  }

  toggleLike(postId) {
    const post = this.#findPost(postId);
    const liked = this.#likedPosts.has(postId);

    if (liked) {
      this.#likedPosts.delete(postId);
      post.likes = Math.max(0, post.likes - 1);
      return { id: post.id, liked: false, likes: post.likes };
    }

    this.#likedPosts.add(postId);
    post.likes += 1;
    return { id: post.id, liked: true, likes: post.likes };
  }

  addComment(postId, message) {
    const post = this.#findPost(postId);
    const cleanMessage = this.#safeText(message, 220);

    if (!cleanMessage) {
      throw new Error('Comentário vazio não é permitido.');
    }

    const comment = {
      id: `comment-${Date.now()}`,
      author: 'Você',
      message: cleanMessage
    };

    post.comments.unshift(comment);
    return this.#clone(comment);
  }

  addMessage(message) {
    const cleanMessage = this.#safeText(message, 320);

    if (!cleanMessage) {
      throw new Error('Mensagem vazia não é permitida.');
    }

    const item = {
      id: `msg-${Date.now()}`,
      sender: 'Você',
      text: cleanMessage,
      time: 'agora',
      mine: true
    };

    this.#messages.push(item);
    return this.#clone(item);
  }

  scheduleAppointment(payload) {
    const normalized = this.#validateAppointment(payload);
    const service = this.getServices().find((item) => item.id === normalized.serviceId);
    const queueId = `queue-${Date.now()}`;
    const appointment = {
      id: `appointment-${Date.now()}`,
      ...normalized,
      serviceName: service.name,
      status: 'confirmed',
      queueId
    };

    this.#appointments.push(appointment);
    this.#queue.unshift({
      id: queueId,
      client: 'Você',
      service: service.name,
      eta: 'check-in agendado',
      status: 'confirmado'
    });

    return this.#clone(appointment);
  }

  #findPost(postId) {
    const post = this.#posts.find((item) => item.id === postId);
    if (!post) throw new Error('Post não encontrado.');
    return post;
  }

  #safeText(value, maxLength) {
    if (value === null || value === undefined) return '';
    return String(value).trim().slice(0, maxLength);
  }

  #validateAppointment(payload) {
    if (!payload || typeof payload !== 'object') {
      throw new Error('Agendamento inválido.');
    }

    const serviceIds = new Set(this.getServices().map((item) => item.id));
    const serviceId = this.#safeText(payload.serviceId, 48);
    const professionalId = this.#safeText(payload.professionalId, 48);
    const date = this.#safeText(payload.date, 12);
    const time = this.#safeText(payload.time, 8);

    if (!serviceIds.has(serviceId) || !professionalId || !date || !time) {
      throw new Error('Dados obrigatórios de agendamento ausentes.');
    }

    return { serviceId, professionalId, date, time };
  }

  #clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  static #createPosts() {
    return [
      {
        id: 'post-aurora',
        author: 'Maison Aurora',
        role: 'Salon & Beauty Lab',
        avatar: 'MA',
        image: 'src/assets/visuals/studio-aurora.svg',
        category: 'Coloração luminosa',
        caption: 'Morena iluminada com brilho frio, finalização macia e acabamento de editorial.',
        location: 'Jardins, SP',
        likes: 1280,
        comments: [
          { id: 'c1', author: 'Lara', message: 'Esse tom ficou impecável.' },
          { id: 'c2', author: 'Bianca', message: 'Salvando para minha próxima visita.' }
        ]
      },
      {
        id: 'post-blush',
        author: 'Lia Monteiro',
        role: 'Hair artist',
        avatar: 'LM',
        image: 'src/assets/visuals/studio-blush.svg',
        category: 'Make glow',
        caption: 'Pele acetinada, sobrancelha delicada e pontos de luz para evento ao pôr do sol.',
        location: 'Moema, SP',
        likes: 936,
        comments: [{ id: 'c3', author: 'Nina', message: 'Amei a leveza.' }]
      },
      {
        id: 'post-peach',
        author: 'Noah Studio',
        role: 'Barbearia boutique',
        avatar: 'NS',
        image: 'src/assets/visuals/studio-peach.svg',
        category: 'Barba premium',
        caption: 'Barba alinhada, hidratação quente e acabamento limpo sem perder naturalidade.',
        location: 'Pinheiros, SP',
        likes: 702,
        comments: [{ id: 'c4', author: 'Rafa', message: 'Muito elegante.' }]
      }
    ];
  }

  static #createStories() {
    return [
      { id: 'story-1', author: 'Aurora', initials: 'AU', badge: 'vídeo', progress: 82 },
      { id: 'story-2', author: 'Lia', initials: 'LI', badge: 'ao vivo', progress: 64 },
      { id: 'story-3', author: 'Mila', initials: 'MI', badge: 'novo', progress: 41 },
      { id: 'story-4', author: 'Noah', initials: 'NO', badge: 'agenda', progress: 73 }
    ];
  }

  static #createQueue() {
    return [
      { id: 'q1', client: 'Clara M.', service: 'Brow Design Soft', eta: '8 min', status: 'em atendimento' },
      { id: 'q2', client: 'João P.', service: 'Barba Clean Premium', eta: '18 min', status: 'próximo' },
      { id: 'q3', client: 'Bia R.', service: 'Glow Hair Ritual', eta: '32 min', status: 'aguardando' }
    ];
  }

  static #createMessages() {
    return [
      { id: 'm1', sender: 'Maison Aurora', text: 'Oi, Marina. Tenho um encaixe às 14:30 para o ritual glow.', time: '10:42', mine: false },
      { id: 'm2', sender: 'Você', text: 'Perfeito. Pode confirmar com a Lia?', time: '10:44', mine: true },
      { id: 'm3', sender: 'Maison Aurora', text: 'Confirmado. Já deixei sua ficha com preferência de tonalidade.', time: '10:45', mine: false }
    ];
  }
}

if (typeof window !== 'undefined') {
  window.SocialDataService = SocialDataService;
}

if (typeof module !== 'undefined') {
  module.exports = { SocialDataService };
}

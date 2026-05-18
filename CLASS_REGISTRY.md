# CLASS REGISTRY

Registro de classes reutilizáveis do projeto. Manter em ordem alfabética por nome da classe.

| Nome | Arquivo | Camada DDD | Responsabilidade | Reutilizável em |
|---|---|---|---|---|
| AgendaGlamContentService | `src/services/AgendaGlamContentService.js` | application | Fornece conteúdo estruturado da landing Agenda Glam com cópias defensivas. | Landing SaaS, testes, futuras páginas comerciais |
| ClientSchedule | `src/components/ClientSchedule.jsx` | ui | Renderiza calendário anual premium com animação de livro, day view e integração Firestore. | App profissional, dashboard, agenda mensal |
| FirebaseClientService | `src/services/FirebaseClientService.js` | application | CRUD de agendamentos e upload de avatar no Firebase Firestore e Storage, com fallback mock. | UpcomingClients, ClientSchedule, app cliente e profissional |
| FirebaseService | `src/firebase/FirebaseService.js` | infra | Singleton ESM que inicializa Firebase App, Firestore, Storage e Auth via Vite. | Toda integração Firebase do projeto |
| AnimatedMenuButton | `src/components/AnimatedMenuButton.jsx` | ui | Renderiza botão hambúrguer animado por Framer Motion. | Headers e sidebars SaaS |
| App | `src/App.jsx` | application | Controla o carregamento inicial e renderiza a página React principal. | Landing SaaS |
| AppController | `src/modules/AppController.js` | application | Inicializa PWA, dependências, rotas, navegação e ciclo de tela. | App cliente e profissional |
| AppHeader | `src/components/AppHeader.js` | ui | Renderiza header fixa premium com menu lateral responsivo e acessível. | Home, app cliente e app profissional |
| AppRouter | `src/modules/AppRouter.js` | application | Registra rotas e coordena troca de telas sem frameworks. | App cliente e profissional |
| AuthScreen | `src/screens/AuthScreen.js` | ui | Renderiza login/cadastro premium e entrada como visitante. | App cliente e profissional |
| AvatarUpload | `src/components/AvatarUpload.jsx` | ui | Controla preview local e upload visual de avatar com limpeza de Blob URL. | Sidebar, perfil profissional, onboarding |
| BaseComponent | `src/components/BaseComponent.js` | ui | Define contrato comum de renderização, bind e escape seguro para componentes. | Todos os componentes e telas |
| BottomNavigation | `src/components/BottomNavigation.js` | ui | Renderiza navegação inferior responsiva e acessível. | App cliente e profissional |
| ChatScreen | `src/screens/ChatScreen.js` | ui | Renderiza chat local com envio validado pelo serviço. | App cliente e profissional |
| Features | `src/components/Features.jsx` | ui | Renderiza seção de diferenciais premium com cards animados. | Landing SaaS |
| FirebaseAccessGuard | `src/firebase/FirebaseAccessGuard.js` | infra | Bloqueia inicialização de Firebase por padrão conforme regra DELIMA. | Infra, testes e futuras decisões de backend |
| FirebaseConfig | `src/firebase/config.js` | infra | Centraliza configuração Firebase vazia atrás do guard de segurança DELIMA. | Infra controlada |
| Footer | `src/components/Footer.jsx` | ui | Renderiza footer premium com links, redes e direitos reservados. | Landing SaaS |
| FeedCard | `src/components/FeedCard.js` | ui | Renderiza card de feed social com ações de curtida, comentário e agenda. | Feeds sociais, perfis e destaques |
| GlamContent | `src/assets/glamContent.js` | shared | Mapeia dados JSON da landing para ícones React reutilizáveis. | Landing SaaS |
| Header | `src/components/Header.jsx` | ui | Renderiza header fixa da landing com blur ao scroll e menu hambúrguer. | Landing SaaS |
| Hero | `src/components/Hero.jsx` | ui | Renderiza hero cinematográfico com CTA, estatísticas e mockup do sistema. | Landing SaaS |
| Home | `src/pages/Home.jsx` | ui | Orquestra a página inicial React da landing Agenda Glam. | Landing SaaS |
| HomeScreen | `src/screens/HomeScreen.js` | ui | Renderiza home com hero, stories, feed e interações sociais. | App cliente |
| ImageUploadPolicy | `src/services/ImageUploadPolicy.mjs` | application | Valida MIME type e tamanho de imagens antes do preview local. | Avatar, perfil profissional e uploads de imagem |
| Loader | `src/components/Loader.jsx` | ui | Renderiza loader sofisticado inicial com Framer Motion. | Landing SaaS e páginas futuras |
| ModalController | `src/components/ModalController.js` | ui | Controla abertura e fechamento de modais suaves e seguros. | Todos os fluxos com modal |
| MotionPresets | `src/animations/motionPresets.js` | ui | Centraliza presets de animação reutilizáveis do Framer Motion. | Componentes animados |
| PremiumSplash | `src/components/PremiumSplash.js` | ui | Renderiza splash screen premium e loader inicial. | App cliente e profissional |
| ProductShowcase | `src/components/ProductShowcase.jsx` | ui | Renderiza mockup premium de agenda, clientes e financeiro da landing SaaS. | Landing SaaS e páginas comerciais |
| ProfileScreen | `src/screens/ProfileScreen.js` | ui | Renderiza perfil de cliente e salão com portfólio visual. | App cliente e profissional |
| QueueScreen | `src/screens/QueueScreen.js` | ui | Renderiza fila em tempo real simulada com cleanup de timer. | App cliente e profissional |
| Sanitizer | `src/utils/Sanitizer.js` | shared | Normaliza texto e escapa HTML para renderização segura. | App cliente, app profissional, componentes UI |
| ScheduleScreen | `src/screens/ScheduleScreen.js` | ui | Renderiza formulário de agendamento e confirmação de horário. | App cliente e profissional |
| ScrollBlurController | `src/hooks/ScrollBlurController.js` | ui | Encapsula observação de scroll para estados de blur sem hook funcional solto. | Headers e barras fixas |
| Sidebar | `src/components/Sidebar.jsx` | ui | Renderiza menu lateral premium com overlay, avatar e navegação animada. | Landing SaaS e dashboards |
| SkeletonShowcase | `src/components/SkeletonShowcase.jsx` | ui | Renderiza skeleton loading premium para demonstrações de carregamento. | Landing SaaS e dashboards |
| SocialDataService | `src/services/SocialDataService.js` | application | Centraliza dados locais de feed, stories, chat, fila e agendamentos. | Protótipo cliente, profissional e testes |
| StaticServer | `scripts/StaticServer.js` | infra | Serve arquivos estáticos locais sem dependências externas para validação do PWA. | Desenvolvimento local |
| StoryRail | `src/components/StoryRail.js` | ui | Renderiza stories em vídeo com carregamento completo somente sob demanda. | Home, perfis e descoberta |
| Toast | `src/components/Toast.jsx` | ui | Renderiza toast sofisticado para feedback visual da landing. | Landing SaaS e dashboards |
| UpcomingClients | `src/components/UpcomingClients.jsx` | ui | Rail horizontal de cards de clientes agendados com status, avatar e scroll suave. | Home, app profissional, dashboard |

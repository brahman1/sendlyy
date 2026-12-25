// Portuguese guide content — hand-written per guide (not machine-generic).
// Brazilian Portuguese first (celular, computador, arquivos), without slang so Portugal readers follow too.
// Button names match the pt strings in public/i18n.js (Receber, Enviar, Baixar, Baixar tudo, Copiar, Tentar novamente).
const updatedAt = '2026-12-04';

module.exports = {
  '/transfert-fichier-iphone-vers-pc': {
    updatedAt,
    eyebrow: 'iPhone → PC',
    title: 'Transferir arquivos do iPhone para o PC sem cabo',
    heading: 'Como transferir arquivos do iPhone para o PC sem cabo',
    description: 'Envie PDFs, documentos, áudios e vídeos do iPhone para o PC pelo navegador: mesmo Wi-Fi, QR code ou código de 6 dígitos, sem iTunes e sem conta.',
    lead: 'Precisa passar um PDF, uma planilha ou uma gravação do iPhone para o computador? Com o Sendlyy, o Safari do iPhone e o navegador do PC se conectam diretamente pela rede local. Não é preciso cabo, iTunes, conta nem enviar o arquivo para a nuvem antes. Basta que os dois aparelhos estejam no mesmo Wi-Fi.',
    steps: [
      ['No PC: escolha Receber', 'Abra o Sendlyy no navegador do computador e toque em Receber. A página mostra um QR code e um código temporário de 6 dígitos. Deixe essa aba aberta durante toda a transferência.'],
      ['No iPhone: entre na sessão', 'Aponte a câmera do iPhone para o QR code e abra o link no Safari. Se preferir, abra o Sendlyy no iPhone, escolha Enviar e digite o código de 6 dígitos que aparece no PC.'],
      ['Escolha os arquivos no app Arquivos', 'Toque em Escolher arquivos. O iOS oferece a fototeca e o app Arquivos: navegue até a pasta certa, selecione um ou vários documentos e confirme o envio.'],
      ['Baixe no computador', 'Cada arquivo aparece na página do PC com o botão Baixar. Quando chegam vários, use Baixar tudo para obter um único ZIP.']
    ],
    sections: [
      {
        title: 'Onde estão os documentos do iPhone',
        paragraphs: [
          'Diferente das fotos, os documentos do iPhone ficam no app Arquivos, separados entre "No iPhone", iCloud Drive e outros serviços instalados. O seletor de arquivos do Safari dá acesso a esses locais.',
          'Se um documento estiver apenas no iCloud Drive, o iOS pode precisar baixá-lo para o aparelho antes de entregá-lo ao Sendlyy. Isso leva alguns instantes e exige internet no iPhone. Depois disso, a transferência para o PC é feita localmente.'
        ],
        bullets: [
          'PDFs, contratos e recibos digitalizados',
          'Arquivos do Pages, Numbers ou Keynote e documentos do Office',
          'Gravações do app Gravador e arquivos de áudio',
          'Arquivos ZIP e anexos salvos a partir do Mail'
        ]
      },
      {
        title: 'Salvar os arquivos recebidos no Windows',
        paragraphs: [
          'Receber um arquivo na página não é o mesmo que salvá-lo. Clique em Baixar em cada item, ou em Baixar tudo, e o navegador grava o resultado na pasta Downloads do Windows, a menos que você tenha escolhido outro local nas configurações.',
          'O Sendlyy não converte nem compacta nada: um arquivo .pages continua .pages, e um .m4a continua .m4a. Se o Windows não abrir algum formato da Apple, exporte o documento como PDF ou Word no iPhone antes de enviar.'
        ]
      },
      {
        title: 'Vários documentos de uma vez',
        paragraphs: [
          'Você pode selecionar vários arquivos na mesma tela e também usar + Adicionar mais arquivos antes de enviar. Para um lote grande, comece com um arquivo pequeno para confirmar que a conexão funciona.',
          'Durante o envio, mantenha o Safari em primeiro plano e a tela do iPhone ligada. Trocar de app ou bloquear o iPhone pode pausar ou interromper a transferência.'
        ]
      },
      {
        title: 'O iPhone não aparece no PC?',
        paragraphs: [
          'Confira se os dois aparelhos estão na mesma rede Wi-Fi e não um no 4G/5G. Redes de visitantes, de hotel ou corporativas muitas vezes isolam os aparelhos entre si. Nesse caso, ative o Acesso Pessoal do iPhone e conecte o PC a ele. Desative também a VPN e a Retransmissão Privada do iCloud durante o teste.',
          'Se a conexão direta não for possível, o Sendlyy mostra uma tela de ajuda com essas dicas e o botão Tentar novamente.'
        ],
        links: [{ label: 'Guia de solução de problemas de conexão', href: '/pt/depannage-connexion-webrtc' }]
      },
      {
        title: 'O que esta ferramenta não faz',
        paragraphs: [
          'O Sendlyy serve para transferências pontuais com os dois aparelhos ligados ao mesmo tempo. Ele não faz backup do iPhone, não guarda histórico e não deixa os arquivos disponíveis depois que a sessão termina. A sessão expira após 15 minutos.'
        ],
        links: [{ label: 'Transferir fotos do iPhone para o PC', href: '/pt/transfert-photo-iphone-pc' }]
      }
    ],
    faq: [
      ['Preciso instalar o iTunes ou um app no iPhone?', 'Não. Tudo acontece no Safari do iPhone e no navegador do PC. Não há app para instalar e nenhuma conta para criar.'],
      ['Funciona com um Mac em vez de um PC?', 'Sim. O processo é o mesmo em qualquer computador com um navegador atualizado: escolha Receber no Mac e Enviar no iPhone.'],
      ['Os arquivos passam pelo servidor do Sendlyy?', 'Não. O servidor só ajuda os aparelhos a se encontrarem. O conteúdo viaja diretamente entre eles por um canal WebRTC criptografado e não é armazenado.'],
      ['Posso fechar a página depois de enviar?', 'Só depois de baixar tudo no PC. Quando a página de recepção é fechada, os arquivos que ainda não foram baixados se perdem.'],
      ['Existe limite de tamanho?', 'O Sendlyy não impõe um limite fixo. Na prática, arquivos muito grandes dependem da estabilidade do Wi-Fi e de o iPhone ficar com a tela ligada até o fim.']
    ]
  },

  '/transfert-photo-iphone-pc': {
    updatedAt,
    eyebrow: 'Fotos iPhone → PC',
    title: 'Passar fotos do iPhone para o PC sem iTunes',
    heading: 'Como passar fotos do iPhone para o PC sem iTunes nem cabo',
    description: 'Envie fotos e vídeos do iPhone para o PC pelo mesmo Wi-Fi: escaneie o QR code, escolha as imagens e baixe no computador, sem iTunes, cabo ou nuvem.',
    lead: 'Quer copiar algumas fotos do iPhone para o computador sem mandar tudo por e-mail ou esperar a sincronização do iCloud? O Sendlyy conecta o iPhone ao PC pelo navegador, na mesma rede Wi-Fi. Você escolhe exatamente quais fotos e vídeos enviar, sem cabo USB e sem iTunes.',
    steps: [
      ['Abra a recepção no PC', 'No navegador do computador, abra o Sendlyy e escolha Receber. Um QR code e um código de 6 dígitos aparecem na tela.'],
      ['Escaneie com a câmera do iPhone', 'Abra a Câmera, aponte para o QR code e toque no link para abrir no Safari. Também é possível escolher Enviar no iPhone e digitar o código.'],
      ['Selecione as fotos e envie', 'Toque em Escolher arquivos, abra a Fototeca, marque as fotos e vídeos desejados e confirme. Mantenha o Safari aberto até o envio terminar.']
    ],
    sections: [
      {
        title: 'HEIC ou JPEG: o que chega ao computador',
        paragraphs: [
          'O iPhone costuma fotografar em HEIC. O Sendlyy não converte nem recompacta nada: envia exatamente o arquivo que o iOS entrega ao navegador. Dependendo dos seus ajustes e da forma de seleção, o próprio iOS pode entregar uma versão JPEG em vez do HEIC original.',
          'Se o Windows não abrir as fotos HEIC, instale a extensão de imagens HEIF da Microsoft ou use um visualizador compatível. Outra opção é ir em Ajustes > Câmera > Formatos e escolher "Mais Compatível" para as próximas fotos.'
        ]
      },
      {
        title: 'Escolher só as fotos que interessam',
        paragraphs: [
          'Ao contrário de importar a fototeca inteira, aqui você marca foto por foto. É prático para separar as imagens de um evento, as capturas de tela de um trabalho ou os documentos fotografados.'
        ],
        bullets: [
          'Faça um primeiro teste com uma única foto',
          'Envie os vídeos longos em um lote separado',
          'Mantenha a tela do iPhone ligada e o Safari em primeiro plano',
          'Confira o espaço livre no disco do PC antes de um lote grande'
        ]
      },
      {
        title: 'Pré-visualizar e baixar as imagens',
        paragraphs: [
          'Na página do PC, cada foto recebida aparece com uma pré-visualização quando o navegador consegue exibir o formato. Muitos navegadores no Windows não mostram prévia de HEIC, mas o arquivo chega normalmente.',
          'Clique em Baixar para salvar uma foto ou em Baixar tudo para receber um ZIP com o lote inteiro. O navegador pode pedir permissão para vários downloads: aceite para não perder nenhum arquivo.'
        ]
      },
      {
        title: 'Fotos que não chegam ao PC',
        paragraphs: [
          'Se a conexão não começar, confira a rede: os dois aparelhos precisam estar no mesmo Wi-Fi, e redes de visitantes ou de escritório podem bloquear a comunicação entre eles. Se o envio parar no meio, provavelmente o iPhone bloqueou a tela ou você trocou de app. Recarregue a página do PC se a sessão de 15 minutos tiver expirado.'
        ],
        links: [{ label: 'Resolver problemas de conexão', href: '/pt/depannage-connexion-webrtc' }]
      },
      {
        title: 'Não substitui um backup da fototeca',
        paragraphs: [
          'O Sendlyy é feito para transferências pontuais. Ele não sincroniza automaticamente, não guarda cópia das fotos e não mantém histórico. Para proteger a fototeca inteira, use uma solução de backup como o iCloud Fotos ou uma cópia completa no computador.',
          'Para documentos, PDFs e outros arquivos do app Arquivos, veja o guia específico.'
        ],
        links: [{ label: 'Transferir arquivos do iPhone para o PC', href: '/pt/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['A qualidade das fotos diminui?', 'Não por causa do Sendlyy, que não aplica compressão. O arquivo recebido é o que o iOS entregou na seleção.'],
      ['Preciso do iTunes ou do app Dispositivos Apple?', 'Não. Basta o Safari no iPhone e um navegador atualizado no PC.'],
      ['Posso enviar vídeos também?', 'Sim. Vídeos aparecem na mesma Fototeca. Por serem maiores, mantenha a tela do iPhone ligada até o fim do envio.'],
      ['As fotos ficam salvas em algum servidor?', 'Não. Elas vão direto do iPhone para o PC por um canal criptografado. O servidor só ajuda os aparelhos a se encontrarem.'],
      ['Funciona com o PC em outra casa ou outra rede?', 'Não é garantido. O Sendlyy não usa servidor de retransmissão, então os dois aparelhos precisam se alcançar pela rede local.']
    ]
  },

  '/transfert-fichier-android-pc': {
    updatedAt,
    eyebrow: 'Android → PC',
    title: 'Transferir arquivos do Android para o PC sem cabo',
    heading: 'Como transferir arquivos do celular Android para o PC sem cabo',
    description: 'Passe fotos, vídeos, PDFs e áudios do celular Android para o computador pelo navegador, sem cabo USB, sem Bluetooth e sem instalar aplicativo.',
    lead: 'Com o cabo USB, é preciso escolher o modo de transferência de arquivos no Android e procurar as pastas no Windows. Com o Sendlyy, o navegador do celular e o do computador se conectam pela rede Wi-Fi e você envia só o que quiser. Funciona com Samsung, Motorola, Xiaomi, Pixel e outras marcas, desde que o navegador esteja atualizado.',
    steps: [
      ['Gere a sessão no computador', 'Abra o Sendlyy no PC e escolha Receber. Aparecem um QR code e um código de 6 dígitos válidos por 15 minutos.'],
      ['Escaneie com o celular Android', 'Use a câmera ou o leitor de QR code do Android para abrir o link no navegador. Sem câmera? Abra o Sendlyy no celular, escolha Enviar e digite o código.'],
      ['Escolha os arquivos e envie', 'Toque em Escolher arquivos. O Android abre a galeria ou o gerenciador de arquivos; marque os itens e confirme o envio.'],
      ['Baixe no PC', 'Clique em Baixar em cada arquivo, ou em Baixar tudo para receber um ZIP com todos.']
    ],
    sections: [
      {
        title: 'Encontrar os arquivos no seletor do Android',
        paragraphs: [
          'Quem mostra os arquivos é o próprio Android. Dependendo da versão e da marca, o seletor abre primeiro as fotos recentes; use o menu para navegar até Downloads, Documentos ou o armazenamento interno.',
          'Para marcar vários itens, em geral basta tocar e segurar o primeiro arquivo e depois tocar nos outros. Se o seletor só permitir um arquivo por vez, use + Adicionar mais arquivos antes de enviar.'
        ],
        bullets: [
          'Fotos da câmera e capturas de tela',
          'Vídeos gravados no celular',
          'PDFs e documentos baixados',
          'Áudios, gravações e arquivos ZIP'
        ]
      },
      {
        title: 'Navegadores Android que funcionam',
        paragraphs: [
          'O Sendlyy usa WebRTC, presente nos navegadores modernos. O Chrome, o Samsung Internet e o Firefox atualizados funcionam bem. Se o seu navegador for antigo ou muito limitado, atualize-o pela Play Store antes de tentar.',
          'No computador, vale o mesmo: Chrome, Edge, Firefox ou Safari em versão recente.'
        ]
      },
      {
        title: 'Sendlyy, cabo USB ou Quick Share?',
        paragraphs: [
          'O cabo USB continua útil para copiar pastas inteiras ou quando não há Wi-Fi. O Quick Share do Google também liga Android e Windows, mas exige instalar o programa no PC. O Sendlyy funciona sem instalação, inclusive em um computador que não é seu, e não precisa de conta.',
          'A desvantagem: os dois aparelhos precisam estar ligados, na mesma rede e com a página aberta ao mesmo tempo.'
        ]
      },
      {
        title: 'Economia de bateria e envio interrompido',
        paragraphs: [
          'Muitos aparelhos Android suspendem o navegador quando a tela apaga ou quando o modo de economia de bateria está ativo. Para lotes grandes, desative a economia de energia durante o envio e mantenha o navegador em primeiro plano até a mensagem de sucesso.'
        ]
      },
      {
        title: 'Android e PC não se conectam',
        paragraphs: [
          'Verifique se o celular não saiu do Wi-Fi para os dados móveis e se o PC está na mesma rede. Em Wi-Fi de visitantes ou de empresa, ative o roteador Wi-Fi (ponto de acesso) do celular e conecte o PC a ele: a transferência continua local. Desligue VPNs e proxies nos dois aparelhos.'
        ],
        links: [{ label: 'Solução de problemas de conexão', href: '/pt/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Preciso ativar o Bluetooth?', 'Não. A conexão usa a rede Wi-Fi local, não o Bluetooth.'],
      ['Tenho que instalar um app no Android?', 'Não. O navegador do celular já basta.'],
      ['Dá para mandar do PC para o celular?', 'Sim. Abra Receber no celular e Enviar no computador, digitando o código exibido no celular.'],
      ['Os arquivos perdem qualidade?', 'Não. O Sendlyy envia o arquivo original, sem compressão nem conversão.'],
      ['Funciona com o celular no 4G e o PC no Wi-Fi?', 'Em geral, não. Os dois aparelhos precisam estar na mesma rede local para se conectar diretamente.'],
      ['Onde ficam os arquivos no Windows?', 'Na pasta Downloads, ou no local definido nas configurações do navegador. O Sendlyy não guarda cópia, então baixe tudo antes de fechar a página.']
    ]
  },

  '/alternative-airdrop-windows': {
    updatedAt,
    eyebrow: 'Alternativa ao AirDrop',
    title: 'Alternativa ao AirDrop para Windows e Android',
    heading: 'Uma alternativa ao AirDrop para Windows, Android e iPhone',
    description: 'Envie arquivos entre iPhone, Android, Windows e Mac como no AirDrop, direto pelo navegador e pela rede Wi-Fi local, sem app e sem conta.',
    lead: 'O AirDrop é ótimo entre iPhone, iPad e Mac, mas não funciona com Windows nem com Android. O Sendlyy oferece algo parecido dentro do navegador: um aparelho abre a recepção, o outro escaneia o QR code e os arquivos vão direto de um para o outro pela rede local.',
    steps: [
      ['Abra Receber no aparelho de destino', 'Pode ser um PC com Windows, um Mac, um celular Android ou um iPhone. Ele mostra o QR code e o código de 6 dígitos.'],
      ['Conecte o aparelho que envia', 'Escaneie o QR code, abra o link ou escolha Enviar e digite o código. Os dois precisam estar no mesmo Wi-Fi.'],
      ['Envie arquivos ou texto', 'Selecione os arquivos, ou cole um texto, e envie. No destino, use Baixar, Baixar tudo ou Copiar.']
    ],
    sections: [
      {
        title: 'Onde o AirDrop não chega',
        paragraphs: [
          'O AirDrop está integrado aos sistemas da Apple e só conversa com aparelhos Apple. Para quem tem iPhone e PC com Windows, ou um Android e um Mac, falta uma ponte. O Sendlyy usa o navegador, que existe em todos esses sistemas, como ponto de encontro.',
          'Isso é útil em casas e escritórios com aparelhos misturados: o notebook do trabalho com Windows, o iPhone pessoal, o Android de outra pessoa da família. Ninguém precisa instalar nada nem entrar em uma conta; basta abrir o mesmo endereço nos dois aparelhos.'
        ]
      },
      {
        title: 'Combinações de aparelhos possíveis',
        paragraphs: [
          'Qualquer aparelho pode ser o que recebe, desde que abra a página Receber. Alguns exemplos:'
        ],
        bullets: [
          'iPhone → PC com Windows',
          'Android → Mac',
          'PC → iPhone ou Android',
          'Android ↔ iPhone',
          'PC ↔ PC, por exemplo entre um notebook e um desktop'
        ]
      },
      {
        title: 'Diferenças práticas em relação ao AirDrop',
        paragraphs: [
          'O Sendlyy não detecta aparelhos próximos automaticamente: a ligação é feita pelo QR code ou pelo código de 6 dígitos. Ele também não usa Bluetooth; os dois aparelhos precisam estar na mesma rede local.',
          'Em compensação, o que você envia chega no formato original, sem compressão, e a transferência é criptografada de ponta a ponta pelo WebRTC.'
        ],
        bullets: [
          'É preciso abrir a página nos dois aparelhos',
          'A sessão expira após 15 minutos',
          'Os arquivos chegam na página e você escolhe quando baixar',
          'Nenhuma conta, nenhum app e nenhuma cópia na nuvem'
        ]
      },
      {
        title: 'Quando outra ferramenta faz mais sentido',
        paragraphs: [
          'Entre dois aparelhos Apple próximos, o AirDrop continua sendo o mais simples. Se a outra pessoa não estiver disponível no mesmo momento, um e-mail ou um link do Google Drive é mais adequado, já que o Sendlyy não guarda os arquivos para depois. E para um backup completo do celular, use a ferramenta do fabricante.'
        ],
        links: [{ label: 'Transferir entre Android e iPhone', href: '/pt/transfert-fichier-android-iphone' }]
      },
      {
        title: 'Rede que impede a conexão direta',
        paragraphs: [
          'Como não há servidor de retransmissão, a rede precisa permitir que os aparelhos se vejam. Wi-Fi de hotel, escola ou empresa costuma isolar os aparelhos. A solução mais simples é ativar o ponto de acesso do celular e conectar o computador a ele. Nesse caso, o Sendlyy mostra uma tela de ajuda com os passos.'
        ],
        links: [{ label: 'Resolver problemas de conexão', href: '/pt/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['O Sendlyy substitui todas as funções do AirDrop?', 'Não. Ele cobre o envio direto de arquivos e texto entre sistemas diferentes, mas não a detecção automática de aparelhos próximos nem o funcionamento sem rede.'],
      ['Funciona no Windows 10 e no Windows 11?', 'Sim, em um navegador atualizado como Chrome, Edge ou Firefox.'],
      ['Preciso criar uma conta?', 'Não. As sessões são temporárias e anônimas.'],
      ['Funciona sem internet?', 'Os aparelhos precisam de acesso ao site para abrir a sessão. Depois, os arquivos circulam diretamente pela rede local.'],
      ['Posso enviar para alguém em outra cidade?', 'Não é essa a proposta. Sem servidor de retransmissão, a conexão entre redes diferentes não é garantida; para isso, prefira e-mail ou armazenamento na nuvem.'],
      ['E entre um Mac e um PC com Windows?', 'Também funciona. Abra Receber no computador de destino e, no outro, escolha Enviar e digite o código de 6 dígitos ou abra o link da sessão.']
    ]
  },

  '/transfert-fichier-pc-telephone': {
    updatedAt,
    eyebrow: 'PC → celular',
    title: 'Transferir arquivos do PC para o celular sem cabo',
    heading: 'Como transferir arquivos do computador para o celular sem cabo',
    description: 'Envie PDFs, músicas, fotos e documentos do PC para o celular Android ou iPhone pelo Wi-Fi: abra Receber no celular, digite o código no PC e envie.',
    lead: 'Mandar um arquivo do computador para o celular costuma virar uma mensagem para si mesmo no WhatsApp ou um e-mail. Com o Sendlyy, você inverte os papéis: o celular recebe, o computador envia, e o arquivo passa direto pela rede Wi-Fi, sem cabo e sem nuvem.',
    steps: [
      ['No celular: escolha Receber', 'Abra o Sendlyy no navegador do celular e toque em Receber. Anote o código de 6 dígitos que aparece abaixo do QR code.'],
      ['No PC: escolha Enviar e digite o código', 'Abra o Sendlyy no computador, escolha Enviar e digite o código do celular. Também é possível abrir no PC o link exibido pelo celular.'],
      ['Selecione os arquivos no computador', 'Clique em Escolher arquivos, selecione um ou vários itens e clique em Enviar.'],
      ['Baixe no celular', 'No celular, toque em Baixar em cada arquivo ou em Baixar tudo para um ZIP.']
    ],
    sections: [
      {
        title: 'Por que o celular fica com a tela Receber',
        paragraphs: [
          'O aparelho que recebe é sempre o que cria a sessão. Como a webcam do PC não serve bem para ler QR codes, o caminho mais fácil é digitar no computador o código de 6 dígitos mostrado no celular.',
          'Outra opção é usar Copiar link no celular e abrir esse endereço no computador, por exemplo se você já tiver uma forma de passar o link. Na prática, digitar seis números costuma ser mais rápido.'
        ]
      },
      {
        title: 'Onde o arquivo fica no celular',
        paragraphs: [
          'Depois de tocar em Baixar, quem decide o destino é o sistema do celular.'
        ],
        bullets: [
          'Android: normalmente na pasta Downloads, acessível pelo app Arquivos ou pelo gerenciador da marca',
          'iPhone: o Safari salva na pasta Downloads do app Arquivos; fotos e vídeos podem depois ser salvos na Fototeca',
          'Um ZIP recebido com Baixar tudo pode ser aberto pelo app Arquivos nos dois sistemas'
        ]
      },
      {
        title: 'Exemplos do dia a dia',
        paragraphs: [
          'Algumas situações em que enviar do PC para o celular é útil:'
        ],
        bullets: [
          'Um cartão de embarque ou ingresso em PDF para mostrar no celular',
          'Músicas ou áudios para ouvir fora de casa',
          'Fotos editadas no computador para postar pelo celular',
          'Uma apresentação para revisar no caminho'
        ]
      },
      {
        title: 'Manter o celular acordado durante o download',
        paragraphs: [
          'Agora é o celular que precisa ficar atento. Se a tela apagar ou você trocar de app, o navegador pode ser pausado e a transferência para. Deixe a tela ligada, de preferência com o carregador conectado em envios grandes, e só saia da página depois de baixar os arquivos.',
          'Antes de mandar vídeos ou pastas compactadas grandes, confira também o espaço livre no celular. Se o armazenamento estiver cheio, o download pode falhar mesmo com a transferência concluída.'
        ]
      },
      {
        title: 'O computador não encontra o celular',
        paragraphs: [
          'Confira se o celular está no Wi-Fi e não nos dados móveis. Se o código foi recusado, a sessão pode ter expirado após 15 minutos: toque de novo em Receber para gerar outro. Em redes de visitantes ou corporativas, use o roteador Wi-Fi do próprio celular e conecte o PC a ele.'
        ],
        links: [{ label: 'Guia de solução de problemas', href: '/pt/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Preciso instalar um app no celular?', 'Não. Um navegador atualizado no Android ou no iPhone é suficiente.'],
      ['Posso enviar vários arquivos de uma vez?', 'Sim. Selecione vários arquivos no PC; no celular, Baixar tudo cria um único ZIP.'],
      ['Também dá para mandar texto do PC para o celular?', 'Sim. No PC, use + Adicionar texto, cole um link ou uma nota e envie. No celular, o texto aparece com o botão Copiar.'],
      ['O arquivo fica guardado em algum lugar?', 'Não. Ele vai direto para o celular e não é armazenado no servidor. Depois que a página é fechada, não há histórico.'],
      ['Funciona entre dois computadores?', 'Sim. O mesmo processo vale de PC para PC: Receber em um, Enviar no outro.']
    ]
  },

  '/transfert-fichier-android-iphone': {
    updatedAt,
    eyebrow: 'Android ↔ iPhone',
    title: 'Transferir arquivos do Android para o iPhone',
    heading: 'Como transferir arquivos e fotos entre Android e iPhone',
    description: 'Passe fotos, vídeos e arquivos do Android para o iPhone, ou do iPhone para o Android, pelo navegador e pelo mesmo Wi-Fi, sem app, cabo ou Bluetooth.',
    lead: 'Android e iPhone não compartilham arquivos entre si por padrão: o AirDrop é exclusivo da Apple e o Quick Share é do mundo Android. O Sendlyy cria uma ponte pelo navegador. Um celular recebe, o outro envia, e as fotos ou documentos passam diretamente pela rede Wi-Fi.',
    steps: [
      ['Abra Receber no celular de destino', 'Para passar fotos do Android para o iPhone, abra o Sendlyy no Safari do iPhone e toque em Receber. Para o sentido contrário, faça isso no Android.'],
      ['Escaneie com o outro celular', 'Com a câmera do celular que envia, leia o QR code e abra o link. Ou escolha Enviar e digite o código de 6 dígitos.'],
      ['Escolha e envie', 'Toque em Escolher arquivos, marque as fotos, vídeos ou documentos e envie. Mantenha as duas telas ligadas.'],
      ['Salve no celular que recebe', 'Toque em Baixar em cada item, ou em Baixar tudo para um ZIP.']
    ],
    sections: [
      {
        title: 'Por que os dois sistemas não se entendem',
        paragraphs: [
          'Cada fabricante criou sua própria forma de compartilhamento por proximidade, e elas não são compatíveis. O Bluetooth também não resolve: o iPhone não aceita receber arquivos comuns de um Android por Bluetooth. O navegador é o terreno comum entre os dois.'
        ]
      },
      {
        title: 'Passar fotos do Android para o iPhone',
        paragraphs: [
          'Esse é o pedido mais comum: passar fotos do Android para o iPhone de um amigo ou para o seu novo aparelho. Abra Receber no iPhone e envie do Android.',
          'Depois de baixar no iPhone, as fotos vão para a pasta Downloads do app Arquivos. Para que apareçam no app Fotos, abra cada imagem e use Compartilhar > Salvar Imagem. Os arquivos chegam no formato original: um JPEG do Android continua JPEG.',
          'Se você baixou um ZIP com Baixar tudo, toque nele no app Arquivos para descompactar.'
        ]
      },
      {
        title: 'Do iPhone para o Android',
        paragraphs: [
          'No sentido inverso, lembre-se de que o iPhone pode enviar fotos em HEIC. A maioria dos Android recentes abre HEIC, mas alguns aparelhos ou apps antigos não. Se precisar de JPEG, ajuste o formato da câmera do iPhone para "Mais Compatível" antes de fotografar.'
        ]
      },
      {
        title: 'Trocar de celular: use o Transferir para iOS',
        paragraphs: [
          'Se você está migrando de um Android para um iPhone novo e quer levar contatos, mensagens, fotos e contas, o Sendlyy não é a ferramenta certa. O app Transferir para iOS, da Apple, foi feito para essa migração completa durante a configuração do iPhone.',
          'O Sendlyy é para o dia a dia: enviar algumas fotos para um amigo com outro sistema, ou passar um PDF de um celular para o outro.'
        ]
      },
      {
        title: 'Comparação com WhatsApp e e-mail',
        paragraphs: [
          'Mandar fotos pelo WhatsApp é prático, mas as imagens podem ser compactadas, a menos que sejam enviadas como documento. O e-mail tem limites de tamanho de anexo. O Sendlyy envia o arquivo original e não deixa cópia em lugar nenhum, mas exige que os dois celulares estejam juntos, na mesma rede.'
        ]
      },
      {
        title: 'Dois celulares que não se conectam',
        paragraphs: [
          'Verifique se os dois estão no mesmo Wi-Fi, e não um deles no 4G/5G. Sem Wi-Fi disponível ou numa rede de visitantes, ative o ponto de acesso em um dos celulares e conecte o outro a ele. Desative VPN e Retransmissão Privada do iCloud durante a transferência.'
        ],
        links: [{ label: 'Solução de problemas de conexão', href: '/pt/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Preciso instalar algum app nos celulares?', 'Não. O Safari no iPhone e o Chrome, ou outro navegador atualizado, no Android são suficientes.'],
      ['As fotos perdem qualidade?', 'Não. O Sendlyy não compacta nem converte os arquivos.'],
      ['Posso passar todos os meus dados para um iPhone novo?', 'Para uma migração completa, use o app Transferir para iOS da Apple. O Sendlyy serve para envios pontuais.'],
      ['Funciona por Bluetooth?', 'Não. A conexão é feita pela rede Wi-Fi local, não pelo Bluetooth.'],
      ['Dá para mandar vídeos longos?', 'Sim, sem limite fixo do Sendlyy. Mantenha as duas telas ligadas e os navegadores abertos até o fim.']
    ]
  },

  '/partage-texte-entre-appareils': {
    updatedAt,
    eyebrow: 'Texto entre aparelhos',
    title: 'Compartilhar texto e links entre celular e PC',
    heading: 'Como compartilhar texto e links entre o celular e o computador',
    description: 'Envie um link, um endereço ou uma nota do celular para o PC, ou do PC para o celular, e copie com um toque. Sem e-mail para si mesmo e sem conta.',
    lead: 'Quantas vezes você já mandou um link para si mesmo por WhatsApp ou e-mail só para abri-lo no computador? Com o Sendlyy, basta colar o texto em um aparelho e ele aparece no outro, com um botão Copiar. Funciona do celular para o PC, do PC para o celular e entre dois celulares.',
    steps: [
      ['Abra Receber onde o texto deve chegar', 'No aparelho que vai receber o texto, abra o Sendlyy e escolha Receber.'],
      ['Conecte o outro aparelho', 'Escaneie o QR code com o celular, abra o link ou escolha Enviar e digite o código de 6 dígitos.'],
      ['Cole e envie o texto', 'Toque em + Adicionar texto, digite ou cole o conteúdo e toque em Enviar. No aparelho que recebe, toque em Copiar.']
    ],
    sections: [
      {
        title: 'O que vale a pena enviar como texto',
        paragraphs: [
          'A função de texto é feita para trechos curtos que seriam chatos de digitar de novo no outro aparelho:'
        ],
        bullets: [
          'Um link longo encontrado no celular para abrir no PC',
          'Um endereço para colar no aplicativo de mapas',
          'Um código de rastreamento ou um número de pedido',
          'Uma lista de compras ou uma nota rápida',
          'Um trecho de texto para colar em um documento'
        ]
      },
      {
        title: 'O texto vai de quem envia para quem recebe',
        paragraphs: [
          'O sentido é sempre o mesmo dos arquivos: o texto sai do aparelho que escolheu Enviar e aparece no que abriu Receber, na área Texto compartilhado. Para mandar no sentido contrário, crie uma nova sessão invertendo os papéis.'
        ]
      },
      {
        title: 'Texto e arquivos juntos',
        paragraphs: [
          'Na mesma sessão, você pode enviar um texto e alguns arquivos. Por exemplo: algumas fotos de um produto e o link da loja, ou um PDF e uma observação sobre ele. Cada item aparece separado na tela de recepção.',
          'O texto não vira arquivo: ele aparece direto na página, pronto para copiar. Já as fotos e documentos ganham o botão Baixar, como em qualquer outra transferência.'
        ]
      },
      {
        title: 'Senhas e dados sensíveis',
        paragraphs: [
          'O texto viaja criptografado entre os aparelhos e não fica salvo no servidor. Mesmo assim, ele aparece em claro na tela de quem recebe e pode ficar na área de transferência depois de copiado. Evite enviar senhas para computadores compartilhados ou públicos e feche a página quando terminar.',
          'Para guardar senhas de forma duradoura, um gerenciador de senhas é mais adequado.'
        ]
      },
      {
        title: 'Quando o outro aparelho está longe',
        paragraphs: [
          'O Sendlyy não guarda o texto para depois nem tem histórico. Se o outro aparelho estiver desligado ou em outra rede, um aplicativo de notas sincronizado ou um e-mail são opções melhores.',
          'Também não existe área de transferência compartilhada permanente: cada envio exige que os dois aparelhos estejam com a página aberta ao mesmo tempo. Para copiar textos o dia inteiro entre os mesmos aparelhos, uma ferramenta de sincronização instalada pode ser mais prática.'
        ]
      },
      {
        title: 'Texto que não aparece do outro lado',
        paragraphs: [
          'Se nada chega, normalmente a conexão nem chegou a ser criada. Confira se os dois aparelhos estão no mesmo Wi-Fi, se a sessão não expirou e se não há VPN ativa.'
        ],
        links: [
          { label: 'Resolver problemas de conexão', href: '/pt/depannage-connexion-webrtc' },
          { label: 'Transferir arquivos do PC para o celular', href: '/pt/transfert-fichier-pc-telephone' }
        ]
      }
    ],
    faq: [
      ['O texto fica salvo em algum lugar?', 'Não. Ele aparece só na sessão aberta e não é armazenado no servidor. Ao fechar a página, ele desaparece.'],
      ['Preciso criar uma conta?', 'Não. Nenhuma conta nem app é necessário.'],
      ['Posso enviar texto do PC para o celular?', 'Sim. Abra Receber no celular e Enviar no PC, digitando o código mostrado no celular.'],
      ['Existe limite de tamanho para o texto?', 'A função foi pensada para links e notas. Para um texto muito longo, salve-o em um arquivo e envie o arquivo.'],
      ['Funciona entre dois celulares?', 'Sim. Abra Receber em um celular e escaneie o QR code com o outro. O texto aparece com o botão Copiar, como no computador.']
    ]
  },

  '/depannage-connexion-webrtc': {
    updatedAt,
    eyebrow: 'Solução de problemas',
    title: 'Sendlyy não conecta? Guia de solução de problemas',
    heading: 'Os dois aparelhos não se conectam: como resolver',
    description: 'Sessão expirada, Wi-Fi de visitantes, VPN, Retransmissão Privada ou tela bloqueada: entenda por que os aparelhos não se conectam e como resolver.',
    lead: 'O Sendlyy liga os aparelhos diretamente pela rede local, sem servidor intermediário para os arquivos. Quando a conexão não acontece, a causa quase sempre está na rede ou no navegador: sessão expirada, aparelhos em redes diferentes, Wi-Fi que isola os aparelhos, VPN ativa ou página em segundo plano. Siga as etapas abaixo na ordem.',
    steps: [
      ['Comece com uma sessão nova', 'No aparelho que recebe, recarregue a página e escolha Receber outra vez. Use somente o QR code ou o código novo; códigos antigos não funcionam mais.'],
      ['Coloque os dois aparelhos na mesma rede', 'Nas configurações de Wi-Fi, confira o nome da rede em cada aparelho. Desative os dados móveis do celular se ele alternar sozinho para o 4G/5G.'],
      ['Desative VPN, proxy e Retransmissão Privada', 'Desligue temporariamente esses recursos nos dois aparelhos e tente de novo.'],
      ['Se ainda falhar, use o ponto de acesso do celular', 'Ative o roteador Wi-Fi do celular, conecte o computador a essa rede e crie uma nova sessão.']
    ],
    sections: [
      {
        title: 'Reconhecer a tela de ajuda do Sendlyy',
        paragraphs: [
          'Quando a conexão direta não é possível, o Sendlyy mostra a mensagem "Os dois aparelhos não se encontram", seguida de uma lista de dicas: mesma rede Wi-Fi, ponto de acesso do celular em redes de visitantes, VPN e Retransmissão Privada desativadas, página aberta e tela ligada.',
          'Depois de aplicar uma dica, toque em Tentar novamente. O link Guia de solução de problemas leva a esta página.'
        ]
      },
      {
        title: 'Sessão expirada ou código antigo',
        paragraphs: [
          'Cada sessão dura 15 minutos. Depois disso, o QR code e o código de 6 dígitos deixam de valer e a página pode mostrar "Sessão expirada". Também acontece de escanear uma foto antiga do QR code ou um link de uma tentativa anterior. A solução é sempre a mesma: escolha Receber de novo e use o código novo.'
        ]
      },
      {
        title: 'Redes diferentes e isolamento entre aparelhos',
        paragraphs: [
          'Os dois aparelhos precisam se alcançar pela rede local. Se o celular está no 4G/5G e o computador no Wi-Fi de casa, eles estão em redes diferentes e a conexão direta geralmente falha. O mesmo vale para um roteador com duas redes separadas, como uma rede principal e uma rede de visitantes.',
          'Muitas redes de visitantes, hotéis, escolas, universidades e empresas ativam o isolamento de clientes: cada aparelho acessa a internet, mas não enxerga os outros aparelhos da mesma rede. Nesses casos, o Sendlyy não tem como estabelecer a ligação.'
        ]
      },
      {
        title: 'Usar o roteador do celular, passo a passo',
        paragraphs: [
          'O ponto de acesso do celular cria uma pequena rede particular em que os aparelhos se enxergam. Os arquivos continuam passando localmente entre eles.'
        ],
        bullets: [
          'iPhone: Ajustes > Acesso Pessoal > ative Permitir Outros Conectarem',
          'Android: Configurações > Rede e internet (ou Conexões) > Ponto de acesso e ancoragem; os nomes variam por marca',
          'No computador, conecte-se ao Wi-Fi criado pelo celular, com a senha mostrada nessa tela',
          'Abra Receber em um aparelho, conecte o outro e envie',
          'Desative o ponto de acesso no fim; o tráfego de internet do computador usa os dados móveis enquanto ele estiver ligado'
        ]
      },
      {
        title: 'VPN, proxy e Retransmissão Privada do iCloud',
        paragraphs: [
          'Uma VPN desvia o tráfego por outro caminho e pode esconder os endereços locais de que o Sendlyy precisa. Proxies de empresa e alguns antivírus com filtro de rede têm o mesmo efeito. No iPhone, a Retransmissão Privada do iCloud fica em Ajustes > [seu nome] > iCloud. Desative esses recursos só durante a transferência e reative depois.'
        ]
      },
      {
        title: 'Navegador em segundo plano, tela bloqueada ou desatualizado',
        paragraphs: [
          'Celulares pausam páginas que não estão visíveis. Se você trocar de app, bloquear a tela ou ativar a economia de bateria, a conexão pode cair no meio do envio. Mantenha as duas páginas abertas e a tela ligada até o fim.',
          'Um navegador muito antigo pode não suportar WebRTC corretamente. Atualize o Safari junto com o iOS e o Chrome, Edge ou Firefox pela loja ou pelo menu de atualização.'
        ],
        links: [
          { label: 'Central de ajuda do Sendlyy', href: '/pt/aide' },
          { label: 'Voltar para o Sendlyy', href: '/pt' }
        ]
      }
    ],
    faq: [
      ['Por que o Sendlyy não usa um servidor de retransmissão?', 'Para que os arquivos nunca passem por um servidor intermediário. A consequência é que algumas redes restritivas não permitem a transferência; nesses casos, o ponto de acesso do celular costuma resolver.'],
      ['O ponto de acesso consome meu plano de dados?', 'A transferência entre os aparelhos é local. Mas, enquanto o computador estiver conectado ao celular, o resto do tráfego de internet dele usa os dados móveis.'],
      ['A conexão funcionou, mas o envio parou no meio. Por quê?', 'Normalmente a tela do celular bloqueou ou o navegador foi para segundo plano. Recomece com uma sessão nova e mantenha as duas telas ligadas.'],
      ['O código de 6 dígitos é recusado. O que fazer?', 'A sessão provavelmente expirou ou o código foi digitado errado. Escolha Receber de novo no aparelho de destino e use o novo código.'],
      ['Funciona entre duas casas diferentes?', 'Não é garantido. O Sendlyy foi feito para aparelhos na mesma rede local.'],
      ['Meus arquivos ficam no servidor se a conexão falhar?', 'Não. O servidor só ajuda os aparelhos a se encontrarem e nunca armazena arquivos.']
    ]
  },

  '/comparatif-localsend-pairdrop-snapdrop': {
    updatedAt,
    eyebrow: 'Comparativo',
    title: 'Sendlyy, LocalSend, PairDrop ou Snapdrop: qual escolher?',
    heading: 'Sendlyy vs LocalSend vs PairDrop vs Snapdrop: comparativo honesto',
    description: 'Comparativo honesto de quatro ferramentas grátis para passar arquivos sem cabo: instalação, detecção de aparelhos, uso sem internet e redes bloqueadas.',
    lead: 'Sendlyy, LocalSend, PairDrop e Snapdrop servem para enviar arquivos de um aparelho para outro sem cabo e sem conta. Mas eles não funcionam do mesmo jeito, e a melhor escolha depende da sua situação: você pode instalar um app? Tem internet? A sua rede deixa passar conexões diretas? Se você procura uma alternativa ao Snapdrop ou está em dúvida entre LocalSend e PairDrop, este comparativo responde com franqueza, inclusive quando outra ferramenta se sai melhor que o Sendlyy.',
    steps: [
      ['Veja se dá para instalar um app', 'Em um computador do trabalho, um PC compartilhado ou o celular de um parente, instalar algo costuma ser impossível ou indesejado. Nesse caso, descarte o LocalSend e fique com uma ferramenta que funcione no navegador.'],
      ['Confira se há internet', 'Sem nenhuma conexão com a internet, só o LocalSend funciona, porque ele encontra os aparelhos diretamente na rede local. Sendlyy, PairDrop e Snapdrop precisam de internet para abrir a página e colocar os aparelhos em contato.'],
      ['Leve a rede em conta', 'Wi-Fi de visitantes, de hotel ou de empresa costuma bloquear conexões diretas. Nesse caso, o Sendlyy se recusa a fazer seus arquivos passarem por um servidor e sugere o ponto de acesso do celular; o PairDrop pode usar um servidor de retransmissão, dependendo da instância.'],
      ['Teste com um arquivo pequeno', 'Seja qual for a ferramenta, envie primeiro uma foto para confirmar que os dois aparelhos se enxergam e só depois faça o envio grande, com as telas ligadas.']
    ],
    sections: [
      {
        title: 'Tabela comparativa das quatro ferramentas',
        paragraphs: ['A tabela resume as diferenças que importam na hora de enviar um arquivo. As quatro ferramentas são gratuitas e nenhuma pede conta. Os recursos dos outros projetos podem mudar: confira o site oficial de cada um antes de decidir.'],
        table: {
          caption: 'Comparação entre Sendlyy, LocalSend, PairDrop e Snapdrop',
          head: ['Critério', 'Sendlyy', 'LocalSend', 'PairDrop', 'Snapdrop'],
          rows: [
            ['Instalação', 'Nenhuma, no navegador', 'App em cada aparelho', 'Nenhuma, no navegador (instalável)', 'Nenhuma, no navegador'],
            ['Encontrar o outro aparelho', 'QR code ou código de 6 dígitos', 'Detecção automática na rede local', 'Detecção automática, aparelhos pareados ou código de sala', 'Detecção automática na mesma rede'],
            ['Sem internet', 'Não', 'Sim, só na rede local', 'Não', 'Não'],
            ['Rede que bloqueia a conexão direta', 'Sem retransmissão: o arquivo nunca passa por um servidor', 'Os aparelhos precisam se enxergar na rede local', 'Retransmissão possível, dependendo da instância', 'Depende da instância'],
            ['Compartilhar texto', 'Sim', 'Sim', 'Sim', 'Sim'],
            ['Conta', 'Nenhuma', 'Nenhuma', 'Nenhuma', 'Nenhuma'],
            ['Código-fonte', 'Não publicado', 'Código aberto', 'Código aberto', 'Código aberto']
          ]
        }
      },
      {
        title: 'Quando escolher o Sendlyy',
        paragraphs: ['O Sendlyy é ideal para um envio pontual entre dois aparelhos que não se conhecem: de um iPhone para um PC com Windows, do celular de um amigo para o seu, de um computador de mesa para um smartphone. Basta abrir o site, escanear o QR code ou digitar o código de seis dígitos. Nada para instalar, nada para configurar.', 'Os arquivos vão direto de um navegador para o outro. O Sendlyy não os armazena nem os retransmite: se a rede impede a conexão direta, o envio falha com uma explicação, em vez de passar por um servidor.']
      },
      {
        title: 'Quando o LocalSend é melhor',
        paragraphs: ['O LocalSend é um app de código aberto para Windows, macOS, Linux, Android e iOS. Depois de instalado nos seus aparelhos, ele os encontra automaticamente e funciona até sem internet, por exemplo na rede de um roteador offline ou no ponto de acesso de um celular. Para transferências diárias entre os seus próprios aparelhos, é uma ótima escolha.']
      },
      {
        title: 'Quando o PairDrop ou o Snapdrop são melhores',
        paragraphs: ['O Snapdrop popularizou a transferência pelo navegador: os aparelhos que abrem o site na mesma rede aparecem automaticamente. O PairDrop, projeto de código aberto derivado do Snapdrop, acrescenta o pareamento duradouro de aparelhos, salas acessadas com um código e um servidor de retransmissão quando a conexão direta falha. Se você aceita que um servidor de retransmissão transporte seus arquivos criptografados em uma rede difícil, o PairDrop pode funcionar onde o Sendlyy para.']
      },
      {
        title: 'O que o Sendlyy não faz',
        paragraphs: ['O Sendlyy não detecta aparelhos próximos: é preciso um QR code ou um código. Ele não funciona offline e não contorna uma rede que bloqueia conexões ponto a ponto, por escolha, para que nenhum arquivo passe por um servidor. Nesse caso, o ponto de acesso do celular quase sempre resolve o problema.'],
        links: [{ label: 'Ler o guia de solução de problemas', href: '/pt/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Qual é a ferramenta mais rápida?', 'Na mesma rede Wi-Fi, as quatro usam uma conexão direta e a velocidade depende principalmente da rede. Uma retransmissão, quando usada, costuma ser mais lenta que uma conexão direta.'],
      ['Qual protege melhor os meus arquivos?', 'As quatro criptografam a troca de dados. A diferença está no caminho: o Sendlyy e o LocalSend nunca fazem o arquivo passar por um servidor de retransmissão.'],
      ['Dá para enviar de um iPhone para um PC com Windows?', 'Sim, com as quatro ferramentas. Sem instalar nada, Sendlyy, PairDrop e Snapdrop funcionam no Safari e no navegador do PC.'],
      ['Por que o Sendlyy não usa retransmissão?', 'Um servidor de retransmissão custa dinheiro e faz seus arquivos passarem por um servidor. O Sendlyy continua gratuito e estritamente direto, mesmo que isso signifique sugerir outra solução de rede quando a conexão falha.']
    ]
  },

  '/transfert-video-iphone-pc': {
    updatedAt: '2026-12-25',
    eyebrow: 'VÍDEOS IPHONE → PC',
    title: 'Passar vídeos do iPhone para o PC sem cabo nem iTunes',
    heading: 'Como passar vídeos do iPhone para o PC sem cabo e sem perder qualidade',
    description: 'Passe vídeos longos ou em 4K do iPhone para um PC com Windows pelo navegador: sem cabo, sem iTunes, sem enviar para a nuvem e na qualidade original.',
    lead: 'Vídeo é o que dá mais trabalho para tirar do iPhone. É pesado demais para o e-mail, o WhatsApp comprime, o iCloud fica sem espaço e a importação por cabo no app Fotos do Windows costuma parar no meio de um clipe longo. O Sendlyy segue outro caminho: você abre uma página no PC, escaneia um QR code com o iPhone e os vídeos vão direto do celular para o computador, na qualidade original.',
    steps: [
      ['Abra sendlyy.net no PC', 'No Chrome ou no Edge do seu PC com Windows, acesse sendlyy.net. Aparecem um QR code e um código de 6 dígitos. Deixe essa aba aberta e visível.'],
      ['Escaneie o QR code com o iPhone', 'Aponte a câmera do iPhone para o QR code e toque no link que aparece; ele abre no Safari. Se não der para escanear, abra sendlyy.net no iPhone e digite o código de 6 dígitos.'],
      ['Escolha os vídeos e envie', 'Toque no seletor de arquivos, abra a fototeca e marque um ou mais vídeos. Toque em Enviar e deixe o Safari em primeiro plano, com a tela ligada, até a barra de progresso terminar.'],
      ['Baixe os vídeos no PC', 'Cada vídeo aparece na página do PC assim que chega. Clique em Baixar para salvar, por padrão na pasta Downloads do Windows.']
    ],
    sections: [
      {
        title: 'Por que é mais difícil passar vídeos do que fotos',
        paragraphs: ['Uma foto ocupa poucos megabytes. Um vídeo é outra conversa: segundo a Apple, um minuto gravado em 4K a 60 quadros por segundo ocupa cerca de 400 MB, e cerca de 170 MB a 30 quadros por segundo. Dez minutos de uma apresentação da escola ou de um casamento viram vários gigas rapidinho.', 'É esse tamanho que derruba os métodos de sempre. O e-mail recusa o anexo, o WhatsApp e outros mensageiros recomprimem o clipe, o plano gratuito do iCloud está cheio e a importação por cabo pode falhar por causa de um único arquivo grande. Enviar o vídeo direto de um aparelho para o outro evita a volta por um servidor e a espera do upload.']
      },
      {
        title: 'Qualidade original: o arquivo .MOV chega como foi gravado',
        paragraphs: ['O Sendlyy não converte nem recomprime nada. O PC recebe o arquivo que o iPhone entrega, em geral um .MOV gravado em HEVC (H.265), com a mesma resolução, a mesma taxa de quadros e o mesmo áudio. Em vídeos longos, o iOS pode mostrar por um instante o aviso “Preparando” antes de começar: é o iPhone preparando o arquivo, não o Sendlyy alterando o vídeo.', 'O porém fica do lado do Windows: nem sempre o HEVC roda de fábrica. Se o vídeo abrir com som e tela preta, ou nem abrir, instale as Extensões de Vídeo HEVC pela Microsoft Store ou reproduza o arquivo no VLC, que é gratuito e lê .MOV e HEVC sem complicação.']
      },
      {
        title: 'Enviar vídeos em 4K com vários gigas',
        paragraphs: ['O Sendlyy não define um teto de tamanho, mas vídeos muito grandes dependem do navegador e do espaço livre no aparelho que recebe. Em um PC com Chrome ou Edge recente, os arquivos grandes são gravados no disco conforme chegam, em vez de ficarem na memória, então vários GB são possíveis. Outros navegadores podem chegar ao limite antes.', 'A transferência não continua em segundo plano nem é retomada depois que a página é fechada. Por isso, vale preparar os dois aparelhos antes de um envio longo.'],
        bullets: ['Confira se o PC tem mais espaço livre do que o tamanho total dos vídeos', 'No iPhone, coloque o Bloqueio Automático em Nunca durante o envio e ligue o carregador', 'Deixe o Safari em primeiro plano: não troque de app nem bloqueie o celular', 'Fique perto do roteador; a rede Wi-Fi de 5 GHz é bem mais rápida', 'Envie os vídeos muito longos um de cada vez, e não vinte de uma só vez']
      },
      {
        title: 'Se o iPhone e o PC não conseguem se conectar',
        paragraphs: ['O Sendlyy funciona melhor quando os dois aparelhos estão na mesma rede Wi-Fi. Em algumas redes a conexão direta pode falhar: Wi-Fi de convidados ou de hotel que isola os aparelhos, VPN ligada em um dos dois ou um iPhone que passou para os dados móveis sem avisar. Desligue a VPN, confira se os dois mostram o mesmo nome de rede, recarregue a página do PC para gerar um código novo e tente de novo.'],
        links: [{ label: 'Resolver uma conexão que não inicia', href: '/pt/depannage-connexion-webrtc' }]
      },
      {
        title: 'Por onde seus vídeos passam e por onde não passam',
        paragraphs: ['Os vídeos vão do iPhone para o PC por uma conexão WebRTC direta, criptografada em trânsito pelo WebRTC. O servidor do Sendlyy serve apenas para os dois navegadores se encontrarem; os vídeos não ficam armazenados nele. Não é preciso criar conta nem instalar nada, e o serviço é gratuito.', 'Depois de conectados, qualquer um dos dois aparelhos pode enviar para o outro. Na mesma sessão dá para mandar um arquivo do PC de volta para o iPhone.']
      },
      {
        title: 'São fotos ou documentos, e não vídeos?',
        paragraphs: ['O método é o mesmo, mas as dúvidas mudam: o formato HEIC nas imagens, o app Arquivos e o iCloud Drive nos documentos. Cada caso tem o seu guia.'],
        links: [{ label: 'Passar fotos do iPhone para o PC', href: '/pt/transfert-photo-iphone-pc' }, { label: 'Passar arquivos do iPhone para o PC', href: '/pt/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['O vídeo perde qualidade na transferência?', 'Não. O Sendlyy não recomprime nem converte. Um vídeo 4K em HEVC continua sendo um .MOV 4K em HEVC no PC.'],
      ['Qual tamanho de vídeo dá para enviar?', 'Não há um teto fixo. Depende do navegador e do espaço livre no disco do PC. Com um Chrome ou Edge recente, vários GB são possíveis; acima disso, envie os vídeos um por um.'],
      ['Posso bloquear o iPhone ou trocar de app durante o envio?', 'Não. O iOS pausa o Safari em segundo plano e a transferência é interrompida. Deixe a página em primeiro plano e a tela ligada até o fim.'],
      ['Por que o vídeo fica com a tela preta no Windows?', 'O arquivo está inteiro, mas falta o codec HEVC no Windows. Instale as Extensões de Vídeo HEVC da Microsoft Store ou abra o vídeo no VLC.'],
      ['Os vídeos são apagados do iPhone?', 'Não. O PC recebe uma cópia. Os originais continuam na sua fototeca até você mesmo apagar.'],
      ['Funciona se os meus vídeos estão no iCloud?', 'Sim, mas com “Otimizar Armazenamento” ativado o iPhone precisa baixar antes o original do iCloud, o que pode levar um tempo até o envio começar.']
    ]
  }
};

// Spanish guide content — hand-written per guide (not machine-generic).
const updatedAt = '2026-12-04';

module.exports = {
  '/transfert-fichier-iphone-vers-pc': {
    updatedAt,
    eyebrow: 'iPhone → PC · Archivos',
    title: 'Pasar archivos de iPhone a PC sin cable ni iTunes',
    heading: '¿Cómo pasar archivos de un iPhone a un PC sin cable?',
    description: 'Envía PDF, documentos, ZIP y vídeos de tu iPhone a un PC con Windows desde el navegador: código QR, misma red Wi-Fi, sin iTunes, sin cuenta y sin nube.',
    lead: 'Tienes un PDF en la app Archivos, una factura descargada o un vídeo grabado con el iPhone y lo necesitas en el ordenador ahora mismo. Con Sendlyy, Safari en el iPhone y el navegador del PC se conectan directamente en tu red local: eliges los archivos, los envías y los descargas en Windows. Sin cable USB, sin iTunes y sin subir nada a la nube.',
    steps: [
      ['Abre Sendlyy en el PC y pulsa Recibir', 'En el ordenador que va a recibir los archivos, abre sendlyy.net y elige Recibir. La página muestra un código QR y un código temporal de 6 dígitos. Déjala abierta.'],
      ['Conecta el iPhone a la sesión', 'Con la cámara del iPhone escanea el código QR y abre el enlace en Safari. Si la cámara no lo detecta, abre Sendlyy en el iPhone, pulsa Enviar y escribe el código de 6 dígitos que ves en el PC.'],
      ['Elige los archivos en el iPhone', 'Toca Elegir archivos. iOS te deja escoger entre la Fototeca, hacer una foto o explorar la app Archivos: para documentos, entra en Explorar y selecciona uno o varios archivos. Luego pulsa Enviar.'],
      ['Descárgalos en Windows', 'Cada archivo aparece en la página del PC con su botón Descargar. Si llegan varios, Descargar todo los agrupa en un ZIP. El navegador los guarda en tu carpeta de descargas.']
    ],
    sections: [
      {
        title: 'Documentos que puedes mandar desde la app Archivos',
        paragraphs: ['Sendlyy no limita el tipo de archivo: envía lo que el selector de iOS te permita escoger, y el PC lo recibe con su formato original. Esto incluye archivos guardados en «En mi iPhone» y, en muchos casos, en servicios conectados a la app Archivos si el archivo está disponible en el dispositivo.'],
        bullets: ['PDF escaneados con Notas o con la app Archivos', 'Documentos de Pages, Word, Excel o Keynote', 'Archivos ZIP y descargas de Safari', 'Notas de voz y audios exportados', 'Vídeos grabados con la cámara']
      },
      {
        title: 'Lo que cambia frente a iTunes o el cable USB',
        paragraphs: ['Con el cable, Windows suele mostrar solo la carpeta de fotos del iPhone (DCIM) y los documentos quedan fuera de alcance sin iTunes o la app Dispositivos Apple. Con Sendlyy eliges exactamente los archivos que quieres, desde el navegador, sin instalar nada en el PC.', 'Tampoco tienes que enviarte un correo a ti mismo ni esperar a que un servicio en la nube sincronice: el archivo viaja de un dispositivo a otro por un canal WebRTC cifrado, y el servidor de Sendlyy solo ayuda a que se encuentren.']
      },
      {
        title: 'Cuando el iPhone no encuentra el PC',
        paragraphs: ['Sendlyy no usa servidores de retransmisión: los dos dispositivos deben poder verse en la misma red. Si la conexión no se establece, aparecerá una pantalla de ayuda con soluciones y un botón Reintentar.', 'Comprueba que el iPhone no esté usando datos móviles, desactiva la VPN o el Relay privado de iCloud y mantén Safari en primer plano. En una Wi-Fi de oficina o de hotel, activa el punto de acceso del iPhone y conecta el PC a esa red.'],
        links: [{ label: 'Guía para solucionar la conexión', href: '/es/depannage-connexion-webrtc' }]
      },
      {
        title: 'Archivos grandes: consejos prácticos',
        paragraphs: ['El tiempo depende del tamaño de los archivos y de la calidad de tu Wi-Fi. Para un vídeo largo o muchos documentos, evita que el iPhone se bloquee durante el envío y no cambies de app: iOS puede pausar Safari en segundo plano.', 'Recuerda que la sesión caduca a los 15 minutos. Si se te pasa el tiempo, pulsa de nuevo Recibir en el PC y usa el nuevo código.']
      },
      {
        title: '¿Solo quieres fotos?',
        paragraphs: ['Si lo que buscas es pasar fotos y vídeos de la galería, tenemos una guía específica con consejos sobre el formato HEIC y la descarga en Windows.'],
        links: [{ label: 'Transferir fotos de iPhone a PC', href: '/es/transfert-photo-iphone-pc' }]
      }
    ],
    faq: [
      ['¿Necesito instalar iTunes o alguna app?', 'No. Basta con Safari en el iPhone y un navegador actual en el PC, como Chrome, Edge o Firefox.'],
      ['¿Funciona con un iPhone y un portátil con Windows 11?', 'Sí, siempre que ambos estén en la misma red local y el navegador sea reciente.'],
      ['¿Puedo enviar varios archivos a la vez?', 'Sí. Selecciónalos juntos o usa «+ Añadir más archivos» antes de pulsar Enviar.'],
      ['¿Mis documentos se guardan en algún servidor?', 'No. Los archivos pasan directamente del iPhone al PC. Sendlyy no los almacena y no conserva ningún historial.'],
      ['¿Puedo enviar a un PC que está en otra casa?', 'No. Sendlyy está pensado para dos dispositivos en la misma red local y conectados al mismo tiempo.']
    ]
  },

  '/transfert-photo-iphone-pc': {
    updatedAt,
    eyebrow: 'Fotos iPhone → PC',
    title: 'Transferir fotos de iPhone a PC gratis y sin iTunes',
    heading: '¿Cómo transferir fotos de iPhone a PC sin cable?',
    description: 'Transfiere fotos de iPhone a PC gratis desde el navegador: escanea un QR, elige las fotos y descárgalas en Windows. Sin iTunes, sin app, sin cable y sin nube.',
    lead: '¿Buscas una aplicación para pasar fotos de iPhone a PC gratis? Con Sendlyy no necesitas instalar ninguna: abres una página en el ordenador, otra en el iPhone, eliges las fotos y las descargas en Windows. Las imágenes viajan directamente por tu Wi-Fi, sin compresión y sin pasar por la nube.',
    steps: [
      ['En el PC: pulsa Recibir', 'Abre sendlyy.net en el navegador del ordenador y elige Recibir. Verás un código QR y un código de 6 dígitos válidos durante 15 minutos.'],
      ['En el iPhone: escanea el QR', 'Abre la cámara, apunta al código QR y toca el enlace que aparece. También puedes abrir Sendlyy en Safari, pulsar Enviar y escribir el código.'],
      ['Elige las fotos y envía', 'Toca Elegir archivos, entra en la Fototeca y marca las fotos o vídeos. Pulsa Enviar y deja Safari abierto hasta que aparezca la confirmación.'],
      ['Guárdalas en el PC', 'En el ordenador verás una vista previa de cada imagen compatible. Descarga una a una o pulsa Descargar todo para obtener un ZIP con todas.']
    ],
    sections: [
      {
        title: 'Prepara el primer envío',
        paragraphs: ['Para una primera prueba, manda una sola foto. Cuando veas que llega bien, ya puedes pasar una selección más grande.'],
        bullets: ['iPhone y PC conectados a la misma red Wi-Fi.', 'Pantalla del iPhone encendida y Safari en primer plano.', 'Usa el código de la sesión abierta ahora, no el de un envío anterior.', 'Espacio libre suficiente en el disco del PC.']
      },
      {
        title: 'HEIC o JPG: qué formato llega al ordenador',
        paragraphs: ['Sendlyy no aplica compresión: el PC recibe el archivo que entrega el selector del iPhone. Si tu iPhone guarda las fotos en alta eficiencia, recibirás archivos HEIC; según la versión de iOS y la forma de seleccionarlas, el sistema puede entregar una versión JPG compatible.', 'Si una foto HEIC no se abre en Windows, instala el soporte HEIF desde Microsoft Store o, en el iPhone, cambia Ajustes > Cámara > Formatos a «Más compatible» para las fotos futuras.']
      },
      {
        title: 'Dónde quedan las fotos en Windows',
        paragraphs: ['Recibir una foto en la página no la guarda todavía en tu disco: usa Descargar o Descargar todo. El navegador la deja en la carpeta Descargas, salvo que hayas configurado otra ubicación. Si Chrome o Edge preguntan si permites varias descargas, acepta para recibirlas todas.', 'Antes de cerrar la página, comprueba que tus fotos están en el PC: Sendlyy no conserva copia alguna después.']
      },
      {
        title: 'Si las fotos no llegan',
        paragraphs: ['Lo más habitual es que el iPhone esté con datos 4G/5G mientras el PC usa la Wi-Fi, o que la red de invitados aísle los dispositivos. Sendlyy no usa servidor TURN, así que ambos deben poder comunicarse en la red local. Si no lo consiguen, verás una pantalla de ayuda con el botón Reintentar.'],
        links: [{ label: 'Solucionar problemas de conexión', href: '/es/depannage-connexion-webrtc' }]
      },
      {
        title: 'Para copiar toda la Fototeca, otra herramienta',
        paragraphs: ['Sendlyy sirve para enviar una selección de fotos cuando la necesitas. No es una copia de seguridad automática ni guarda nada en línea. Para archivar miles de fotos de forma periódica, conviene una solución de copia de seguridad o sincronización.', '¿Necesitas mandar documentos en vez de fotos? Consulta la guía de archivos.'],
        links: [{ label: 'Pasar archivos de iPhone a PC', href: '/es/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['¿Hay una aplicación para pasar fotos de iPhone a PC gratis?', 'Sendlyy es gratis y funciona sin instalar ninguna aplicación: solo usas el navegador en el iPhone y en el PC.'],
      ['¿Se pierde calidad al transferir las fotos?', 'No. Sendlyy no recomprime las imágenes; recibes el archivo que entrega el iPhone.'],
      ['¿Puedo pasar también vídeos?', 'Sí. Selecciónalos en la Fototeca igual que las fotos. Los vídeos largos tardan más, así que mantén el iPhone desbloqueado.'],
      ['¿Puedo conectarme sin escanear el QR?', 'Sí. Pulsa Enviar en el iPhone y escribe el código de 6 dígitos que muestra el PC.'],
      ['¿Por qué tengo que dejar Safari abierto?', 'Si cambias de app o bloqueas el iPhone, iOS puede pausar la página e interrumpir el envío.']
    ]
  },

  '/transfert-fichier-android-pc': {
    updatedAt,
    eyebrow: 'Android → PC',
    title: 'Transferir archivos de Android a PC sin cable',
    heading: '¿Cómo transferir archivos de Android a PC sin cable USB?',
    description: 'Comparte archivos de Android a PC desde Chrome: fotos, vídeos, PDF y audios llegan al navegador del ordenador por Wi-Fi, sin cable, sin app y sin cuenta.',
    lead: '¿El cable USB solo carga y Windows no muestra el móvil? ¿Las fotos de WhatsApp tardan en sincronizarse con Google Drive? Para compartir archivos de Android a PC basta con el navegador: el ordenador recibe, el móvil (celular) envía y los archivos viajan directamente por tu Wi-Fi.',
    steps: [
      ['Abre Recibir en el ordenador', 'En el PC, entra en sendlyy.net y pulsa Recibir. Aparecen un código QR y un código de 6 dígitos.'],
      ['Escanea con el móvil Android', 'Usa la cámara o Google Lens para leer el QR y abre el enlace en Chrome, Samsung Internet u otro navegador actual. Otra opción: pulsa Enviar en el móvil y escribe el código.'],
      ['Selecciona los archivos', 'Toca Elegir archivos. Android abre su selector: galería, Descargas, Documentos o la carpeta que quieras. Marca varios archivos si lo necesitas y pulsa Enviar.'],
      ['Descarga en el PC', 'Cada archivo aparece con su botón Descargar; con varios, Descargar todo genera un ZIP.']
    ],
    sections: [
      {
        title: 'Del selector de Android al escritorio de Windows',
        paragraphs: ['El selector de archivos lo proporciona Android, así que verás las mismas carpetas que en tu gestor de archivos. Los archivos llegan al PC con su nombre y formato originales.'],
        bullets: ['Fotos de la cámara y capturas de pantalla', 'Imágenes, vídeos y audios recibidos por WhatsApp', 'PDF, documentos de Office y ZIP de la carpeta Descargas', 'Grabaciones de voz']
      },
      {
        title: 'Funciona en Samsung, Xiaomi, Motorola y Pixel',
        paragraphs: ['Como todo ocurre en el navegador, no depende de la marca ni de la capa de personalización. Funciona en móviles Samsung Galaxy, Xiaomi, Redmi, Motorola, Google Pixel, OPPO y otros, siempre que el navegador esté actualizado y sea compatible con WebRTC.', 'En el PC tampoco hay que instalar controladores ni la app del fabricante: Windows, macOS o Linux sirven igual.']
      },
      {
        title: 'Sendlyy frente a cable, Bluetooth y nube',
        paragraphs: ['Cada método tiene su sitio. El cable USB sirve para copias masivas, pero a menudo exige elegir el modo «Transferencia de archivos». El Bluetooth del PC funciona, pero hay que emparejar los dispositivos. Google Drive o el correo obligan a subir y luego bajar el archivo.', 'Sendlyy es útil para enviar en el momento una selección de archivos entre dos dispositivos que tienes delante, sin emparejar nada ni subir nada a internet.']
      },
      {
        title: 'Si el móvil y el PC no se conectan',
        paragraphs: ['Comprueba que el móvil no tenga los datos móviles activos en lugar de la Wi-Fi y que el PC esté en la misma red. Si la Wi-Fi es de invitados o de empresa, activa el punto de acceso del móvil (compartir conexión) y conecta el PC a él: la transferencia sigue siendo local.', 'Desactiva también la VPN o los ahorradores de datos que fuerzan un proxy. Sendlyy mostrará una pantalla de ayuda y un botón Reintentar si la conexión directa no es posible.'],
        links: [{ label: 'Ver todas las soluciones de conexión', href: '/es/depannage-connexion-webrtc' }]
      },
      {
        title: 'Y en sentido contrario',
        paragraphs: ['Para enviar archivos del ordenador al Android, invierte los papeles: pulsa Recibir en el móvil y Enviar en el PC.'],
        links: [{ label: 'Pasar archivos del PC al móvil', href: '/es/transfert-fichier-pc-telephone' }]
      }
    ],
    faq: [
      ['¿Cómo transferir archivos de Android a PC sin cable?', 'Abre Recibir en el PC, escanea el QR con el móvil, elige los archivos y pulsa Enviar. Después descárgalos en el ordenador.'],
      ['¿Necesito activar el Bluetooth?', 'No. Sendlyy usa la red Wi-Fi a través del navegador, no el Bluetooth.'],
      ['¿Tengo que instalar una app en Android?', 'No. Chrome o cualquier navegador Android moderno es suficiente.'],
      ['¿Hay un límite de archivos?', 'Puedes seleccionar varios a la vez. Con lotes muy grandes, mantén la pantalla encendida y la página abierta hasta el final.'],
      ['¿Los archivos se suben a internet?', 'No. Van directamente del móvil al PC por un canal cifrado. El servidor solo pone en contacto a los dos dispositivos.'],
      ['¿Dónde encuentro los archivos en el PC?', 'Tras pulsar Descargar, el navegador los guarda en la carpeta Descargas de Windows, salvo que hayas elegido otra ubicación. Si usaste Descargar todo, descomprime el ZIP con doble clic.']
    ]
  },

  '/alternative-airdrop-windows': {
    updatedAt,
    eyebrow: 'Alternativa a AirDrop',
    title: 'Alternativa a AirDrop para Windows y Android',
    heading: '¿Existe un AirDrop para Windows y Android?',
    description: 'AirDrop solo funciona entre dispositivos Apple. Sendlyy ofrece una alternativa web para enviar archivos entre iPhone, Android, Windows y Mac en la misma red.',
    lead: 'AirDrop es cómodo, pero solo entre iPhone, iPad y Mac. En cuanto aparece un PC con Windows o un móvil Android, deja de ser una opción. Sendlyy cubre ese hueco desde el navegador: un código QR, la misma red Wi-Fi y los archivos pasan directamente de un dispositivo a otro.',
    steps: [
      ['Elige quién recibe', 'En el dispositivo de destino (PC, Mac, Android o iPhone), abre sendlyy.net y pulsa Recibir.'],
      ['Conecta el otro dispositivo', 'Escanea el QR con la cámara del emisor o pulsa Enviar y escribe el código de 6 dígitos.'],
      ['Envía y descarga', 'Elige archivos o escribe un texto, pulsa Enviar y descarga lo recibido en el otro dispositivo.']
    ],
    sections: [
      {
        title: 'Combinaciones que AirDrop no cubre',
        paragraphs: ['Sendlyy funciona igual en todos los sistemas porque solo necesita un navegador moderno. Algunos casos en los que resulta útil:'],
        bullets: ['iPhone → PC con Windows 10 u 11', 'Android → MacBook', 'PC con Windows → iPhone', 'Android ↔ iPhone entre amigos o familia', 'Chromebook o Linux ↔ cualquier móvil']
      },
      {
        title: 'Parecidos y diferencias con AirDrop',
        paragraphs: ['Como AirDrop, Sendlyy envía los archivos de forma directa entre dispositivos cercanos y sin cuenta. A diferencia de AirDrop, no está integrado en el sistema: hay que abrir una página en cada dispositivo y vincularlos con un QR o un código.', 'AirDrop puede funcionar sin red Wi-Fi común; Sendlyy necesita que los dos dispositivos estén en la misma red local o que uno comparta su conexión con el otro.', 'Además de archivos, Sendlyy permite enviar un texto: escribes o pegas un enlace en el emisor y aparece en el receptor con un botón Copiar. Es práctico para pasar una URL del iPhone al PC con Windows, algo que entre dispositivos Apple se resuelve con el portapapeles compartido.']
      },
      {
        title: 'Sin enlace público ni copia en la nube',
        paragraphs: ['Con WeTransfer, Google Drive o el correo, el archivo se sube a un servidor y se comparte un enlace. Con Sendlyy no existe ese enlace duradero: la sesión es temporal (15 minutos), el archivo pasa por un canal WebRTC cifrado y el servidor solo coordina la conexión.']
      },
      {
        title: 'Redes donde puede fallar',
        paragraphs: ['Igual que AirDrop exige que los dispositivos estén cerca, Sendlyy exige que se vean dentro de la misma red. No hay servidor de retransmisión que haga de puente. Las redes de invitados, hoteles o universidades suelen aislar a los clientes. En ese caso, comparte la conexión del móvil y conecta el ordenador a ese punto de acceso.'],
        links: [{ label: 'Resolver problemas de conexión', href: '/es/depannage-connexion-webrtc' }]
      },
      {
        title: 'Un ejemplo real: del iPhone al portátil del trabajo',
        paragraphs: ['Has hecho fotos de una pizarra con el iPhone y las necesitas en tu portátil con Windows para una presentación. Sin AirDrop, lo habitual sería enviarlas por correo o por WhatsApp Web. Con Sendlyy, abres Recibir en el portátil, escaneas el QR con el iPhone, eliges las fotos y las descargas en el PC con su formato original.', 'Si la Wi-Fi de la oficina no permite la conexión entre dispositivos, activa el punto de acceso del iPhone y conecta el portátil a él durante el envío.']
      },
      {
        title: 'Cuándo conviene otro método',
        paragraphs: ['Si el destinatario no está conectado en ese momento, un servicio en la nube o un adjunto de correo es más adecuado. Para una copia de seguridad completa del teléfono, usa la herramienta del fabricante. Sendlyy es para envíos puntuales y directos.'],
        links: [{ label: 'Ayuda y preguntas frecuentes', href: '/es/aide' }]
      }
    ],
    faq: [
      ['¿Hay AirDrop para Windows?', 'Apple no ofrece AirDrop para Windows. Sendlyy permite un envío similar desde el navegador cuando ambos dispositivos están en la misma red.'],
      ['¿Sendlyy sustituye todas las funciones de AirDrop?', 'No. Se centra en enviar archivos y texto entre sistemas distintos, desde el navegador.'],
      ['¿Funciona entre Android y Mac?', 'Sí. Abre Recibir en el Mac y escanea el código con el Android, o al revés.'],
      ['¿Necesito una cuenta?', 'No. Las sesiones son temporales y no requieren registro.'],
      ['¿Es gratis?', 'Sí, Sendlyy es gratuito y funciona sin instalar nada.'],
      ['¿Puedo usarlo entre un iPhone y un Android?', 'Sí. Es uno de los casos más habituales: el iPhone y el Android abren la página en su navegador y se conectan con el QR.']
    ]
  },

  '/transfert-fichier-pc-telephone': {
    updatedAt,
    eyebrow: 'PC → móvil',
    title: 'Pasar archivos del PC al móvil sin cable',
    heading: '¿Cómo pasar archivos del ordenador al móvil sin cable?',
    description: 'Envía archivos del PC a tu móvil Android o iPhone: abre Recibir en el teléfono, Enviar en el ordenador, y descarga PDF, fotos o música sin cable ni cuenta.',
    lead: 'Una entrada de cine en PDF, un documento para firmar, una foto editada en el ordenador: a veces el archivo está en el PC y lo necesitas en el móvil (celular). Con Sendlyy el teléfono recibe y el ordenador envía, todo desde el navegador y por tu propia red Wi-Fi.',
    steps: [
      ['En el móvil: pulsa Recibir', 'Abre sendlyy.net en el navegador del teléfono y elige Recibir. Se muestran un QR y un código de 6 dígitos.'],
      ['En el PC: pulsa Enviar', 'Abre sendlyy.net en el ordenador, elige Enviar y escribe el código que ves en el móvil. Es más cómodo que escanear, porque el PC rara vez tiene cámara a mano.'],
      ['Elige los archivos del ordenador', 'Haz clic en Elegir archivos, selecciona uno o varios y pulsa Enviar.'],
      ['Descarga en el teléfono', 'En el móvil, toca Descargar en cada archivo recibido, o Descargar todo para obtener un ZIP.']
    ],
    sections: [
      {
        title: 'El papel de cada dispositivo',
        paragraphs: ['En Sendlyy, el dispositivo que pulsa Recibir crea la sesión y el que pulsa Enviar elige los archivos. Para ir del PC al móvil, basta con invertir los papeles habituales: el teléfono recibe y el ordenador envía.', 'El código de 6 dígitos es útil aquí: lo lees en la pantalla del móvil y lo escribes en el teclado del PC.']
      },
      {
        title: 'Dónde se guardan los archivos en Android y en iPhone',
        paragraphs: ['En Android, los archivos descargados suelen ir a la carpeta Descargas, accesible desde la app Archivos o Mis archivos. En el iPhone, Safari los guarda en la app Archivos, en la carpeta Descargas.', 'Para que una foto recibida en el iPhone aparezca en la app Fotos, ábrela en Archivos, toca Compartir y elige «Guardar imagen». Un ZIP también se abre desde Archivos: tócalo para descomprimirlo.']
      },
      {
        title: 'Ideas de uso del PC al teléfono',
        paragraphs: ['Algunos ejemplos en los que evita enviarte un correo a ti mismo:'],
        bullets: ['Billetes, entradas o tarjetas de embarque en PDF', 'Fotos retocadas en el ordenador para publicarlas desde el móvil', 'Documentos para leer durante un viaje', 'Canciones o tonos de llamada para Android']
      },
      {
        title: 'Sin cable USB, sin Bluetooth y sin enviarte un correo',
        paragraphs: ['Con el cable hay que encontrar el adecuado y, en el iPhone, Windows apenas da acceso a las fotos. El Bluetooth exige emparejar y no funciona con el iPhone para archivos. Enviarte un correo o subir el archivo a Google Drive funciona, pero lo deja guardado en internet.', 'Sendlyy pasa el archivo directamente al teléfono por la red local, sin cuenta ni copia en un servidor. A cambio, los dos dispositivos deben estar encendidos y conectados a la vez.']
      },
      {
        title: 'Mantener la conexión estable',
        paragraphs: ['El móvil es el que recibe, así que su pantalla debe seguir encendida: si se bloquea o cambias de app, el navegador puede pausar la página. Ambos dispositivos deben estar en la misma Wi-Fi; si la red aísla los dispositivos, conecta el PC al punto de acceso del móvil.', 'Ten en cuenta también que la sesión caduca a los 15 minutos. Si el PC no logra conectar, Sendlyy muestra una pantalla de ayuda con un botón Reintentar; si el código ya no es válido, pulsa Recibir otra vez en el móvil.'],
        links: [{ label: 'Guía de solución de problemas', href: '/es/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['¿Funciona igual con un iPhone que con un Android?', 'Sí. Solo cambia la carpeta donde el sistema guarda las descargas.'],
      ['¿Puedo enviar varios archivos a la vez?', 'Sí. Selecciónalos juntos en el PC. En el móvil puedes descargarlos uno a uno o en un ZIP.'],
      ['¿Hace falta instalar una app en el móvil?', 'No. Un navegador actual como Chrome o Safari es suficiente.'],
      ['¿Pierden calidad las fotos o los vídeos?', 'No. Sendlyy no comprime nada: el móvil recibe exactamente el archivo que elegiste en el ordenador.'],
      ['¿Puedo mandar un enlace en vez de un archivo?', 'Sí. En el PC, escribe o pega el texto y pulsa «+ Añadir texto»: aparecerá en el móvil con un botón Copiar.']
    ]
  },

  '/transfert-fichier-android-iphone': {
    updatedAt: '2026-12-25',
    eyebrow: 'Android → iPhone',
    title: 'Cómo pasar fotos de Android a iPhone sin cable ni app',
    heading: 'Cómo pasar fotos de Android a iPhone sin cable, sin app y sin cuenta',
    description: 'Para pasar fotos de Android a iPhone, abre Sendlyy en los dos móviles, escanea el QR y envía. Sin cable, sin app y sin cuenta: gratis y por la misma Wi-Fi.',
    lead: 'Para pasar fotos de un Android a un iPhone no necesitas cable, ordenador ni aplicación: abre sendlyy.net en los dos móviles, pulsa Recibir en el iPhone, escanea el código QR con el Android, elige las fotos y envíalas. Las imágenes van directamente de un teléfono al otro por la misma Wi-Fi, sin crear una cuenta y sin subirse a ninguna nube. El Bluetooth no funciona entre Android y iPhone y AirDrop es solo de Apple; por eso el navegador es el camino más corto. También sirve para vídeos, PDF y otros archivos.',
    steps: [
      ['En el iPhone: pulsa Recibir', 'Abre sendlyy.net en Safari y elige Recibir. Aparecen un código QR y un código de 6 dígitos.'],
      ['En el Android: escanea el QR', 'Apunta la cámara del Android al código del iPhone y abre el enlace. O abre Sendlyy, pulsa Enviar y escribe el código.'],
      ['Elige las fotos y envía', 'Toca Elegir archivos, selecciona las fotos o vídeos en la galería y pulsa Enviar. Mantén las dos pantallas encendidas.'],
      ['Guárdalas en el iPhone', 'Cada foto aparece en Safari con una vista previa y un botón Descargar. Después pásala a la app Fotos (te lo explicamos abajo).']
    ],
    sections: [
      {
        title: 'Pasar fotos de Android a iPhone: lo que necesitas',
        paragraphs: ['Solo hacen falta los dos móviles, cada uno con su navegador (Chrome en el Android, Safari en el iPhone), y que ambos estén conectados a la misma red Wi-Fi. No hay que instalar nada, ni registrarse, ni emparejar los teléfonos: el código QR que muestra el iPhone es lo único que los une, y caduca a los 15 minutos.', 'Las fotos no se suben a un servidor: pasan de un móvil al otro por una conexión directa y cifrada (WebRTC), y Sendlyy no guarda copia ni historial. Por eso los dos teléfonos tienen que estar encendidos y con la página abierta a la vez; no es un enlace que puedas abrir mañana.'],
        bullets: ['Sin cable ni adaptador USB-C a Lightning', 'Sin ordenador intermedio', 'Sin instalar aplicaciones en ninguno de los dos móviles', 'Sin cuenta, sin correo y sin nube', 'Gratis']
      },
      {
        title: 'Por qué el Bluetooth no sirve entre Android y iPhone',
        paragraphs: ['Si te preguntas cómo pasar archivos por Bluetooth de Android a iPhone, la respuesta corta es que no se puede: el iPhone no acepta archivos enviados por Bluetooth desde un Android. Su Bluetooth sirve para auriculares, relojes o el coche, y para AirDrop entre dispositivos Apple.', 'Sendlyy usa la Wi-Fi a través del navegador, que ambos sistemas entienden sin emparejamiento.']
      },
      {
        title: 'Llevar las fotos a la app Fotos del iPhone',
        paragraphs: ['Safari guarda lo descargado en la app Archivos, carpeta Descargas. Para que una foto aparezca en tu galería, ábrela en Archivos, toca el botón Compartir y elige «Guardar imagen» (o «Guardar vídeo»).', 'Si recibes muchas fotos, descargarlas una a una suele ser más práctico en el iPhone que el ZIP de Descargar todo, que primero hay que descomprimir en Archivos.']
      },
      {
        title: '¿Y si quiero pasar todas mis fotos al cambiar de móvil?',
        paragraphs: ['Sendlyy está pensado para enviar una selección: las fotos de una cena, un viaje o unos documentos. Si estás cambiando de Android a iPhone y quieres transferir datos completos (contactos, mensajes, toda la galería), la herramienta adecuada es la app de Apple Move to iOS (Trasladar a iOS), que se usa durante la configuración inicial del iPhone.', 'Para recibir datos de Android a iPhone después de configurarlo, Sendlyy es cómodo para ir pasando lo que necesites, por lotes.']
      },
      {
        title: 'Más allá de las fotos: archivos y textos',
        paragraphs: ['El mismo método sirve para pasar archivos de Android a iPhone. Funciona también en sentido inverso: basta con pulsar Recibir en el Android y Enviar en el iPhone.'],
        bullets: ['Vídeos grabados con el Android', 'PDF y documentos', 'Audios y notas de voz', 'Un enlace o una dirección escrita como texto']
      },
      {
        title: 'Si los dos móviles no se conectan',
        paragraphs: ['Los dos teléfonos deben estar en la misma Wi-Fi. Si estás fuera de casa sin Wi-Fi, activa el punto de acceso en uno de los móviles y conecta el otro a esa red: la transferencia sigue siendo local. Desactiva también el Relay privado de iCloud o cualquier VPN.'],
        links: [{ label: 'Solucionar la conexión entre dispositivos', href: '/es/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['¿Cómo pasar fotos de un Android a un iPhone?', 'Abre sendlyy.net en los dos móviles con la misma Wi-Fi. Pulsa Recibir en el iPhone, escanea el QR con el Android, elige las fotos y pulsa Enviar. No hace falta cable, ordenador ni cuenta.'],
      ['¿Hay que instalar una app para pasar fotos de Android a iPhone?', 'No. Sendlyy funciona en Safari y en Chrome, sin instalar nada en ninguno de los dos móviles.'],
      ['¿Se puede pasar fotos de Android a iPhone por Bluetooth?', 'No. El iPhone no recibe archivos por Bluetooth desde Android. Sendlyy usa la Wi-Fi a través del navegador.'],
      ['¿Las fotos pierden calidad?', 'No. Sendlyy no comprime las fotos: el iPhone recibe el mismo archivo que se seleccionó en el Android.'],
      ['¿Puedo transferir todos los datos de Android a iPhone?', 'Para mover el teléfono completo, usa Move to iOS de Apple. Sendlyy es para enviar fotos y archivos seleccionados.']
    ]
  },

  '/partage-texte-entre-appareils': {
    updatedAt,
    eyebrow: 'Texto y enlaces',
    title: 'Compartir texto y enlaces entre el móvil y el PC',
    heading: '¿Cómo pasar un texto o un enlace del móvil al PC?',
    description: 'Copia un enlace, una dirección o una nota en el móvil y pégala en el PC (o al revés) en segundos, sin enviarte un correo ni usar WhatsApp. Gratis y sin cuenta.',
    lead: 'Encontraste un enlace en el móvil y quieres abrirlo en el ordenador. O tienes una dirección en el PC y la necesitas en el GPS del teléfono. En lugar de enviártelo por WhatsApp o por correo, Sendlyy pasa el texto directamente de un dispositivo a otro, donde aparece con un botón Copiar.',
    steps: [
      ['Abre Recibir en el dispositivo de destino', 'Si el texto va al PC, pulsa Recibir en el PC; si va al móvil, pulsa Recibir en el móvil. El texto siempre viaja del dispositivo que envía al que recibe.'],
      ['Conecta el otro dispositivo', 'Escanea el QR con el móvil o pulsa Enviar y escribe el código de 6 dígitos.'],
      ['Pega el texto y añádelo', 'En el campo de texto, escribe o pega tu enlace o nota, toca «+ Añadir texto» y luego Enviar.'],
      ['Copia en el destino', 'El texto aparece en el bloque «Texto compartido» con un botón Copiar. Tócalo y pégalo donde lo necesites.']
    ],
    sections: [
      {
        title: 'Usos cotidianos del texto compartido',
        paragraphs: ['El texto es ideal para todo lo que es incómodo de teclear dos veces:'],
        bullets: ['Un enlace largo para abrirlo en la pantalla grande', 'Una dirección para el navegador GPS del móvil', 'Un número de pedido o de seguimiento', 'Un fragmento de texto para un correo o un documento', 'Una lista de la compra escrita en el PC']
      },
      {
        title: 'Ejemplo: un enlace del móvil a la pantalla del PC',
        paragraphs: ['Estás leyendo un artículo en el móvil y quieres terminarlo en el ordenador. Copia el enlace desde el navegador del móvil. En el PC, abre Sendlyy y pulsa Recibir. En el móvil, escanea el QR, pega el enlace en el campo de texto, toca «+ Añadir texto» y pulsa Enviar.', 'En el PC, el enlace aparece en «Texto compartido». Pulsa Copiar y pégalo en la barra de direcciones. Para hacer lo contrario, por ejemplo mandar una dirección del PC al GPS del móvil, solo hay que pulsar Recibir en el móvil.']
      },
      {
        title: 'Texto y archivos en el mismo envío',
        paragraphs: ['Puedes añadir el texto y después usar «+ Añadir más archivos» para mandar también fotos o documentos. Todo llega en la misma sesión: el texto con su botón Copiar y los archivos con sus botones Descargar.']
      },
      {
        title: 'Diferencias con WhatsApp Web o el correo',
        paragraphs: ['Enviarte un mensaje a ti mismo funciona, pero deja el texto guardado en tus conversaciones o en la bandeja de entrada. Con Sendlyy el texto pasa directamente al otro dispositivo, sin cuenta y sin historial: al cerrar la página, desaparece.', 'La contrapartida es que ambos dispositivos deben estar conectados al mismo tiempo y en la misma red. Para guardar notas a largo plazo, una app de notas sincronizada sigue siendo la mejor opción; Sendlyy es para el traspaso inmediato.']
      },
      {
        title: 'Datos sensibles: buenas prácticas',
        paragraphs: ['El texto viaja por un canal cifrado entre tus dispositivos y no se guarda en el servidor. Aun así, queda visible en la pantalla del receptor. Si compartes una contraseña o un código, hazlo solo entre tus propios dispositivos, cópialo y cierra la página después, sobre todo en un ordenador compartido.'],
        links: [{ label: 'Política de privacidad', href: '/es/privacy' }]
      },
      {
        title: 'Si el texto no llega',
        paragraphs: ['Comprueba que el dispositivo que recibe sigue con la página abierta y que la sesión no ha caducado (15 minutos). Si los dispositivos no logran conectarse, verás una pantalla de ayuda con consejos y el botón Reintentar.'],
        links: [{ label: 'Guía de solución de problemas de conexión', href: '/es/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['¿Puedo enviar solo texto, sin archivos?', 'Sí. Escribe el texto, toca «+ Añadir texto» y pulsa Enviar.'],
      ['¿El texto se guarda en algún sitio?', 'No. No hay historial: el texto solo existe en las páginas abiertas durante la sesión.'],
      ['¿Funciona del PC al móvil?', 'Sí. Pulsa Recibir en el móvil y Enviar en el PC.'],
      ['¿Necesito una cuenta?', 'No. Sendlyy es gratuito y no requiere registro.'],
      ['¿Hay un límite de longitud?', 'El campo admite desde un enlace corto hasta varios párrafos. Para textos muy largos o con formato, es más cómodo enviar el documento como archivo.']
    ]
  },

  '/depannage-connexion-webrtc': {
    updatedAt,
    eyebrow: 'Solución de problemas',
    title: 'Los dispositivos no se conectan: soluciones',
    heading: '¿Por qué no se conectan mis dispositivos y cómo solucionarlo?',
    description: 'Sesión caducada, redes distintas, Wi-Fi de invitados, VPN o pantalla bloqueada: descubre por qué falla la conexión en Sendlyy y cómo resolverlo paso a paso.',
    lead: 'Sendlyy conecta tus dispositivos directamente en la red local, sin servidor intermedio para los archivos. Esa es la razón de su privacidad, pero también la causa de la mayoría de los fallos: si la red impide que los dos dispositivos se vean, la transferencia no puede empezar. Esta guía repasa las causas una por una y explica la solución más eficaz: el punto de acceso del móvil.',
    steps: [
      ['Crea una sesión nueva', 'En el dispositivo receptor, pulsa Recibir otra vez y usa solo el nuevo QR o código. Las sesiones caducan a los 15 minutos.'],
      ['Pon los dos en la misma Wi-Fi', 'Revisa la red en ambos dispositivos. Ninguno debe estar con datos 4G/5G.'],
      ['Quita VPN, proxy y Relay privado', 'Desactívalos temporalmente en los dos dispositivos y pulsa Reintentar.'],
      ['Si sigue fallando, usa el punto de acceso', 'Activa el punto de acceso del móvil y conecta el ordenador a él (se explica abajo).']
    ],
    sections: [
      {
        title: 'Cómo reconocer la pantalla de ayuda',
        paragraphs: ['Cuando la conexión directa no es posible, Sendlyy muestra una pantalla titulada «Los dos dispositivos no se encuentran». Resume los consejos de esta guía (misma Wi-Fi, punto de acceso, VPN, página abierta) e incluye un botón Reintentar y un enlace a esta guía.', 'Esa pantalla no significa que tus archivos se hayan enviado a otro sitio: simplemente la red no permitió el enlace directo. Aplica una solución y pulsa Reintentar.']
      },
      {
        title: 'Las causas más frecuentes',
        paragraphs: ['Casi todos los fallos se deben a una de estas situaciones:'],
        bullets: ['Sesión caducada: el QR o el código tiene más de 15 minutos, o pertenece a un envío anterior.', 'Redes distintas: el móvil usa datos 4G/5G y el PC la Wi-Fi, o cada uno está en una Wi-Fi diferente (por ejemplo, 2,4 GHz y una red de invitados).', 'Aislamiento de clientes: la Wi-Fi de invitados, hotel, universidad u oficina impide que los dispositivos se comuniquen entre sí.', 'VPN, proxy o Relay privado de iCloud: desvían el tráfico fuera de la red local.', 'Navegador en segundo plano o pantalla bloqueada: el sistema pausa la página.', 'Navegador desactualizado: versiones antiguas no gestionan bien WebRTC.']
      },
      {
        title: 'Wi-Fi de invitados, hoteles y oficinas',
        paragraphs: ['Muchas redes públicas o de empresa activan el aislamiento de clientes: cada dispositivo tiene internet, pero no puede hablar con los demás de la misma red. Para el usuario parece que todo está bien, porque ambos navegan; sin embargo, la conexión directa que necesita Sendlyy está bloqueada.', 'Como Sendlyy no usa servidor TURN, no puede rodear ese bloqueo. La solución es crear tu propia red local con el móvil.']
      },
      {
        title: 'Punto de acceso del móvil paso a paso',
        paragraphs: ['Esta solución funciona casi siempre, porque el móvil crea una pequeña red privada donde solo están tus dispositivos. Los archivos pasan entre el teléfono y el ordenador dentro de esa red y no consumen datos para la transferencia en sí.'],
        bullets: ['En iPhone: Ajustes > Punto de acceso personal > activa «Permitir a otros conectarse».', 'En Android: Ajustes > Redes e internet (o Conexiones) > Punto de acceso / Compartir conexión > activa el punto de acceso Wi-Fi.', 'En el ordenador: conéctate a la red Wi-Fi que acaba de crear el móvil.', 'En el móvil, la Wi-Fi debe quedar desactivada o desconectada de la red del hotel: el móvil ya es la red.', 'Vuelve a Sendlyy, crea una sesión nueva con Recibir y conecta el otro dispositivo.']
      },
      {
        title: 'Pantalla bloqueada, pestañas y navegador',
        paragraphs: ['En el móvil, iOS y Android pausan las páginas que pasan a segundo plano. Si cambias de app para buscar una foto en otra aplicación o la pantalla se apaga, la conexión puede interrumpirse. Mantén la página de Sendlyy visible en ambos dispositivos hasta que el envío termine.', 'Actualiza Safari (con iOS), Chrome, Edge o Firefox a su última versión. Si usas el navegador integrado de otra app, como el que abre Instagram o WhatsApp al tocar un enlace, ábrelo mejor en Safari o Chrome.']
      },
      {
        title: 'Lo que Sendlyy no puede hacer',
        paragraphs: ['Sendlyy no envía archivos entre dos redes alejadas (por ejemplo, de tu casa a la de un amigo) y no guarda archivos para recogerlos más tarde. Si necesitas eso, un servicio en la nube o un correo con adjunto es más adecuado.'],
        links: [{ label: 'Ayuda general de Sendlyy', href: '/es/aide' }]
      }
    ],
    faq: [
      ['¿Por qué caduca el código QR?', 'Las sesiones son temporales a propósito y se eliminan a los 15 minutos. Pulsa Recibir de nuevo para obtener un código nuevo.'],
      ['¿El punto de acceso gasta mis datos móviles?', 'La transferencia entre el móvil y el ordenador es local. Puede haber un consumo mínimo para cargar la página y establecer la conexión.'],
      ['¿Por qué se corta cuando bloqueo el iPhone?', 'iOS suspende Safari en segundo plano. Mantén la pantalla encendida y la página abierta hasta el final.'],
      ['¿Funciona entre dos redes diferentes?', 'No está garantizado. Sendlyy no usa servidor TURN, así que los dispositivos deben poder verse en la misma red local.'],
      ['¿Debo desactivar el firewall del PC?', 'No hace falta desactivarlo. Prueba antes la misma Wi-Fi, sin VPN, o el punto de acceso del móvil.'],
      ['¿Qué navegadores funcionan mejor?', 'Las versiones actuales de Chrome, Edge, Firefox, Safari y Samsung Internet.']
    ]
  },

  '/comparatif-localsend-pairdrop-snapdrop': {
    updatedAt,
    eyebrow: 'Comparativa',
    title: 'Sendlyy, LocalSend, PairDrop o Snapdrop: ¿cuál elegir?',
    heading: 'Sendlyy vs LocalSend vs PairDrop vs Snapdrop: comparativa honesta',
    description: 'Comparativa honesta de cuatro herramientas gratis para pasar archivos sin cable: instalación, detección de dispositivos, uso sin internet y redes bloqueadas.',
    lead: 'Sendlyy, LocalSend, PairDrop y Snapdrop sirven para enviar archivos de un dispositivo a otro sin cable y sin cuenta. Sin embargo, no funcionan igual, y la mejor opción depende de tu situación: ¿puedes instalar una aplicación?, ¿tienes conexión a internet?, ¿tu red deja pasar las conexiones directas? Si buscas una alternativa a Snapdrop o dudas entre LocalSend y PairDrop, esta comparativa te responde con franqueza, también cuando otra herramienta lo hace mejor que Sendlyy.',
    steps: [
      ['Decide si puedes instalar una app', 'En un ordenador del trabajo, un PC compartido o el móvil de un familiar, instalar algo suele ser imposible o poco recomendable. En ese caso, descarta LocalSend y quédate con una herramienta que funcione en el navegador.'],
      ['Comprueba si tienes internet', 'Sin ninguna conexión a internet, solo funciona LocalSend, porque detecta los dispositivos directamente en la red local. Sendlyy, PairDrop y Snapdrop necesitan internet para abrir la página y poner en contacto los dispositivos.'],
      ['Ten en cuenta la red', 'Una Wi-Fi de invitados, de hotel o de empresa suele bloquear las conexiones directas. Entonces Sendlyy se niega a hacer pasar tus archivos por un servidor y te propone el punto de acceso del móvil; PairDrop puede usar un servidor de retransmisión según la instancia.'],
      ['Haz una prueba con un archivo pequeño', 'Sea cual sea la herramienta, envía primero una foto para comprobar que los dos dispositivos se ven y después lanza el envío grande con las pantallas encendidas.']
    ],
    sections: [
      {
        title: 'Tabla comparativa de las cuatro herramientas',
        paragraphs: ['La tabla resume las diferencias que importan a la hora de enviar un archivo. Las cuatro herramientas son gratuitas y ninguna pide crear una cuenta. Las funciones de los otros proyectos pueden cambiar: consulta su web oficial antes de decidirte.'],
        table: {
          caption: 'Comparativa de Sendlyy, LocalSend, PairDrop y Snapdrop',
          head: ['Criterio', 'Sendlyy', 'LocalSend', 'PairDrop', 'Snapdrop'],
          rows: [
            ['Instalación', 'Ninguna, en el navegador', 'App en cada dispositivo', 'Ninguna, en el navegador (instalable)', 'Ninguna, en el navegador'],
            ['Encontrar el otro dispositivo', 'Código QR o código de 6 dígitos', 'Detección automática en la red local', 'Detección automática, dispositivos emparejados o código de sala', 'Detección automática en la misma red'],
            ['Sin conexión a internet', 'No', 'Sí, solo en la red local', 'No', 'No'],
            ['Red que bloquea la conexión directa', 'Sin retransmisión: el archivo nunca pasa por un servidor', 'Los dispositivos deben verse en la red local', 'Relé posible según la instancia', 'Según la instancia'],
            ['Compartir texto', 'Sí', 'Sí', 'Sí', 'Sí'],
            ['Cuenta', 'Ninguna', 'Ninguna', 'Ninguna', 'Ninguna'],
            ['Código fuente', 'No publicado', 'Código abierto', 'Código abierto', 'Código abierto']
          ]
        }
      },
      {
        title: 'Cuándo elegir Sendlyy',
        paragraphs: ['Sendlyy encaja con el envío puntual entre dos dispositivos que no se conocen: de un iPhone a un PC con Windows, del móvil de un amigo al tuyo, de un ordenador de sobremesa a un smartphone. Basta con abrir la web, escanear el código QR o escribir el código de seis dígitos. Nada que instalar, nada que configurar.', 'Los archivos van directamente de un navegador a otro. Sendlyy no los almacena ni los reenvía por un servidor de retransmisión: si la red impide la conexión directa, el envío falla con una explicación en lugar de pasar por un servidor.']
      },
      {
        title: 'Cuándo es mejor LocalSend',
        paragraphs: ['LocalSend es una aplicación de código abierto para Windows, macOS, Linux, Android e iOS. Una vez instalada en tus dispositivos, los encuentra automáticamente y funciona incluso sin internet, por ejemplo en la red de un router sin conexión o en el punto de acceso de un móvil. Para transferencias diarias entre tus propios dispositivos, es una opción excelente.']
      },
      {
        title: 'Cuándo es mejor PairDrop o Snapdrop',
        paragraphs: ['Snapdrop popularizó la transferencia desde el navegador: los dispositivos que lo tienen abierto en la misma red aparecen automáticamente. PairDrop, proyecto de código abierto derivado de Snapdrop, añade el emparejamiento duradero de dispositivos, salas a las que se entra con un código y un servidor de retransmisión cuando la conexión directa falla. Si aceptas que un servidor de retransmisión transporte tus archivos cifrados en una red complicada, PairDrop puede funcionar donde Sendlyy se detiene.']
      },
      {
        title: 'Lo que Sendlyy no hace',
        paragraphs: ['Sendlyy no detecta los dispositivos cercanos: hace falta un código QR o un código numérico. No funciona sin conexión y no rodea una red que bloquea las conexiones P2P, por decisión propia, para que ningún archivo pase por un servidor. En ese caso, el punto de acceso del móvil casi siempre resuelve el problema.'],
        links: [{ label: 'Leer la guía de solución de problemas', href: '/es/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['¿Cuál es la herramienta más rápida?', 'En la misma Wi-Fi, las cuatro usan una conexión directa y la velocidad depende sobre todo de la red. Un servidor de retransmisión, cuando se usa, suele ser más lento que una conexión directa.'],
      ['¿Cuál protege mejor mis archivos?', 'Las cuatro cifran los intercambios. La diferencia está en el camino: Sendlyy y LocalSend nunca hacen pasar el archivo por un servidor de retransmisión.'],
      ['¿Puedo enviar de un iPhone a un PC con Windows?', 'Sí, con las cuatro herramientas. Sin instalar nada, Sendlyy, PairDrop y Snapdrop funcionan en Safari y en el navegador del PC.'],
      ['¿Por qué Sendlyy no usa un servidor de retransmisión?', 'Un servidor de retransmisión cuesta dinero y hace pasar tus archivos por un servidor. Sendlyy sigue siendo gratuito y estrictamente directo, aunque eso suponga proponerte otra solución de red cuando la conexión falla.']
    ]
  },

  '/transfert-video-iphone-pc': {
    updatedAt: '2026-12-25',
    eyebrow: 'VÍDEOS IPHONE → PC',
    title: 'Pasar vídeos del iPhone al PC sin cable ni iTunes',
    heading: 'Cómo pasar vídeos del iPhone al PC sin cable y sin perder calidad',
    description: 'Pasa vídeos largos o en 4K del iPhone a un PC con Windows desde el navegador: sin cable, sin iTunes y sin subirlos a la nube, en su calidad original.',
    lead: 'Los vídeos son lo más difícil de sacar de un iPhone. Pesan demasiado para el correo, WhatsApp los comprime, iCloud se queda sin espacio y la importación por cable en Fotos de Windows suele cortarse a mitad de un clip largo. Sendlyy lo resuelve de otro modo: abres una página en el PC, escaneas un código QR con el iPhone y los vídeos pasan directamente del móvil al ordenador con su calidad original.',
    steps: [
      ['Abre sendlyy.net en el PC', 'En Chrome o Edge de tu PC con Windows, entra en sendlyy.net. Aparecen un código QR y un código de 6 dígitos. Deja esa pestaña abierta y a la vista.'],
      ['Escanea el código QR con el iPhone', 'Apunta con la cámara del iPhone al código QR y toca el enlace que aparece; se abre en Safari. Si no puedes escanear, abre sendlyy.net en el iPhone y escribe el código de 6 dígitos.'],
      ['Elige los vídeos y envíalos', 'Toca el selector de archivos, abre la fototeca y marca uno o varios vídeos. Toca Enviar y deja Safari en primer plano, con la pantalla encendida, hasta que termine la barra de progreso.'],
      ['Descarga los vídeos en el PC', 'Cada vídeo aparece en la página del PC según va llegando. Haz clic en Descargar para guardarlo, por defecto en la carpeta Descargas de Windows.']
    ],
    sections: [
      {
        title: 'Por qué cuesta más pasar vídeos que fotos',
        paragraphs: ['Una foto ocupa unos pocos megas. Un vídeo es otra historia: según Apple, un minuto grabado en 4K a 60 fotogramas por segundo ocupa unos 400 MB, y unos 170 MB a 30 fotogramas por segundo. Diez minutos de una función del colegio o de una boda se convierten enseguida en varios gigas.', 'Ese tamaño es lo que hace fallar los métodos de siempre. El correo rechaza el adjunto, WhatsApp y otras apps de mensajería vuelven a comprimir el clip, el plan gratuito de iCloud está lleno y la importación por cable puede fallar por un solo archivo grande. Enviar el vídeo directamente de un dispositivo al otro evita el rodeo por un servidor y la espera de la subida.']
      },
      {
        title: 'Calidad original: el archivo .MOV llega tal como se grabó',
        paragraphs: ['Sendlyy no convierte ni vuelve a comprimir nada. El PC recibe el archivo que le entrega el iPhone, normalmente un .MOV grabado en HEVC (H.265), con la misma resolución, los mismos fotogramas por segundo y el mismo audio. Con un vídeo largo, iOS puede mostrar un momento el aviso «Preparando» antes de empezar: es el iPhone preparando el archivo, no Sendlyy modificándolo.', 'La pega está en Windows: el HEVC no siempre se reproduce de serie. Si el vídeo se abre con sonido pero con la imagen en negro, o no se abre, instala las Extensiones de vídeo HEVC desde Microsoft Store o reprodúcelo con VLC, que es gratuito y lee .MOV y HEVC sin más.']
      },
      {
        title: 'Enviar vídeos en 4K de varios gigas',
        paragraphs: ['Sendlyy no fija un tope de tamaño, pero los vídeos muy grandes dependen del navegador y del espacio libre del dispositivo que recibe. En un PC con un Chrome o Edge reciente, los archivos grandes se van escribiendo en el disco a medida que llegan en lugar de quedarse en memoria, así que es posible enviar varios GB. Otros navegadores pueden quedarse cortos antes.', 'La transferencia no sigue en segundo plano ni se reanuda si cierras la página, así que conviene preparar los dos dispositivos antes de un envío largo.'],
        bullets: ['Comprueba que el PC tiene más espacio libre que el tamaño total de los vídeos', 'En el iPhone, pon el bloqueo automático en Nunca mientras dure el envío y conecta el cargador', 'Deja Safari en primer plano: no cambies de app ni bloquees el móvil', 'Quédate cerca del router; la banda wifi de 5 GHz es bastante más rápida', 'Envía los vídeos muy largos de uno en uno, no veinte de golpe']
      },
      {
        title: 'Si el iPhone y el PC no llegan a conectarse',
        paragraphs: ['Sendlyy funciona mejor cuando los dos dispositivos están en la misma red wifi. En algunas redes la conexión directa puede fallar: wifi de invitados o de hotel que aísla los dispositivos, una VPN activa en uno de los dos o un iPhone que ha pasado sin avisar a datos móviles. Desactiva la VPN, comprueba que ambos muestran el mismo nombre de red, recarga la página del PC para obtener un código nuevo y vuelve a intentarlo.'],
        links: [{ label: 'Solucionar una conexión que no arranca', href: '/es/depannage-connexion-webrtc' }]
      },
      {
        title: 'Por dónde pasan tus vídeos y por dónde no',
        paragraphs: ['Los vídeos van del iPhone al PC por una conexión WebRTC directa, cifrada en tránsito por WebRTC. El servidor de Sendlyy solo sirve para que los dos navegadores se encuentren; los vídeos no se guardan en él. No hay que crear una cuenta ni instalar nada, y el servicio es gratuito.', 'Una vez conectados, cualquiera de los dos dispositivos puede enviar al otro. La misma sesión te sirve para mandar un archivo del PC al iPhone.']
      },
      {
        title: '¿Son fotos o documentos en vez de vídeos?',
        paragraphs: ['El método es el mismo, pero cambian las dudas: el formato HEIC en las imágenes, la app Archivos e iCloud Drive en los documentos. Cada caso tiene su guía.'],
        links: [{ label: 'Pasar fotos del iPhone al PC', href: '/es/transfert-photo-iphone-pc' }, { label: 'Pasar archivos del iPhone al PC', href: '/es/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['¿El vídeo pierde calidad al pasarlo?', 'No. Sendlyy no lo comprime ni lo convierte. Un vídeo 4K en HEVC sigue siendo un .MOV 4K en HEVC en el PC.'],
      ['¿Qué tamaño puede tener el vídeo?', 'No hay un tope fijo. Depende del navegador y del espacio libre en el disco del PC. Con un Chrome o Edge reciente es posible enviar varios GB; si es más, manda los vídeos de uno en uno.'],
      ['¿Puedo bloquear el iPhone o cambiar de app durante el envío?', 'No. iOS pausa Safari en segundo plano y la transferencia se interrumpe. Deja la página en primer plano y la pantalla encendida hasta el final.'],
      ['¿Por qué el vídeo se ve en negro en Windows?', 'El archivo está bien, pero a Windows le falta el códec HEVC. Instala las Extensiones de vídeo HEVC de Microsoft Store o abre el vídeo con VLC.'],
      ['¿Se borran los vídeos del iPhone?', 'No. El PC recibe una copia. Los originales siguen en tu fototeca hasta que los borres tú.'],
      ['¿Funciona si mis vídeos están en iCloud?', 'Sí, pero con «Optimizar almacenamiento» activado el iPhone tiene que descargar antes el original de iCloud, y eso puede tardar un poco antes de que empiece el envío.']
    ]
  }
};

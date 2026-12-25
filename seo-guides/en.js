// English guide content — hand-written per guide (not machine-generic).
const updatedAt = '2026-12-04';

module.exports = {
  '/transfert-fichier-iphone-vers-pc': {
    updatedAt,
    eyebrow: 'IPHONE FILES → PC',
    title: 'Transfer files from iPhone to PC without a cable',
    heading: 'How to transfer files from an iPhone to a PC wirelessly',
    description: 'Move PDFs, videos, ZIP archives and other documents from your iPhone to a Windows PC over Wi-Fi. No cable, no iTunes, no app: just your browser.',
    lead: 'A signed PDF in the Files app, a long video, a ZIP someone sent you: getting them from an iPhone to a Windows PC usually means a cable, iTunes or emailing yourself. With Sendlyy, the PC opens a receiving page, the iPhone joins it from Safari or any other browser, and the files go straight across your Wi-Fi network in their original format.',
    steps: [
      ['Open Receive on the PC', 'Go to sendlyy.net in your PC browser and choose Receive. The page shows a QR code and a six-digit code that stay valid for 15 minutes.'],
      ['Join from the iPhone', 'Point the iPhone camera at the QR code and open the link. If scanning is awkward, open Sendlyy on the iPhone, choose Send and type the six-digit code.'],
      ['Pick the files', 'Tap Choose files. iOS lets you browse your photo library or tap Choose File to open the Files app, where your PDFs, downloads and iCloud Drive documents live. You can select several files at once.'],
      ['Send and download on Windows', 'Tap Send and keep Safari in front until the transfer ends. On the PC, use Download on each file, or Download All to get them as one ZIP.']
    ],
    sections: [
      {
        title: 'Which iPhone files you can send',
        paragraphs: ['Anything the iOS file picker can reach can be sent. Files stored only in iCloud Drive are fetched to the iPhone first, so they may take a moment to appear as ready.'],
        bullets: ['PDFs and scans saved in the Files app', 'Word, Excel and PowerPoint documents', 'Videos from the Photos app or screen recordings', 'ZIP archives and anything in your Downloads folder', 'Audio files and voice memos you have saved to Files']
      },
      {
        title: 'Long videos and whole folders',
        paragraphs: ['Phones cannot hand a folder to a web page, but the Files app can bundle one: long-press the folder and choose Compress to create a ZIP, then send that single file.', 'For long videos, keep the iPhone unlocked and Safari open during the whole transfer. If Auto-Lock is set to a short delay, the screen may turn off and pause the connection. When you pick a video from the photo library, iOS can prepare or convert it before handing it over; choosing it from the Files app avoids that step.']
      },
      {
        title: 'Opening Apple formats on Windows',
        paragraphs: ['Sendlyy does not convert or compress anything, so the PC receives exactly the file the iPhone provided. That is good for quality, but some Apple formats have no default viewer on Windows.', 'Pages, Numbers and Keynote files are the usual surprise. Export them to PDF, Word or Excel from the app on your iPhone first, then send the exported copy. A received ZIP can be opened in File Explorer with a right-click and Extract All.']
      },
      {
        title: 'iPhone and PC not connecting?',
        paragraphs: ['Check that both devices use the same Wi-Fi and that the iPhone has not switched to mobile data. On guest or office Wi-Fi, devices are often isolated from each other; the phone’s Personal Hotspot is a reliable workaround. Sendlyy has no relay server, so the two devices must reach each other directly.'],
        links: [{ label: 'Fix connection problems', href: '/en/depannage-connexion-webrtc' }]
      },
      {
        title: 'Only moving photos?',
        paragraphs: ['Photos raise their own questions about HEIC and image quality, covered in a separate guide. Also keep in mind that Sendlyy is for one-off transfers, not for backing up your iPhone: nothing is kept once the session ends.'],
        links: [{ label: 'Transfer iPhone photos to a PC', href: '/en/transfert-photo-iphone-pc' }]
      }
    ],
    faq: [
      ['Can I send a PDF that arrived as an email attachment?', 'Yes. In Mail, open the attachment, tap Share and choose Save to Files. Then select it from the Files app in Sendlyy.'],
      ['Do the files stay on my iPhone?', 'Yes. Sending creates a copy on the PC; nothing is moved or deleted from the iPhone.'],
      ['Does it work in Chrome on the iPhone?', 'Yes. Safari, Chrome and other current iOS browsers can open the sending page. Keep whichever one you use in the foreground.'],
      ['Can I transfer files to a Mac instead of a PC?', 'Yes. Open Receive in the Mac’s browser; the steps are the same. Between Apple devices, AirDrop is of course also an option.'],
      ['Why does my received file show no preview?', 'Previews only appear for formats the PC’s browser can display. The file is still complete: download it and open it with the right application.']
    ]
  },

  '/transfert-fichier-android-pc': {
    updatedAt,
    eyebrow: 'ANDROID → PC',
    title: 'Transfer files from Android to PC without USB',
    heading: 'How to send files from an Android phone to a PC over Wi-Fi',
    description: 'Send photos, videos and documents from an Android phone to a Windows or Mac computer over Wi-Fi. No USB cable, no app to install and no account needed.',
    lead: 'Plugging an Android phone into a PC means finding the right cable, unlocking the phone and switching it to file transfer mode. When you just need a few photos, a video or a document on your computer, Sendlyy does it in the browser: the computer receives, the phone sends, and the files travel directly over your Wi-Fi.',
    steps: [
      ['Start receiving on the computer', 'Open sendlyy.net on the PC or Mac and choose Receive. A QR code and a six-digit code appear.'],
      ['Connect the Android phone', 'Scan the QR code with the camera app or Google Lens and open the link in Chrome. You can also choose Send on the phone and type the code.'],
      ['Choose and send', 'Tap Choose files, pick from your gallery or browse folders such as Downloads, then tap Send. Keep the phone screen on until it finishes.'],
      ['Save on the computer', 'Click Download on each file, or Download All to receive a single ZIP.']
    ],
    sections: [
      {
        title: 'Finding files on Android',
        paragraphs: ['Depending on your phone and browser, the picker opens the gallery or a file browser. Look for a Browse or Files option to reach folders beyond your camera roll.'],
        bullets: ['Camera photos and videos', 'Screenshots and screen recordings', 'PDFs and documents in Downloads', 'Audio recordings', 'Files received through messaging apps, when the folder is visible in the picker']
      },
      {
        title: 'Battery saver and background limits',
        paragraphs: ['Android aggressively pauses apps in the background to save battery. If you switch to another app or the screen turns off, the browser tab can stop sending. Stay on the Sendlyy page, and consider turning off battery saver for a large batch.', 'Chrome, Samsung Internet, Firefox and Edge all work on Android. If the page misbehaves, update the browser from the Play Store.']
      },
      {
        title: 'USB cable, Quick Share or Phone Link?',
        paragraphs: ['Each option fits a different situation. A USB cable needs no network at all. Quick Share for Windows and Phone Link work well once their apps are installed and set up on both sides.', 'Sendlyy fits the cases where installing something is not practical: a borrowed laptop, a work PC you cannot change, or a Mac that Quick Share does not cover. All it needs is a browser on each device and a shared network.']
      },
      {
        title: 'Where downloads go on the computer',
        paragraphs: ['Files are saved by your computer’s browser, usually in the Downloads folder. Received files are not saved to disk until you click Download, so check that everything is on disk before closing the receiving page. With several files, Download All saves one ZIP that you can extract in File Explorer or Finder.']
      },
      {
        title: 'Stuck on “Connecting to computer…”?',
        paragraphs: ['This usually means the phone and the computer are not on the same network, for example when the phone has fallen back to mobile data. Guest or office Wi-Fi may also block devices from talking to each other. Connecting the computer to the phone’s hotspot solves most of these cases.'],
        links: [{ label: 'Connection troubleshooting guide', href: '/en/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Do I need to enable USB debugging or developer options?', 'No. Nothing changes on the phone’s settings: you only open a web page.'],
      ['Does it work with a Samsung, Pixel or Xiaomi phone?', 'Yes. Any Android phone with a recent browser can send files.'],
      ['Will my WhatsApp videos lose quality?', 'Sendlyy does not compress files. However, a video you received through a messaging app may already have been compressed by that app.'],
      ['Can the computer be a Mac or a Linux PC?', 'Yes. The receiving side only needs a modern browser, whatever the operating system.'],
      ['Is there a maximum file size?', 'Sendlyy does not set a fixed limit. For very large files, keep both screens on and send a small test file first.']
    ]
  },

  '/alternative-airdrop-windows': {
    updatedAt,
    eyebrow: 'AIRDROP ALTERNATIVE',
    title: 'AirDrop alternative for Windows and Android',
    heading: 'Is there an AirDrop for Windows? A browser-based alternative',
    description: 'AirDrop only works between Apple devices. Sendlyy brings AirDrop-style sharing to Windows, Android, iPhone and Mac from the browser, over the same Wi-Fi.',
    lead: 'AirDrop is the quickest way to share between Apple devices, but it stops there: a Windows laptop or an Android phone will never show up in the AirDrop list. If your devices are mixed, Sendlyy offers a similar nearby, cable-free transfer that runs in any modern browser, with nothing to install on either side.',
    steps: [
      ['Pick the receiving device', 'On the device that should get the files, whether a Windows PC, a Mac, an iPhone or an Android phone, open sendlyy.net and choose Receive.'],
      ['Pair the two devices', 'On the sending device, scan the QR code or choose Send and type the six-digit code. This replaces AirDrop’s list of nearby devices.'],
      ['Send files or text', 'Select one or several files, or add a short text such as a link, and tap Send. The receiver downloads each file, or everything at once with Download All.']
    ],
    sections: [
      {
        title: 'Why AirDrop stays on Apple devices',
        paragraphs: ['AirDrop is built into iOS and macOS and relies on Apple’s own wireless protocol. Windows does not implement it, and most Android phones cannot use it either. That is why searches for “AirDrop for Windows” rarely lead to an official solution.']
      },
      {
        title: 'What feels like AirDrop, and what does not',
        paragraphs: ['The everyday experience is close: nearby devices, no cable, files sent directly from one device to the other. A few differences are worth knowing before you rely on it.'],
        bullets: ['No automatic discovery: you pair with a QR code or a six-digit code.', 'Both devices must be on the same local network; AirDrop does not need a shared Wi-Fi.', 'A page must be open on each device during the transfer.', 'Received files are downloaded from the page rather than saved automatically.', 'It works across Windows, Android, iPhone, iPad and Mac.']
      },
      {
        title: 'Typical cross-platform situations',
        paragraphs: ['Mixed setups are where a browser-based tool helps most.'],
        bullets: ['iPhone to a Windows laptop: Receive on the PC, Send on the iPhone.', 'Android phone to a MacBook: Receive on the Mac, Send on the phone.', 'Windows PC to an iPad or iPhone: Receive on the Apple device, Send on the PC.', 'Two Windows PCs in the same office or home.']
      },
      {
        title: 'Other options people compare',
        paragraphs: ['Quick Share covers Android and Windows once its app is installed on the PC. Phone Link connects Android phones, and more recently iPhones, to Windows with an app setup. Bluetooth works without Wi-Fi but requires pairing and suits small files. Email and cloud links work across any distance, at the cost of an upload and a copy stored online.', 'Sendlyy sits in between: no installation and no cloud copy, but both devices must be nearby on the same network. It is also handy on a computer you do not own, where installing an app or signing in to your accounts is not an option.']
      },
      {
        title: 'Where the comparison ends',
        paragraphs: ['Sendlyy uses no relay server, so restrictive networks, such as some guest or company Wi-Fi, can prevent the two devices from connecting. The usual fix is to connect the computer to the phone’s hotspot. Sessions also expire after 15 minutes, and nothing is stored for later.'],
        links: [{ label: 'Solve connection issues', href: '/en/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Can a Windows PC receive files sent with AirDrop?', 'No. AirDrop is limited to Apple devices. Use a cross-platform method such as Sendlyy instead.'],
      ['Do I need Bluetooth turned on?', 'No. Sendlyy uses your local network, not Bluetooth.'],
      ['Does it work from Windows to an iPhone?', 'Yes. Choose Receive on the iPhone and Send on the Windows PC, then type the code shown on the iPhone.'],
      ['Is it as fast as AirDrop?', 'Speed depends on your Wi-Fi and devices. Transfers stay on the local network, so they do not depend on your internet upload speed.'],
      ['Is it free?', 'Yes. There is no account, subscription or software to install.']
    ]
  },

  '/transfert-fichier-pc-telephone': {
    updatedAt,
    eyebrow: 'PC → PHONE',
    title: 'Send files from PC to phone without a cable',
    heading: 'How to send files from a PC to your phone',
    description: 'Send files from your PC to an iPhone or Android phone over Wi-Fi: open Receive on the phone, Send on the computer, enter the code. No cable or app needed.',
    lead: 'Most guides cover phone to PC, but the other direction is just as common: a boarding pass, a PDF to read on the go, a playlist for a trip. With Sendlyy you swap the roles. The phone receives, the computer sends, and the files arrive in the phone’s browser ready to download.',
    steps: [
      ['On the phone: choose Receive', 'Open sendlyy.net on the iPhone or Android phone and tap Receive. Keep the screen on: it shows a QR code and a six-digit code.'],
      ['On the PC: choose Send', 'Open sendlyy.net on the computer, choose Send and type the six-digit code shown on the phone.'],
      ['Choose files and send', 'Click Choose files, select one or more files, then click Send. The phone lists them as they arrive.'],
      ['Download on the phone', 'Tap Download on each file, or Download All for a single ZIP.']
    ],
    sections: [
      {
        title: 'Why the phone receives this time',
        paragraphs: ['In Sendlyy, the device that receives creates the session. Since files should end up on the phone, the phone opens Receive and displays the code. Typing six digits on the PC is quicker than trying to scan a QR code with a laptop webcam.', 'If you start on the wrong device, nothing is lost: close the page and open Receive on the phone instead. The code changes with every new session, so always type the one currently on the phone screen.']
      },
      {
        title: 'Where downloads land on iPhone and Android',
        paragraphs: ['On iPhone, Safari saves downloads to the Downloads folder of the Files app. To get a received image or video into the Photos app, open it in Files, tap Share and choose Save Image or Save Video. A ZIP can be extracted by tapping it in Files.', 'On Android, files go to the Downloads folder, visible in the Files app, and images usually appear in your gallery as well.']
      },
      {
        title: 'Handy PC-to-phone transfers',
        paragraphs: ['A few things people often send from a computer to a phone:'],
        bullets: ['Tickets, boarding passes and booking confirmations as PDF', 'E-books, manuals and documents to read offline', 'Music or podcast files for a trip', 'Wallpapers and images edited on the PC', 'A ZIP of several documents in one go']
      },
      {
        title: 'Sending a link from the computer',
        paragraphs: ['Not everything is a file. In the sending page, paste a link or an address into the text box and click + Add text, then Send. It shows up on the phone with a Copy button, which beats retyping a long URL on a small keyboard. Tap it and paste into the phone browser, maps or messaging app.'],
        links: [{ label: 'Share text between devices', href: '/en/partage-texte-entre-appareils' }]
      },
      {
        title: 'Phone not receiving anything?',
        paragraphs: ['A locked phone or a browser sent to the background can pause the session, so keep the Receive page visible. Make sure the phone is on the same Wi-Fi as the computer and not on mobile data. If the network keeps devices apart, connect the PC to the phone’s hotspot instead.'],
        links: [{ label: 'Troubleshoot the connection', href: '/en/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Do I need to scan the QR code with my computer?', 'No. On the PC, choose Send and type the six-digit code displayed on the phone.'],
      ['Can I send to a tablet?', 'Yes. An iPad or Android tablet works exactly like a phone: open Receive on it.'],
      ['Will the files appear in my iPhone’s Photos app automatically?', 'No. They are saved to the Files app first. Use Share and Save Image or Save Video to add them to Photos.'],
      ['Do I need iCloud, Google Drive or a USB cable?', 'No. The files go directly from the PC to the phone over your local network.'],
      ['Can I send files to my phone from a work PC?', 'Usually yes, if both are on the same network and the office Wi-Fi does not isolate devices. Some company networks block this; the hotspot workaround often helps.']
    ]
  },

  '/transfert-fichier-android-iphone': {
    updatedAt,
    eyebrow: 'ANDROID ↔ IPHONE',
    title: 'Send files from Android to iPhone wirelessly',
    heading: 'How to transfer files from Android to iPhone (and back)',
    description: 'Send photos, videos and files from Android to iPhone without Bluetooth or an app. Open Receive on the iPhone, Send on Android, same Wi-Fi. Works both ways.',
    lead: 'Android and iPhone do not share a common built-in way to swap files, which is frustrating when a friend with the other kind of phone is standing right next to you. Sendlyy works in both phones’ browsers: one receives, the other sends, and the files go directly between them over Wi-Fi, in either direction.',
    steps: [
      ['On the iPhone: tap Receive', 'Open sendlyy.net in Safari and tap Receive. A QR code and a six-digit code appear.'],
      ['On Android: scan or type the code', 'Scan the QR code with the camera or Google Lens, or open Sendlyy, tap Send and enter the six-digit code.'],
      ['Select and send', 'Tap Choose files, pick photos, videos or documents, then tap Send. Keep both screens on.'],
      ['Save on the iPhone', 'Tap Download on each file, or Download All for one ZIP. Files are saved in the Files app.']
    ],
    sections: [
      {
        title: 'Why Bluetooth and Quick Share rarely reach the iPhone',
        paragraphs: ['iPhones do not accept classic Bluetooth file transfers from Android phones. Quick Share is designed for Android and Windows, and AirDrop for Apple devices; apart from limited cases on some recent models, the two do not talk to each other. A web page that both phones can open avoids the problem entirely.']
      },
      {
        title: 'Getting Android photos into the iPhone Photos app',
        paragraphs: ['Downloads land in the Files app, not in Photos. Open the received image or video in Files, tap Share, then Save Image or Save Video. Android photos are usually JPEG and videos MP4, which the iPhone opens without trouble.', 'For a batch of pictures, Download All gives you a single ZIP. Tap it in Files to extract a folder, then select the images inside and save them to Photos together.']
      },
      {
        title: 'From iPhone to Android',
        paragraphs: ['Swap the roles: Receive on the Android phone, Send on the iPhone. Files arrive in the Android Downloads folder.', 'iPhone photos are often HEIC. Most recent Android phones open them, but some older apps cannot. If that matters, set the iPhone camera to Most Compatible (Settings, Camera, Formats) so new photos are saved as JPEG.']
      },
      {
        title: 'Switching phones for good? Use Move to iOS',
        paragraphs: ['Sendlyy is meant for sharing some files, not for migrating a whole phone. If you are leaving Android for an iPhone, Apple’s Move to iOS app transfers contacts, messages, photos and accounts during setup. Sendlyy is better suited for what remains afterward, or for sharing with someone else.']
      },
      {
        title: 'Two phones that cannot see each other',
        paragraphs: ['Both phones must be on the same Wi-Fi network. With no Wi-Fi around, or on a public network that isolates devices, turn on one phone’s hotspot and connect the other phone to it. The transfer then happens over that local link.', 'Also keep both browsers in the foreground: on iPhone, switching to another app pauses the page, and on Android, battery saver can do the same.'],
        links: [{ label: 'Connection troubleshooting', href: '/en/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Can I receive files from Android on an iPhone without installing an app?', 'Yes. The iPhone only needs Safari or another browser: tap Receive and let the Android phone send.'],
      ['Can I transfer files from Android to iPhone without Wi-Fi?', 'Yes, using a hotspot. Turn on one phone’s hotspot, connect the other phone to it, then use Sendlyy as usual.'],
      ['Does it compress videos like messaging apps do?', 'No. Sendlyy sends the file as provided by the phone, without its own compression.'],
      ['Can I send contacts or messages?', 'Sendlyy moves files, not app data. You can send an exported contacts file (.vcf), but for messages and complete phone data use Move to iOS.'],
      ['Can several people send to the same iPhone?', 'Each session connects one sender to one receiver. Start a new Receive session for the next person.']
    ]
  },

  '/partage-texte-entre-appareils': {
    updatedAt,
    eyebrow: 'TEXT & LINKS',
    title: 'Share text and links between phone and PC',
    heading: 'How to send a link or text from your phone to your PC (and back)',
    description: 'Send a link, note or address from your phone to your PC, or the other way, in the browser. The text appears on the other screen with a one-tap Copy button.',
    lead: 'Sometimes the thing you need on the other device is not a file but a few words: a long link, a tracking number, an address, a paragraph you started on your phone. Emailing it to yourself works, but it is slow. Sendlyy sends text directly from one device to another, where it appears with a Copy button.',
    steps: [
      ['Open Receive where you need the text', 'On the device that should get the text, for example your PC, open sendlyy.net and choose Receive.'],
      ['Join from the other device', 'On the device that has the text, scan the QR code or choose Send and type the six-digit code.'],
      ['Paste and add the text', 'Type or paste into the text box, tap + Add text, then tap Send. You can still add files with + Add more files before sending.'],
      ['Copy it on the receiver', 'The text appears under Shared text. Click Copy and paste it wherever you need.']
    ],
    sections: [
      {
        title: 'What people usually send as text',
        paragraphs: ['Text sharing is most useful for short items that are tedious to retype.'],
        bullets: ['A long URL from a phone browser or app', 'A Wi-Fi password for a laptop', 'A parcel tracking number or booking reference', 'A postal address to paste into a form', 'A draft or note to finish on a bigger keyboard', 'A command or code snippet from the PC to a phone']
      },
      {
        title: 'One direction per session',
        paragraphs: ['Text goes from the sending device to the receiving device, like files. To send something back, start a new session with the roles reversed: Receive on the other device, Send on this one.']
      },
      {
        title: 'Keeping sensitive text private',
        paragraphs: ['The text travels over the same encrypted, direct connection as files and is not stored by Sendlyy. Still, it stays visible on the receiving page until you close it, so close the page once you have copied it, especially on a shared computer.', 'Your computer may also keep it: Windows clipboard history (Win + V) and clipboard managers save what you copy. Clear them if you pasted a password.']
      },
      {
        title: 'Compared with a shared clipboard',
        paragraphs: ['Apple’s Universal Clipboard works between Apple devices signed in to the same account, and Phone Link can sync the clipboard on some Android phones. Sendlyy works across any mix of devices with no account, at the cost of opening a page on each side.', 'Compared with emailing yourself or using a messaging app, nothing lands in an inbox or a chat history that you later need to clean up, and you do not need to be signed in to anything on a borrowed computer.']
      },
      {
        title: 'Text not showing up?',
        paragraphs: ['Make sure you tapped + Add text before Send; text left in the box is not sent. Also check that you are looking at the receiving page of the same session, not an older tab. If the devices do not connect at all, check that they share the same Wi-Fi and that no VPN is active.'],
        links: [{ label: 'Fix connection problems', href: '/en/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Does the text stay available after I close the page?', 'No. There is no history; copy the text before closing the receiving page.'],
      ['Can I send text from my PC to my phone?', 'Yes. Open Receive on the phone and Send on the PC, then add your text.'],
      ['Is formatting kept?', 'The text is sent as plain text. Line breaks are preserved, but bold text, colors and images are not.'],
      ['Can I save the text as a file?', 'Yes. Next to Copy, the receiver can download the text as a small .txt file, which is handy for longer notes.'],
      ['Can I send text and files together?', 'Yes. Add the text first, then use + Add more files before tapping Send.']
    ]
  },

  '/depannage-connexion-webrtc': {
    updatedAt,
    eyebrow: 'TROUBLESHOOTING',
    title: 'Sendlyy not connecting? Fix device connections',
    heading: 'Why won’t my two devices connect, and how do I fix it?',
    description: 'Devices stuck on Connecting? Fix Sendlyy connection problems: expired codes, different networks, guest Wi-Fi isolation, VPN and the phone hotspot workaround.',
    lead: 'Sendlyy connects your two devices directly over the local network, without any server relaying the files. That keeps your files private, but it also means the network itself must let the devices reach each other. When it does not, the cause is almost always one of a handful of situations, each with a simple fix.',
    steps: [
      ['Check the network on both devices', 'Both devices must be on the same Wi-Fi. Make sure the phone has not dropped to 4G/5G.'],
      ['Start a fresh session', 'Reload Receive to get a new code. Sessions expire after 15 minutes.'],
      ['Turn off VPN, proxy and Private Relay', 'On both devices, pause any VPN, proxy or iCloud Private Relay, then try again.'],
      ['Use the phone’s hotspot', 'On guest, hotel, school or office Wi-Fi, connect the computer to the phone’s hotspot and start over.']
    ],
    sections: [
      {
        title: 'Recognizing the connection help screen',
        paragraphs: ['When a direct connection cannot be established, Sendlyy shows a screen titled “The two devices can’t find each other”. It lists the main fixes: same Wi-Fi, the hotspot workaround, turning off VPN or Private Relay, and keeping the page open. A Try again button restarts the attempt, and a link leads to this guide.', 'Other messages point to different causes:'],
        bullets: ['“Session expired” or “invalid QR code”: the code is too old; start a new session.', '“Connecting to computer…” that never changes: the devices cannot reach each other.', '“Connection lost — reload the page”: one side closed, slept or changed network.', '“Paused while switching apps”: return to the Sendlyy page and it resumes.']
      },
      {
        title: 'Expired or mismatched codes',
        paragraphs: ['A session lasts 15 minutes. A screenshot of an old QR code, a code from a previous transfer or a receiving page that was reloaded will not work. Always use the code currently shown on the receiving device, and start a new session if in doubt.']
      },
      {
        title: 'Two devices, two networks',
        paragraphs: ['Being online is not enough: both devices must be on the same local network. Common traps: the phone silently switched to mobile data because the Wi-Fi was weak, the laptop joined a neighbor or guest network, or a repeater creates a separate network. A computer wired to the same router as the phone’s Wi-Fi is fine. Because Sendlyy has no TURN relay, devices on different networks cannot connect.']
      },
      {
        title: 'Guest Wi-Fi and client isolation',
        paragraphs: ['Many guest, hotel, campus and corporate networks use client isolation: each device can reach the internet but not the other devices on the same Wi-Fi. Both devices appear connected, yet they never find each other. You usually cannot change that setting, so the solution is to create your own small network.']
      },
      {
        title: 'The phone hotspot workaround, step by step',
        paragraphs: ['A hotspot creates a private network between the phone and the computer. The files travel over that local link.'],
        bullets: ['On iPhone, open Settings, Personal Hotspot, and turn on Allow Others to Join. On Android, open the hotspot settings (often under Network or Connections) and turn it on.', 'On the computer, join the phone’s hotspot network from the Wi-Fi list, using the password shown on the phone.', 'Turn off any VPN on both devices.', 'On the receiving device, reload Sendlyy and choose Receive to get a new code.', 'On the sending device, scan the QR code or type the code, then send.']
      },
      {
        title: 'VPN, Private Relay, background tabs and old browsers',
        paragraphs: ['A VPN or proxy can route traffic away from the local network; pause it on both devices. On iPhone, iCloud Private Relay is under Settings, your name, iCloud.', 'Keep both pages in the foreground and screens on: a locked phone or a backgrounded tab can stop the connection. Open the link in Safari, Chrome, Edge or Firefox rather than an in-app browser, and update an outdated browser.']
      }
    ],
    faq: [
      ['Why doesn’t Sendlyy use a relay server?', 'Files never pass through a third-party server. The trade-off is that both devices must be able to reach each other directly.'],
      ['Does the hotspot use my mobile data for the files?', 'The files travel over the local link between the phone and the computer, not over the internet. The computer may use mobile data for its own internet activity while connected.'],
      ['Can I use Sendlyy between two different Wi-Fi networks?', 'Not reliably. Put both devices on the same network or use a hotspot.'],
      ['The transfer started, then stopped. What happened?', 'Usually a screen locked, an app switch or a network change. Keep both pages open; start a new session if needed.'],
      ['Does it work on a wired PC?', 'Yes, if the PC is connected to the same router as the phone’s Wi-Fi and the network does not isolate devices.']
    ]
  },

  '/comparatif-localsend-pairdrop-snapdrop': {
    updatedAt,
    eyebrow: 'COMPARISON',
    title: 'Sendlyy vs LocalSend vs PairDrop vs Snapdrop compared',
    heading: 'Sendlyy, LocalSend, PairDrop or Snapdrop: which one should you use?',
    description: 'LocalSend vs PairDrop vs Snapdrop vs Sendlyy: an honest look at four free wireless transfer tools, from installation and device discovery to offline use.',
    lead: 'Sendlyy, LocalSend, PairDrop and Snapdrop all move files from one device to another without a cable or an account. They do not work the same way, though, and the best pick depends on your situation: can you install an app, do you have internet access, and does your network allow direct connections? Whether you are weighing LocalSend vs PairDrop or looking for a Snapdrop alternative, this comparison answers those questions plainly, including the cases where another tool does a better job than Sendlyy.',
    steps: [
      ['Decide whether you can install an app', 'On a work computer, a shared PC or a friend’s phone, installing software is often impossible or unwanted. If that is your case, rule out LocalSend and stick with a tool that runs in the browser.'],
      ['Check whether you have internet access', 'With no internet connection at all, only LocalSend works, because it discovers devices directly on the local network. Sendlyy, PairDrop and Snapdrop need internet to load the page and connect the two devices.'],
      ['Think about the network', 'Guest, hotel and company Wi-Fi often block direct connections. In that situation Sendlyy will not route your files through a server and suggests using your phone’s hotspot instead; PairDrop may fall back to a relay, depending on the instance.'],
      ['Test with a small file first', 'Whatever tool you choose, send a single photo first to confirm the two devices can see each other, then start the large transfer and keep both screens on.']
    ],
    sections: [
      {
        title: 'Side-by-side comparison table',
        paragraphs: ['The table sums up the differences that matter when you actually need to send a file. All four tools are free and none of them asks you to create an account. Features of the other projects can change over time, so check their official sites before you decide.'],
        table: {
          caption: 'Sendlyy, LocalSend, PairDrop and Snapdrop compared',
          head: ['Criterion', 'Sendlyy', 'LocalSend', 'PairDrop', 'Snapdrop'],
          rows: [
            ['Installation', 'None, runs in the browser', 'App on every device', 'None, runs in the browser (can be installed)', 'None, runs in the browser'],
            ['Finding the other device', 'QR code or 6-digit code', 'Automatic discovery on the local network', 'Automatic discovery, paired devices or a room code', 'Automatic discovery on the same network'],
            ['Works without internet', 'No', 'Yes, local network only', 'No', 'No'],
            ['Network that blocks direct connections', 'No relay: files never pass through a server', 'Devices must see each other on the local network', 'Relay possible, depending on the instance', 'Depends on the instance'],
            ['Text sharing', 'Yes', 'Yes', 'Yes', 'Yes'],
            ['Account', 'None', 'None', 'None', 'None'],
            ['Source code', 'Not published', 'Open source', 'Open source', 'Open source']
          ]
        }
      },
      {
        title: 'When Sendlyy is the right pick',
        paragraphs: ['Sendlyy is built for one-off transfers between two devices that have never been paired: an iPhone to a Windows PC, a friend’s phone to yours, a desktop computer to a smartphone. Open the site, scan the QR code or type the six-digit code, and you are done. There is nothing to install and nothing to configure.', 'Files go straight from one browser to the other. Sendlyy does not store them and does not relay them: if the network prevents a direct connection, the transfer fails with an explanation instead of quietly going through a server.']
      },
      {
        title: 'When LocalSend is the better choice',
        paragraphs: ['LocalSend is an open-source app for Windows, macOS, Linux, Android and iOS. Once it is installed on your devices, it finds them automatically and keeps working without internet, for example on an offline router or a phone hotspot. For everyday transfers between devices you own, it is an excellent choice.']
      },
      {
        title: 'When to go with PairDrop or Snapdrop',
        paragraphs: ['Snapdrop made browser-based file sharing popular: devices opened on the same network simply appear on screen. PairDrop, an open-source project that grew out of Snapdrop, adds persistent device pairing, rooms you join with a code, and a relay when the direct connection fails. If you are fine with a relay server carrying your encrypted files on a difficult network, PairDrop can succeed where Sendlyy stops.']
      },
      {
        title: 'What Sendlyy does not do',
        paragraphs: ['Sendlyy does not detect nearby devices on its own: you always need a QR code or a code. It does not work offline, and it does not get around a network that blocks peer-to-peer connections. That is a deliberate choice, so that no file ever passes through a server. In that situation, your phone’s hotspot almost always solves the problem.'],
        links: [{ label: 'Read the troubleshooting guide', href: '/en/depannage-connexion-webrtc' }]
      }
    ],
    faq: [
      ['Which tool is the fastest?', 'On the same Wi-Fi, all four use a direct connection, so speed mostly depends on your network. A relay, when one is used, is generally slower than a direct connection.'],
      ['Which one keeps my files safest?', 'All four encrypt the transfer. The difference is the path the files take: Sendlyy and LocalSend never send a file through a relay server.'],
      ['Can I send files from an iPhone to a Windows PC?', 'Yes, with all four tools. Without installing anything, Sendlyy, PairDrop and Snapdrop work in Safari and in the PC’s browser.'],
      ['Why doesn’t Sendlyy use a relay?', 'A relay costs money and sends your files through a server. Sendlyy stays free and strictly direct, even if that means suggesting a different network setup when a connection fails.']
    ]
  },

  '/transfert-video-iphone-pc': {
    updatedAt: '2026-12-25',
    eyebrow: 'IPHONE VIDEOS → PC',
    title: 'Transfer videos from iPhone to PC without a cable',
    heading: 'How to transfer videos from an iPhone to a Windows PC wirelessly',
    description: 'Send long or 4K videos from your iPhone to a Windows PC in the browser: no cable, no iTunes, no cloud upload, and the original .MOV quality is kept.',
    lead: 'Videos are the hardest thing to get off an iPhone. They are too big for email, messaging apps shrink them, iCloud runs out of space, and the Windows Photos import over a cable has a habit of stopping halfway through a long clip. Sendlyy takes a different route: open one page on the PC, scan a QR code with the iPhone, and the videos travel directly from the phone to the computer in their original quality.',
    steps: [
      ['Open sendlyy.net on the PC', 'In Chrome or Edge on your Windows PC, go to sendlyy.net. A QR code and a 6-digit code appear on the page. Leave this tab open and visible.'],
      ['Scan the QR code with the iPhone', 'Point the iPhone camera at the QR code and tap the link that appears; it opens in Safari. If scanning is awkward, open sendlyy.net on the iPhone and type the 6-digit code instead.'],
      ['Choose your videos and send', 'Tap the file picker, open your photo library and select one or more videos. Tap Send, then leave Safari in front with the screen on until the progress bar is complete.'],
      ['Download the videos on the PC', 'Each video shows up on the PC page as it arrives. Click Download to save it, by default in the Windows Downloads folder.']
    ],
    sections: [
      {
        title: 'Why iPhone videos are harder to move than photos',
        paragraphs: ['A photo weighs a few megabytes. A video is in another league: according to Apple, one minute filmed in 4K at 60 frames per second takes roughly 400 MB, and about 170 MB at 30 frames per second. Ten minutes of a school play or a wedding speech quickly reaches several gigabytes.', 'That size is what breaks the usual methods. Email refuses the attachment, WhatsApp and similar apps recompress the clip, the free iCloud plan fills up, and a cable import can abort on a single large file. Sending the video directly from one device to the other avoids the detour through a server and the upload wait that comes with it.']
      },
      {
        title: 'Original quality: your .MOV arrives as it was filmed',
        paragraphs: ['Sendlyy does not convert or recompress anything. The PC receives the file the iPhone hands over, normally a .MOV recorded in HEVC (H.265), with its resolution, frame rate and sound unchanged. On a long video, iOS may show a short “Preparing” message before the transfer starts; that is the iPhone getting the file ready, not Sendlyy altering it.', 'The catch is on the Windows side: HEVC is not always playable out of the box. If the video opens with sound but a black picture, or not at all, install the HEVC Video Extensions from the Microsoft Store, or simply play the file with VLC, which is free and reads .MOV and HEVC directly.']
      },
      {
        title: 'Sending 4K and multi-gigabyte videos',
        paragraphs: ['Sendlyy sets no fixed cap on file size, but very large videos depend on the browser and on the free space of the receiving device. On a PC with a recent Chrome or Edge, large files are written to disk as they arrive instead of being held in memory, so several GB is possible. Other browsers may struggle sooner with very big files.', 'A transfer cannot continue in the background and cannot be resumed after the page is closed, so prepare both devices before a long send.'],
        bullets: ['Check that the PC has more free space than the total size of the videos', 'On the iPhone, set Auto-Lock to Never for the duration and plug in the charger', 'Keep Safari in front: do not switch apps or lock the phone', 'Stay close to the Wi-Fi router; the 5 GHz band is noticeably faster', 'Send very long videos one at a time rather than twenty at once']
      },
      {
        title: 'When the iPhone and the PC will not connect',
        paragraphs: ['Sendlyy works best when both devices are on the same Wi-Fi network. On some networks the direct connection can fail: guest or hotel Wi-Fi that isolates devices from each other, a VPN on either device, or an iPhone that has quietly switched to mobile data. Turn the VPN off, check that both devices show the same Wi-Fi name, reload the PC page to get a fresh code and try again.'],
        links: [{ label: 'Fix a connection that does not start', href: '/en/depannage-connexion-webrtc' }]
      },
      {
        title: 'Where your videos go, and where they do not',
        paragraphs: ['The videos go from the iPhone to the PC over a direct WebRTC connection, encrypted in transit by WebRTC. Sendlyy’s server only helps the two browsers find each other; the videos are not stored on it. There is no account to create, nothing to install, and the service is free.', 'Once the two devices are connected, either one can send to the other. You can use the same session to push a file from the PC back to the iPhone.']
      },
      {
        title: 'Photos or documents instead of videos?',
        paragraphs: ['The method is the same, but the questions differ: HEIC for pictures, the Files app and iCloud Drive for documents. Each has its own guide.'],
        links: [{ label: 'Transfer iPhone photos to a PC', href: '/en/transfert-photo-iphone-pc' }, { label: 'Transfer iPhone files to a PC', href: '/en/transfert-fichier-iphone-vers-pc' }]
      }
    ],
    faq: [
      ['Does the video lose quality during the transfer?', 'No. Sendlyy does not recompress or convert it. A 4K HEVC video stays a 4K HEVC .MOV file on the PC.'],
      ['How big can a video be?', 'There is no fixed cap. It depends on the browser and on free disk space on the PC. On a recent Chrome or Edge, several GB is possible; for anything larger, send the videos one by one.'],
      ['Can I lock the iPhone or switch apps while it sends?', 'No. iOS pauses Safari in the background, which interrupts the transfer. Keep the page in front and the screen on until it finishes.'],
      ['Why does my video have no picture on Windows?', 'The file is intact, but Windows lacks the HEVC codec. Install the HEVC Video Extensions from the Microsoft Store or open the video with VLC.'],
      ['Are the videos deleted from my iPhone?', 'No. The PC receives a copy. The originals stay in your photo library until you delete them yourself.'],
      ['Does it work if my videos are stored in iCloud?', 'Yes, but with Optimise iPhone Storage enabled the iPhone must first download the original from iCloud, which can take a while before the send begins.']
    ]
  }
};

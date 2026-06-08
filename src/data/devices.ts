import { InputDevice } from '../types';

export const DEVICES: InputDevice[] = [
  {
    id: 'clavier',
    name: 'Le Clavier',
    iconName: 'Keyboard',
    color: 'sky-500',
    bgClass: 'bg-sky-50 dark:bg-sky-950/20',
    textClass: 'text-sky-600 dark:text-sky-400',
    borderClass: 'border-sky-200 dark:border-sky-800/50',
    description: 'C\'est l\'outil plein de boutons (les touches) pour écrire du texte, taper des chiffres et donner des ordres à l\'ordinateur !',
    inputExplanation: 'Quand tu enfonces une touche, le clavier envoie un signal électrique ultra-rapide pour dire à l\'ordinateur : "Dessine la lettre A !" ou "Fais un espace !"',
    funFact: 'Les lettres AZERTY ne sont pas rangées dans l\'ordre de l\'alphabet pour éviter que les tiges des anciennes machines à écrire mécaniques ne se coincent quand on tapait trop vite !'
  },
  {
    id: 'souris',
    name: 'La Souris',
    iconName: 'Mouse',
    color: 'emerald-500',
    bgClass: 'bg-emerald-50 dark:bg-emerald-950/20',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    borderClass: 'border-emerald-200 dark:border-emerald-800/50',
    description: 'C\'est comme le prolongement de ta main pour déplacer la flèche (le curseur) et cliquer partout sur l\'écran.',
    inputExplanation: 'Sous la souris, une petite lumière magique (un capteur optique) regarde à quelle vitesse et dans quelle direction tu glisses pour reproduire exactement les mêmes mouvements à l\'écran.',
    funFact: 'La toute première souris d\'ordinateur a été fabriquée en bois il y a très longtemps, et elle n\'avait qu\'un seul bouton carré !'
  },
  {
    id: 'microphone',
    name: 'Le Microphone',
    iconName: 'Mic',
    color: 'rose-500',
    bgClass: 'bg-rose-50 dark:bg-rose-950/20',
    textClass: 'text-rose-600 dark:text-rose-400',
    borderClass: 'border-rose-200 dark:border-rose-800/50',
    description: 'Il écoute ta voix, tes chansons ou tes bruits pour les enregistrer ou les envoyer à tes copains dans l\'ordinateur.',
    inputExplanation: 'Le micro attrape les vibrations de ta voix dans l\'air et les transforme en petits signaux électroniques que l\'ordinateur peut lire et retransformer en son.',
    funFact: 'C\'est grâce au microphone que la maîtresse ou le maître peut te parler en classe virtuelle, ou que Siri et Google comprennent tes commandes vocales !'
  },
  {
    id: 'webcam',
    name: 'La Webcam',
    iconName: 'Camera',
    color: 'indigo-500',
    bgClass: 'bg-indigo-50 dark:bg-indigo-950/20',
    textClass: 'text-indigo-600 dark:text-indigo-400',
    borderClass: 'border-indigo-200 dark:border-indigo-800/50',
    description: 'C\'est une petite caméra magique qui te filme en direct pour montrer ton visage sur l\'écran ou faire des vidéos.',
    inputExplanation: 'La lumière passe à travers son oeil de verre (l\'objectif) et se transforme en millions de petits points de couleur (les pixels) pour recréer l\'image sur l\'ordinateur.',
    funFact: 'La toute première webcam de l\'histoire a été inventée par des chercheurs d\'université qui voulaient simplement surveiller le niveau d\'une cafetière sans avoir à se déplacer !'
  },
  {
    id: 'scanner',
    name: 'Le Scanner',
    iconName: 'Scan',
    color: 'amber-500',
    bgClass: 'bg-amber-50 dark:bg-amber-950/20',
    textClass: 'text-amber-600 dark:text-amber-400',
    borderClass: 'border-amber-200 dark:border-amber-800/50',
    description: 'Il fonctionne comme une photocopieuse pour copier tes dessins ou tes photos en papier directement dans ton ordinateur !',
    inputExplanation: 'Il jette une barre de lumière brillante sur ta feuille pour lire les couleurs, puis il recrée exactement la même image sous forme de fichier sur l\'ordinateur.',
    funFact: 'Grâce à un super-pouvoir appelé l\'OCR, le scanner peut reconnaître des lettres écrites sur un vrai papier pour te permettre de changer les mots avec ton clavier !'
  },
  {
    id: 'manette',
    name: 'La Manette',
    iconName: 'Gamepad2',
    color: 'purple-500',
    bgClass: 'bg-purple-50 dark:bg-purple-950/20',
    textClass: 'text-purple-600 dark:text-purple-400',
    borderClass: 'border-purple-200 dark:border-purple-800/50',
    description: 'C\'est ton outil de champion pour piloter tes personnages, sauter des obstacles et t\'amuser dans tes jeux vidéo !',
    inputExplanation: 'Chaque fois que tu appuies sur un bouton ou que tu pousses le joystick, la manette prévient le jeu super vite pour qu\'il anime ton héros en temps réel.',
    funFact: 'La croix avec les quatre directions (gauche, droite, haut, bas) a été inventée il y a très longtemps pour remplacer les gros boutons encombrants des anciennes consoles !'
  },
  {
    id: 'tactile',
    name: 'L\'Écran Tactile',
    iconName: 'Smartphone',
    color: 'teal-500',
    bgClass: 'bg-teal-50 dark:bg-teal-950/20',
    textClass: 'text-teal-600 dark:text-teal-400',
    borderClass: 'border-teal-200 dark:border-teal-800/50',
    description: 'C\'est un écran sensible qui comprend quand tu le touches directement avec tes doigts ou un stylet.',
    inputExplanation: 'L\'écran est magique : il sent la minuscule électricité naturelle présente au bout de ton doigt ! Dès que tu poses ton index, il sait immédiatement où tu as séléctionné.',
    funFact: 'Avant, il fallait appuyer très fort pour que l\'écran comprenne. Aujourd\'hui, un tout petit frôlement tout doux suffit pour commander la tablette ou le téléphone !'
  },
  {
    id: 'codebarres',
    name: 'Le Lecteur de Code-barres',
    iconName: 'Barcode',
    color: 'fuchsia-500',
    bgClass: 'bg-fuchsia-50 dark:bg-fuchsia-950/20',
    textClass: 'text-fuchsia-600 dark:text-fuchsia-400',
    borderClass: 'border-fuchsia-200 dark:border-fuchsia-800/50',
    description: 'C\'est la fameuse douchette des magasins qui fait "bip" pour lire le code dessiné sur les jouets ou les paquets de gâteaux.',
    inputExplanation: 'Il lance une ligne de lumière rouge ou un laser sur l\'étiquette. En lisant la largeur des traits noirs et blancs, il trouve le nom ou le prix du produit en une seconde !',
    funFact: 'Le tout premier produit scanné dans un magasin à sa caisse était un simple paquet de chewing-gum à la menthe rouge en 1974 !'
  },
  {
    id: 'empreinte',
    name: 'Le Lecteur d\'Empreinte',
    iconName: 'Fingerprint',
    color: 'orange-500',
    bgClass: 'bg-orange-50 dark:bg-orange-950/20',
    textClass: 'text-orange-600 dark:text-orange-400',
    borderClass: 'border-orange-200 dark:border-orange-800/50',
    description: 'Il regarde la forme du bout de ton index pour vérifier que c\'est bien toi et déverrouiller l\'appareil sans mot de passe.',
    inputExplanation: 'Le capteur prend en photo les minuscules lignes de ta peau (les empreintes). Comme personne au monde n\'a les mêmes, l\'ordinateur reconnaît ta signature secrète !',
    funFact: 'Même les vrais jumeaux qui se ressemblent comme deux gouttes d\'eau ont des empreintes de doigts totalement différentes !'
  },
  {
    id: 'stylet',
    name: 'Le Stylet et sa Tablette',
    iconName: 'PenTool',
    color: 'violet-500',
    bgClass: 'bg-violet-50 dark:bg-violet-950/20',
    textClass: 'text-violet-600 dark:text-violet-400',
    borderClass: 'border-violet-200 dark:border-violet-800/50',
    description: 'Un crayon de dessin de précision avec sa plaque interactive pour dessiner au propre directement à l\'ordinateur.',
    inputExplanation: 'La plaque détecte si tu appuies très fort (pour faire un gros trait de feutre) ou tout doucement (pour faire un petit trait de crayon léger).',
    funFact: 'Le crayon n\'a pas besoin de pile ni de fil ! C\'est la tablette qui lui envoie de l\'électricité invisible dans l\'air par une mini force magnétique !'
  }
];

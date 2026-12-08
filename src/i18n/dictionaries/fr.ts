// Version française (Canada) de la page d'accueil.
// TODO: DRAFT translation. Have a fluent French (Québec) speaker review it before launch,
// especially the medical wording (check results) and the check names.
// " " = non-breaking space (before ":" and inside « », as French typography requires).

import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "Little Angel Medical — Votre enfant est malade. Sachez quoi faire ensuite.",
    description:
      "LAM utilise l'appareil photo et le micro de votre téléphone pour vérifier la gorge, la forme de la tête, la toux de votre enfant et plus encore, puis vous aide à choisir la prochaine étape. Pour les enfants de 0 à 9 ans, sur iPhone.",
  },

  common: {
    logoAlt: "Little Angel Medical",
    homeAria: "Accueil de Little Angel Medical",
    appStoreAria: "Télécharger LAM dans l'App Store",
    appStoreSmall: "Télécharger dans",
    appStoreName: "l'App Store",
    languageAria: "Langue",
    backToTop: "Retour en haut",
  },

  links: {
    home: "Accueil",
    app: "L'application",
    lia: "LIA, clavardage de triage",
    trackers: "Outils de suivi",
    checks: "Vérifications",
    throatCheck: "Vérification de la gorge",
    headCheck: "Vérification de la tête",
    coughCheck: "Vérification de la toux",
    skinCheck: "Vérification de la peau",
    vitalsCheck: "Vérification des signes vitaux",
    about: "À propos",
    aboutMission: "Mission",
    aboutTeam: "Équipe et conseillers",
    blog: "Blogue",
    faq: "FAQ",
    ambassadors: "Ambassadeurs",
    contact: "Nous joindre",
    partners: "Partenaires",
    partnersSolutions: "Solutions",
    partnersNurse: "Lignes de triage infirmier",
    partnersVirtual: "Plateformes de soins virtuels",
    partnersApi: "Moteurs de triage et API",
    partnersHow: "Fonctionnement",
    bookPilot: "Réserver un projet pilote",
    investors: "Investisseurs",
    privacy: "Avis de confidentialité",
    terms: "Conditions d'utilisation",
  },

  header: {
    mainNavAria: "Principal",
    mobileNavAria: "Mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    partnersNavAria: "Partenaires",
    backToParents: "Retour aux parents",
  },

  hero: {
    title: { text: "Votre enfant est malade. ", hl: "Sachez quoi faire ensuite." },
    lead: "LAM utilise l'appareil photo et le micro de votre téléphone pour vérifier la gorge, la forme de la tête, la toux de votre enfant et plus encore, puis vous donne de l'information pour guider votre prochaine étape : ce qui peut être surveillé en toute sécurité à la maison, et ce qui pourrait nécessiter un médecin.",
    rotator: {
      prefix: "LAM vérifie ",
      words: ["la gorge", "la forme de la tête", "la toux", "la peau", "les signes vitaux"],
      suffix: " de votre enfant",
    },
    howLink: "Voir comment ça fonctionne",
    note: "Pour les enfants de 0 à 9 ans. Offert sur iPhone.",
    photoAlt: "Une mère et son bébé souriant à l'appareil photo",
    phone: {
      title: "Résultat : gorge",
      child: "Emma, 5 ans · aujourd'hui",
      alertTitle: "Un test de streptocoque chez le médecin pourrait être utile",
      alertBody: "Certains signes sur l'image de la gorge pourraient correspondre à un streptocoque. Un test peut le confirmer.",
      label: "À noter",
      bullets: ["Amygdales rouges et enflées", "Fièvre, aucune toux signalée"],
      button: "Partager avec votre médecin",
      fineprint: "Information seulement. Pas un diagnostic.",
    },
  },

  proof: {
    downloads: "Téléchargé par plus de 10 000 familles",
    builtBy: "Conçu par des médecins, des ingénieurs et des parents",
  },

  video: {
    title: "Découvrez LAM en action",
    intro: "Un bref aperçu de la façon dont les parents utilisent LAM quand leur enfant est malade.",
    posterAlt: "Affiche de la vidéo : des parents tenant leur bébé",
    playAria: "Lire la vidéo explicative de LAM pour les parents",
    captions: "Sous-titres offerts en anglais et en français.",
    transcript: "Lire la transcription",
  },

  how: {
    eyebrow: "Comment ça fonctionne",
    title: { text: "De « est-ce normal? » à ", hl: "une prochaine étape claire" },
    stepsAria: "Comment LAM fonctionne, étape par étape",
    stepLabel: "Étape {n}",
    steps: [
      {
        title: "Dites à LIA ce qui se passe.",
        body: "Répondez à quelques questions rapides sur les symptômes, comme si vous textiez une infirmière en pédiatrie.",
        screenAlt: "Application LAM : LIA demande quels symptômes vous remarquez, avec Toux et Vomissements sélectionnés",
        photoAlt: "Une mère réconfortant son tout-petit malade sur le canapé",
      },
      {
        title: "Faites une vérification guidée.",
        body: "L'application vous guide pour faire une courte vidéo ou un enregistrement, et vous indique si elle voit ou entend quelque chose qui pourrait valoir la peine d'être vérifié.",
        screenAlt: "Application LAM : vérification guidée de la gorge avec l'appareil photo",
        photoAlt: "Une mère prenant soin de sa jeune fille",
      },
      {
        title: "Obtenez des conseils pour la suite.",
        body: "De l'information pour vous aider à choisir entre les soins à la maison, un appel à votre médecin ou une consultation. Partagez les résultats avec votre médecin en un seul geste.",
        screenAlt: "Application LAM : résultat de la vérification de la gorge avec le bouton pour expliquer le résultat",
        photoAlt: "Des parents et leur bébé discutant avec un médecin souriant",
      },
      {
        title: "Tenez un historique de santé.",
        body: "Chaque épisode de maladie est consigné dans l'historique de santé personnalisé de votre enfant. Il est donc facile de revenir en arrière, de repérer des tendances et de voir comment sa santé évolue au fil du temps.",
        screenAlt: "Application LAM : historique de santé de l'enfant",
        photoAlt: "Une mère, sa fille et le grand-père souriants, se sentant mieux",
      },
    ],
  },

  checks: {
    title: { text: "Des vérifications pour ", hl: "les inquiétudes les plus courantes" },
    ribbonAria: "Vérifications offertes dans l'application LAM",
    learnMore: "En savoir plus →",
    seeAll: "Voir toutes les vérifications (toux, peau, signes vitaux) →",
    throat: {
      ages: "3 à 9 ans",
      body: "Mal de gorge? Obtenez de l'information pour savoir si cela ressemble plutôt à un simple rhume, ou s'il pourrait valoir la peine de consulter un médecin pour un test de streptocoque.",
      alt: "Une mère serrant sa petite fille dans ses bras",
    },
    head: {
      ages: "0 à 12 mois",
      body: "Une zone aplatie vous inquiète? Suivez la forme de la tête de votre bébé semaine après semaine et voyez quand il pourrait être utile d'en parler à un spécialiste.",
      alt: "La main d'un bébé tenant le pouce d'un parent",
    },
  },

  why: {
    title: "Pourquoi les parents utilisent LAM",
    photoAlt: "Des parents câlinant leur bébé",
    reasons: [
      {
        title: "Moins d'incertitude au milieu de la nuit.",
        body: "Des conseils sur les prochaines étapes quand votre enfant est malade et que la clinique est fermée.",
      },
      {
        title: "Plus qu'une recherche de symptômes.",
        body: "Google et les robots conversationnels ne peuvent pas voir votre enfant. LAM vérifie la gorge, la forme de la tête, la toux et plus encore, directement sur votre téléphone.",
      },
      {
        title: "Un dossier de santé qui vous suit.",
        body: "Chaque vérification est enregistrée dans l'historique de santé de votre enfant, pour que votre médecin ait une vue d'ensemble.",
      },
      {
        title: "Conçu par des médecins et des parents.",
        body: "Développé par des médecins, des ingénieurs et des parents qui savent ce que sont ces nuits de maladie.",
      },
    ],
  },

  testimonials: {
    title: "Ce que disent les parents",
    listAria: "Avis de parents",
    dotsAria: "Choisir un avis",
    dotLabel: "Afficher l'avis {n} sur {total}",
    items: [
      { quote: "[Avis réel et autorisé de l'App Store]", author: "[Prénom], [Ville]" },
      { quote: "[Avis réel et autorisé de l'App Store]", author: "[Prénom], [Ville]" },
      { quote: "[Avis réel et autorisé de l'App Store]", author: "[Prénom], [Ville]" },
    ],
  },

  privacy: {
    title: "Les données de votre enfant vous appartiennent",
    body: "Les données de votre enfant sont chiffrées, jamais vendues et jamais partagées avec des annonceurs. Vous pouvez les supprimer en tout temps.",
    link: "Découvrir notre approche de confidentialité",
  },

  cta: {
    title: { text: "La tranquillité d'esprit, ", hl: "dans votre poche." },
    partnersText: "Vous êtes une ligne infirmière, une clinique ou une entreprise de soins virtuels?",
    partnersLink: "Visitez la page Partenaires",
    photoAlt: "Des parents et leur fille souriant ensemble, se sentant mieux",
  },

  appPage: {
    meta: {
      title: "L'application LAM : clavardage, vérifications et suivis",
      description:
        "Un clavardage sur les symptômes, des vérifications guidées et un historique de santé réunis dans une application, pour savoir quoi surveiller à la maison et quand consulter.",
    },
    hero: {
      title: { text: "Une application pour les moments ", hl: "où vous hésitez." },
      lead: "L'application LAM réunit un clavardage sur les symptômes, des vérifications guidées avec votre téléphone et des outils de suivi pour les enfants de 0 à 9 ans. Elle vous donne de l'information sur ce qui pourrait être surveillé en toute sécurité à la maison, et sur ce qui pourrait être plus préoccupant et justifier une consultation médicale. Elle ne remplace pas votre médecin.",
      checksLink: "Voir les vérifications",
      photoAlt: "Un père qui rit pendant que son jeune fils le serre dans ses bras",
      screenAlt:
        "Écran Health Check de l'application LAM : un bilan de santé complet avec un bouton pour commencer, puis la liste des vérifications : signes vitaux, tête, toux, peau et gorge",
    },
    checks: {
      eyebrow: "Vérifications",
      title: { text: "Cinq vérifications guidées, ", hl: "sur votre téléphone" },
      cough: {
        ages: "0 à 9 ans",
        body: "Enregistrez la toux de votre enfant et obtenez des conseils pour savoir si elle pourrait nécessiter l'attention d'un médecin.",
      },
      skin: {
        ages: "0 à 9 ans",
        body: "Prenez une photo d'une éruption cutanée et obtenez des conseils pour savoir s'il vaudrait la peine de la faire examiner.",
      },
      vitals: {
        ages: "12 mois et plus",
        body: "Mesurez la fréquence cardiaque et la fréquence respiratoire de votre enfant avec l'appareil photo et le flash de votre téléphone.",
      },
      photoAlts: {
        throat: "Un père tend un mouchoir à son jeune enfant au lit",
        head: "Un père embrasse la main de son nouveau-né",
        cough: "Une mère réconforte son jeune enfant endormi sur le canapé",
        skin: "Une fillette souriante qui marche à quatre pattes",
        vitals: "Une mère prend la température de sa jeune fille",
      },
      note: "Toutes les vérifications donnent de l'information pour vous aider à choisir la prochaine étape. Elles ne posent pas de diagnostic.",
    },
    included: {
      title: "Également inclus",
      screenAlt:
        "Écran d'accueil de l'application LAM : une mise à jour de l'historique de santé, les boutons de vérification de la santé et des symptômes, et le suivi de la croissance (taille, poids et tête)",
      items: [
        {
          name: "LIA, clavardage de triage",
          title: "Comme texter une infirmière en pédiatrie, en tout temps.",
          body: "LIA pose les questions qu'une infirmière de triage poserait, selon l'âge et les antécédents de votre enfant, et vous indique une prochaine étape claire. Elle fonctionne avec chaque vérification pour préciser le résultat.",
          note: "LIA ne pose pas de diagnostic. En cas d'urgence, composez le 911.",
        },
        {
          name: "Outils de suivi",
          title: "Tout au même endroit.",
          body: "Suivi de la croissance, des étapes de développement, du temps sur le ventre et des médicaments. Chaque vérification est enregistrée automatiquement pour montrer à votre médecin comment les choses ont évolué.",
          note: "",
        },
        {
          name: "Historique de santé",
          title: "Partagez avec votre médecin en un geste.",
          body: "Chaque épisode de maladie est consigné dans l'historique de santé personnalisé de votre enfant, pour revenir en arrière et repérer les tendances facilement. Envoyez un résumé à votre médecin en un seul geste.",
          note: "",
        },
      ],
    },
  },

  // LIA, clavardage de triage (document de contenu 3g ; la conversation dans le téléphone est un exemple).
  liaPage: {
    meta: {
      title: "LIA, clavardage de triage pour parents | LAM",
      description:
        "LIA pose les questions qu'une infirmière de triage poserait, selon l'âge et les antécédents de votre enfant, et vous indique une prochaine étape claire.",
    },
    hero: {
      eyebrow: "LIA, clavardage de triage",
      title: { text: "Comme texter une infirmière en pédiatrie, ", hl: "en tout temps." },
      lead: "LIA pose les questions qu'une infirmière de triage poserait, selon l'âge et les antécédents de votre enfant, et vous indique une prochaine étape claire.",
      note: "LIA ne pose pas de diagnostic. En cas d'urgence, composez le 911.",
    },
    chat: {
      aria: "Exemple de conversation avec LIA",
      name: "LIA",
      messages: [
        { from: "lia", text: "Bonjour, je suis LIA. Comment va Olivia aujourd'hui?" },
        { from: "parent", text: "Pas très bien…" },
        { from: "lia", text: "D'accord. Dites-moi ce que vous avez remarqué." },
        { from: "parent", text: "Elle fait de la fièvre et a mal à la gorge." },
        { from: "lia", text: "Merci. Une vérification de la gorge pourrait vous aider à choisir la prochaine étape." },
      ],
      action: "Commencer la vérification",
      input: "Demandez quelque chose à LIA",
    },
    checks: {
      title: "Elle fonctionne avec chaque vérification pour préciser le résultat.",
    },
  },

  // Outils de suivi (document de contenu 3h ; les quatre écrans de suivi sont de vraies captures de l'application).
  trackersPage: {
    meta: {
      title: "Suivi de la croissance et des médicaments | LAM",
      description:
        "Suivi de la croissance, des étapes de développement, du temps sur le ventre et des médicaments. Chaque vérification est enregistrée automatiquement.",
    },
    hero: {
      eyebrow: "Outils de suivi",
      title: { text: "Tout ", hl: "au même endroit." },
      lead: "Suivi de la croissance, des étapes de développement, du temps sur le ventre et des médicaments. Chaque vérification est enregistrée automatiquement pour montrer à votre médecin comment les choses ont évolué.",
    },
    chips: {
      milestones: "Premiers pas",
      tummy: "15 min aujourd'hui",
      medication: "Prochaine dose à 20 h",
    },
    trackers: {
      title: "Croissance, étapes de développement, temps sur le ventre, médicaments.",
      growth: {
        name: "Croissance",
        caption: "Courbes de taille, de poids et de tour de tête, avec un journal de chaque mesure.",
        screenAlt: "Suivi de la croissance dans l'application LAM : courbe de taille depuis la naissance avec les percentiles, et journal des mesures",
      },
      milestones: {
        name: "Étapes de développement",
        caption: "Les étapes de chaque âge, cochées à mesure que votre enfant les atteint.",
        screenAlt: "Suivi des étapes de développement dans l'application LAM : progression pour chaque âge, avec les habiletés cognitives cochées",
      },
      tummy: {
        name: "Temps sur le ventre",
        caption: "Une minuterie de séance et un graphique quotidien des minutes sur le ventre.",
        screenAlt: "Suivi du temps sur le ventre dans l'application LAM : minuterie de séance et graphique quotidien des minutes",
      },
      medication: {
        name: "Médicaments",
        caption: "Les doses et les heures de chaque jour, cochées une fois données.",
        screenAlt: "Suivi des médicaments dans l'application LAM : les doses du jour avec leurs heures, cochées une fois données, et un calendrier mensuel",
      },
    },
    share: {
      eyebrow: "Historique de santé",
      title: "Envoyez un résumé à votre médecin en un seul geste.",
      body: "Chaque épisode de maladie est consigné dans l'historique de santé personnalisé de votre enfant, pour revenir en arrière et repérer les tendances facilement.",
      sent: "Résumé envoyé",
    },
  },

  // Avis de confidentialité + conditions d'utilisation : la page autour du texte juridique (le texte est dans src/data/legal, mot pour mot, en anglais).
  // Blogue (notre texte ; les articles restent en anglais, comme sur le site actuel).
  blogPage: {
    meta: {
      title: "Blogue : guides santé pour les parents | LAM",
      description:
        "Des guides simples pour les parents sur les symptômes courants chez l'enfant, les étapes du développement de bébé et quoi faire ensuite.",
    },
    hero: {
      eyebrow: "Blogue",
      title: { text: "Des réponses claires pour ", hl: "les parents curieux" },
      lead: "Des guides pratiques sur les symptômes courants, les étapes du développement de bébé et quoi faire ensuite. Écrits pour les parents, par l'équipe de LAM.",
    },
    englishOnly: "Nos articles sont offerts en anglais seulement pour le moment.",
    latest: "Article le plus récent",
    more: "Plus d'articles",
    read: "Lire l'article",
    minutes: "{n} min de lecture",
    back: "Tous les articles",
    toc: "Dans cet article",
    note: "LAM ne pose pas de diagnostic et ne donne pas d'avis médical. Si votre enfant vous inquiète, consultez votre médecin. En cas d'urgence, composez le 911.",
    related: "Dans l'application",
    relatedLink: "En savoir plus",
    keepReading: "À lire aussi",
    ask: {
      eyebrow: "Dans l'application",
      title: "Une question sur la santé de votre enfant\u00a0?",
      body: "Demandez à LIA. Elle pose les questions qu'une infirmière de triage poserait et vous indique une prochaine étape claire, de la surveillance à la maison à la consultation.",
      link: "Découvrir LIA",
    },
  },

  legalPages: {
    eyebrow: "Juridique",
    toc: "Sur cette page",
    englishOnly: "Ce document est offert en anglais seulement pour le moment.",
    seeAlso: "Voir aussi",
    privacy: {
      title: "Avis de confidentialité | Little Angel Medical",
      description:
        "Comment Little Angel Medical recueille, utilise, communique et protège les renseignements personnels lorsque vous utilisez l'application et le site LAM.",
    },
    terms: {
      title: "Conditions d'utilisation | Little Angel Medical",
      description: "Les conditions qui s'appliquent lorsque vous téléchargez, consultez ou utilisez l'application LAM de Little Angel Medical.",
    },
  },

  // Pages des vérifications : ébauche de traduction (texte anglais du D' Lee), à faire réviser.
  checkPage: {
    howLink: "Voir comment ça fonctionne",
    featuresEyebrow: "Dans l'application",
    conditionsEyebrow: "Ce qu'elle peut aider à repérer",
    emergency: {
      title: "Et en cas d'urgence?",
      body: "Composez le 911 ou rendez-vous à l'urgence la plus proche. N'attendez pas une application.",
    },
  },
  checkPages: {
    throat: {
      meta: {
        title: "Vérification de la gorge pour les maux de gorge des enfants | LAM",
        description:
          "Enregistrez une courte vidéo de la gorge et obtenez de l'information pour savoir si un mal de gorge pourrait justifier un test de streptocoque. De 3 à 9 ans.",
      },
      hero: {
        ages: "3 à 9 ans",
        title: { text: "", hl: "Vérification de la gorge" },
        lead: "La vérification de la gorge est un moyen simple et efficace pour les parents d'obtenir une évaluation immédiate du mal de gorge de leur enfant. L'application aide les parents à comprendre quand leur enfant pourrait avoir une pharyngite à streptocoque, difficile à distinguer d'un mal de gorge causé par un simple rhume.",
        note: "Pour les enfants de 3 à 9 ans. Offert sur iPhone.",
        photoAlt: "Un père tend un mouchoir à son jeune enfant au lit",
        screenAlt:
          "Application LAM : la vérification de la gorge enregistre une courte vidéo de la bouche ouverte de l'enfant, avec un gabarit pour cadrer le fond de la gorge",
      },
      created: {
        title: "Nous avons créé la vérification de la gorge pour les enfants de 3 à 9 ans",
        body: [
          "Utilisez l'application LAM pour obtenir des réponses personnalisées sur le mal de gorge de votre enfant et décider de façon éclairée s'il faut consulter un médecin pour un traitement antibiotique.",
          "Les médecins peuvent passer à côté de jusqu'à 50 % des cas de pharyngite à streptocoque, et considérer jusqu'à 40 % des maux de gorge non streptococciques comme nécessitant des antibiotiques. En fait, le mal de gorge entraîne près de 8 millions d'ordonnances d'antibiotiques chaque année, dont la moitié auraient pu être inutiles.",
          "La pharyngite à streptocoque nécessite des antibiotiques et, si elle n'est pas traitée rapidement, peut s'aggraver très vite : il est donc important de savoir quand un test pourrait être nécessaire.",
        ],
        stat: { value: "50 %", label: "des cas de pharyngite à streptocoque peuvent échapper aux médecins" },
      },
      how: {
        title: "Comment fonctionne la vérification de la gorge",
        body: [
          "La culture de gorge est la référence pour diagnostiquer la pharyngite à streptocoque, mais il faut un à deux jours pour obtenir les résultats. Notre technologie brevetée enregistre une courte vidéo de la gorge, l'analyse instantanément pour y repérer des motifs anormaux et détecte des caractéristiques qui pourraient être préoccupantes pour une pharyngite à streptocoque.",
          "C'est une solution concrète que les parents peuvent utiliser au milieu de la nuit, quand leur enfant se réveille avec de la fièvre et un mal de gorge, au moment où ils ont le plus besoin de réponses et de soutien. Faites la vérification de la gorge chaque fois que votre enfant ne se sent pas bien.",
        ],
        lia: "Vous pouvez même ajouter d'autres détails avec notre robot conversationnel pédiatrique, LIA : c'est comme parler à une infirmière de triage.",
      },
      monitor: {
        title: "Les signes qui pourraient indiquer une pharyngite à streptocoque",
        body: "Contrairement au rhume, la pharyngite à streptocoque ne s'accompagne généralement pas de toux, d'écoulement nasal ni de congestion. Les symptômes s'aggravent rapidement en 24 à 48 heures plutôt que de s'installer graduellement.",
        steps: [
          {
            title: "Est-ce un simple rhume?",
            body: "La pharyngite aiguë (mal de gorge) est une affection courante chez les enfants, le plus souvent causée par une infection virale (rhume) qui guérit habituellement d'elle-même.",
          },
          {
            title: "Des symptômes qui ne ressemblent pas à un rhume",
            body: "Si votre enfant a un mal de gorge soudain avec de la fièvre, sans symptômes de rhume, il pourrait avoir une pharyngite à streptocoque. Celle-ci se caractérise aussi par de la fièvre (que vous pouvez vérifier avec la vérification des signes vitaux) et un enfant plus fatigué ou irritable que d'habitude.",
          },
          {
            title: "Les symptômes de la pharyngite à streptocoque à ne pas ignorer",
            body: "En plus du mal de gorge et de la fièvre, beaucoup d'enfants atteints se plaignent de maux de tête ou de ventre, et certains ont des nausées ou des vomissements. Dans la bouche, la gorge peut paraître rouge et enflée, parfois avec des plaques blanches, mais ce n'est pas toujours le cas. Des ganglions enflés et sensibles au cou sont fréquents. Une fine éruption rouge, rugueuse comme du papier sablé (scarlatine), peut aussi apparaître.",
          },
        ],
      },
      track: {
        title: "Suivez les progrès grâce à un suivi simple",
        body: "Une fois le traitement commencé, vous pouvez utiliser le suivi des médicaments pour noter chaque dose donnée.",
        list: [],
        action: {
          title: "Agissez selon les recommandations de professionnels de la santé qualifiés",
          body: "La vérification de la gorge vous indiquera de consulter un médecin si nécessaire. Comme la pharyngite à streptocoque est causée par la bactérie Streptococcus pyogenes, elle nécessite un test pour être confirmée et des antibiotiques pour être traitée.",
          pathLabel: "De la vérification de la gorge au traitement",
          path: [
            { title: "Vérification de la gorge", body: "« Il pourrait être utile de consulter un médecin pour un test de streptocoque »" },
            { title: "Consulter un médecin", body: "Un test pour confirmer la pharyngite à streptocoque" },
            { title: "Des antibiotiques pour traiter", body: "Selon la prescription de votre médecin" },
            { title: "Suivi des médicaments", body: "Notez chaque dose donnée" },
          ],
        },
      },
      features: {
        title: "Fonctionnalités de la vérification de la gorge de LAM",
        items: [
          "Conseils personnalisés",
          "Actions recommandées",
          "Partage des résultats avec un professionnel de la santé de votre région",
        ],
      },
      conditions: {
        title: "Des évaluations rapides de la gorge pour aider les parents à comprendre ce qu'ils voient",
        intro:
          "Bien des problèmes de gorge ont des symptômes semblables, mais l'analyse des signes visuels propres aux amygdales et à la paroi de la gorge peut aider à savoir si la cause est virale, bactérienne ou environnementale.",
        items: [
          {
            name: "Pharyngite virale (rhume)",
            body: "La plupart des maux de gorge chez les enfants sont causés par des virus et présentent une rougeur et une enflure généralisées, souvent accompagnées d'autres symptômes comme un écoulement nasal ou de la toux.",
          },
          {
            name: "Pharyngite à streptocoque",
            body: "Contrairement à un rhume, le streptocoque est une infection bactérienne. Les signes visuels comprennent souvent des amygdales très rouges et enflées, parfois avec des plaques blanches ou des traînées de pus.",
          },
          {
            name: "Écoulement postnasal (irritation)",
            body: "Cette irritation se produit quand le mucus s'écoule dans le fond de la gorge, ce qui cause généralement de petites bosses couleur chair sur la paroi arrière de la gorge.",
          },
          {
            name: "Syndrome pieds-mains-bouche (herpangine)",
            body: "Cette infection virale peut causer des ampoules douloureuses ou des ulcères superficiels au fond de la gorge et au palais, avant l'apparition de l'éruption typique sur les mains ou les pieds.",
          },
        ],
      },
      closingPhotoAlt: "Un grand-père, une mère et sa fille qui rient ensemble à la maison",
    },
    head: {
      meta: {
        title: "Vérification de la tête pour bébés de 0 à 12 mois | LAM",
        description:
          "Suivez la forme de la tête de votre bébé semaine après semaine avec votre téléphone, avec des conseils de repositionnement et de temps sur le ventre.",
      },
      hero: {
        ages: "0 à 12 mois",
        title: { text: "Vérification complète ", hl: "de la tête" },
        lead: "Suivez le développement de la forme de la tête de votre bébé en toute confiance. Utilisez la vérification de la tête pour obtenir une analyse instantanée et des conseils personnalisés, directement depuis votre téléphone.",
        note: "Pour les bébés de 0 à 12 mois. Offert sur iPhone.",
        photoAlt: "Un père embrasse la main de son nouveau-né",
        screenAlt:
          "Application LAM : la vérification de la tête enregistre une courte vidéo du dessus de la tête du bébé, avec un contour pour bien le cadrer",
      },
      created: {
        title: "Nous avons créé la vérification de la tête pour les bébés de 0 à 12 mois",
        body: [
          "Utilisez l'application LAM pour avoir l'esprit tranquille quant au bon développement de la tête de votre bébé, grâce à des renseignements instantanés sur l'évolution de la forme de sa tête.",
          "Nous avons créé la vérification de la tête pour vous aider à suivre le développement de la forme de la tête au fil du temps. Comme la tête d'un bébé est molle et malléable au cours de la première année de vie, des zones aplaties peuvent apparaître assez rapidement pendant cette période.",
        ],
        stat: { value: "90 %", label: "du développement de la forme de la tête se fait au cours de la première année de vie" },
      },
      how: {
        title: "Comment fonctionne la vérification de la tête",
        body: [
          "Notre technologie enregistre une courte vidéo du dessus de la tête de l'enfant pour analyser instantanément la forme de la tête et donner des résultats en quelques secondes. La vérification de la tête aide à repérer les zones aplaties ou les développements anormaux (comme la brachycéphalie et la scaphocéphalie), fournit des mesures de gravité et aide à recommander ce qui peut être fait.",
        ],
        lia: "Si vous avez des questions ou des renseignements précis à ajouter, vous pouvez personnaliser davantage votre évaluation avec notre robot conversationnel pédiatrique, LIA. C'est comme parler à une infirmière.",
      },
      monitor: {
        title: "Mesurer et suivre la santé de la tête de bébé",
        body: "La tête des bébés se développe rapidement de 0 à 12 mois. Les parents peuvent utiliser la vérification de la tête pour faire un petit bilan chaque semaine, pendant le temps sur le ventre ou à l'heure du bain!",
        steps: [
          {
            title: "Le dépistage précoce est essentiel : vérifiez la forme de la tête de bébé instantanément",
            body: "Au cours de la première année de vie, nous recommandons d'utiliser la vérification de la tête chaque semaine. Les parents peuvent vérifier plus souvent s'ils le souhaitent, mais nous recommandons d'attendre une semaine entre deux vérifications pour voir des différences plus marquées. Les vérifications après 12 mois ne sont pas nécessairement requises, puisque 90 % du développement de la forme de la tête se fait au cours de la première année de vie.",
          },
          {
            title: "Des conseils personnalisés selon les besoins particuliers de votre bébé",
            body: "Selon les résultats de votre première évaluation, on pourrait vous proposer des exercices précis ou vous suggérer de consulter un spécialiste de votre région pour répondre aux besoins particuliers de votre bébé.",
          },
          {
            title: "Des exercices simples, étape par étape : des approches de prévention recommandées par des professionnels de la santé qualifiés",
            body: "De simples exercices de repositionnement et suffisamment de temps sur le ventre peuvent aider à corriger les problèmes de forme de la tête.",
          },
        ],
      },
      track: {
        title: "Suivez les progrès grâce à un suivi simple",
        body: "Une technologie d'IA brevetée vous aide à suivre le développement de la forme de la tête de votre bébé directement depuis votre téléphone. Suivez l'évolution de la forme de la tête au fil du temps, facilement et avec précision. Vous pouvez aussi utiliser les outils de suivi inclus :",
        list: [
          "Suivi du temps sur le ventre en un geste : c'est aussi simple que ça!",
          "Suivi des étapes de la forme de la tête",
          "Courbe de croissance (taille et poids)",
        ],
        action: null,
        visual: {
          label:
            "Illustration : la forme de la tête d'un bébé vérifiée à 1, 2, 3 et 4 mois, avec le suivi du temps sur le ventre, des étapes et de la croissance",
          title: "La forme de la tête au fil du temps",
          points: ["1 mois", "2 mois", "3 mois", "4 mois"],
          latest: "Dernière",
          tummy: "Temps sur le ventre",
          today: "Aujourd'hui",
          milestones: "Étapes",
          growth: "Croissance",
        },
      },
      features: {
        title: "Fonctionnalités de la vérification de la tête de Little Angel",
        items: [
          "Analyse instantanée de la forme de la tête de bébé",
          "Conseils personnalisés",
          "Exercices simples, étape par étape",
          "Partage des résultats avec un professionnel de la santé de votre région",
        ],
      },
      conditions: {
        title: "Des évaluations rapides pour plusieurs problèmes de forme de la tête",
        intro:
          "La vérification de la tête est un moyen simple et facile pour les parents d'obtenir une évaluation du syndrome de la tête plate, afin de soutenir le développement sain de la tête de leur bébé.",
        items: [
          {
            name: "Torticolis",
            body: "Une position anormale et asymétrique de la tête ou du cou : la tête penche d'un côté tandis que le menton tourne de l'autre.",
          },
          {
            name: "Plagiocéphalie",
            body: "Une zone aplatie d'un côté ou à l'arrière de la tête du bébé, souvent appelée syndrome de la tête plate, causée par une pression constante sur le crâne encore mou, en raison des positions de sommeil ou de muscles du cou tendus.",
          },
          {
            name: "Brachycéphalie",
            body: "Une tête plus large et plus courte, caractérisée par l'aplatissement de l'arrière du crâne, habituellement causée par une pression prolongée sur l'arrière de la tête, par exemple en restant couché dans la même position.",
          },
          {
            name: "Scaphocéphalie",
            body: "Une tête longue et étroite résultant de la fermeture prématurée de la suture sagittale.",
          },
        ],
      },
      closingPhotoAlt: "Une mère et son bébé qui rient ensemble sur le canapé",
    },
    cough: {
      meta: {
        title: "Vérification de la toux pour les enfants | LAM",
        description:
          "Enregistrez la toux de votre enfant et obtenez des conseils pour savoir si elle pourrait nécessiter l'attention d'un médecin.",
      },
      hero: {
        ages: "0 à 9 ans",
        title: { text: "Vérificateur de toux par IA ", hl: "pour bébés" },
        lead: "Utilisez notre vérification de la toux par IA pour les nourrissons et les enfants afin d'obtenir des informations précieuses, directement depuis votre téléphone. Évaluez le type de toux de votre bébé ou de votre enfant et prenez une décision éclairée sur la nécessité de consulter votre médecin.",
        note: "Pour les enfants de 0 à 9 ans. Offert sur iPhone.",
        photoAlt: "Mère posant la main sur le front de son tout-petit endormi sur le canapé",
        screenAlt:
          "Application LAM : enregistrement de la vérification de la toux, avec une minuterie et la consigne «\u00a0Essayez d'obtenir 3 bonnes toux en un seul enregistrement\u00a0»",
      },
      created: {
        title: "Nous avons créé la vérification de la toux pour les enfants de tous âges, des nourrissons jusqu'à 9 ans",
        body: [
          "Utilisez l'application LAM Child Health pour obtenir des réponses personnalisées sur la toux de votre enfant, afin de vous aider à décider quoi faire ensuite.",
          "Nous avons créé la vérification de la toux pour offrir aux parents un moyen simple et rapide d'obtenir de l'information de santé réelle et propre à leur enfant lorsqu'il est malade et qu'il tousse.",
        ],
        stat: {
          value: "3–5",
          label: "jours : le moment où la plupart des infections respiratoires chez l'enfant atteignent leur sommet",
          ring: { from: 28.6, len: 42.8 },
          ticks: 7,
        },
      },
      how: {
        title: "Comment fonctionne la vérification de la toux",
        body: [
          "Il suffit d'enregistrer un court extrait audio de la toux de votre enfant : notre technologie analyse la toux et fournit une évaluation approfondie et personnalisée, en quelques secondes.",
          "Lorsque les enfants sont malades, ils présentent un ensemble de symptômes; préciser chacun d'eux aide à assembler les morceaux pour obtenir des conseils adaptés à votre enfant.",
        ],
        lia: "La vérification de la toux, avec l'aide de notre robot conversationnel pédiatrique LIA, vous aide à repérer les symptômes déterminants (comme une respiration sifflante, des râles, une toux sèche ou une toux aboyante) et propose des recommandations sur ce qui peut être fait.",
      },
      monitor: {
        title: "Évaluer et surveiller les symptômes de toux chez le bébé et l'enfant",
        body: "La santé respiratoire d'un bébé peut changer rapidement, surtout pendant la saison du rhume et de la grippe. Les parents peuvent utiliser la vérification de la toux pour analyser le son et la fréquence de la toux de leur enfant. Cet outil est idéal pour une évaluation rapide avant une visite chez le médecin, après une sieste ou chaque fois que vous remarquez un changement dans la respiration de votre petit!",
        steps: [
          {
            title: "Repérez les risques en analysant instantanément les profils de toux",
            body: "Pendant les périodes de maladie ou les changements de saison, nous recommandons d'utiliser la vérification de la toux dès l'apparition des symptômes. Même si vous pouvez enregistrer une toux à tout moment, nous suggérons de vérifier les profils du matin et du soir, fréquents dans des affections comme le croup ou l'asthme. Il est essentiel de poursuivre la surveillance au-delà des premiers jours d'un rhume, car la plupart des infections respiratoires chez l'enfant atteignent leur sommet entre le 3e et le 5e jour.",
          },
          {
            title: "Rétroaction personnalisée : des conseils adaptés aux besoins de votre enfant",
            body: "Selon l'analyse acoustique et les symptômes que vous avez notés, l'application peut proposer des mesures de confort immédiates à la maison, comme l'inhalation de vapeur ou des conseils d'hydratation, ou vous inviter à consulter un professionnel de la santé.",
          },
          {
            title: "Apaisez la toux selon les recommandations de professionnels de la santé qualifiés",
            body: "Appliquez les soins de soutien à la maison selon les directives, ou utilisez le suivi des médicaments pour respecter les horaires de doses précis recommandés par votre pédiatre.",
          },
        ],
      },
      track: {
        title: "Suivez les progrès grâce à un suivi simple",
        body: "Une technologie d'IA acoustique avancée vous permet de suivre la santé respiratoire de votre enfant directement depuis votre téléphone. Suivez l'évolution de la toux et le rétablissement des symptômes au fil du temps, avec précision et facilité.",
        list: [],
        action: null,
        chart: {
          label:
            "Illustration : une semaine d'enregistrements de toux, le matin et le soir, qui atteint un sommet vers le 3e au 5e jour, puis diminue",
          title: "L'évolution de la toux au fil du temps",
          morning: "Matin",
          night: "Soir",
          peak: "Sommet",
          days: ["Jour 1", "Jour 2", "Jour 3", "Jour 4", "Jour 5", "Jour 6", "Jour 7"],
        },
      },
      features: {
        title: "Fonctionnalités de la vérification de la toux de LAM",
        items: [
          "Analyse instantanée de la toux",
          "Conseils personnalisés",
          "Actions recommandées",
          "Communiquez les résultats à un professionnel de la santé de votre région",
        ],
      },
      conditions: {
        title: "Des évaluations rapides pour plusieurs types de toux courants",
        intro:
          "Les parents sentent quand la toux de leur enfant est inquiétante, et la vérification de la toux est là pour les aider à juger à quel point elle pourrait être sérieuse.",
        items: [
          {
            name: "Toux sèche",
            body: "Un son saccadé et non productif, qui résulte généralement d'un chatouillement dans la gorge causé par une infection des voies respiratoires supérieures (comme le rhume) ou par des irritants de l'environnement.",
          },
          {
            name: "Toux grasse (productive)",
            body: "Elle semble lourde ou chargée parce que le corps expulse le mucus des voies respiratoires inférieures, ce qui est fréquent avec les infections virales, la bronchite ou la pneumonie.",
          },
          {
            name: "Toux aboyante",
            body: "Souvent comparé à l'aboiement d'un phoque, ce son rauque et métallique est typique du croup, causé par l'enflure autour des cordes vocales et de la trachée.",
          },
          {
            name: "Toux sifflante",
            body: "Un sifflement aigu qui se produit surtout à l'expiration et indique généralement que les petites voies respiratoires des poumons sont rétrécies ou enflammées (comme dans l'asthme ou la bronchiolite).",
          },
        ],
      },
      closingPhotoAlt: "Grand-mère et petite-fille formant un cœur avec leurs mains",
    },
    skin: {
      meta: {
        title: "Vérification de la peau et des éruptions pour enfants | LAM",
        description:
          "Prenez une photo d'une éruption et obtenez des conseils pour savoir s'il pourrait être utile de la faire examiner.",
      },
      hero: {
        ages: "0 à 9 ans",
        title: { text: "", hl: "Vérification de la peau" },
        lead: "Utilisez notre vérificateur d'éruptions cutanées par IA pour les nourrissons et les enfants afin d'obtenir des réponses rapides, directement depuis votre téléphone. En quelques secondes, obtenez une évaluation personnalisée du type d'éruption de votre bébé ou de votre enfant et prenez une décision éclairée sur la nécessité de consulter votre médecin.",
        note: "Pour les enfants de 0 à 9 ans. Offert sur iPhone.",
        photoAlt: "Petite fille souriante qui marche à quatre pattes, sa mère derrière elle",
        screenAlt:
          "Application LAM : vérification de la peau, photo 1 sur 3 de la main droite d'un bébé, centrée dans un cadre carré",
      },
      created: {
        title: "Nous avons créé la vérification de la peau pour les enfants de tous âges",
        body: [
          "Utilisez l'application LAM Child Health pour obtenir des réponses personnalisées sur l'éruption cutanée de votre enfant.",
          "La vérification de la peau peut être utilisée pour les enfants de tous âges, des nourrissons jusqu'à 9 ans. L'application LAM Child Health donne aux parents des conseils propres à une éruption selon ses caractéristiques, sa durée et son emplacement sur le corps.",
        ],
        stat: {
          value: "24 h",
          label: "Il est essentiel de surveiller une éruption au-delà des 24 premières heures",
          ring: { from: 0, len: 100 },
          ticks: 12,
        },
      },
      how: {
        title: "Comment fonctionne la vérification de la peau",
        body: [
          "Il peut être difficile pour les parents de savoir si les boutons ou les plaques de leur petit nécessitent des soins médicaux, d'autant plus que la peau d'un enfant peut changer en un après-midi. Vous pouvez maintenant prendre une simple photo de la lésion cutanée de votre enfant : la vérification de la peau analyse l'image de l'éruption et vous indique quoi faire ensuite, ce qui enlève une part de l'incertitude. Une image vaut mille mots.",
          "La vérification de la peau vous aide à distinguer les irritations courantes de l'enfance des éruptions virales grâce à des algorithmes avancés.",
        ],
        lia: "Vous pouvez même ajouter des détails avec notre robot conversationnel pédiatrique LIA et obtenir une évaluation plus poussée, plus précise que ce qu'une simple liste de symptômes pourrait offrir.",
        screenAlt: "Application LAM : vérification de la peau, photo 2 sur 3 d'une éruption rouge en petits points sur le dos d'un enfant, centrée dans un cadre carré",
      },
      monitor: {
        title: "Évaluer et surveiller les symptômes d'éruption cutanée chez le bébé et l'enfant",
        body: "Les parents peuvent utiliser la vérification de la peau pour analyser la texture, la couleur et l'étendue d'une nouvelle éruption ou d'une bosse. Cet outil est idéal pour une évaluation rapide avant une visite chez le médecin, après le bain ou chaque fois que vous remarquez un changement soudain dans le teint de votre petit!",
        steps: [
          {
            title: "Repérez les risques en analysant instantanément les éruptions",
            body: "Nous recommandons d'utiliser la vérification de la peau dès qu'une nouvelle marque, bosse ou plaque apparaît. Même si vous pouvez examiner la peau à tout moment, nous suggérons de vérifier pendant le changement de couche et l'heure du bain afin de repérer les profils fréquents dans des affections comme l'eczéma ou la miliaire (bourbouille). Il est essentiel de surveiller une éruption au-delà des 24 premières heures, car les éruptions virales évoluent ou s'étendent souvent rapidement, et le suivi de ces changements aide à déterminer si une réaction est localisée à un irritant ou si elle est le signe d'une infection.",
          },
          {
            title: "Obtenez une rétroaction personnalisée selon l'âge et les symptômes de votre enfant",
            body: "Selon l'analyse visuelle et les symptômes que vous avez notés, l'application fournit des conseils adaptés à votre enfant.",
          },
          {
            title: "Apaisez ou traitez l'éruption selon les pratiques de soins reconnues",
            body: "La vérification de la peau peut recommander des mesures de confort immédiates à la maison (comme une compresse froide ou une crème hydratante hypoallergénique) ou vous inviter à consulter un professionnel de la santé pour une évaluation clinique.",
          },
        ],
      },
      track: {
        title: "Suivez les progrès grâce à un suivi simple",
        body: "L'application comprend aussi des outils de suivi pour noter les médicaments, les étapes de développement et plus encore. L'information est sécurisée et peut être partagée avec votre pédiatre jusqu'à ce que l'éruption de votre enfant ait disparu.",
        list: [],
        action: null,
        rash: {
          label:
            "Illustration : une éruption vérifiée sur quatre jours pendant qu'elle s'estompe, avec le suivi des médicaments et des étapes, et un partage sécurisé avec votre pédiatre",
          title: "L'éruption au fil du temps",
          points: ["Jour 1", "Jour 2", "Jour 3", "Jour 4"],
          latest: "Dernière",
          medication: "Médicaments",
          milestones: "Étapes",
          share: "Partager",
          shareSub: "Avec votre pédiatre",
        },
      },
      features: {
        title: "Fonctionnalités de la vérification de la peau de LAM",
        items: [
          "Analyse instantanée des éruptions",
          "Conseils personnalisés",
          "Actions recommandées",
          "Communiquez les résultats à un professionnel de la santé de votre région",
        ],
      },
      conditions: {
        title: "Des évaluations rapides de la peau pour plusieurs types d'éruptions courants",
        intro:
          "Beaucoup d'éruptions se ressemblent, mais examiner les détails d'une éruption à partir d'une photo aide les parents à comprendre ce qui pourrait en être la cause et quoi faire.",
        items: [
          {
            name: "Dermite du siège (érythème fessier)",
            body: "C'est l'affection cutanée la plus fréquente chez les nourrissons. Elle est généralement causée par un contact prolongé avec l'humidité, l'urine ou les selles, qui irrite la peau sensible du bébé.",
          },
          {
            name: "Dermatite atopique (eczéma)",
            body: "L'eczéma apparaît souvent au cours des six premiers mois de vie et est lié à une barrière cutanée perméable qui laisse sortir l'humidité et entrer les irritants.",
          },
          {
            name: "Dermatite de contact (réaction allergique)",
            body: "Elle survient lorsque la peau réagit à quelque chose qu'elle a touché. Les causes courantes comprennent un nouveau détergent à lessive, les bains moussants, le nickel (dans les boutons-pression et les fermetures éclair) ou même la salive (éruption due à la bave).",
          },
          {
            name: "Exanthèmes viraux (éruptions virales)",
            body: "De nombreux virus courants de l'enfance (comme la roséole, la cinquième maladie ou le syndrome pieds-mains-bouche) causent une éruption étendue pendant que le corps combat l'infection.",
          },
        ],
      },
      closingPhotoAlt: "Une mère et un père qui sourient à leur bébé qui rit sur le canapé",
    },
    vitals: {
      meta: {
        title: "Signes vitaux : fréquence cardiaque et respiratoire | LAM",
        description:
          "Mesurez la fréquence cardiaque et la fréquence respiratoire de votre enfant avec l'appareil photo et la lampe de votre téléphone. Pour les enfants de 1 an et plus.",
      },
      hero: {
        ages: "12 mois et plus",
        title: { text: "Vérification des signes vitaux par IA ", hl: "pour les enfants" },
        lead: "La vérification des signes vitaux mesure les signes vitaux de votre enfant (12 mois et plus) directement depuis votre téléphone, sans appareil à porter. Grâce à la lecture des principaux signes vitaux, cet outil aide à mieux comprendre la santé de votre enfant.",
        note: "Pour les enfants de 1 an et plus. Offert sur iPhone.",
        photoAlt: "Mère touchant le front de sa fille et tenant un thermomètre sur le canapé",
        screenAlt:
          "Application LAM : vérification des signes vitaux en cours, un doigt sur l'appareil photo, un anneau de décompte et la consigne «\u00a0Ne bougez pas\u00a0»",
      },
      created: {
        title: "Nous avons créé la vérification des signes vitaux pour les enfants de 1 an et plus",
        body: [
          "Utilisez l'application LAM Child Health pour obtenir des informations précieuses sur la santé globale de votre enfant, afin de vous aider à décider quoi faire ensuite.",
          "La vérification des signes vitaux est un moyen simple pour les parents d'obtenir des mesures des signes vitaux en temps réel avec un simple téléphone intelligent. Notre technologie d'IA avancée analyse :",
        ],
        measures: ["Pouls/fréquence cardiaque", "Fréquence respiratoire/respiration"],
      },
      how: {
        title: "Comment fonctionne la vérification des signes vitaux",
        body: [
          "Il suffit de placer le doigt de votre enfant sur l'appareil photo et la lampe du téléphone. La vérification des signes vitaux obtient en temps réel la fréquence cardiaque et la fréquence respiratoire, sans appareil externe!",
          "Lorsque les enfants sont malades, ils peuvent présenter plusieurs symptômes et manifestations, ce qui rend les réponses difficiles à obtenir pour les parents. La vérification des signes vitaux peut vous rassurer lorsque les mesures se situent dans une plage habituelle, et vous indiquer quand il pourrait être utile de consulter.",
        ],
        lia: "Les parents peuvent aussi préciser les résultats en donnant des renseignements détaillés à notre robot conversationnel pédiatrique, LIA. C'est comme parler à une infirmière de triage pédiatrique.",
      },
      monitor: {
        title: "Évaluer et surveiller les signes vitaux et les symptômes de fièvre chez le tout-petit",
        body: "La lecture des signes vitaux donne un aperçu précieux de la santé globale d'un enfant et devient de plus en plus importante lorsqu'il est malade, pour aider à guider les prochaines étapes. Cet outil est idéal pour une évaluation rapide avant une visite chez le médecin, après une dose d'antipyrétique ou chaque fois que votre petit semble inhabituellement léthargique ou rouge.",
        steps: [
          {
            title: "Suivez l'évolution des signes vitaux au fil du temps",
            body: "Nous recommandons d'utiliser la vérification des signes vitaux dès l'apparition de symptômes comme la léthargie, les rougeurs ou une respiration rapide. Même si vous pouvez noter les signes vitaux à tout moment, nous suggérons de vérifier le matin et le soir afin d'établir une base de référence et de surveiller la baisse de fièvre fréquente dans les infections virales. Il est essentiel de suivre l'évolution au-delà des 24 premières heures de fièvre, car la fréquence cardiaque et la fréquence respiratoire d'un enfant donnent les premiers signes indiquant si une maladie se stabilise ou nécessite une intervention clinique.",
          },
          {
            title: "Obtenez des conseils personnalisés selon les besoins de votre enfant",
            body: "Selon l'évolution des mesures enregistrées et les symptômes que vous avez notés, la vérification des signes vitaux peut recommander des mesures de confort immédiates à la maison (comme des stratégies d'hydratation adaptées à l'âge ou des techniques pour rafraîchir l'enfant en cas de fièvre) ou vous inviter à consulter votre pédiatre pour une évaluation clinique plus détaillée.",
          },
          {
            title: "Décidez quoi faire ensuite, selon les recommandations de professionnels de la santé qualifiés",
            body: "Parfois, un enfant malade a besoin de repos plutôt que d'une longue attente à l'urgence. Les parents peuvent utiliser l'information fournie par la vérification des signes vitaux pour les aider à décider s'il faut consulter un médecin.",
          },
        ],
      },
      track: {
        title: "Suivez l'évolution de la santé de votre enfant grâce à un suivi simple",
        body: "La vérification des signes vitaux conserve un historique de toutes les mesures précédentes, avec la date et l'heure, pour aider à suivre les tendances et faciliter le partage de l'information avec les professionnels de la santé. Elle comprend aussi un suivi des médicaments pour noter et planifier facilement les doses au besoin.",
        list: [],
        action: null,
        trends: {
          label:
            "Illustration : les mesures de fréquence cardiaque et respiratoire sur une semaine, qui augmentent avec la fièvre puis se stabilisent, avec l'historique des mesures, le suivi des médicaments et le partage",
          title: "Tendances des signes vitaux",
          heart: "Fréquence cardiaque",
          breathing: "Fréquence respiratoire",
          days: ["Jour 1", "Jour 2", "Jour 3", "Jour 4", "Jour 5", "Jour 6", "Jour 7"],
          log: "Historique",
          logSub: "Date et heure",
          medication: "Médicaments",
          share: "Partager",
          shareSub: "Avec votre médecin",
        },
      },
      features: {
        title: "Fonctionnalités de la vérification des signes vitaux de LAM",
        items: [
          "Analyse instantanée du pouls/de la fréquence cardiaque et de la fréquence respiratoire",
          "Conseils personnalisés",
          "Actions recommandées",
          "Communiquez les résultats à un professionnel de la santé de votre région",
        ],
      },
      conditions: {
        title: "Des évaluations rapides des signes vitaux pour les enfants",
        intro:
          "Nous avons créé la vérification des signes vitaux pour les enfants de 1 an et plus. Elle devrait être faite chaque fois que votre enfant ne se sent pas bien; les signes vitaux peuvent aider à mieux comprendre la cause. Vous pouvez aussi l'utiliser chaque semaine, même lorsque votre enfant va bien, pour suivre les tendances, établir une base de référence et repérer tout écart par rapport à la normale.",
        items: [
          {
            name: "Pouls/fréquence cardiaque",
            body: "Une fréquence cardiaque élevée est souvent le premier signal interne d'un stress physique, comme la déshydratation, une forte fièvre ou une détresse respiratoire, avant même l'apparition de symptômes plus évidents.",
          },
          {
            name: "Fréquence respiratoire/respiration",
            body: "La fréquence respiratoire est l'indicateur le plus sensible de la santé pulmonaire d'un enfant : une augmentation du nombre de respirations par minute est souvent la première réponse compensatoire du corps à une inflammation localisée, à un rétrécissement des voies respiratoires ou à une infection en développement comme la pneumonie.",
          },
        ],
      },
      closingPhotoAlt: "Un père qui serre dans ses bras sa fille souriante dans la cuisine",
    },
  },

  faqPage: {
    meta: {
      title: "Questions sur l'application LAM | LAM",
      description:
        "Réponses sur le fonctionnement de LAM, les âges, la confidentialité et ce que l'application fait ou ne fait pas.",
    },
    hero: {
      eyebrow: "FAQ",
      title: { text: "Questions sur ", hl: "l'application LAM" },
      lead: "Réponses sur le fonctionnement de LAM, les âges, la confidentialité et ce que l'application fait ou ne fait pas.",
      photoAlt: "Mère tenant son bébé souriant sur ses genoux",
    },
    topicsLabel: "Sujets",
    stillTitle: "Vous avez encore une question?",
    groups: [
      {
        id: "about-the-app",
        title: "À propos de l'application",
        items: [
          {
            q: "Qu'est-ce que LAM?",
            a: "Une application iPhone qui guide les parents d'enfants de 0 à 9 ans sur les prochaines étapes quand leur enfant est malade. Elle combine un clavardage sur les symptômes (LIA), des vérifications guidées par téléphone et des outils de suivi.",
          },
          {
            q: "Est-ce que LAM remplace mon pédiatre?",
            a: "Non. LAM donne de l'information pour aider à savoir ce qui pourrait être surveillé à la maison et ce qui pourrait nécessiter un médecin. Vous et votre médecin gardez le contrôle.",
          },
          {
            q: "En quoi est-ce différent de Google ou de ChatGPT?",
            a: "Ils ne peuvent lire que ce que vous écrivez. LAM examine la gorge, la toux, la peau et plus encore de votre enfant grâce à votre téléphone, combine le tout avec les symptômes et donne des conseils conçus pour les enfants.",
          },
          {
            q: "Pour quels âges?",
            a: "Les enfants de 0 à 9 ans. La vérification de la gorge est pour les 3 à 9 ans. La vérification de la tête est pour les 0 à 12 mois. La vérification des signes vitaux est pour les 12 mois et plus.",
          },
          {
            q: "Et si je fais mal la vérification?",
            a: "L'application guide chaque étape et vous indique quand une vidéo ou un enregistrement n'est pas assez clair pour être utilisé.",
          },
          {
            q: "Est-ce offert sur Android?",
            a: "Bientôt. LAM est offert sur iPhone dès aujourd'hui.",
          },
          {
            q: "LAM est-il un dispositif médical?",
            a: "Non. LAM n'est pas un dispositif médical réglementé et n'a pas été homologué par Santé Canada ni par la FDA. Il donne de l'information pour vous aider à choisir les prochaines étapes.",
          },
        ],
      },
      {
        id: "privacy-and-data",
        title: "Confidentialité et données",
        items: [
          {
            q: "Qui peut voir les données de mon enfant?",
            a: "Seulement vous, et les personnes avec qui vous choisissez de les partager. Vos données sont chiffrées, jamais vendues et jamais partagées avec des annonceurs.",
          },
          {
            q: "Utilisez-vous les données de mon enfant pour entraîner votre IA?",
            a: "Seulement avec votre permission. Vous pouvez choisir de nous laisser utiliser des vérifications dépersonnalisées pour améliorer la précision. Vous pouvez changer ce choix en tout temps dans les Réglages.",
          },
          {
            q: "Puis-je supprimer mes données?",
            a: "Oui, en tout temps, dans les réglages de l'application.",
          },
        ],
      },
    ],
    safetyTitle: "Sécurité",
  },

  about: {
    eyebrow: "À propos",
    tabsLabel: "Pages À propos",
  },
  missionPage: {
    meta: {
      title: "À propos de Little Angel Medical",
      description:
        "Conçue par des médecins, des ingénieurs et des parents pour guider les familles quand un enfant est malade.",
    },
    hero: {
      title: { text: "Chaque parent mérite un deuxième avis ", hl: "à 2 h du matin." },
      lead: "Conçue par des médecins, des ingénieurs et des parents pour guider les familles quand un enfant est malade.",
      photoAlt: "Petite fille enlaçant par derrière sa mère qui rit",
      // phone status bar time + the real LIA chat screen
      clock: "2:00",
      screenAlt: "Application LAM à 2 h du matin : un parent clavarde avec LIA, qui lui demande ce qu'il a remarqué au sujet de la fièvre de sa fille",
    },
    problem: {
      title: "Le problème",
      body: "Les enfants tombent souvent malades, habituellement quand la clinique est fermée. Les parents attendent en s'inquiétant, ou passent des heures à l'urgence pour une réponse rassurante. Une recherche de symptômes ne peut pas examiner un enfant.",
    },
    what: {
      title: "Ce que nous faisons",
      body: "Little Angel Medical transforme le téléphone dans votre poche en examen physique guidé pour les enfants. Nous combinons l'IA au jugement clinique de médecins, pour que les parents reçoivent des conseils sur les prochaines étapes et que les médecins obtiennent une meilleure information.",
      checksLabel: "L'examen guidé, sur votre téléphone",
      checks: ["Gorge", "Tête", "Toux", "Peau", "Signes vitaux"],
    },
    story: {
      title: "Notre histoire",
      body: "Fondée à Montréal en 2018 par un chirurgien et des ingénieurs qui sont aussi parents.",
      photoAlt: "Parents tenant leur bébé pendant qu'une médecin souriante la salue",
      facts: [
        { value: "2018", label: "Fondation" },
        { value: "Montréal", label: "Là où tout a commencé" },
      ],
    },
    going: {
      title: "Où nous allons",
      body: "Offrir les mêmes vérifications aux lignes infirmières, aux soins virtuels et aux cliniques, pour qu'un enfant reçoive les bons soins, au bon endroit, du premier coup.",
      pathLabel: "Les mêmes vérifications LAM, offertes aux lignes infirmières, aux soins virtuels et aux cliniques",
      stops: ["Lignes infirmières", "Soins virtuels", "Cliniques"],
      partnerLink: "Devenez partenaire",
    },
  },
  teamPage: {
    meta: {
      title: "Équipe et conseillers | Little Angel Medical",
      description:
        "Conçue par des médecins, des ingénieurs et des parents pour guider les familles quand un enfant est malade.",
    },
    hero: {
      title: { text: "Notre ", hl: "équipe" },
      lead: "Conçue par des médecins, des ingénieurs et des parents pour guider les familles quand un enfant est malade.",
    },
    teamTitle: "Équipe",
    team: [
      {
        name: "Dr James Lee",
        role: "PDG et directeur médical, cofondateur",
        bio: "Chirurgien plasticien et reconstructeur; professeur adjoint de chirurgie, Université McGill; ingénieur électrique; M. Sc. en innovation chirurgicale",
      },
      {
        name: "Chirag Rakholiya",
        role: "Directeur de la technologie",
        bio: "Ingénieur informatique; M. Sc. en sécurité des systèmes d'information; développe la plateforme de LAM depuis 2018",
      },
      {
        name: "Matthew Toews, Ph. D.",
        role: "Directeur de l'intelligence artificielle",
        bio: "Professeur de génie à l'ÉTS; ancien chercheur à Harvard en analyse d'images médicales",
      },
      {
        name: "Chad Bitar",
        role: "Directeur des opérations et des produits",
        bio: "Ingénieur électrique; direction des opérations et de projets chez KBR et Jacobs",
      },
      {
        name: "Dominic Lalli",
        role: "Directeur des ventes et du développement des affaires",
        bio: "Ingénieur diplômé de McGill; M. Sc. en systèmes de commande; directeur des ventes, Amériques, chez Zebra Technologies",
      },
    ],
    photoAlt: "Photo de",
    advisorsTitle: "Conseillers",
    advisors: [
      { name: "Dr Youssef Tahiri", role: "Chirurgien craniofacial pédiatrique" },
      { name: "Piotr Duma", role: "Orthésiste crânien" },
      { name: "Dre Catherine Charpentier", role: "Médecin généraliste" },
    ],
    cta: {
      join: "Joignez-vous à notre équipe",
      partner: "Devenez partenaire",
    },
  },

  forms: {
    required: "Veuillez remplir ce champ.",
    invalidEmail: "Veuillez entrer une adresse courriel valide.",
    sending: "Envoi…",
    privacy: "Nous utilisons ces renseignements uniquement pour vous répondre. Consultez notre",
    privacyLink: "Avis de confidentialité",
    successTitle: "Merci",
    successBody: "Votre message est en route. Nous vous répondrons bientôt.",
    mailtoTitle: "Presque terminé",
    mailtoBody: "Votre application de courriel devrait s'ouvrir avec votre message déjà rempli. Appuyez sur Envoyer pour nous le transmettre.",
    errorBody: "Une erreur s'est produite. Veuillez réessayer, ou écrivez-nous à",
    again: "Envoyer un autre message",
  },

  contactPage: {
    meta: {
      title: "Nous joindre | Little Angel Medical",
      description: "Questions sur l'application, les partenariats, les investissements ou les médias.",
    },
    hero: {
      eyebrow: "Nous joindre",
      title: { text: "Comment pouvons-nous ", hl: "vous aider?" },
      lead: "Questions sur l'application, les partenariats, les investissements ou les médias.",
    },
    routesLabel: "Qui joindre",
    routes: [
      { who: "Parents", what: "Questions sur l'application ou votre abonnement", action: "Joindre le soutien" },
      { who: "Partenaires", what: "Projets pilotes et intégration", action: "Réserver un projet pilote" },
      { who: "Investisseurs et médias", what: "", action: "info@littleangelmedical.com" },
    ],
    form: {
      title: "Écrivez-nous",
      subject: "Message du site Web de LAM",
      fields: {
        name: "Nom",
        email: "Courriel",
        topic: "Sujet",
        topicPlaceholder: "Choisissez un sujet",
        message: "Message",
      },
      topics: ["Soutien de l'application", "Partenariats", "Investisseurs", "Médias", "Autre"],
      submit: "Envoyer le message",
    },
    officesTitle: "Bureaux",
    offices: [
      { city: "Montréal", address: "1155, rue Metcalfe, bureau 1588, Montréal (Québec) H3B 2V6" },
      { city: "Miami", address: "1395 Brickell Ave., Suite 800, Miami, FL 33131" },
    ],
    directions: "Itinéraire",
    photoAlt: "Mère souriante portant sa jeune fille sur son dos",
  },

  investorsPage: {
    meta: {
      title: "Investisseurs | Little Angel Medical",
      description: "Demandez la présentation aux investisseurs de Little Angel Medical.",
    },
    hero: {
      eyebrow: "Investisseurs",
      title: { text: "Bâtir la couche d'examen physique des ", hl: "soins pédiatriques à distance." },
      cta: "Demander notre présentation aux investisseurs",
      photoAlt: "Bébé couché au sol, souriant et tendant la main vers l'appareil photo",
    },
    body: "Little Angel Medical transforme un téléphone intelligent en examen pédiatrique guidé. Les parents utilisent directement l'application LAM, et les lignes infirmières, les plateformes de soins virtuels et les moteurs de triage peuvent ajouter les mêmes vérifications guidées à leurs propres services.",
    hub: {
      label: "Les mêmes vérifications guidées : utilisées par les parents dans l'application LAM, et ajoutées par les lignes infirmières, les plateformes de soins virtuels et les moteurs de triage",
      stops: ["Parents, dans l'application LAM", "Lignes infirmières", "Plateformes de soins virtuels", "Moteurs de triage"],
    },
    form: {
      title: "Demander notre présentation aux investisseurs",
      subject: "Demande de présentation aux investisseurs",
      fields: { name: "Nom", email: "Courriel", firm: "Société", message: "Message" },
      submit: "Demander la présentation",
    },
    mediaNote: "Investisseurs et médias :",
  },

  partnersPages: {
    learnMore: "En savoir plus",
    benefitsTitle: "Avantages",
    closing: {
      title: "Commencez par un projet pilote ciblé.",
      body: "La plupart des projets pilotes commencent avec une vérification, une équipe et un objectif clair fixé ensemble, comme le temps infirmier économisé par appel.",
    },
    mock: {
      summaryTitle: "Sommaire clinique",
      demo: "Exemple · données fictives",
      child: "Enfant fictif · 4 ans",
      heartRate: "Fréquence cardiaque",
      breathingRate: "Fréquence respiratoire",
      bpm: "bpm",
      perMin: "/min",
      cough: "Enregistrement de la toux",
      throat: "Image de la gorge",
      symptoms: "Sommaire des symptômes",
      symptomList: ["Fièvre depuis hier", "Mal de gorge", "Boit moins que d'habitude"],
      captured: "Capté par le parent",
      smsFrom: "Ligne infirmière",
      smsText: "Votre infirmière vous a envoyé une courte vérification guidée pour votre enfant. Elle prend quelques minutes.",
      smsButton: "Commencer la vérification",
      stepOf: "Étape 2 de 3",
      coughTitle: "Enregistrer une toux",
      coughHint: "Tenez le téléphone près de votre enfant",
      record: "Enregistrement",
      nurseScreen: "Écran de l'infirmière",
      onCall: "En appel",
      videoVisit: "Visite vidéo",
      live: "En direct",
      examPanel: "Examen",
      throatCapture: "Capture de la gorge",
      sdkTitle: "Capture de la gorge",
      sdkHint: "Ouvre grand et dis « ahh »",
      quality: "Qualité de l'image vérifiée",
      json: "JSON structuré",
    },
    home: {
      meta: {
        title: "Couche d'examen pédiatrique à distance | LAM Partenaires",
        description:
          "Ajoutez signes vitaux, enregistrements de toux et images de la gorge au triage infirmier, aux soins virtuels et aux moteurs de triage, avec un sommaire des symptômes.",
      },
      hero: {
        eyebrow: "Partenaires",
        title: { text: "La couche d'examen physique pédiatrique ", hl: "pour les soins à distance." },
        sub: "Ajoutez un examen guidé, fait au téléphone, à chaque appel ou visite pédiatrique. Les parents captent les signes vitaux, un enregistrement de la toux et une image de la gorge à partir d'un lien; vos cliniciens reçoivent des constats structurés et un sommaire des symptômes avant de décider.",
        book: "Réserver un projet pilote",
        how: "Voir le fonctionnement",
      },
      video: {
        playAria: "Lire la vidéo LAM pour les partenaires",
        title: "Voyez la couche d'examen en action",
        sub: "Du lien texto de l'infirmière au sommaire clinique, en moins de deux minutes.",
        caption: "Sous-titres offerts en anglais et en français.",
      },
      problem: {
        title: "Le problème",
        body: "Le triage pédiatrique à distance repose sur ce que dit le parent. Personne ne peut compter la respiration de l'enfant, entendre la toux ou regarder la gorge, alors les appels s'allongent et plus d'enfants sont dirigés vers une consultation « par précaution ».",
      },
      adds: {
        title: "Ce que LAM ajoute",
        body: "Les signes vitaux (fréquence cardiaque et respiratoire), un enregistrement de la toux et une image de la gorge utile cliniquement, captés par le parent avec des consignes et transmis au point de service avec un sommaire des symptômes.",
        items: ["Fréquence cardiaque", "Fréquence respiratoire", "Enregistrement de la toux", "Image de la gorge", "Sommaire des symptômes"],
      },
      who: {
        title: "Avec qui nous travaillons",
      },
    },
    nurse: {
      meta: {
        title: "Lignes de triage infirmier | LAM Partenaires",
        description:
          "Envoyez un lien texto pendant que le parent attend : signes vitaux, toux et image de la gorge arrivent en sommaire structuré pour votre infirmière.",
      },
      title: { text: "Donnez à vos infirmières ", hl: "des yeux et des oreilles sur l'enfant." },
      body: "Pendant que le parent attend, envoyez un lien par texto. Le parent remplit un questionnaire sur les symptômes, puis capte les signes vitaux, un enregistrement de la toux et une image de la gorge en suivant des étapes guidées. Votre infirmière commence l'appel avec un sommaire structuré déjà à l'écran.",
      benefits: [
        "Moins de temps de collecte d'information par appel",
        "Des constats objectifs (fréquence cardiaque, fréquence respiratoire, toux, gorge), pas seulement des symptômes rapportés",
        "Aucune application à télécharger pour le parent",
        "Fonctionne avec les lignes vocales seulement",
      ],
      note: {
        title: "Information pour les infirmières seulement",
        body: "Dans ce mode, LAM ne donne aucun conseil aux parents. L'infirmière prend toutes les décisions.",
      },
      cta: "Réserver un projet pilote de ligne infirmière",
      flowLabel: "Un lien texto sur le téléphone du parent, la capture guidée, puis le sommaire à l'écran de l'infirmière",
    },
    virtual: {
      meta: {
        title: "Plateformes de soins virtuels | LAM Partenaires",
        description:
          "Guidez les parents pour capter signes vitaux, toux et gorge avant ou pendant une visite vidéo, avec des constats structurés pour votre médecin.",
      },
      title: { text: "Faites d'une visite vidéo ", hl: "un examen." },
      body: "Une visite vidéo ne permet pas de mesurer la fréquence respiratoire d'un enfant, de capter une toux claire ni de bien montrer les amygdales. LAM guide le parent pour capter les signes vitaux, un enregistrement de la toux et la gorge avant ou pendant la visite, et transmet des constats structurés utiles à votre médecin.",
      benefits: [
        "Plus d'information pour des décisions comme le test de streptocoque",
        "Moins de demandes de « venir en personne » faites seulement faute d'examen",
        "Intégrez-le à votre application (SDK) ou envoyez un lien hébergé",
      ],
      cta: "Parlons d'intégration",
      visualLabel: "Une visite vidéo avec un panneau d'examen affichant les signes vitaux et une capture de la gorge",
    },
    api: {
      meta: {
        title: "Moteurs de triage et API | LAM Partenaires",
        description:
          "Ajoutez la capture et l'analyse par IA des signes vitaux, de la toux et de la gorge à votre moteur de triage par API, avec des constats structurés.",
      },
      title: { text: "Ajoutez des données d'examen physique ", hl: "à votre moteur de triage." },
      body: "Votre moteur gère déjà les symptômes. LAM ajoute la capture et l'analyse par IA des signes vitaux, de la toux et de la gorge par API, et transmet des constats structurés que votre logique peut utiliser.",
      includesTitle: "Comprend",
      includes: [
        "Écrans de capture guidée (SDK ou Web)",
        "Contrôles de qualité de la capture",
        "Analyse par IA",
        "Sortie JSON structurée",
        "Documentation pour développeurs (sur demande)",
      ],
      cta: "Demander l'accès à l'API",
      visualLabel: "Un écran de capture guidée du SDK et une réponse JSON structurée",
    },
    how: {
      meta: {
        title: "Fonctionnement et intégration | LAM Partenaires",
        description:
          "Déclencher, capter, analyser, transmettre : un lien d'examen hébergé, un SDK iOS/Android ou une API REST. Prix des projets pilotes sur demande.",
      },
      title: { text: "Fonctionnement ", hl: "et intégration" },
      stepsLabel: "Quatre étapes",
      steps: [
        { title: "Déclencher", body: "Votre infirmière, votre médecin ou votre système envoie un lien, ou votre application ouvre le SDK de LAM." },
        { title: "Capter", body: "Le parent suit des étapes guidées. LAM vérifie la qualité de l'image et demande une reprise au besoin." },
        { title: "Analyser", body: "L'IA de LAM produit des constats, combinés au questionnaire sur les symptômes." },
        { title: "Transmettre", body: "Un court sommaire clinique, par vue Web sécurisée, PDF ou API." },
      ],
      formatsTitle: "Formats",
      formats: [
        { title: "Lien d'examen hébergé", body: "Aucune intégration requise" },
        { title: "SDK iOS/Android", body: "" },
        { title: "API REST", body: "" },
      ],
      sampleTitle: "Exemple de sommaire clinique",
      pricing: "Prix des projets pilotes sur demande.",
    },
    pilot: {
      meta: {
        title: "Réserver un projet pilote | LAM Partenaires",
        description:
          "La plupart des projets pilotes commencent avec une vérification, une équipe et un objectif clair fixé ensemble.",
      },
      title: { text: "Commencez par un projet pilote ", hl: "ciblé." },
      body: "La plupart des projets pilotes commencent avec une vérification, une équipe et un objectif clair fixé ensemble, comme le temps infirmier économisé par appel.",
      formTitle: "Réserver un projet pilote",
      subject: "Demande de projet pilote",
      fields: {
        name: "Nom",
        email: "Courriel professionnel",
        organization: "Organisation",
        type: "Type",
        typePlaceholder: "Choisissez un type",
        country: "Pays",
        volume: "Appels ou visites pédiatriques par mois",
        message: "Message",
      },
      types: ["Ligne infirmière", "Soins virtuels", "Moteur de triage", "Autre"],
      submit: "Demander un projet pilote",
    },
  },

  footer: {
    tagline: "Des conseils pour les parents quand leur enfant est malade, pour les enfants de 0 à 9 ans.",
    explore: "Explorer",
    company: "Entreprise",
    offices: "Bureaux",
    officeList: [
      "Montréal — 1155, rue Metcalfe, bureau 1588, Montréal (Québec) H3B 2V6",
      "Miami — 1395 Brickell Ave., Suite 800, Miami, FL 33131",
    ],
    socialAria: "Réseaux sociaux",
    otherLanguage: "English",
    copyright: "© 2026 Little Angel Medical. Tous droits réservés.",
  },
};

export default fr;

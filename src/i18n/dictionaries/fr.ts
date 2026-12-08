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
    checks: "Vérifications",
    throatCheck: "Vérification de la gorge",
    headCheck: "Vérification de la tête",
    coughCheck: "Vérification de la toux",
    skinCheck: "Vérification de la peau",
    vitalsCheck: "Vérification des signes vitaux",
    about: "À propos",
    blog: "Blogue",
    faq: "FAQ",
    ambassadors: "Ambassadeurs",
    contact: "Nous joindre",
    partners: "Partenaires",
    investors: "Investisseurs",
    privacy: "Avis de confidentialité",
    terms: "Conditions d'utilisation",
  },

  header: {
    mainNavAria: "Principal",
    mobileNavAria: "Mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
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
        screenAlt: "Application LAM : conversation avec LIA au sujet des symptômes d'un enfant",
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

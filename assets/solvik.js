/* Solvik Studio — Shared Multi-Page Runtime (B2B Editorial Palette, FR / TR / EN + Light Default / Dark) */
(function () {
  'use strict';

  const STORAGE_LANG_KEY = 'solvik_lang';
  const STORAGE_THEME_KEY = 'solvik_theme';
  const WA_BASE = 'https://wa.me/905340774648';
  const EMAIL_ADDR = 'contact@solvik.studio';

  // Unified Outline SVG Icon Set (stroke-width="1.75")
  const ICONS = {
    sun: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
    moon: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };

  const I18N = {
    fr: {
      // Navigation & shared chrome
      nav_home: 'Accueil',
      nav_systems: 'Systèmes',
      nav_packs: 'Packs',
      nav_packs_badge: 'Packs (−20 %)',
      nav_contact: 'Nous contacter',
      sys_tab_01: '01 · Assistant IA',
      sys_tab_02: '02 · Catalogue',
      sys_tab_03: '03 · Back-Office',
      sys_tab_packs: 'Packs (−20 %)',
      btn_reset: 'Réinitialiser',
      accordion_title: 'Détails & conditions',
      accordion_sub: 'Frais directs, autonomie, maintenance optionnelle et garanties',
      client_example_tag: 'Exemple client',

      // Homepage Hero (Uniform 3–7 jours)
      home_badge: 'Studio indépendant · FR / TR / EN · Livraison 3 à 7 jours',
      home_title: 'Un problème précis. Une solution sur mesure.',
      home_sub: 'Des systèmes IA prêts à l’emploi, installés sur vos propres outils en 3 à 7 jours — sans abonnement logiciel imposé.',
      home_cta_systems: 'Découvrir nos systèmes',
      home_cta_email: 'Email (contact@solvik.studio)',
      home_cta_wa: 'WhatsApp',

      // Homepage Proof Strip (Uniform 3–7 jours)
      proof_1_val: '3–7 jours',
      proof_1_lbl: 'Mise en ligne',
      proof_2_val: '0 $/mois',
      proof_2_lbl: 'Sans abonnement imposé',
      proof_3_val: 'FR · TR · EN',
      proof_3_lbl: 'Europe & Turquie',

      // Homepage Light Miniature Visual Labels
      mv1_client_msg: 'Tarif diagnostic et dispos cette semaine ?',
      mv1_ai_msg: 'Diagnostic 90 € · Jeu 15h00 disponible.',
      mv1_slot_lbl: 'Jeu 15h00',
      mv1_slot_status: 'Confirmé',
      mv2_cta: 'WhatsApp',
      mv3_row_status: 'Classée',

      // Homepage Services Cards
      home_sys_kicker: '2 systèmes prêts à déployer',
      home_sys_title: 'Choisissez le système à tester.',
      card_cta: 'En savoir plus & tester',
      card1_num: 'Système 01',
      card1_price: 'Dès 790 $',
      card1_title: 'Assistant IA WhatsApp & Instagram 24/7',
      card1_desc: 'Répond à vos clients en français, turc ou anglais, qualifie chaque demande et réserve vos créneaux automatiquement.',
      card2_num: 'Système 02',
      card2_price: '290–350 $',
      card2_title: 'Catalogue PDF → Mini-App WhatsApp',
      card2_desc: 'Transforme votre catalogue PDF en page mobile rapide (FR/TR/EN) avec variantes couleur et commande pré-remplie en 1 clic.',
      card3_num: 'Système 03',
      card3_price: '890 $',
      card3_title: 'Back-Office Google Workspace Factures',
      card3_desc: 'Lit vos factures et devis PDF automatiquement, met à jour votre tableau de bord multi-devises et isole les scans flous.',

      // Homepage Bundle Banner
      home_bundle_kicker: 'Offre Pack · Jusqu’à −20 % de remise immédiate',
      home_bundle_title: 'Combiner plusieurs offres (jusqu’à −20 %)',
      home_bundle_desc: 'Associez 2 systèmes à tarif pack ou les 3 systèmes ensemble pour bénéficier de −20 % de réduction immédiate.',
      home_bundle_cta: 'Voir les packs & la réduction',

      // Homepage Method (Uniform 3–7 j)
      method_kicker: 'Méthode',
      method_title: 'Simple, concret, sans appel imposé.',
      m1_t: '1. Envoyez 1 fichier exemple',
      m1_d: '1 page de catalogue PDF, 1 facture exemple ou 3 questions clients par email ou sur WhatsApp.',
      m2_t: '2. Aperçu gratuit livré sous&nbsp;24&nbsp;h',
      m2_d: 'Vous testez le résultat sur votre propre cas avec un devis fixe, sans engagement.',
      m3_t: '3. Mise en ligne en 3–7 jours',
      m3_d: 'Installation complète sur vos comptes, passation claire et 30 jours de garantie corrective.',

      // Final CTA (Non-breaking space "sous 24 h.")
      cta_kicker: 'Aperçu gratuit livré sous&nbsp;24&nbsp;h · Sans engagement',
      cta_title: 'Recevez un aperçu gratuit sur votre vrai fichier sous&nbsp;24&nbsp;h.',
      cta_sub: 'Envoyez 1 page de catalogue PDF, 1 facture exemple ou 3 questions clients : vous recevez un aperçu fonctionnel et un devis fixe sous&nbsp;24&nbsp;h.',
      cta_email_btn: 'contact@solvik.studio',
      cta_wa_btn: 'Écrire sur WhatsApp',

      // Footer & Legal Modal
      footer_credit: 'Studio indépendant fondé par Abdoul Karim Faskoye · Basé en Turquie (clients Europe & Turquie)',
      footer_legal: 'Cadrage écrit validé avant tout acompte · Facturation en USD · Règlement USD / EUR / TRY (virement IBAN / Wise)',
      footer_legal_btn: 'Mentions légales & Confidentialité',
      footer_demo: 'Démo Catalogue B2B',
      legal_modal_title: 'Mentions légales & Confidentialité (RGPD)',
      legal_ed_t: 'Éditeur',
      legal_ed_d: 'Solvik — Studio indépendant d’automatisation dirigé par Abdoul Karim Faskoye, basé en Turquie (prestations à distance Europe & Turquie). Contact : contact@solvik.studio · WhatsApp : +90 534 077 46 48.',
      legal_gdpr_t: 'Données personnelles & fichiers de test (RGPD)',
      legal_gdpr_d: 'Ce site ne dépose aucun cookie publicitaire ni traceur tiers. Les exemples de PDF, catalogues ou messages transmis volontairement par email ou WhatsApp servent uniquement à préparer votre aperçu gratuit sous 24 h et votre devis, ne sont jamais partagés ni réutilisés, et sont supprimés sur simple demande.',
      legal_own_t: 'Déploiement & règlement',
      legal_own_d: 'Tous les systèmes sont installés directement sur les comptes du client (Google Workspace, Meta, GitHub, serveur dédié UE). Aucun acompte n’est demandé avant validation d’un cadrage écrit. Règlement par virement bancaire USD / EUR / TRY (IBAN / Wise).',
      modal_video_close: 'Fermer',
      modal_video_title: 'Démo réelle · WhatsApp + Google Calendar + CRM (17 s)',
      modal_video_s3_title: 'Capture réelle · Google Drive → Gemini → Sheets (Back-Office IA)',

      // System 01 — Assistant Page (5–7 jours)
      s1_kicker: 'Système 01 · Cliniques · Export · Services',
      s1_title: 'Assistant IA WhatsApp & Instagram 24/7',
      s1_lead: 'Réponses instantanées en FR/TR/EN, qualification anti-doublon et prise de rendez-vous connectée à votre agenda — installé sur vos propres comptes.',
      p1_name: 'Essentiel',
      p1_sub: 'Pont WhatsApp FR ↔ TR',
      p1_desc: 'Réponse 24/7, anti-doublon et fiche résumée en turc sur Telegram.',
      p2_name: 'Complet · RAG + RDV',
      p2_sub: 'WhatsApp + Instagram + Agenda',
      p2_desc: 'Base FAQ sur Google Sheets, réservation Google Calendar et relance J-1.',
      pack_once: 'Forfait unique · 5–7 jours',
      tab_bridge: 'Essentiel · FR → TR',
      tab_omni: 'Complet · RAG + RDV',
      pipe_dedup: '2. Anti-doublon',
      bridge_ready: 'Prêt · Exemple client (€)',
      status_ready: 'Prêt',
      status_wait: 'En attente',
      tg_team: 'Équipe Istanbul',
      tg_sub: 'Alerte Telegram (TR)',
      dup_title: 'Doublon bloqué',
      dup_badge: 'DOUBLON IGNORÉ',
      dup_desc: 'Message déjà traité il y a 12 s. Aucun double envoi au client, aucune alerte inutile sur Telegram.',
      sim_preview_tag: 'Exemple client (€) · 3 scénarios',
      real_n8n_btn: 'Voir la démo vidéo (17 s)',
      sec_clinic: 'Clinique',
      sec_wholesale: 'Grossiste',
      sec_agency: 'Cabinet',
      omni_sim_hint: 'Exemple client (€) : cliquez sur un sujet ci-dessus ou directement sur un créneau.',
      s1_acc_1_t: 'Coûts directs & API (0 $ / mois Solvik obligatoire)',
      s1_acc_1_d: 'Hébergement dédié à prix coûtant (~10 à 30 $/mois selon volume) + API officielle Meta : 1 000 réponses/mois gratuites, puis 0,0009 $/réponse. Maintenance clinique optionnelle sans engagement : 149 $ / mois.',
      s1_acc_2_t: 'Autonomie & garde-fous',
      s1_acc_2_d: 'Vos tarifs, horaires et réponses se modifient en 1 minute depuis un simple Google Sheet. L’assistant reste strictement verrouillé sur vos données et passe la main à votre équipe dès qu’une question demande une validation humaine.',
      s1_acc_3_t: 'Numéro WhatsApp & déploiement',
      s1_acc_3_d: 'Connexion via l’API officielle Meta (boîte dédiée pour votre équipe, ou numéro dédié si vous souhaitez garder votre app mobile actuelle intacte). Paiement 50 % / 50 %, test gratuit, remboursement complet si non satisfait et 30 jours de garantie corrective.',

      // System 02 — Catalogue Page (3–5 jours, Tailles 1–5 = 5 pcs/série)
      s2_kicker: 'Système 02 · Grossistes textile · Showrooms · B2B',
      s2_title: 'Catalogue PDF → Mini-App WhatsApp',
      s2_lead: 'Remplacez vos PDF lourds par un catalogue mobile ultra-rapide (FR / TR / EN) avec vraies photos par coloris et commande pré-remplie en 1 clic vers WhatsApp.',
      s2_tab_pdf: 'PDF classique (42 Mo)',
      s2_unit_price: '19 € / pc',
      s2_phone_cta: 'Ouvrir la démo Catalogue B2B',
      s2_pdf_warn: 'Zoom obligatoire, chargement lent en 4G, références recopiées à la main.',
      s2_see_solvik: 'Voir la version Solvik',
      s2_wa_gen: 'Message WhatsApp généré · Exemple client (€)',
      s2_wa_hint: 'Testez les pastilles couleur, la quantité ou la langue (FR / TR / EN) pour voir le message se mettre à jour (1 série = 5 pcs, tailles 1–5).',
      s2_open_btn: 'Ouvrir la démo Catalogue B2B',
      s2_price_lbl: 'Forfait unique · Livré en 3–5 jours',
      s2_price_split: '12 000–15 000 ₺ · 50 % validation · 50 % livraison',
      s2_acc_1_t: 'Hébergement & options de mise à jour',
      s2_acc_1_d: '0 $ / mois Solvik obligatoire et 0 $ / mois d’hébergement sur votre propre compte. Option maintenance sans engagement : 99 $ / mois (2 mises à jour/mois) ou 149 $ / mois (mises à jour hebdomadaires sous 24 h).',
      s2_acc_2_t: 'Autonomie sur votre catalogue',
      s2_acc_2_d: 'Ajoutez de nouveaux modèles, ajustez vos tarifs ou masquez une rupture de stock depuis votre Google Sheet dédié — sans repayer à chaque saison.',
      s2_acc_3_t: 'Garanties & règlement',
      s2_acc_3_d: 'Aperçu gratuit sur 1 page de votre vrai PDF sous 24 h, règlement 50 % / 50 % (50 % validation / 50 % livraison), remboursement complet si non satisfait et 30 jours de garantie corrective.',

      // System 03 — Back-Office Page (5–7 jours)
      s3_kicker: 'Système 03 · PME · Cabinets · Export',
      s3_title: 'Back-Office Google Workspace Factures & Devis',
      s3_lead: 'Déposez vos PDF dans Drive ou Gmail : Gemini extrait montants, TVA et échéances dans Google Sheets, bloque les doublons et isole les scans flous.',
      s3_price_lbl: 'Forfait unique · Livré en 5–7 jours',
      s3_click_hint: 'Cliquez sur une facture pour tester',
      real_s3_btn: 'Voir la vraie capture',
      s3_drop_lbl: 'Déposer un PDF dans Inbox_Factures_PDF',
      s3_sim_tag: 'Exemple client (€)',
      s3_pdf_rev: '+2 400 € · Recette',
      s3_pdf_exp: '−380 € · Dépense',
      s3_pdf_dup: 'Tester anti-doublon',
      s3_pdf_blur: 'File « À vérifier »',
      kpi_docs: 'Documents',
      kpi_rev: 'Recettes (EUR)',
      kpi_net: 'Solde Net',
      kpi_alerts: 'Alertes < 7j',
      s3_chart_title: 'Trésorerie EUR — Exemple client (Recettes vs Dépenses)',
      s3_ratio_lbl: 'Recettes',
      s3_wait_banner: 'Cliquez sur une facture ci-dessus pour lancer l’extraction vers Google Sheets…',
      s3_acc_1_t: 'Coûts directs & Google Workspace',
      s3_acc_1_d: '0 $ / mois Solvik obligatoire : le script tourne directement dans votre Google Workspace à prix coûtant (0 à 5 $/mois d’usage IA selon votre volume de PDF). Maintenance optionnelle sans engagement : dès 99 $ / mois.',
      s3_acc_2_t: 'Scans flous, multi-TVA & anti-doublon',
      s3_acc_2_d: 'Double contrôle anti-doublon (empreinte fichier + n°/montant) et file automatique « À vérifier » pour les PDF illisibles ou à TVA incohérente — vos totaux ne sont jamais faussés. Prépare des pièces propres pour votre comptable.',
      s3_acc_3_t: 'Garanties & règlement',
      s3_acc_3_d: 'Test gratuit sur votre vraie facture sous 24 h, paiement 50 % / 50 % (445 $ / 445 $), remboursement complet si non satisfait et 30 jours de garantie corrective.',

      // Packs Page
      packs_kicker: 'Offre Multi-Systèmes · Jusqu’à −20 %',
      packs_title: 'Combiner plusieurs offres (jusqu’à −20 %)',
      packs_sub: 'Associez 2 systèmes à tarif pack ou combinez les 3 systèmes Solvik pour bénéficier de −20 % de remise immédiate. Même livraison rapide, 100 % sur vos comptes.',
      packs_instead: 'au lieu de',
      packs_wa_btn: 'Demander via WhatsApp',
      packs_email_btn: 'Par email',
      pk1_tag: 'Pack 01 · Export / Grossiste',
      pk1_title: 'Catalogue Mobile + Back-Office Factures',
      pk1_items: 'Catalogue PDF → Mini-App (650 $) + Back-Office Factures & Devis (890 $)',
      pk1_desc: 'Vos acheteurs commandent en 1 clic sur WhatsApp et vos factures export sont classées automatiquement en EUR / TRY.',
      pk2_tag: 'Pack 02 · Clinique / Services',
      pk2_title: 'Assistant IA + Back-Office Factures',
      pk2_items: 'Assistant IA Essentiel (790 $) + Back-Office Factures & Devis (890 $)',
      pk2_desc: 'Vos demandes clients sont traitées 24/7 et vos pièces comptables sont extraites automatiquement dans Google Sheets.',
      pk2_note: 'Aussi valable avec l’Assistant Complet RAG + RDV (1 490 $) : 2 230 $ au lieu de 2 380 $.',
      pk3_tag: 'Pack 03 · Acquisition + Vente',
      pk3_title: 'Catalogue Mobile + Assistant IA Essentiel',
      pk3_items: 'Catalogue PDF → Mini-App (650 $) + Assistant IA Essentiel (790 $)',
      pk3_desc: 'Un catalogue mobile rapide relié à un assistant WhatsApp 24/7 qui répond et traduit chaque demande pour votre équipe.',
      pk4_tag: 'Pack Intégral · 3 systèmes',
      pk4_save_badge: '−20 % inclus',
      pk4_title: 'Assistant IA + Catalogue Mobile + Back-Office Factures',
      pk4_items: 'Assistant IA Essentiel (790 $) + Catalogue Mobile (650 $) + Back-Office Factures (890 $)',
      pk4_desc: 'Déploiement complet des 3 systèmes Solvik sur vos comptes avec −20 % de remise immédiate sur l’ensemble.',
      pk4_note: 'Avec l’Assistant Complet RAG + RDV (1 490 $) : 2 424 $ au lieu de 3 030 $.',
      packs_how_kicker: 'Comment accéder à la réduction',
      packs_how_title: '3 étapes simples pour activer jusqu’à −20 %.',
      pk_s1_t: '1. Choisissez 2 ou 3 systèmes',
      pk_s1_d: 'Sélectionnez l’un des packs 2 systèmes ou le Pack Intégral 3 systèmes (−20 %) selon votre activité.',
      pk_s2_t: '2. Envoyez 1 exemple de chaque besoin',
      pk_s2_d: 'Transmettez 1 fichier par système par email à contact@solvik.studio ou sur WhatsApp.',
      pk_s3_t: '3. Aperçu gratuit + devis pack sous&nbsp;24&nbsp;h',
      pk_s3_d: 'Vous recevez votre aperçu fonctionnel et votre devis pack (jusqu’à −20 % appliqués), règlement 50 % / 50 %.',
      packs_cta_title: 'Prêt à combiner plusieurs systèmes sous&nbsp;24&nbsp;h&nbsp;?',
      packs_cta_sub: 'Envoyez vos exemples par email ou WhatsApp : aperçu gratuit et devis avec jusqu’à −20 % de remise livrés sous&nbsp;24&nbsp;h.',
      packs_cta_wa: 'Demander un pack sur WhatsApp',

      // Prefills
      wa_prefill_default: 'Bonjour Solvik, j’aimerais recevoir un aperçu gratuit sous 24 h sur mon fichier exemple.',
      wa_prefill_s1: 'Bonjour Solvik, je souhaite un aperçu gratuit pour le Système 01 (Assistant IA WhatsApp & Instagram 24/7).',
      wa_prefill_s2: 'Bonjour Solvik, je souhaite un aperçu gratuit pour le Système 02 (Catalogue PDF → Mini-App WhatsApp).',
      wa_prefill_s3: 'Bonjour Solvik, je souhaite un aperçu gratuit pour le Système 03 (Back-Office Google Workspace Factures).',
      wa_prefill_pack: 'Bonjour Solvik, je souhaite profiter d’une offre pack (jusqu’à −20 %) en combinant plusieurs systèmes. Voici mes besoins :'
    },

    tr: {
      // Navigation & shared chrome
      nav_home: 'Ana Sayfa',
      nav_systems: 'Sistemler',
      nav_packs: 'Paketler',
      nav_packs_badge: 'Paketler (%20)',
      nav_contact: 'İletişime geç',
      sys_tab_01: '01 · AI Asistan',
      sys_tab_02: '02 · Katalog',
      sys_tab_03: '03 · Ön Muhasebe',
      sys_tab_packs: 'Paketler (%20)',
      btn_reset: 'Sıfırla',
      accordion_title: 'Detaylar ve koşullar',
      accordion_sub: 'Doğrudan API maliyetleri, tam kontrol, isteğe bağlı bakım ve garanti',
      client_example_tag: 'Müşteri örneği',

      // Homepage Hero (Uniform 3–7 gün)
      home_badge: 'Bağımsız stüdyo · FR / TR / EN · 3–7 gün teslim',
      home_title: 'Net bir sorun. Size özel bir çözüm.',
      home_sub: 'Kendi hesaplarınıza 3–7 günde kurulan, zorunlu SaaS aboneliği olmayan kullanıma hazır yapay zekâ sistemleri.',
      home_cta_systems: 'Sistemleri incele',
      home_cta_email: 'E-posta (contact@solvik.studio)',
      home_cta_wa: 'WhatsApp',

      // Homepage Proof Strip (Uniform 3–7 gün)
      proof_1_val: '3–7 gün',
      proof_1_lbl: 'Canlı kurulum',
      proof_2_val: '0 $/ay',
      proof_2_lbl: 'Zorunlu abonelik yok',
      proof_3_val: 'FR · TR · EN',
      proof_3_lbl: 'Avrupa & Türkiye',

      // Homepage Light Miniature Visual Labels
      mv1_client_msg: 'Ön görüşme ücreti ve bu hafta müsaitlik?',
      mv1_ai_msg: 'Ön değerlendirme 90 € · Per 15:00 müsait.',
      mv1_slot_lbl: 'Per 15:00',
      mv1_slot_status: 'Onaylı',
      mv2_cta: 'WhatsApp',
      mv3_row_status: 'İşlendi',

      // Homepage Services Cards
      home_sys_kicker: 'Kuruluma hazır 2 sistem',
      home_sys_title: 'Test etmek istediğiniz sistemi seçin.',
      card_cta: 'Detaylar & canlı test',
      card1_num: 'Sistem 01',
      card1_price: '790 $’dan başlayan',
      card1_title: '7/24 WhatsApp & Instagram AI Asistanı',
      card1_desc: 'Müşterilerinize FR/TR/EN dillerinde anında yanıt verir, talepleri sınıflandırır ve takviminize otomatik randevu ekler.',
      card2_num: 'Sistem 02',
      card2_price: '12 000–15 000 ₺',
      card2_title: 'PDF Katalog → WhatsApp Mini-App',
      card2_desc: 'Ağır PDF katalogları 3 dilli hızlı mobil sayfaya dönüştürür; renk seçimi ve tek tıkla hazır WhatsApp siparişi sunar.',
      card3_num: 'Sistem 03',
      card3_price: '890 $',
      card3_title: 'Google Workspace Fatura & Teklif Sistemi',
      card3_desc: 'PDF faturalarınızı otomatik okur, çoklu döviz panelinizi günceller ve bulanık taramaları ayrı kontrol sekmesine alır.',

      // Homepage Bundle Banner
      home_bundle_kicker: 'Paket Avantajı · %20’ye varan anında indirim',
      home_bundle_title: 'Sistemleri birleştirin (%20’ye varan indirim)',
      home_bundle_desc: '2 sistemi paket fiyatıyla veya 3 sistemi birden %20 anında indirimle kendi hesaplarınıza kurdurun.',
      home_bundle_cta: 'Paketleri ve indirimi gör',

      // Homepage Method (Uniform 3–7 gün)
      method_kicker: 'Çalışma Şekli',
      method_title: 'Net, hızlı, zorunlu toplantısız.',
      m1_t: '1. 1 örnek dosya gönderin',
      m1_d: '1 sayfa PDF katalog, 1 örnek fatura veya 3 müşteri sorusunu e-posta ya da WhatsApp ile paylaşın.',
      m2_t: '2. 24&nbsp;saatte ücretsiz önizleme',
      m2_d: 'Kendi dosyanız üzerinde çalışan önizlemeyi ve sabit fiyat teklifini taahhütsüz inceleyin.',
      m3_t: '3. 3–7 günde canlı kurulum',
      m3_d: 'Kendi hesaplarınıza tam kurulum, açık teslim rehberi ve 30 gün düzeltme garantisi.',

      // Final CTA
      cta_kicker: '24&nbsp;saatte ücretsiz önizleme · Taahhütsüz',
      cta_title: 'Kendi dosyanızla 24&nbsp;saat içinde ücretsiz önizleme alın.',
      cta_sub: '1 sayfa PDF katalog, 1 örnek fatura veya 3 müşteri sorusu gönderin: 24&nbsp;saat içinde çalışan önizleme ve sabit teklif alın.',
      cta_email_btn: 'contact@solvik.studio',
      cta_wa_btn: 'WhatsApp’tan Yazın',

      // Footer & Legal Modal
      footer_credit: 'Abdoul Karim Faskoye tarafından kurulan bağımsız stüdyo · Türkiye merkezli (Avrupa & Türkiye)',
      footer_legal: 'Ön ödeme öncesi yazılı kapsam onayı · USD faturalandırma · USD / EUR / TRY ödeme (IBAN / Wise)',
      footer_legal_btn: 'Yasal Bilgiler & Gizlilik',
      footer_demo: 'B2B Katalog Demosu',
      legal_modal_title: 'Yasal Bilgiler & Gizlilik (KVKK / GDPR)',
      legal_ed_t: 'Yayıncı',
      legal_ed_d: 'Solvik — Türkiye merkezli, Abdoul Karim Faskoye yönetiminde bağımsız otomasyon stüdyosu (Avrupa ve Türkiye uzaktan hizmet). İletişim: contact@solvik.studio · WhatsApp: +90 534 077 46 48.',
      legal_gdpr_t: 'Kişisel veriler ve test dosyaları',
      legal_gdpr_d: 'Bu sitede reklam çerezi veya üçüncü taraf izleyici bulunmaz. E-posta veya WhatsApp ile paylaştığınız örnek PDF, katalog ya da mesajlar yalnızca 24 saatlik ücretsiz önizleme ve teklif hazırlığı için kullanılır, paylaşılmaz ve talep üzerine silinir.',
      legal_own_t: 'Kurulum ve ödeme',
      legal_own_d: 'Tüm sistemler doğrudan müşterinin kendi hesaplarına kurulur (Google Workspace, Meta, GitHub, AB sunucusu). Yazılı kapsam onayı olmadan ön ödeme alınmaz. Ödeme USD / EUR / TRY banka havalesi (IBAN / Wise) ile yapılır.',
      modal_video_close: 'Kapat',
      modal_video_title: 'Gerçek demo · WhatsApp + Google Calendar + CRM (17 sn)',
      modal_video_s3_title: 'Gerçek ekran kaydı · Google Drive → Gemini → Sheets (Fatura AI)',

      // System 01 — Assistant Page (5–7 gün)
      s1_kicker: 'Sistem 01 · Klinikler · İhracat · Hizmet',
      s1_title: '7/24 WhatsApp & Instagram AI Asistanı',
      s1_lead: 'FR/TR/EN anlık yanıtlar, çift mesaj koruması ve takviminize bağlı otomatik randevu — doğrudan kendi hesaplarınızda.',
      p1_name: 'Temel Paket',
      p1_sub: 'WhatsApp FR ↔ TR Köprüsü',
      p1_desc: '7/24 yanıt, çift mesaj filtresi ve Telegram’da Türkçe özet kartı.',
      p2_name: 'Tam Paket · RAG + Randevu',
      p2_sub: 'WhatsApp + Instagram + Takvim',
      p2_desc: 'Google Sheets fiyat/SSS tablosu, Google Calendar randevu ve 24s hatırlatma.',
      pack_once: 'Tek seferlik · 5–7 gün',
      tab_bridge: 'Temel · FR → TR',
      tab_omni: 'Tam · RAG + Randevu',
      pipe_dedup: '2. Çift kontrol',
      bridge_ready: 'Hazır · Müşteri örneği (€)',
      status_ready: 'Hazır',
      status_wait: 'Bekliyor',
      tg_team: 'İstanbul Ekibi',
      tg_sub: 'Telegram Uyarısı (TR)',
      dup_title: 'Çift mesaj engellendi',
      dup_badge: 'ATLANDI',
      dup_desc: 'Mesaj 12 sn önce işlendi. Müşteriye çift yanıt gitmedi, Telegram’a gereksiz bildirim düşmedi.',
      sim_preview_tag: 'Müşteri örneği (€) · 3 senaryo',
      real_n8n_btn: 'Gerçek videoyu izle (17 sn)',
      sec_clinic: 'Klinik',
      sec_wholesale: 'Toptancı',
      sec_agency: 'Ofis',
      omni_sim_hint: 'Müşteri örneği (€): yukarıdan bir konuya veya doğrudan bir zaman aralığına tıklayın.',
      s1_acc_1_t: 'Doğrudan API & barındırma giderleri (0 $ / ay zorunlu Solvik ücreti)',
      s1_acc_1_d: 'Kendi sunucunuzda maliyetine çalışır (hacme göre ~10–30 $/ay) + resmi Meta API: ayda 1.000 yanıt ücretsiz, sonrasında yanıt başına 0,0009 $. İsteğe bağlı klinik bakım: 149 $ / ay (taahhütsüz).',
      s1_acc_2_t: 'Tam kontrol ve güvenlik sınırları',
      s1_acc_2_d: 'Fiyatlarınızı, çalışma saatlerinizi ve cevaplarınızı tek bir Google Sheet’ten 1 dakikada güncellersiniz. Asistan yalnızca sizin tablonuza bağlı kalır, insan onayı gereken soruları ekibinize aktarır.',
      s1_acc_3_t: 'WhatsApp numarası ve garanti',
      s1_acc_3_d: 'Resmi Meta API ile bağlanır (ekip için özel gelen kutusu veya mevcut telefon uygulamanızı korumak için ayrı hat). %50 / %50 ödeme, ücretsiz test, memnun kalmazsanız tam iade ve 30 gün düzeltme garantisi.',

      // System 02 — Catalogue Page (3–5 gün, Beden 1–5)
      s2_kicker: 'Sistem 02 · Tekstil Toptancıları · Showroom · B2B',
      s2_title: 'PDF Katalog → WhatsApp Mini-App',
      s2_lead: 'Ağır PDF’leri 3 dilli (FR / TR / EN) hızlı mobil kataloğa dönüştürün: gerçek renk fotoğrafları ve tek tıkla hazır WhatsApp siparişi.',
      s2_tab_pdf: 'Klasik PDF (42 MB)',
      s2_unit_price: '19 € / adet',
      s2_phone_cta: 'B2B Katalog Demosunu Aç',
      s2_pdf_warn: 'Sürekli yakınlaştırma, 4G’de yavaş yükleme, elle yazılan kodlar.',
      s2_see_solvik: 'Solvik sürümünü gör',
      s2_wa_gen: 'Oluşturulan WhatsApp mesajı · Müşteri örneği (€)',
      s2_wa_hint: 'Mesajın anlık güncellenmesini görmek için renkleri, seri adedini veya dili değiştirin (1 seri = 5 adet, beden 1–5).',
      s2_open_btn: 'B2B Katalog Demosunu Aç',
      s2_price_lbl: 'Tek seferlik · 3–5 günde teslim',
      s2_price_split: '290–350 $ · %50 onayda · %50 teslimde',
      s2_acc_1_t: 'Barındırma ve güncelleme seçenekleri',
      s2_acc_1_d: '0 $ / ay zorunlu Solvik ücreti ve kendi hesabınızda 0 $ / ay barındırma. İsteğe bağlı taahhütsüz bakım: 99 $ / ay (ayda 2 güncelleme) veya 149 $ / ay (haftalık 24 saat içinde güncelleme).',
      s2_acc_2_t: 'Katalogda tam bağımsızlık',
      s2_acc_2_d: 'Yeni modelleri eklemek, fiyatları değiştirmek veya tükenen ürünleri gizlemek için size özel Google Sheet’i kullanabilirsiniz — her sezon yeniden ödeme yapmazsınız.',
      s2_acc_3_t: 'Garanti ve ödeme',
      s2_acc_3_d: 'Gerçek PDF’inizden 1 sayfa ile 24 saatte ücretsiz önizleme, %50 / %50 ödeme (%50 onay / %50 teslim), memnun kalmazsanız tam iade ve 30 gün düzeltme garantisi.',

      // System 03 — Back-Office Page (5–7 gün)
      s3_kicker: 'Sistem 03 · KOBİ · Ofisler · İhracat',
      s3_title: 'Google Workspace Fatura & Teklif Sistemi',
      s3_lead: 'PDF’leri Drive veya Gmail’e bırakın: Gemini tutar, KDV ve vadeyi Google Sheets’e işler, çift faturaları engeller ve bulanık taramaları ayırır.',
      s3_price_lbl: 'Tek seferlik · 5–7 günde teslim',
      s3_click_hint: 'Test etmek için bir faturaya tıklayın',
      real_s3_btn: 'Gerçek kaydı izle',
      s3_drop_lbl: 'Inbox_Factures_PDF klasörüne PDF bırakın',
      s3_sim_tag: 'Müşteri örneği (€)',
      s3_pdf_rev: '+2 400 € · Gelir',
      s3_pdf_exp: '−380 € · Gider',
      s3_pdf_dup: 'Çift fatura testi',
      s3_pdf_blur: '« Kontrol » sekmesi',
      kpi_docs: 'Belgeler',
      kpi_rev: 'Gelirler (EUR)',
      kpi_net: 'Net Bakiye',
      kpi_alerts: 'Uyarı < 7g',
      s3_chart_title: 'EUR Nakit Akışı — Müşteri örneği (Gelir vs Gider)',
      s3_ratio_lbl: 'Gelir',
      s3_wait_banner: 'Google Sheets aktarımını başlatmak için yukarıdan bir faturaya tıklayın…',
      s3_acc_1_t: 'Doğrudan maliyetler ve Google Workspace',
      s3_acc_1_d: '0 $ / ay zorunlu Solvik ücreti: tamamen kendi Google Workspace hesabınızda maliyetine çalışır (PDF hacmine göre ayda 0–5 $ yapay zekâ kullanımı). İsteğe bağlı bakım: 99 $ / aydan başlayan.',
      s3_acc_2_t: 'Bulanık taramalar, çoklu KDV ve çift kontrol',
      s3_acc_2_d: 'Çift katmanlı tekrar koruması (dosya özeti + belge no/tutar) ve okunaksız/tutarsız PDF’ler için otomatik « Kontrol Edilecek » sekmesi — toplamlarınız asla bozulmaz.',
      s3_acc_3_t: 'Garanti ve ödeme',
      s3_acc_3_d: 'Gerçek faturanızla 24 saatte ücretsiz test, %50 / %50 ödeme (445 $ / 445 $), memnun kalmazsanız tam iade ve 30 gün düzeltme garantisi.',

      // Packs Page
      packs_kicker: 'Çoklu Sistem Avantajı · %20’ye varan indirim',
      packs_title: 'Sistemleri birleştirin (%20’ye varan indirim)',
      packs_sub: '2 sistemi paket fiyatıyla birleştirin veya 3 Solvik sistemini birden alarak %20 anında indirim kazanın. Aynı hızlı teslimat, %100 kendi hesaplarınızda.',
      packs_instead: 'normalde',
      packs_wa_btn: 'WhatsApp ile iste',
      packs_email_btn: 'E-posta ile',
      pk1_tag: 'Paket 01 · İhracat / Toptancı',
      pk1_title: 'Mobil Katalog + Fatura Sistemi',
      pk1_items: 'Mobil Katalog (650 $) + Google Workspace Fatura Sistemi (890 $)',
      pk1_desc: 'Alıcılarınız WhatsApp’tan tek tıkla sipariş verir, ihracat faturalarınız EUR / TRY bazında otomatik sınıflanır.',
      pk2_tag: 'Paket 02 · Klinik / Hizmet',
      pk2_title: 'AI Asistan + Fatura Sistemi',
      pk2_items: 'AI Asistan Temel (790 $) + Google Workspace Fatura Sistemi (890 $)',
      pk2_desc: 'Müşteri mesajlarınız 7/24 yanıtlanır, faturalarınız ve teklifleriniz otomatik olarak Google Sheets’e aktarılır.',
      pk2_note: 'Tam Paket RAG + Randevu (1 490 $) ile de geçerlidir: 2 380 $ yerine 2 230 $.',
      pk3_tag: 'Paket 03 · Satış + Dönüşüm',
      pk3_title: 'Mobil Katalog + AI Asistan Temel',
      pk3_items: 'Mobil Katalog (650 $) + AI Asistan Temel (790 $)',
      pk3_desc: 'Hızlı mobil katalog, her talebi 7/24 yanıtlayıp ekibinize Türkçe özetleyen WhatsApp asistanıyla birleşir.',
      pk4_tag: 'Tam Paket · 3 sistem',
      pk4_save_badge: '%20 indirimli',
      pk4_title: 'AI Asistan + Mobil Katalog + Fatura Sistemi',
      pk4_items: 'AI Asistan Temel (790 $) + Mobil Katalog (650 $) + Fatura Sistemi (890 $)',
      pk4_desc: '3 Solvik sisteminin tamamı kendi hesaplarınıza tek kurulumda, toplamda %20 anında indirimle teslim edilir.',
      pk4_note: 'Tam Paket RAG + Randevu (1 490 $) ile: 3 030 $ yerine 2 424 $.',
      packs_how_kicker: 'İndirimden nasıl yararlanırsınız?',
      packs_how_title: '%20’ye varan indirim için 3 basit adım.',
      pk_s1_t: '1. 2 veya 3 sistem seçin',
      pk_s1_d: 'İhtiyacınıza göre 2’li paketlerden birini veya %20 indirimli 3’lü Tam Paketi seçin.',
      pk_s2_t: '2. Her ihtiyaç için 1 örnek gönderin',
      pk_s2_d: 'contact@solvik.studio adresine e-posta veya WhatsApp üzerinden her sistem için 1 örnek dosya paylaşın.',
      pk_s3_t: '3. 24&nbsp;saatte ücretsiz önizleme + paket teklifi',
      pk_s3_d: 'Çalışan önizlemeniz ve %20’ye varan indirimli sabit teklifiniz 24&nbsp;saatte iletilir; ödeme %50 / %50.',
      packs_cta_title: 'Sistemleri birleştirmeye hazır mısınız?',
      packs_cta_sub: 'Örnek dosyalarınızı e-posta veya WhatsApp ile gönderin: 24&nbsp;saatte ücretsiz önizleme ve %20’ye varan indirimli teklif alın.',
      packs_cta_wa: 'WhatsApp’tan paket iste',

      // Prefills
      wa_prefill_default: 'Merhaba Solvik, örnek dosyamla 24 saat içinde ücretsiz önizleme almak istiyorum.',
      wa_prefill_s1: 'Merhaba Solvik, Sistem 01 (7/24 WhatsApp & Instagram AI Asistanı) için ücretsiz önizleme istiyorum.',
      wa_prefill_s2: 'Merhaba Solvik, Sistem 02 (PDF Katalog → WhatsApp Mini-App) için ücretsiz önizleme istiyorum.',
      wa_prefill_s3: 'Merhaba Solvik, Sistem 03 (Google Workspace Fatura Sistemi) için ücretsiz önizleme istiyorum.',
      wa_prefill_pack: 'Merhaba Solvik, birden fazla sistemi birleştirerek %20’ye varan paket indiriminden yararlanmak istiyorum. İhtiyaçlarım:'
    },

    en: {
      // Navigation & shared chrome
      nav_home: 'Home',
      nav_systems: 'Systems',
      nav_packs: 'Bundles',
      nav_packs_badge: 'Bundles (−20%)',
      nav_contact: 'Contact us',
      sys_tab_01: '01 · AI Assistant',
      sys_tab_02: '02 · Catalogue',
      sys_tab_03: '03 · Back-Office',
      sys_tab_packs: 'Bundles (−20%)',
      btn_reset: 'Reset',
      accordion_title: 'Details & terms',
      accordion_sub: 'Direct API costs, ownership, optional maintenance & guarantees',
      client_example_tag: 'Client example',

      // Homepage Hero (Uniform 3–7 days)
      home_badge: 'Independent studio · FR / TR / EN · 3–7 day delivery',
      home_title: 'One clear problem. One tailored solution.',
      home_sub: 'Ready-to-deploy AI systems installed directly on your own tools in 3 to 7 days — with no mandatory SaaS subscription.',
      home_cta_systems: 'Explore our systems',
      home_cta_email: 'Email (contact@solvik.studio)',
      home_cta_wa: 'WhatsApp',

      // Homepage Proof Strip (Uniform 3–7 days)
      proof_1_val: '3–7 days',
      proof_1_lbl: 'Live delivery',
      proof_2_val: '$0/mo',
      proof_2_lbl: 'No forced SaaS fee',
      proof_3_val: 'FR · TR · EN',
      proof_3_lbl: 'Europe & Turkey',

      // Homepage Light Miniature Visual Labels
      mv1_client_msg: 'Consultation fee & slots this week?',
      mv1_ai_msg: 'Consultation €90 · Thu 15:00 open.',
      mv1_slot_lbl: 'Thu 15:00',
      mv1_slot_status: 'Confirmed',
      mv2_cta: 'WhatsApp',
      mv3_row_status: 'Logged',

      // Homepage Services Cards
      home_sys_kicker: '2 turnkey systems',
      home_sys_title: 'Pick a system to explore and test.',
      card_cta: 'Learn more & test',
      card1_num: 'System 01',
      card1_price: 'From $790',
      card1_title: '24/7 WhatsApp & Instagram AI Assistant',
      card1_desc: 'Replies to leads in French, Turkish or English, filters duplicates and books appointments automatically into your calendar.',
      card2_num: 'System 02',
      card2_price: '$290–$350',
      card2_title: 'PDF Catalogue → WhatsApp Mini-App',
      card2_desc: 'Turns heavy PDF catalogues into a fast trilingual mobile storefront with live color switches and 1-click WhatsApp orders.',
      card3_num: 'System 03',
      card3_price: '$890',
      card3_title: 'Google Workspace Invoice Back-Office',
      card3_desc: 'Reads PDF invoices automatically, updates your multi-currency dashboard and routes blurry scans to a review queue.',

      // Homepage Bundle Banner
      home_bundle_kicker: 'Bundle Offer · Up to 20% off immediately',
      home_bundle_title: 'Combine multiple systems (up to 20% off)',
      home_bundle_desc: 'Pair 2 systems at bundle pricing or deploy all 3 systems together for an instant 20% discount.',
      home_bundle_cta: 'View bundles & discount',

      // Homepage Method (Uniform 3–7 days)
      method_kicker: 'How it works',
      method_title: 'Direct, concrete, no sales calls required.',
      m1_t: '1. Send 1 sample file',
      m1_d: '1 PDF catalogue page, 1 sample invoice or 3 client questions by email or WhatsApp.',
      m2_t: '2. Free preview delivered in&nbsp;24h',
      m2_d: 'Review a working preview on your real file alongside a fixed quote, with zero commitment.',
      m3_t: '3. Live delivery in 3–7 days',
      m3_d: 'Installed directly on your own accounts with clear handover and a 30-day bug-fix warranty.',

      // Final CTA
      cta_kicker: 'Free preview delivered in&nbsp;24h · No commitment',
      cta_title: 'Get a free preview on your real file within&nbsp;24&nbsp;hours.',
      cta_sub: 'Send 1 PDF catalogue page, 1 sample invoice or 3 customer questions: receive a working preview and a fixed quote within&nbsp;24&nbsp;hours.',
      cta_email_btn: 'contact@solvik.studio',
      cta_wa_btn: 'Message on WhatsApp',

      // Footer & Legal Modal
      footer_credit: 'Independent studio founded by Abdoul Karim Faskoye · Based in Turkey (Europe & Turkey clients)',
      footer_legal: 'Written scope approved before any deposit · USD billing · USD / EUR / TRY transfer (IBAN / Wise)',
      footer_legal_btn: 'Legal Notice & Privacy',
      footer_demo: 'B2B Catalogue Demo',
      legal_modal_title: 'Legal Notice & Privacy (GDPR)',
      legal_ed_t: 'Publisher',
      legal_ed_d: 'Solvik — Independent automation studio led by Abdoul Karim Faskoye, based in Turkey (remote services across Europe & Turkey). Contact: contact@solvik.studio · WhatsApp: +90 534 077 46 48.',
      legal_gdpr_t: 'Personal data & test files (GDPR)',
      legal_gdpr_d: 'This website sets no advertising cookies or third-party trackers. Sample PDFs, catalogues or messages shared via email or WhatsApp are used solely to build your 24h free preview and quote, are never shared or reused, and are deleted on request.',
      legal_own_t: 'Deployment & payment',
      legal_own_d: 'All systems are installed directly on client-owned accounts (Google Workspace, Meta, GitHub, EU server). No deposit is requested before a written scope is approved. Payment via USD / EUR / TRY bank transfer (IBAN / Wise).',
      modal_video_close: 'Close',
      modal_video_title: 'Real demo · WhatsApp + Google Calendar + CRM (17s)',
      modal_video_s3_title: 'Real capture · Google Drive → Gemini → Sheets (AI Back-Office)',

      // System 01 — Assistant Page (5–7 days)
      s1_kicker: 'System 01 · Clinics · Export · Services',
      s1_title: '24/7 WhatsApp & Instagram AI Assistant',
      s1_lead: 'Instant replies in FR/TR/EN, duplicate protection and live calendar booking — deployed directly on your own accounts.',
      p1_name: 'Essential',
      p1_sub: 'WhatsApp FR ↔ TR Bridge',
      p1_desc: '24/7 reply, duplicate shield and Turkish lead summary card on Telegram.',
      p2_name: 'Full · RAG + Booking',
      p2_sub: 'WhatsApp + Instagram + Calendar',
      p2_desc: 'Google Sheets FAQ pricing, Google Calendar booking and 24h reminder.',
      pack_once: 'One-time fee · 5–7 days',
      tab_bridge: 'Essential · FR → TR',
      tab_omni: 'Full · RAG + Booking',
      pipe_dedup: '2. Dedupe',
      bridge_ready: 'Ready · Client example (€)',
      status_ready: 'Ready',
      status_wait: 'Waiting',
      tg_team: 'Istanbul Team',
      tg_sub: 'Telegram Alert (TR)',
      dup_title: 'Duplicate blocked',
      dup_badge: 'SKIPPED',
      dup_desc: 'Message already processed 12s ago. No duplicate reply sent to the customer and no extra Telegram ping.',
      sim_preview_tag: 'Client example (€) · 3 scenarios',
      real_n8n_btn: 'Watch real demo (17s)',
      sec_clinic: 'Clinic',
      sec_wholesale: 'Wholesale',
      sec_agency: 'Firm',
      omni_sim_hint: 'Client example (€): click a topic above or directly select an open time slot.',
      s1_acc_1_t: 'Direct API & hosting costs ($0 / mo mandatory Solvik fee)',
      s1_acc_1_d: 'Runs at cost on your accounts (~$10–30/mo hosting depending on volume) + official Meta API: 1,000 free replies/month, then $0.0009/reply. Optional clinic maintenance (no lock-in): $149 / mo.',
      s1_acc_2_t: 'Full autonomy & guardrails',
      s1_acc_2_d: 'Update your pricing, hours and answers in 1 minute inside a simple Google Sheet. The assistant stays strictly grounded in your sheet and hands off to your team whenever human judgement is needed.',
      s1_acc_3_t: 'WhatsApp number & guarantee',
      s1_acc_3_d: 'Connects via official Meta API (dedicated team inbox, or separate number if you want to keep your mobile app untouched). 50% / 50% payment, free test, full refund if not satisfied and 30-day warranty.',

      // System 02 — Catalogue Page (3–5 days, Sizes 1–5)
      s2_kicker: 'System 02 · Textile Wholesalers · Showrooms · B2B',
      s2_title: 'PDF Catalogue → WhatsApp Mini-App',
      s2_lead: 'Replace bulky PDFs with a fast trilingual mobile catalogue (FR / TR / EN) featuring real color photos and a 1-click pre-filled WhatsApp order.',
      s2_tab_pdf: 'Classic PDF (42 MB)',
      s2_unit_price: '€19 / pc',
      s2_phone_cta: 'Open B2B Catalogue Demo',
      s2_pdf_warn: 'Endless pinching, slow 4G loading, SKU codes typed by hand.',
      s2_see_solvik: 'View Solvik version',
      s2_wa_gen: 'Generated WhatsApp order · Client example (€)',
      s2_wa_hint: 'Switch color swatches, quantity or language (FR / TR / EN) to watch the WhatsApp order update live (1 set = 5 pcs, sizes 1–5).',
      s2_open_btn: 'Open B2B Catalogue Demo',
      s2_price_lbl: 'One-time fee · Delivered in 3–5 days',
      s2_price_split: '12,000–15,000 TRY · 50% on approval · 50% on delivery',
      s2_acc_1_t: 'Hosting & update options',
      s2_acc_1_d: '$0 / mo mandatory Solvik fee and $0 / mo hosting on your own account. Optional maintenance (no lock-in): $99 / mo (2 updates/month) or $149 / mo (weekly 24h turnaround).',
      s2_acc_2_t: 'Self-serve catalogue updates',
      s2_acc_2_d: 'Add new styles, update prices or hide out-of-stock items from your dedicated Google Sheet — no need to repay every season.',
      s2_acc_3_t: 'Guarantee & payment',
      s2_acc_3_d: 'Free preview on 1 page of your real PDF in 24h, 50% / 50% payment (50% approval / 50% delivery), full refund if not satisfied and 30-day bug-fix warranty.',

      // System 03 — Back-Office Page (5–7 days)
      s3_kicker: 'System 03 · SMBs · Firms · Export',
      s3_title: 'Google Workspace Invoice Back-Office',
      s3_lead: 'Drop PDFs into Drive or Gmail: Gemini extracts amounts, VAT and due dates into Google Sheets, blocks duplicates and quarantines blurry scans.',
      s3_price_lbl: 'One-time fee · Delivered in 5–7 days',
      s3_click_hint: 'Click an invoice to test',
      real_s3_btn: 'Watch real capture',
      s3_drop_lbl: 'Drop a PDF into Inbox_Factures_PDF',
      s3_sim_tag: 'Client example (€)',
      s3_pdf_rev: '+€2,400 · Revenue',
      s3_pdf_exp: '−€380 · Expense',
      s3_pdf_dup: 'Test duplicate guard',
      s3_pdf_blur: '“To Review” queue',
      kpi_docs: 'Documents',
      kpi_rev: 'Revenue (EUR)',
      kpi_net: 'Net Balance',
      kpi_alerts: 'Alerts < 7d',
      s3_chart_title: 'EUR Cashflow — Client example (Revenue vs Expenses)',
      s3_ratio_lbl: 'Revenue',
      s3_wait_banner: 'Click an invoice above to run Gemini extraction into Google Sheets…',
      s3_acc_1_t: 'Direct costs & Google Workspace',
      s3_acc_1_d: '$0 / mo mandatory Solvik fee: runs inside your own Google Workspace at cost ($0–5/mo AI usage depending on PDF volume). Optional maintenance (no lock-in): from $99 / mo.',
      s3_acc_2_t: 'Blurry scans, multi-VAT & duplicate shield',
      s3_acc_2_d: 'Two-layer duplicate check (file hash + doc number/amount) plus an automatic “To Review” queue for unreadable scans or VAT mismatches — your totals are never corrupted.',
      s3_acc_3_t: 'Guarantee & payment',
      s3_acc_3_d: 'Free test on your real invoice in 24h, 50% / 50% payment ($445 / $445), full refund if not satisfied and 30-day bug-fix warranty.',

      // Packs Page
      packs_kicker: 'Multi-System Offer · Up to 20% off',
      packs_title: 'Combine multiple systems (up to 20% off)',
      packs_sub: 'Pair 2 systems at bundle pricing or combine all 3 Solvik systems for an instant 20% discount. Same fast turnaround, 100% deployed on your own accounts.',
      packs_instead: 'instead of',
      packs_wa_btn: 'Request via WhatsApp',
      packs_email_btn: 'By email',
      pk1_tag: 'Bundle 01 · Export / Wholesale',
      pk1_title: 'Mobile Catalogue + Invoice Back-Office',
      pk1_items: 'Mobile Catalogue ($650) + Invoice Back-Office ($890)',
      pk1_desc: 'Buyers order in 1 tap on WhatsApp while export invoices are automatically sorted across EUR / TRY.',
      pk2_tag: 'Bundle 02 · Clinic / Services',
      pk2_title: 'AI Assistant + Invoice Back-Office',
      pk2_items: 'AI Assistant Essential ($790) + Invoice Back-Office ($890)',
      pk2_desc: 'Client inquiries are handled 24/7 while invoices and quotes flow straight into Google Sheets.',
      pk2_note: 'Also applies with Full RAG + Booking Assistant ($1,490): $2,230 instead of $2,380.',
      pk3_tag: 'Bundle 03 · Acquisition + Sales',
      pk3_title: 'Mobile Catalogue + AI Assistant Essential',
      pk3_items: 'Mobile Catalogue ($650) + AI Assistant Essential ($790)',
      pk3_desc: 'A fast mobile catalogue paired with a 24/7 WhatsApp assistant that answers and translates leads for your team.',
      pk4_tag: 'Full Suite · All 3 systems',
      pk4_save_badge: '20% off',
      pk4_title: 'AI Assistant + Mobile Catalogue + Invoice Back-Office',
      pk4_items: 'AI Assistant Essential ($790) + Mobile Catalogue ($650) + Invoice Back-Office ($890)',
      pk4_desc: 'Complete rollout of all 3 Solvik systems on your accounts with an instant 20% discount on the full suite.',
      pk4_note: 'With Full RAG + Booking Assistant ($1,490): $2,424 instead of $3,030.',
      packs_how_kicker: 'How to claim the discount',
      packs_how_title: '3 simple steps to activate up to 20% off.',
      pk_s1_t: '1. Choose 2 or 3 systems',
      pk_s1_d: 'Pick one of the 2-system bundles or the Full 3-System Suite (20% off) based on your workflow.',
      pk_s2_t: '2. Send 1 sample file per need',
      pk_s2_d: 'Share 1 sample per system by email at contact@solvik.studio or via WhatsApp.',
      pk_s3_t: '3. Free preview + bundle quote in&nbsp;24h',
      pk_s3_d: 'Receive your working preview and fixed bundle quote (up to 20% off applied), paid 50% / 50%.',
      packs_cta_title: 'Ready to combine multiple systems?',
      packs_cta_sub: 'Send your samples by email or WhatsApp: get your free preview and bundle quote (up to 20% off) within&nbsp;24&nbsp;hours.',
      packs_cta_wa: 'Request a bundle on WhatsApp',

      // Prefills
      wa_prefill_default: 'Hi Solvik, I would like a free 24h preview on my sample file.',
      wa_prefill_s1: 'Hi Solvik, I would like a free preview for System 01 (24/7 WhatsApp & Instagram AI Assistant).',
      wa_prefill_s2: 'Hi Solvik, I would like a free preview for System 02 (PDF Catalogue → WhatsApp Mini-App).',
      wa_prefill_s3: 'Hi Solvik, I would like a free preview for System 03 (Google Workspace Invoice Back-Office).',
      wa_prefill_pack: 'Hi Solvik, I would like to claim a bundle offer (up to 20% off) by combining multiple systems. Here are my needs:'
    }
  };

  function readStorage(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val || fallback;
    } catch (_) {
      return fallback;
    }
  }
  function writeStorage(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {}
  }

  let currentLang = readStorage(STORAGE_LANG_KEY, 'fr');
  if (!I18N[currentLang]) currentLang = 'fr';

  function applyTheme(mode) {
    const isDark = mode === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    writeStorage(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    const icon = document.getElementById('theme-icon');
    if (icon) icon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
  }

  function initTheme() {
    const saved = readStorage(STORAGE_THEME_KEY, 'light');
    applyTheme(saved === 'dark' ? 'dark' : 'light');
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(next);
      });
    }
  }

  function updateContactLinks(lang) {
    const dict = I18N[lang] || I18N.fr;
    const page = document.body.dataset.page || 'home';
    const prefillKey =
      page === 'assistant' ? 'wa_prefill_s1' :
      page === 'catalogue' ? 'wa_prefill_s2' :
      page === 'backoffice' ? 'wa_prefill_s3' :
      page === 'packs' ? 'wa_prefill_pack' :
      'wa_prefill_default';
    const defaultHref = `${WA_BASE}?text=${encodeURIComponent(dict[prefillKey])}`;
    document.querySelectorAll('[data-wa-link]').forEach((a) => {
      const customPack = a.dataset.waPack;
      if (customPack) {
        const msg =
          lang === 'tr' ? `Merhaba Solvik, ${customPack} hakkında bilgi ve 24 saatlik ücretsiz önizleme istiyorum.` :
          lang === 'en' ? `Hi Solvik, I would like a free 24h preview and quote for ${customPack}.` :
          `Bonjour Solvik, je souhaite un aperçu gratuit sous 24 h et le devis pour ${customPack}.`;
        a.href = `${WA_BASE}?text=${encodeURIComponent(msg)}`;
      } else {
        a.href = defaultHref;
      }
    });

    document.querySelectorAll('[data-email-pack]').forEach((a) => {
      const packName = a.dataset.emailPack;
      const subject =
        lang === 'tr' ? `Solvik Paket Talebi — ${packName}` :
        lang === 'en' ? `Solvik Bundle Inquiry — ${packName}` :
        `Demande de devis — ${packName}`;
      const body =
        lang === 'tr' ? `Merhaba Solvik,\n\n${packName} için 24 saatlik ücretsiz önizleme ve teklif almak istiyorum.\n\nÖrnek dosyalarım ektedir.` :
        lang === 'en' ? `Hi Solvik,\n\nI would like a free 24h preview and quote for ${packName}.\n\nPlease find my sample files attached.` :
        `Bonjour Solvik,\n\nJe souhaite recevoir un aperçu gratuit sous 24 h et le devis pour ${packName}.\n\nVous trouverez mes exemples en pièce jointe.`;
      a.href = `mailto:${EMAIL_ADDR}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  const langSyncHooks = [];

  function applyLang(lang) {
    if (!I18N[lang]) lang = 'fr';
    currentLang = lang;
    writeStorage(STORAGE_LANG_KEY, lang);
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.className = active
        ? 'lang-btn px-2 py-1 rounded-md font-semibold bg-[#111827] text-white dark:bg-white dark:text-zinc-950'
        : 'lang-btn px-2 py-1 rounded-md font-medium text-slate-600 dark:text-zinc-400 hover:text-[#111827] dark:hover:text-white';
    });

    updateContactLinks(lang);
    langSyncHooks.forEach((fn) => fn(lang));
  }

  // =========================================================================
  // MODALS (Legal & Video Proof)
  // =========================================================================
  function initModals() {
    const legalModal = document.getElementById('legal-modal');
    const openLegalBtn = document.getElementById('open-legal-btn');
    const closeLegalBtn = document.getElementById('close-legal-btn');
    function openLegalModal() {
      if (!legalModal) return;
      legalModal.classList.remove('hidden');
      legalModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
    function closeLegalModal() {
      if (!legalModal) return;
      legalModal.classList.add('hidden');
      legalModal.classList.remove('flex');
      document.body.style.overflow = '';
    }
    if (openLegalBtn) openLegalBtn.addEventListener('click', openLegalModal);
    if (closeLegalBtn) closeLegalBtn.addEventListener('click', closeLegalModal);
    if (legalModal) legalModal.addEventListener('click', (e) => { if (e.target === legalModal) closeLegalModal(); });

    const videoModal = document.getElementById('video-modal');
    const videoPlayer = document.getElementById('demo-video-player');
    const videoModalTitle = document.getElementById('video-modal-title');
    const closeVideoBtn = document.getElementById('close-video-btn');
    function openVideoModal(src, titleKey) {
      if (!videoModal || !videoPlayer) return;
      const dict = I18N[currentLang] || I18N.fr;
      const key = titleKey || 'modal_video_title';
      if (videoModalTitle && dict[key]) {
        videoModalTitle.setAttribute('data-i18n', key);
        videoModalTitle.textContent = dict[key];
      }
      if (videoPlayer.getAttribute('src') !== src) videoPlayer.setAttribute('src', src);
      videoModal.classList.remove('hidden');
      videoModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      videoPlayer.currentTime = 0;
      const pr = videoPlayer.play();
      if (pr && typeof pr.catch === 'function') pr.catch(() => {});
    }
    function closeVideoModal() {
      if (!videoModal || !videoPlayer) return;
      videoPlayer.pause();
      videoPlayer.currentTime = 0;
      videoModal.classList.add('hidden');
      videoModal.classList.remove('flex');
      document.body.style.overflow = '';
    }
    document.querySelectorAll('[data-video-src]').forEach((btn) => {
      btn.addEventListener('click', () => openVideoModal(btn.dataset.videoSrc, btn.dataset.videoTitleKey));
    });
    if (closeVideoBtn) closeVideoBtn.addEventListener('click', closeVideoModal);
    if (videoModal) videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideoModal(); });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (videoModal && !videoModal.classList.contains('hidden')) closeVideoModal();
      if (legalModal && !legalModal.classList.contains('hidden')) closeLegalModal();
    });
  }

  // =========================================================================
  // SYSTEM 01: Bridge FR->TR + Omnicanal RAG + Calendar/Sheets Demo
  // =========================================================================
  function initSystem01() {
    const stageBridge = document.getElementById('stage-bridge');
    const stageOmni = document.getElementById('stage-omni');
    if (!stageBridge || !stageOmni) return;

    function selectPack(mode) {
      const isBridge = mode === 'bridge';
      stageBridge.classList.toggle('hidden', !isBridge);
      stageOmni.classList.toggle('hidden', isBridge);

      const winTitle = document.getElementById('s1-win-title');
      if (winTitle) winTitle.textContent = isBridge ? 'solvik-bridge.live' : 'solvik-assistant.live';

      document.querySelectorAll('.pack-card').forEach((card) => {
        const active = card.getAttribute('data-pack') === mode;
        card.className = active
          ? 'pack-card text-left rounded-2xl border-2 border-[#1D4ED8] dark:border-blue-400 bg-white dark:bg-surface p-6'
          : 'pack-card text-left rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-surface hover:border-[#1D4ED8] dark:hover:border-blue-400 p-6';
      });

      document.querySelectorAll('.mode-tab').forEach((tab) => {
        const active = tab.getAttribute('data-pack') === mode;
        tab.className = active
          ? 'mode-tab px-3 py-1.5 rounded-md font-semibold bg-[#1D4ED8] text-white dark:bg-blue-500 dark:text-white'
          : 'mode-tab px-3 py-1.5 rounded-md font-medium text-slate-600 dark:text-zinc-400 hover:text-[#111827] dark:hover:text-white';
      });
    }

    document.querySelectorAll('[data-pack]').forEach((el) => {
      el.addEventListener('click', () => selectPack(el.getAttribute('data-pack')));
    });

    // --- Mode 1: Bridge FR -> TR ---
    let activeBridgeKey = 'grossiste';
    const BRIDGE_I18N = {
      fr: {
        btns: { grossiste: '50 pièces livrées à Lyon', clinique: 'Greffe février + hôtel', doublon: 'Tester un doublon' },
        waitTg: 'Cliquez un scénario ci-dessus pour déclencher l’alerte TR…',
        scenarios: {
          grossiste: {
            avatar: 'NS', name: 'Nadia Slimani', meta: 'WhatsApp · +33 6 74…',
            userMsg: 'Bonjour, vous faites quel tarif pour 50 robes satinées livrées à Lyon sous 7 jours ?',
            reply: 'Bonjour Nadia ! Pour 50 pièces, le tarif grossiste démarre à 32 € / pièce avec livraison express Lyon en 5 jours. Je transmets votre demande à notre équipe à Istanbul pour le devis exact.',
            intent: 'Devis grossiste',
            summary: 'Lyon’a 7 gün içinde teslim edilmek üzere 50 adet saten elbise toptan fiyatı istiyor.',
            latency: '1.8 s'
          },
          clinique: {
            avatar: 'JM', name: 'Julien Moreau', meta: 'WhatsApp · +33 6 12…',
            userMsg: 'Bonjour, je cherche une clinique à Istanbul pour une greffe en février. Quel est le tarif tout compris avec hôtel ?',
            reply: 'Bonjour Julien ! Nos forfaits tout compris avec hôtel 4★ et transferts sont disponibles en février. Je transmets votre dossier à notre équipe médicale pour un devis personnalisé rapide.',
            intent: 'Forfait clinique',
            summary: 'Şubat ayında saç ekimi ve otel dahil her şey dahil fiyat bilgisi istiyor.',
            latency: '2.1 s'
          },
          doublon: {
            avatar: 'JM', name: 'Julien Moreau', meta: 'WhatsApp · +33 6 12…',
            userMsg: 'Bonjour, je cherche une clinique à Istanbul pour une greffe en février. Quel est le tarif tout compris avec hôtel ?',
            duplicate: true, latency: '0.1 s'
          }
        }
      },
      tr: {
        btns: { grossiste: 'Lyon 50 adet toptan', clinique: 'Şubat saç ekimi + otel', doublon: 'Çift mesaj testi' },
        waitTg: 'TR Telegram özetini görmek için yukarıdan bir senaryo seçin…',
        scenarios: {
          grossiste: {
            avatar: 'NS', name: 'Nadia Slimani', meta: 'WhatsApp · +33 6 74…',
            userMsg: 'Bonjour, vous faites quel tarif pour 50 robes satinées livrées à Lyon sous 7 jours ?',
            reply: 'Bonjour Nadia ! Pour 50 pièces, le tarif grossiste démarre à 32 € / pièce avec livraison express Lyon en 5 jours. Je transmets votre demande à notre équipe à Istanbul.',
            intent: 'Toptan teklif',
            summary: 'Lyon’a 7 gün içinde teslim edilmek üzere 50 adet saten elbise toptan fiyatı istiyor.',
            latency: '1.8 s'
          },
          clinique: {
            avatar: 'JM', name: 'Julien Moreau', meta: 'WhatsApp · +33 6 12…',
            userMsg: 'Bonjour, je cherche une clinique à Istanbul pour une greffe en février. Quel est le tarif tout compris avec hôtel ?',
            reply: 'Bonjour Julien ! Nos forfaits tout compris avec hôtel 4★ et transferts sont disponibles en février. Je transmets votre dossier à notre équipe médicale.',
            intent: 'Klinik paketi',
            summary: 'Şubat ayında saç ekimi ve otel dahil her şey dahil fiyat bilgisi istiyor.',
            latency: '2.1 s'
          },
          doublon: {
            avatar: 'JM', name: 'Julien Moreau', meta: 'WhatsApp · +33 6 12…',
            userMsg: 'Bonjour, je cherche une clinique à Istanbul pour une greffe en février. Quel est le tarif tout compris avec hôtel ?',
            duplicate: true, latency: '0.1 s'
          }
        }
      },
      en: {
        btns: { grossiste: '50 dresses to Lyon', clinique: 'Feb transplant + hotel', doublon: 'Test duplicate block' },
        waitTg: 'Click a scenario above to trigger the TR team alert…',
        scenarios: {
          grossiste: {
            avatar: 'NS', name: 'Nadia Slimani', meta: 'WhatsApp · +33 6 74…',
            userMsg: 'Hi, what is your wholesale price for 50 satin dresses delivered to Lyon within 7 days?',
            reply: 'Hi Nadia! For 50 pieces, wholesale pricing starts at €32/unit with 5-day express shipping to Lyon. I am forwarding your request to our Istanbul team for an exact quote.',
            intent: 'Wholesale quote',
            summary: 'Lyon’a 7 gün içinde teslim edilmek üzere 50 adet saten elbise toptan fiyatı istiyor.',
            latency: '1.8 s'
          },
          clinique: {
            avatar: 'JM', name: 'Julien Moreau', meta: 'WhatsApp · +33 6 12…',
            userMsg: 'Hello, I am looking for a clinic in Istanbul for a hair transplant in February. What is the all-inclusive price with hotel?',
            reply: 'Hello Julien! Our all-inclusive packages with a 4★ hotel and transfers are available in February. I am forwarding your file to our medical team for a quick quote.',
            intent: 'Clinic package',
            summary: 'Şubat ayında saç ekimi ve otel dahil her şey dahil fiyat bilgisi istiyor.',
            latency: '2.1 s'
          },
          doublon: {
            avatar: 'JM', name: 'Julien Moreau', meta: 'WhatsApp · +33 6 12…',
            userMsg: 'Hello, I am looking for a clinic in Istanbul for a hair transplant in February. What is the all-inclusive price with hotel?',
            duplicate: true, latency: '0.1 s'
          }
        }
      }
    };

    const BRIDGE_RUNTIME = {
      fr: {
        receiving: 'Réception…', processing: 'Traitement…', ignored: 'Ignoré',
        blocked: 'Bloqué', dupBlocked: 'Doublon bloqué', received: 'Reçu',
        repliedIn: (l) => `Répondu en ${l}`
      },
      tr: {
        receiving: 'Alınıyor…', processing: 'İşleniyor…', ignored: 'Atlandı',
        blocked: 'Engellendi', dupBlocked: 'Çift mesaj engellendi', received: 'İletildi',
        repliedIn: (l) => `${l} içinde yanıtlandı`
      },
      en: {
        receiving: 'Receiving…', processing: 'Processing…', ignored: 'Skipped',
        blocked: 'Blocked', dupBlocked: 'Duplicate blocked', received: 'Delivered',
        repliedIn: (l) => `Replied in ${l}`
      }
    };

    let bridgeTimers = [];
    function resetPipeNodes() {
      bridgeTimers.forEach(clearTimeout);
      bridgeTimers = [];
      ['pipe-1', 'pipe-2', 'pipe-3', 'pipe-4'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.className = 'pipe-node px-2.5 py-1 rounded-md border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-carbon text-slate-600 dark:text-zinc-400';
      });
    }
    function activatePipe(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.className = 'pipe-node px-2.5 py-1 rounded-md border border-[#111827] dark:border-white bg-[#111827] dark:bg-white text-white dark:text-zinc-950 font-semibold';
    }

    function syncBridgeLang() {
      const pack = BRIDGE_I18N[currentLang] || BRIDGE_I18N.fr;
      document.querySelectorAll('.bridge-sc-btn').forEach((b) => {
        const k = b.dataset.bridgeSc;
        if (pack.btns[k]) b.textContent = pack.btns[k];
      });
      const waitEl = document.getElementById('sim-tg-empty');
      if (waitEl) waitEl.textContent = pack.waitTg;
      const sc = pack.scenarios[activeBridgeKey] || pack.scenarios.grossiste;
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
      setTxt('bridge-avatar', sc.avatar);
      setTxt('bridge-client-name', sc.name);
      setTxt('bridge-client-meta', sc.meta);
      setTxt('bridge-user-msg', sc.userMsg);
      setTxt('bridge-reply-text', sc.reply);
      setTxt('tg-summary', sc.summary);
      setTxt('tg-intent', sc.intent);
    }

    function runBridgeScenario(sc) {
      resetPipeNodes();
      const rt = BRIDGE_RUNTIME[currentLang] || BRIDGE_RUNTIME.fr;
      const waStatus = document.getElementById('sim-wa-status');
      const tgStatus = document.getElementById('sim-tg-status');
      const waReply = document.getElementById('sim-wa-reply');
      const tgEmpty = document.getElementById('sim-tg-empty');
      const tgCard = document.getElementById('sim-tg-card');
      const tgDup = document.getElementById('sim-tg-dup');
      const latencyEl = document.getElementById('bridge-latency');

      document.getElementById('bridge-avatar').textContent = sc.avatar;
      document.getElementById('bridge-client-name').textContent = sc.name;
      document.getElementById('bridge-client-meta').textContent = sc.meta;
      document.getElementById('bridge-user-msg').textContent = sc.userMsg;

      waReply.classList.add('hidden');
      tgCard.classList.add('hidden');
      tgDup.classList.add('hidden');
      tgEmpty.classList.remove('hidden');
      waStatus.textContent = rt.receiving;
      tgStatus.textContent = '…';
      latencyEl.textContent = rt.processing;

      activatePipe('pipe-1');

      if (sc.duplicate) {
        bridgeTimers.push(setTimeout(() => {
          activatePipe('pipe-2');
          waStatus.textContent = rt.ignored;
          tgStatus.textContent = rt.blocked;
          tgEmpty.classList.add('hidden');
          tgDup.classList.remove('hidden');
          latencyEl.textContent = rt.dupBlocked;
        }, 260));
        return;
      }

      bridgeTimers.push(setTimeout(() => { activatePipe('pipe-2'); waStatus.textContent = 'Gemini…'; }, 180));
      bridgeTimers.push(setTimeout(() => { activatePipe('pipe-3'); }, 380));
      bridgeTimers.push(setTimeout(() => {
        activatePipe('pipe-4');
        waStatus.textContent = sc.latency;
        tgStatus.textContent = rt.received;
        latencyEl.textContent = rt.repliedIn(sc.latency);
        document.getElementById('bridge-reply-badge').textContent = 'Solvik AI · ' + sc.latency;
        document.getElementById('bridge-reply-text').textContent = sc.reply;
        document.getElementById('tg-name').textContent = sc.name;
        document.getElementById('tg-intent').textContent = sc.intent;
        document.getElementById('tg-summary').textContent = sc.summary;
        waReply.classList.remove('hidden');
        tgEmpty.classList.add('hidden');
        tgCard.classList.remove('hidden');
      }, 620));
    }

    document.querySelectorAll('.bridge-sc-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.bridge-sc-btn').forEach((b) => {
          const active = b === btn;
          b.className = active
            ? 'bridge-sc-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#1D4ED8] dark:border-blue-500 bg-[#1D4ED8] dark:bg-blue-500 text-white'
            : 'bridge-sc-btn px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E5E7EB] dark:border-white/12 bg-white dark:bg-carbon text-[#111827] dark:text-zinc-200 hover:border-[#1D4ED8] dark:hover:border-blue-400';
        });
        activeBridgeKey = btn.dataset.bridgeSc;
        const pack = BRIDGE_I18N[currentLang] || BRIDGE_I18N.fr;
        runBridgeScenario(pack.scenarios[activeBridgeKey]);
      });
    });

    // --- Mode 2: Omnicanal RAG + Live Calendar & Sheets ---
    const OMNI_DATA = {
      fr: {
        month: 'Déc. 2026',
        days: ['Mer 23', 'Jeu 24', 'Ven 25'],
        slots: ['jeudi 15h00', 'vendredi 10h30'],
        slotShort: ['Jeu 15h', 'Ven 10h30'],
        free: 'Libre',
        bookedPrefix: 'RDV · ',
        slots2: '2 créneaux',
        slotsSync: 'Synchro…',
        bookedBadge: '1 RDV ajouté',
        leads: 'leads',
        waitFup: 'En attente de réservation…',
        fupBooked: (s) => `RDV ${s} · Rappel J-1 programmé`,
        calConfirm: (s) => `C’est noté, votre rendez-vous de ${s} est confirmé. Un rappel vous sera envoyé la veille.`,
        calAlready: (s, alt) => `Votre rendez-vous de ${s} est déjà confirmé. Vous pouvez choisir ${alt} si vous souhaitez le déplacer.`,
        ragReady: 'Prêt',
        ragSearch: 'Lecture…',
        ragFound: 'Ligne lue',
        ragCrmAdded: '+1 ligne CRM',
        readTag: 'Lu',
        confirmedStatus: 'Confirmé',
        faqCols: ['Service', 'Tarif', 'Détail'],
        crmCols: ['Heure', 'Client', 'Créneau', 'Statut'],
        sectors: {
          clinique: {
            igHandle: 'Instagram DM · @sarah.studio',
            waHandle: 'WhatsApp · +33 6 48…',
            clientName: 'Sarah M.',
            ragFile: 'FAQ_Clinique_Tarifs_2026.sheet',
            busy: ['Dr. Kaya', 'Bilan VIP', 'Suivi J+7', 'Contrôle'],
            welcome: 'Bonjour ! Comment puis-je vous aider aujourd’hui ? Tarifs, disponibilités ou prise de rendez-vous, je vous réponds tout de suite.',
            chips: [
              { label: 'Tarif diagnostic ?', type: 'price' },
              { label: 'Dispos cette semaine ?', type: 'avail' },
              { label: 'Réserver Jeu 15h00', type: 'book0' }
            ],
            priceAns: 'Le diagnostic complet (45 min) est à 90 €, déduit si vous démarrez un protocole. Souhaitez-vous voir nos créneaux ?',
            availAns: 'Nous avons 2 créneaux disponibles cette semaine : jeudi à 15h00 ou vendredi à 10h30. Lequel vous convient le mieux ?',
            faqRows: [
              ['Diagnostic complet (45 min)', '90 €', 'Déduit du protocole'],
              ['Protocole Laser / Esthétique', 'Dès 240 €', 'Sur devis validé'],
              ['Consultation visio (15 min)', 'Offert', 'FR / TR / EN']
            ],
            crmSeed: [
              ['11:20', 'Nadia B.', 'Mer 14h00', 'Confirmé'],
              ['09:45', 'Karim L.', 'Ven 16h00', 'Qualifié']
            ]
          },
          boutique: {
            igHandle: 'Instagram DM · @atelier.merter',
            waHandle: 'WhatsApp · +33 6 82…',
            clientName: 'Lina Mode',
            ragFile: 'Catalogue_Stock_Merter.sheet',
            busy: ['DHL Paris', 'Réassort', 'Showroom', 'Colis Lyon'],
            welcome: 'Bonjour ! Bienvenue au showroom. Je peux vous renseigner sur nos minimums de commande, délais ou créneaux visio.',
            chips: [
              { label: 'Minimum de commande ?', type: 'price' },
              { label: 'Visio showroom dispo ?', type: 'avail' },
              { label: 'Visio Jeu 15h00', type: 'book0' }
            ],
            priceAns: 'Le minimum est de 1 série (4 pièces S–XL) à partir de 35 € le lot, avec expédition DHL Express Europe en 4 à 5 jours.',
            availAns: 'Nous avons 2 créneaux visio showroom (15 min) disponibles cette semaine : jeudi à 15h00 ou vendredi à 10h30.',
            faqRows: [
              ['1 série (4 pcs S–XL)', 'Dès 35 €', 'En stock Merter'],
              ['Expédition DHL Express EU', '4–5 jours', 'Suivi WhatsApp'],
              ['Visio sélection showroom', 'Gratuit', '15 min en direct']
            ],
            crmSeed: [
              ['12:05', 'Boutique Aura', 'Mer 11h00', 'Confirmé'],
              ['10:15', 'Maison Nora', 'Ven 14h30', 'Qualifié']
            ]
          },
          agence: {
            igHandle: 'Instagram DM · @cabinet.conseil',
            waHandle: 'WhatsApp · +33 1 86…',
            clientName: 'Marc D.',
            ragFile: 'Grille_Honoraires_Cabinet.sheet',
            busy: ['Dossier SAS', 'Compta Q4', 'Client VIP', 'Revue'],
            welcome: 'Bonjour ! Bienvenue au cabinet. Je peux vous indiquer nos honoraires ou vous réserver un premier échange.',
            chips: [
              { label: 'Tarif premier audit ?', type: 'price' },
              { label: 'Créneaux consultation ?', type: 'avail' },
              { label: 'Audit Jeu 15h00', type: 'book0' }
            ],
            priceAns: 'Le premier audit express (20 min) est offert, puis un devis forfaitaire fixe vous est envoyé sous 24 h.',
            availAns: 'Nous avons 2 créneaux de consultation disponibles cette semaine : jeudi à 15h00 ou vendredi à 10h30.',
            faqRows: [
              ['Audit express (20 min)', 'Offert', 'Devis sous 24 h'],
              ['Accompagnement mensuel', 'Dès 450 €', 'Forfait fixe'],
              ['Dossier express urgent', 'Sur devis', 'Réponse < 4 h']
            ],
            crmSeed: [
              ['11:50', 'Studio K.', 'Mer 16h00', 'Confirmé'],
              ['09:30', 'Cabinet R.', 'Ven 11h30', 'Qualifié']
            ]
          }
        }
      },
      tr: {
        month: 'Ara 2026',
        days: ['Çar 23', 'Per 24', 'Cum 25'],
        slots: ['Perşembe 15:00', 'Cuma 10:30'],
        slotShort: ['Per 15:00', 'Cum 10:30'],
        free: 'Müsait',
        bookedPrefix: 'RDV · ',
        slots2: '2 slot',
        slotsSync: 'Senkron…',
        bookedBadge: '1 randevu eklendi',
        leads: 'lead',
        waitFup: 'Randevu bekleniyor…',
        fupBooked: (s) => `Randevu ${s} · 24s hatırlatma aktif`,
        calConfirm: (s) => `Not edildi, ${s} randevunuz onaylandı. Bir gün öncesinde size hatırlatma mesajı gönderilecektir.`,
        calAlready: (s, alt) => `${s} randevunuz zaten onaylı. Değiştirmek isterseniz ${alt} saatini seçebilirsiniz.`,
        ragReady: 'Hazır',
        ragSearch: 'Okunuyor…',
        ragFound: 'Satır okundu',
        ragCrmAdded: '+1 CRM satırı',
        readTag: 'Okundu',
        confirmedStatus: 'Onaylı',
        faqCols: ['Hizmet', 'Fiyat', 'Detay'],
        crmCols: ['Saat', 'Müşteri', 'Slot', 'Durum'],
        sectors: {
          clinique: {
            igHandle: 'Instagram DM · @sarah.studio',
            waHandle: 'WhatsApp · +90 532…',
            clientName: 'Selin Y.',
            ragFile: 'FAQ_Klinik_Fiyat_2026.sheet',
            busy: ['Dr. Kaya', 'VIP Kontrol', 'Takip', 'Muayene'],
            welcome: 'Merhaba! Size bugün nasıl yardımcı olabilirim? Ücretler, müsait saatler veya randevu için hemen yanıt verebilirim.',
            chips: [
              { label: 'Ön görüşme ücreti?', type: 'price' },
              { label: 'Bu hafta müsaitlik?', type: 'avail' },
              { label: 'Per 15:00 ayırt', type: 'book0' }
            ],
            priceAns: 'Detaylı ön değerlendirme (45 dk) 90 €’dur; bir protokole başlarsanız tutardan düşülür. Müsait saatlerimizi görmek ister misiniz?',
            availAns: 'Bu hafta 2 müsait saatimiz bulunuyor: Perşembe 15:00 veya Cuma 10:30. Hangisi sizin için daha uygun?',
            faqRows: [
              ['Detaylı ön değerlendirme', '90 €', 'Protokolden düşülür'],
              ['Lazer / Estetik protokol', '240 €+', 'Onaylı plan ile'],
              ['Online ön görüşme (15 dk)', 'Ücretsiz', 'TR / FR / EN']
            ],
            crmSeed: [
              ['11:20', 'Merve A.', 'Çar 14:00', 'Onaylı'],
              ['09:45', 'Emre K.', 'Cum 16:00', 'Nitelikli']
            ]
          },
          boutique: {
            igHandle: 'Instagram DM · @atelier.merter',
            waHandle: 'WhatsApp · +90 534…',
            clientName: 'Elif Tekstil',
            ragFile: 'Katalog_Stok_Merter.sheet',
            busy: ['DHL Paris', 'Stok Giriş', 'Showroom', 'Kargo'],
            welcome: 'Merhaba! Showroom’a hoş geldiniz. Minimum sipariş, teslimat süresi veya görüntülü görüşme saatlerini sorabilirsiniz.',
            chips: [
              { label: 'Minimum sipariş?', type: 'price' },
              { label: 'Görüntülü görüşme?', type: 'avail' },
              { label: 'Per 15:00 görüşme', type: 'book0' }
            ],
            priceAns: 'Minimum sipariş 1 seridir (4 parça S–XL), seri başı 35 €’dan başlar. Avrupa’ya DHL Express ile 4–5 günde teslim edilir.',
            availAns: '15 dakikalık showroom görüntülü görüşmesi için bu hafta 2 müsait saatimiz var: Perşembe 15:00 veya Cuma 10:30.',
            faqRows: [
              ['1 seri (4 parça S–XL)', '35 €+', 'Merter stokta'],
              ['DHL Express Avrupa', '4–5 gün', 'WhatsApp takip'],
              ['Showroom canlı seçki', 'Ücretsiz', '15 dk video']
            ],
            crmSeed: [
              ['12:05', 'Aura Butik', 'Çar 11:00', 'Onaylı'],
              ['10:15', 'Nora Moda', 'Cum 14:30', 'Nitelikli']
            ]
          },
          agence: {
            igHandle: 'Instagram DM · @ofis.danismanlik',
            waHandle: 'WhatsApp · +90 212…',
            clientName: 'Can D.',
            ragFile: 'Hizmet_Tarifesi_Ofis.sheet',
            busy: ['Dosya AŞ', 'Q4 Rapor', 'VIP Müvekkil', 'Revize'],
            welcome: 'Merhaba! Ofisimize hoş geldiniz. Hizmet ücretlerimiz hakkında bilgi verebilir veya ilk görüşmenizi planlayabilirim.',
            chips: [
              { label: 'İlk analiz ücreti?', type: 'price' },
              { label: 'Müsait saatler?', type: 'avail' },
              { label: 'Per 15:00 randevu', type: 'book0' }
            ],
            priceAns: 'İlk 20 dakikalık ön analiz ücretsizdir; ardından 24 saat içinde sabit fiyatlı teklifiniz iletilir.',
            availAns: 'Bu hafta 2 görüşme saatimiz müsait: Perşembe 15:00 veya Cuma 10:30.',
            faqRows: [
              ['Ön analiz (20 dk)', 'Ücretsiz', '24 saatte teklif'],
              ['Aylık danışmanlık', '450 €+', 'Sabit paket'],
              ['Acil dosya inceleme', 'Teklif ile', '< 4 saat dönüş']
            ],
            crmSeed: [
              ['11:50', 'K. Stüdyo', 'Çar 16:00', 'Onaylı'],
              ['09:30', 'R. Danışmanlık', 'Cum 11:30', 'Nitelikli']
            ]
          }
        }
      },
      en: {
        month: 'Dec 2026',
        days: ['Wed 23', 'Thu 24', 'Fri 25'],
        slots: ['Thursday at 15:00', 'Friday at 10:30'],
        slotShort: ['Thu 15:00', 'Fri 10:30'],
        free: 'Open',
        bookedPrefix: 'Booked · ',
        slots2: '2 open slots',
        slotsSync: 'Syncing…',
        bookedBadge: '1 event added',
        leads: 'leads',
        waitFup: 'Waiting for booking…',
        fupBooked: (s) => `Booked ${s} · 24h reminder set`,
        calConfirm: (s) => `All set — your appointment for ${s} is confirmed. We will send you a reminder the day before.`,
        calAlready: (s, alt) => `Your appointment for ${s} is already confirmed. You can pick ${alt} if you would like to reschedule.`,
        ragReady: 'Ready',
        ragSearch: 'Reading…',
        ragFound: 'Row verified',
        ragCrmAdded: '+1 CRM row',
        readTag: 'Read',
        confirmedStatus: 'Confirmed',
        faqCols: ['Service', 'Rate', 'Details'],
        crmCols: ['Time', 'Client', 'Slot', 'Status'],
        sectors: {
          clinique: {
            igHandle: 'Instagram DM · @sarah.studio',
            waHandle: 'WhatsApp · +44 7700…',
            clientName: 'Sarah M.',
            ragFile: 'FAQ_Clinic_Pricing_2026.sheet',
            busy: ['Dr. Kaya', 'VIP Consult', 'Follow-up', 'Check-in'],
            welcome: 'Hello! How can I help you today? Feel free to ask about pricing, open times or booking an appointment.',
            chips: [
              { label: 'Consultation fee?', type: 'price' },
              { label: 'Open slots this week?', type: 'avail' },
              { label: 'Book Thu 15:00', type: 'book0' }
            ],
            priceAns: 'A full consultation (45 min) is €90, credited toward your treatment plan if you go ahead. Would you like to see our open slots?',
            availAns: 'We have 2 slots open this week: Thursday at 15:00 or Friday at 10:30. Which one works best for you?',
            faqRows: [
              ['Full consultation (45 min)', '€90', 'Credited to plan'],
              ['Laser / Aesthetic protocol', 'From €240', 'Custom quote'],
              ['Video intro call (15 min)', 'Free', 'EN / FR / TR']
            ],
            crmSeed: [
              ['11:20', 'Nadia B.', 'Wed 14:00', 'Confirmed'],
              ['09:45', 'Karim L.', 'Fri 16:00', 'Qualified']
            ]
          },
          boutique: {
            igHandle: 'Instagram DM · @atelier.merter',
            waHandle: 'WhatsApp · +44 7700…',
            clientName: 'Lina Boutique',
            ragFile: 'Wholesale_Stock_Merter.sheet',
            busy: ['DHL EU', 'Restock', 'Showroom', 'Dispatch'],
            welcome: 'Hello! Welcome to our showroom. Ask about minimum orders, European shipping times or live video appointments.',
            chips: [
              { label: 'Minimum order?', type: 'price' },
              { label: 'Showroom call slots?', type: 'avail' },
              { label: 'Call Thu 15:00', type: 'book0' }
            ],
            priceAns: 'Our minimum order is 1 series (4 pieces S–XL) starting at €35 per pack, with 4–5 day DHL Express shipping across Europe.',
            availAns: 'We have 2 open 15-minute showroom video slots this week: Thursday at 15:00 or Friday at 10:30.',
            faqRows: [
              ['1 series (4 pcs S–XL)', 'From €35', 'In stock Merter'],
              ['DHL Express Europe', '4–5 days', 'WhatsApp tracking'],
              ['Live showroom selection', 'Free', '15-min video call']
            ],
            crmSeed: [
              ['12:05', 'Aura Store', 'Wed 11:00', 'Confirmed'],
              ['10:15', 'Nora House', 'Fri 14:30', 'Qualified']
            ]
          },
          agence: {
            igHandle: 'Instagram DM · @advisory.firm',
            waHandle: 'WhatsApp · +44 20 79…',
            clientName: 'Mark D.',
            ragFile: 'Advisory_Fee_Schedule.sheet',
            busy: ['Tax Review', 'Q4 Filing', 'VIP Client', 'Audit'],
            welcome: 'Hello! Welcome to the firm. I can share our fee structure or help you book an initial consultation.',
            chips: [
              { label: 'Initial audit fee?', type: 'price' },
              { label: 'Open consultation slots?', type: 'avail' },
              { label: 'Book Thu 15:00', type: 'book0' }
            ],
            priceAns: 'Your initial 20-minute scoping audit is complimentary, followed by a fixed-fee quote within 24 hours.',
            availAns: 'We have 2 consultation slots available this week: Thursday at 15:00 or Friday at 10:30.',
            faqRows: [
              ['Scoping audit (20 min)', 'Free', 'Quote in 24h'],
              ['Monthly retainer', 'From €450', 'Fixed scope'],
              ['Priority urgent review', 'Custom', 'Reply < 4h']
            ],
            crmSeed: [
              ['11:50', 'Studio K.', 'Wed 16:00', 'Confirmed'],
              ['09:30', 'R. Partners', 'Fri 11:30', 'Qualified']
            ]
          }
        }
      }
    };

    let omniChannel = 'ig';
    let omniSector = 'clinique';
    let omniLeads = 12;
    let omniBookedSlot = null;
    let omniFaqHighlighted = false;
    let omniCalHighlighted = false;
    let omniTimer = null;

    const omniLog = document.getElementById('omni-chat-log');
    const omniChips = document.getElementById('omni-chips');
    const botChanLabel = document.getElementById('bot-chan-label');
    const botRagState = document.getElementById('bot-rag-state');
    const botRagBadge = document.getElementById('bot-rag-badge');
    const botCalBadge = document.getElementById('bot-cal-badge');
    const botCrmCount = document.getElementById('bot-crm-count');
    const botFupState = document.getElementById('bot-fup-state');
    const miniGcalCard = document.getElementById('mini-gcal-card');
    const miniGsheetCard = document.getElementById('mini-gsheet-card');
    const sheetTabFaq = document.getElementById('sheet-tab-faq');
    const sheetTabCrm = document.getElementById('sheet-tab-crm');
    const sheetViewFaq = document.getElementById('sheet-view-faq');
    const sheetViewCrm = document.getElementById('sheet-view-crm');
    const sheetFaqBody = document.getElementById('sheet-faq-body');
    const sheetCrmBody = document.getElementById('sheet-crm-body');

    function getOmniLang() { return OMNI_DATA[currentLang] || OMNI_DATA.fr; }

    function flashCard(el) {
      if (!el) return;
      el.classList.add('border-[#1D4ED8]', 'dark:border-blue-400');
      setTimeout(() => el.classList.remove('border-[#1D4ED8]', 'dark:border-blue-400'), 750);
    }

    function setOmniSheetTab(tab) {
      const isFaq = tab === 'faq';
      sheetViewFaq.classList.toggle('hidden', !isFaq);
      sheetViewCrm.classList.toggle('hidden', isFaq);
      const activeCls = 'px-2.5 py-1 rounded-md font-semibold bg-[#1D4ED8] text-white dark:bg-blue-500 dark:text-white';
      const idleCls = 'px-2.5 py-1 rounded-md font-medium text-slate-600 dark:text-zinc-400 hover:text-[#111827] dark:hover:text-white';
      sheetTabFaq.className = isFaq ? activeCls : idleCls;
      sheetTabCrm.className = isFaq ? idleCls : activeCls;
    }

    function renderFaqSheet() {
      const L = getOmniLang();
      const s = L.sectors[omniSector];
      L.faqCols.forEach((col, i) => {
        const th = document.getElementById(`faq-col-${i}`);
        if (th) th.textContent = col;
      });
      sheetFaqBody.innerHTML = '';
      s.faqRows.forEach((row, idx) => {
        const tr = document.createElement('tr');
        const hi = omniFaqHighlighted && idx === 0;
        tr.className = hi
          ? 'bg-slate-100/90 dark:bg-white/[0.06] text-[#111827] dark:text-white transition-colors'
          : 'transition-colors';
        row.forEach((cell, cIdx) => {
          const td = document.createElement('td');
          td.className = 'py-2 px-2.5' + (cIdx < 2 ? ' border-r border-[#E5E7EB]/70 dark:border-white/[0.06]' : '');
          if (hi && cIdx === 0) {
            td.innerHTML = `<span class="font-semibold">${cell}</span>`;
          } else if (hi && cIdx === 2) {
            td.innerHTML = `<span>${cell}</span> <span class="ml-1 inline-block text-xs px-1.5 py-0.5 rounded bg-[#111827] dark:bg-white text-white dark:text-zinc-950 font-semibold">${L.readTag}</span>`;
          } else if (cIdx === 1) {
            td.className += ' tabular-nums font-semibold text-[#111827] dark:text-white whitespace-nowrap';
            td.textContent = cell;
          } else {
            td.textContent = cell;
          }
          tr.appendChild(td);
        });
        sheetFaqBody.appendChild(tr);
      });
    }

    function renderCrmSheet() {
      const L = getOmniLang();
      const s = L.sectors[omniSector];
      L.crmCols.forEach((col, i) => {
        const th = document.getElementById(`crm-col-${i}`);
        if (th) th.textContent = col;
      });
      sheetCrmBody.innerHTML = '';
      const rows = [];
      if (omniBookedSlot !== null) {
        rows.push({
          isNew: true,
          cells: ['13:34', s.clientName, L.slotShort[omniBookedSlot], L.confirmedStatus]
        });
      }
      s.crmSeed.forEach((r) => rows.push({ isNew: false, cells: r }));
      rows.forEach((row) => {
        const tr = document.createElement('tr');
        tr.className = row.isNew
          ? 'fade-up bg-slate-100/90 dark:bg-white/[0.06] text-[#111827] dark:text-white font-medium'
          : 'text-slate-600 dark:text-zinc-400';
        row.cells.forEach((cell, cIdx) => {
          const td = document.createElement('td');
          td.className = 'py-2 px-2.5 whitespace-nowrap' + (cIdx < 3 ? ' border-r border-[#E5E7EB]/70 dark:border-white/[0.06]' : '');
          if (cIdx === 0) td.className += ' tabular-nums';
          if (cIdx === 3 && row.isNew) {
            td.innerHTML = `<span class="inline-block text-xs px-1.5 py-0.5 rounded bg-[#111827] dark:bg-white text-white dark:text-zinc-950 font-semibold">${cell}</span>`;
          } else {
            td.textContent = cell;
          }
          tr.appendChild(td);
        });
        sheetCrmBody.appendChild(tr);
      });
    }

    function renderCalGrid() {
      const L = getOmniLang();
      const s = L.sectors[omniSector];
      const monthEl = document.getElementById('omni-cal-month');
      if (monthEl) monthEl.textContent = L.month;
      L.days.forEach((d, i) => {
        const el = document.getElementById(`cal-day-${i}`);
        if (el) el.textContent = d;
      });
      s.busy.forEach((b, i) => {
        const el = document.getElementById(`cal-busy-${i}`);
        if (el) el.textContent = b;
      });
      document.querySelectorAll('.cal-slot-btn').forEach((btn) => {
        const idx = Number(btn.dataset.slotIdx);
        const label = btn.querySelector('.slot-label');
        if (omniBookedSlot === idx) {
          btn.className = 'cal-slot-btn fade-up rounded-md border border-[#1D4ED8] dark:border-blue-500 bg-[#1D4ED8] dark:bg-blue-500 text-white px-2 py-1.5 text-left';
          label.className = 'slot-label block text-xs font-semibold text-white truncate';
          label.textContent = `${L.bookedPrefix}${s.clientName}`;
        } else if (omniCalHighlighted) {
          btn.className = 'cal-slot-btn rounded-md border-2 border-[#1D4ED8] dark:border-blue-400 bg-white dark:bg-surface px-2 py-1.5 text-left';
          label.className = 'slot-label block text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 truncate';
          label.textContent = L.free;
        } else {
          btn.className = 'cal-slot-btn rounded-md border border-dashed border-[#1D4ED8]/70 dark:border-blue-400/70 bg-white dark:bg-surface px-2 py-1.5 text-left hover:border-[#1D4ED8] dark:hover:border-blue-400';
          label.className = 'slot-label block text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 truncate';
          label.textContent = L.free;
        }
      });
    }

    function appendOmniMsg(role, text) {
      const wrap = document.createElement('div');
      wrap.className = role === 'user' ? 'flex justify-end fade-up' : 'flex justify-start fade-up';
      const bubble = document.createElement('div');
      bubble.className = role === 'user'
        ? 'rounded-2xl rounded-tr-sm bg-[#111827] text-white dark:bg-white dark:text-zinc-950 px-3.5 py-2.5 max-w-[88%] text-xs leading-relaxed font-medium'
        : 'rounded-2xl rounded-tl-sm bg-[#F9F9F7] dark:bg-elevated border border-[#E5E7EB] dark:border-white/[0.08] px-3.5 py-2.5 max-w-[92%] text-xs text-slate-700 dark:text-zinc-200 leading-relaxed';
      bubble.textContent = text;
      wrap.appendChild(bubble);
      omniLog.appendChild(wrap);
      omniLog.scrollTop = omniLog.scrollHeight;
    }

    function renderOmniState() {
      if (omniTimer) clearTimeout(omniTimer);
      const L = getOmniLang();
      const s = L.sectors[omniSector];
      omniLeads = 12;
      omniBookedSlot = null;
      omniFaqHighlighted = false;
      omniCalHighlighted = false;

      botChanLabel.textContent = omniChannel === 'ig' ? s.igHandle : s.waHandle;
      botRagState.textContent = s.ragFile;
      botRagBadge.textContent = L.ragReady;
      botRagBadge.className = 'text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-zinc-300';
      botCalBadge.textContent = L.slots2;
      botCalBadge.className = 'text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-zinc-300 shrink-0';
      botCrmCount.textContent = `${omniLeads} ${L.leads}`;
      botFupState.textContent = L.waitFup;
      botFupState.className = 'text-xs font-medium text-slate-500 dark:text-zinc-400 truncate';

      setOmniSheetTab('faq');
      renderCalGrid();
      renderFaqSheet();
      renderCrmSheet();

      omniLog.innerHTML = '';
      appendOmniMsg('bot', s.welcome);

      omniChips.innerHTML = '';
      s.chips.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'px-3 py-1.5 rounded-full border border-[#1D4ED8]/35 dark:border-blue-400/40 bg-white dark:bg-surface text-xs font-medium text-[#1D4ED8] dark:text-blue-400 hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white dark:hover:bg-blue-500 dark:hover:text-white';
        b.textContent = c.label;
        b.addEventListener('click', () => handleOmniChip(c));
        omniChips.appendChild(b);
      });
    }

    function handleOmniChip(chip) {
      const L = getOmniLang();
      const s = L.sectors[omniSector];
      appendOmniMsg('user', chip.label);

      if (chip.type === 'book0') {
        bookCalendarSlot(0, true);
        return;
      }

      if (chip.type === 'price') {
        botRagBadge.textContent = L.ragSearch;
        setOmniSheetTab('faq');
        flashCard(miniGsheetCard);
      } else {
        botCalBadge.textContent = L.slotsSync;
        flashCard(miniGcalCard);
      }

      omniTimer = setTimeout(() => {
        if (chip.type === 'price') {
          omniFaqHighlighted = true;
          botRagBadge.textContent = L.ragFound;
          botRagBadge.className = 'text-xs px-2 py-0.5 rounded bg-[#111827] dark:bg-white text-white dark:text-zinc-950 font-semibold';
          setOmniSheetTab('faq');
          renderFaqSheet();
          appendOmniMsg('bot', s.priceAns);
        } else {
          omniCalHighlighted = true;
          botCalBadge.textContent = omniBookedSlot !== null ? L.bookedBadge : L.slots2;
          botCalBadge.className = 'text-xs px-2 py-0.5 rounded bg-[#111827] dark:bg-white text-white dark:text-zinc-950 font-semibold shrink-0';
          renderCalGrid();
          appendOmniMsg('bot', s.availAns);
        }
      }, 320);
    }

    function bookCalendarSlot(slotIdx, fromChip) {
      const L = getOmniLang();
      const slotLabel = L.slots[slotIdx];
      const altLabel = L.slots[slotIdx === 0 ? 1 : 0];
      if (!fromChip) appendOmniMsg('user', L.slotShort[slotIdx]);

      if (omniBookedSlot === slotIdx) {
        appendOmniMsg('bot', L.calAlready(slotLabel, altLabel));
        return;
      }

      const wasUnbooked = omniBookedSlot === null;
      omniBookedSlot = slotIdx;
      omniCalHighlighted = false;

      if (wasUnbooked) omniLeads += 1;
      botCalBadge.textContent = L.bookedBadge;
      botCalBadge.className = 'text-xs px-2 py-0.5 rounded bg-[#111827] dark:bg-white text-white dark:text-zinc-950 font-semibold shrink-0';
      botRagBadge.textContent = L.ragCrmAdded;
      botRagBadge.className = 'text-xs px-2 py-0.5 rounded bg-[#111827] dark:bg-white text-white dark:text-zinc-950 font-semibold';
      botCrmCount.textContent = `${omniLeads} ${L.leads}`;
      botFupState.textContent = L.fupBooked(L.slotShort[slotIdx]);
      botFupState.className = 'text-xs font-semibold text-[#111827] dark:text-white truncate';

      renderCalGrid();
      setOmniSheetTab('crm');
      renderCrmSheet();
      flashCard(miniGcalCard);
      flashCard(miniGsheetCard);

      omniTimer = setTimeout(() => {
        appendOmniMsg('bot', L.calConfirm(slotLabel));
      }, 260);
    }

    document.querySelectorAll('.cal-slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => bookCalendarSlot(Number(btn.dataset.slotIdx), false));
    });
    sheetTabFaq.addEventListener('click', () => setOmniSheetTab('faq'));
    sheetTabCrm.addEventListener('click', () => setOmniSheetTab('crm'));

    document.querySelectorAll('.chan-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        omniChannel = btn.dataset.channel;
        document.querySelectorAll('.chan-btn').forEach((b) => {
          const active = b === btn;
          b.className = active
            ? 'chan-btn px-2.5 py-1 rounded font-semibold bg-[#111827] text-white dark:bg-white dark:text-zinc-950'
            : 'chan-btn px-2.5 py-1 rounded font-medium text-slate-600 dark:text-zinc-400';
        });
        renderOmniState();
      });
    });

    document.querySelectorAll('.sector-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        omniSector = btn.dataset.sector;
        document.querySelectorAll('.sector-btn').forEach((b) => {
          const active = b === btn;
          b.className = active
            ? 'sector-btn px-2.5 py-1 rounded font-semibold bg-[#1D4ED8] text-white dark:bg-blue-500 dark:text-white'
            : 'sector-btn px-2.5 py-1 rounded font-medium text-slate-600 dark:text-zinc-400';
        });
        renderOmniState();
      });
    });

    const resetBtn = document.getElementById('omni-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', renderOmniState);

    langSyncHooks.push(() => {
      syncBridgeLang();
      renderOmniState();
    });

    selectPack('omni');
  }

  // =========================================================================
  // SYSTEM 02: Mobile Catalogue Mini-App (Tailles 1–5 = 5 pcs/série, 2 séries = 10 pcs)
  // =========================================================================
  function initSystem02() {
    const phonePhoto = document.getElementById('phone-photo');
    if (!phonePhoto) return;

    const phoneProductName = document.getElementById('phone-product-name');
    const phoneColorBadge = document.getElementById('phone-color-badge');
    const swatchReadout = document.getElementById('swatch-readout');
    const qtyValEl = document.getElementById('s2-qty-val');
    const previewEl = document.getElementById('s2-wa-preview');

    const S2_COLORS = {
      sauge: { img: 'images/robe.jpg', fr: 'Sauge', tr: 'Çağla', en: 'Sage' },
      bordeaux: { img: 'images/robe_bordeaux.jpg', fr: 'Bordeaux', tr: 'Bordo', en: 'Burgundy' },
      noir: { img: 'images/robe_noir.jpg', fr: 'Noir', tr: 'Siyah', en: 'Black' }
    };
    const S2_META = {
      fr: { name: 'Robe Plissée Ceinture', sizes: 'Tailles 1–5', pcs: 'pcs' },
      tr: { name: 'Kemerli Pileli Elbise', sizes: 'Beden 1–5', pcs: 'adet' },
      en: { name: 'Belted Pleated Dress', sizes: 'Sizes 1–5', pcs: 'pcs' }
    };

    Object.values(S2_COLORS).forEach((c) => { const im = new Image(); im.src = c.img; });

    let s2ColorKey = 'sauge';
    let s2Qty = 2;
    let s2WaLang = currentLang;

    function updateS2OrderPreview() {
      const pcsPerSeries = 5;
      const totalPcs = s2Qty * pcsPerSeries;
      const total = totalPcs * 19;
      const colorLabel = S2_COLORS[s2ColorKey][s2WaLang] || S2_COLORS[s2ColorKey].fr;
      const meta = S2_META[s2WaLang] || S2_META.fr;
      if (phoneProductName) phoneProductName.textContent = meta.name;
      if (phoneColorBadge) phoneColorBadge.textContent = `${colorLabel} · ${meta.sizes}`;
      if (swatchReadout) swatchReadout.textContent = `MM-201 · ${colorLabel}`;
      if (qtyValEl) qtyValEl.textContent = String(s2Qty);
      const templates = {
        fr: `Bonjour, je souhaite commander :\n• ${s2Qty} ${s2Qty > 1 ? 'séries' : 'série'} × MM-201 ${meta.name} (${colorLabel}, tailles 1–5)\nTotal estimé : ${total} € (${totalPcs} ${meta.pcs})`,
        tr: `Merhaba, sipariş vermek istiyorum:\n• ${s2Qty} seri × MM-201 ${meta.name} (${colorLabel}, beden 1–5)\nTahmini toplam: ${total} € (${totalPcs} ${meta.pcs})`,
        en: `Hello, I would like to order:\n• ${s2Qty} ${s2Qty > 1 ? 'sets' : 'set'} × MM-201 ${meta.name} (${colorLabel}, sizes 1–5)\nEstimated total: €${total} (${totalPcs} ${meta.pcs})`
      };
      if (previewEl) previewEl.textContent = templates[s2WaLang] || templates.fr;
    }

    function setS2LangButtons() {
      document.querySelectorAll('.s2-lang-btn').forEach((b) => {
        const active = b.dataset.waLang === s2WaLang;
        b.className = active
          ? 's2-lang-btn px-2 py-1 rounded font-semibold bg-[#1D4ED8] text-white dark:bg-blue-500 dark:text-white'
          : 's2-lang-btn px-2 py-1 rounded font-medium text-slate-600 dark:text-zinc-400';
      });
    }

    document.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        s2ColorKey = btn.getAttribute('data-color-key') || 'sauge';
        const nextImg = btn.getAttribute('data-img') || S2_COLORS[s2ColorKey].img;
        if (phonePhoto.getAttribute('src') !== nextImg) {
          phonePhoto.style.opacity = '0.35';
          phonePhoto.onload = () => { phonePhoto.style.opacity = '1'; };
          phonePhoto.src = nextImg;
        }
        document.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('ring-2', 'ring-white'));
        btn.classList.add('ring-2', 'ring-white');
        updateS2OrderPreview();
      });
    });

    const minusBtn = document.getElementById('s2-qty-minus');
    const plusBtn = document.getElementById('s2-qty-plus');
    if (minusBtn) minusBtn.addEventListener('click', () => { if (s2Qty > 1) { s2Qty -= 1; updateS2OrderPreview(); } });
    if (plusBtn) plusBtn.addEventListener('click', () => { if (s2Qty < 20) { s2Qty += 1; updateS2OrderPreview(); } });

    document.querySelectorAll('.s2-lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        s2WaLang = btn.dataset.waLang;
        setS2LangButtons();
        updateS2OrderPreview();
      });
    });

    document.querySelectorAll('.s2-view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.dataset.s2View;
        const isApp = view === 'app';
        document.getElementById('s2-phone-app').classList.toggle('hidden', !isApp);
        document.getElementById('s2-phone-pdf').classList.toggle('hidden', isApp);
        document.querySelectorAll('.s2-view-btn[data-s2-view]').forEach((b) => {
          if (b.parentElement && b.parentElement.classList.contains('inline-flex')) {
            const active = b.dataset.s2View === view;
            b.className = active
              ? 's2-view-btn px-3 py-1 rounded-md font-semibold bg-[#111827] text-white dark:bg-white dark:text-zinc-950'
              : 's2-view-btn px-3 py-1 rounded-md font-medium text-slate-600 dark:text-zinc-400';
          }
        });
      });
    });

    langSyncHooks.push((lang) => {
      s2WaLang = lang;
      setS2LangButtons();
      updateS2OrderPreview();
    });
  }

  // =========================================================================
  // SYSTEM 03: Back-Office PDF -> Google Sheets Sandbox
  // =========================================================================
  function initSystem03() {
    const rowsList = document.getElementById('s3-rows-list');
    if (!rowsList) return;

    const S3_BASE = { docs: 8, rev: 6000, exp: 4284, alerts: 2 };
    let s3State = { ...S3_BASE, added: new Set() };

    const S3_I18N = {
      fr: {
        extracting: 'Analyse du document en cours (montants, TVA, échéance)…',
        dupMsg: 'Doublon détecté : FAC-2026-099 est déjà enregistrée, aucune ligne ajoutée.',
        blurBanner: 'Scan flou ou TVA multiple détecté : classé en file « À vérifier », vos totaux restent intacts.',
        blurBadge: 'À vérifier',
        blurNote: 'Totaux non modifiés',
        blurVendor: 'Fournisseur Multi-TVA (3 p.)',
        extracted: (ref) => `Extrait en 1.9 s et ajouté dans Google Sheets (${ref}).`,
        paid: 'Payée',
        due7: '< 7j',
        ttc: 'TTC'
      },
      tr: {
        extracting: 'Belge okunuyor (tutar, KDV, vade)…',
        dupMsg: 'Çift fatura tespit edildi: FAC-2026-099 zaten kayıtlı, yeni satır eklenmedi.',
        blurBanner: 'Bulanık tarama veya çoklu KDV tespit edildi: « Kontrol Edilecek » sekmesine alındı, toplamlar değişmedi.',
        blurBadge: 'Kontrol',
        blurNote: 'Toplamlar değişmedi',
        blurVendor: 'Çoklu KDV Fatura (3 syf.)',
        extracted: (ref) => `1.9 sn içinde okundu ve Google Sheets’e eklendi (${ref}).`,
        paid: 'Ödendi',
        due7: '< 7g',
        ttc: 'KDV dahil'
      },
      en: {
        extracting: 'Reading document fields (amount, VAT, due date)…',
        dupMsg: 'Duplicate detected: FAC-2026-099 is already logged, so no extra row was added.',
        blurBanner: 'Blurry scan or multi-VAT detected: routed to the “To Review” queue with totals untouched.',
        blurBadge: 'To Review',
        blurNote: 'Totals untouched',
        blurVendor: 'Multi-VAT Invoice (3 pp.)',
        extracted: (ref) => `Extracted in 1.9s and logged into Google Sheets (${ref}).`,
        paid: 'Paid',
        due7: '< 7d',
        ttc: 'incl. VAT'
      }
    };

    const S3_PDFS = {
      merter: { ref: 'FAC-2026-099', vendor: 'Atelier Merter Moda SARL', type: 'rev', amount: 2400, badgeKey: 'due7', alertInc: 1 },
      dhl: { ref: 'DHL-2026-412', vendor: 'DHL Express Europe', type: 'exp', amount: 380, badgeKey: 'paid', alertInc: 0 },
      blur: { ref: 'SCAN-2026-014', vendor: 'Fournisseur Multi-TVA (3 p.)', type: 'review', amount: 0, badgeKey: 'blurBadge', alertInc: 1 }
    };

    function renderS3Kpis() {
      const dict = I18N[currentLang] || I18N.fr;
      const net = s3State.rev - s3State.exp;
      const total = s3State.rev + s3State.exp;
      const revPct = Math.round((s3State.rev / total) * 100);
      const expPct = 100 - revPct;
      document.getElementById('kpi-docs-val').textContent = String(s3State.docs);
      document.getElementById('kpi-rev-val').textContent = s3State.rev.toLocaleString('fr-FR') + ' €';
      document.getElementById('kpi-net-val').textContent = net.toLocaleString('fr-FR') + ' €';
      document.getElementById('kpi-alerts-val').textContent = String(s3State.alerts);
      document.getElementById('s3-bar-rev').style.width = revPct + '%';
      document.getElementById('s3-bar-exp').style.width = expPct + '%';
      document.getElementById('s3-ratio-badge').textContent = revPct + ' % ' + dict.s3_ratio_lbl;
    }

    function resetS3() {
      const dict = I18N[currentLang] || I18N.fr;
      s3State = { ...S3_BASE, added: new Set() };
      renderS3Kpis();
      rowsList.innerHTML = '';
      const banner = document.getElementById('s3-status-banner');
      banner.className = 'rounded-xl border border-dashed border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-transparent px-4 py-3 text-xs text-slate-600 dark:text-zinc-400 text-center';
      banner.textContent = dict.s3_wait_banner;
    }

    document.querySelectorAll('.pdf-drop-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.pdfId;
        const t = S3_I18N[currentLang] || S3_I18N.fr;
        const banner = document.getElementById('s3-status-banner');

        banner.className = 'rounded-xl border border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-carbon px-4 py-3 text-xs text-slate-700 dark:text-zinc-300 text-center';
        banner.textContent = t.extracting;

        setTimeout(() => {
          if (id === 'dup' || (id !== 'blur' && s3State.added.has(id))) {
            banner.className = 'rounded-xl border border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/[0.06] px-4 py-3 text-xs font-medium text-[#111827] dark:text-zinc-100 text-center fade-up';
            banner.textContent = t.dupMsg;
            return;
          }

          if (id === 'blur') {
            banner.className = 'rounded-xl border border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/[0.06] px-4 py-3 text-xs font-medium text-[#111827] dark:text-zinc-100 text-center fade-up';
            banner.textContent = t.blurBanner;
            if (!s3State.added.has('blur')) {
              s3State.added.add('blur');
              s3State.alerts += 1;
              renderS3Kpis();
              const item = S3_PDFS.blur;
              const row = document.createElement('div');
              row.className = 'rounded-xl bg-[#F9F9F7] dark:bg-white/[0.04] border border-[#E5E7EB] dark:border-white/12 px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2 fade-up';
              row.innerHTML = `
                <div class="flex items-center gap-2">
                  <span class="tabular-nums font-semibold text-[#111827] dark:text-white">${item.ref}</span>
                  <span class="text-slate-600 dark:text-zinc-300">${t.blurVendor}</span>
                </div>
                <div class="tabular-nums text-xs flex items-center gap-2">
                  <span class="text-slate-600 dark:text-zinc-400">${t.blurNote}</span>
                  <span class="px-2 py-0.5 rounded bg-[#111827] text-white dark:bg-white dark:text-zinc-950 font-semibold">${t.blurBadge}</span>
                </div>`;
              rowsList.prepend(row);
            }
            return;
          }

          const item = S3_PDFS[id];
          s3State.added.add(id);
          s3State.docs += 1;
          if (item.type === 'rev') s3State.rev += item.amount;
          else s3State.exp += item.amount;
          s3State.alerts += item.alertInc;
          renderS3Kpis();

          banner.className = 'rounded-xl border border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-carbon px-4 py-3 text-xs font-medium text-[#111827] dark:text-zinc-100 text-center fade-up';
          banner.textContent = t.extracted(item.ref);

          const row = document.createElement('div');
          const isRev = item.type === 'rev';
          row.className = 'rounded-xl bg-white dark:bg-carbon border border-[#E5E7EB] dark:border-white/10 px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2 fade-up';
          row.innerHTML = `
            <div class="flex items-center gap-2">
              <span class="tabular-nums font-semibold text-[#111827] dark:text-white">${isRev ? '+' : '−'} ${item.ref}</span>
              <span class="text-slate-600 dark:text-zinc-300">${item.vendor}</span>
            </div>
            <div class="tabular-nums text-xs flex items-center gap-2">
              <span class="font-semibold text-[#111827] dark:text-white">${isRev ? '+' : '−'}${item.amount.toLocaleString('fr-FR')} € ${t.ttc}</span>
              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-zinc-200 font-medium">${t[item.badgeKey]}</span>
            </div>`;
          rowsList.prepend(row);
        }, 300);
      });
    });

    const resetBtn = document.getElementById('s3-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetS3);

    langSyncHooks.push(() => {
      const dict = I18N[currentLang] || I18N.fr;
      if (s3State.added.size === 0) {
        const banner = document.getElementById('s3-status-banner');
        if (banner) banner.textContent = dict.s3_wait_banner;
      }
      renderS3Kpis();
    });
  }

  function initCardPreviewVideos() {
    const videos = Array.from(document.querySelectorAll('.card-preview-video'));
    if (!videos.length) return;

    const tryPlay = (video) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };

    videos.forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      if (video.readyState >= 2) {
        tryPlay(video);
      } else {
        video.addEventListener('loadeddata', () => tryPlay(video), { once: true });
        video.addEventListener('canplay', () => tryPlay(video), { once: true });
      }
    });

    const playAllVisible = () => {
      videos.forEach((video) => {
        if (video.paused) tryPlay(video);
      });
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              tryPlay(entry.target);
            } else if (!entry.target.paused) {
              entry.target.pause();
            }
          });
        },
        { threshold: 0.1 }
      );
      videos.forEach((video) => observer.observe(video));
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) playAllVisible();
    });
    window.addEventListener('pageshow', playAllVisible);

    const unlockOnGesture = () => {
      playAllVisible();
      window.removeEventListener('touchstart', unlockOnGesture);
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('scroll', unlockOnGesture);
    };
    window.addEventListener('touchstart', unlockOnGesture, { passive: true, once: true });
    window.addEventListener('pointerdown', unlockOnGesture, { passive: true, once: true });
    window.addEventListener('scroll', unlockOnGesture, { passive: true, once: true });
  }

  function init() {
    initTheme();
    initModals();
    initCardPreviewVideos();
    initSystem01();
    initSystem02();
    initSystem03();

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
    });

    applyLang(currentLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

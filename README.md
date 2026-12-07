# COURCHEVEL 5V — site web premium

Prototype web responsive en français, avec répertoire filtrable et parcours d'abonnement Stripe Checkout.

## Lancer le site en local

1. Installer Node.js (version LTS).
2. Dans ce dossier : `npm install`
3. Copier `.env.example` vers `.env`.
4. Lancer : `npm start`
5. Ouvrir `http://localhost:3000`.

Sans clés Stripe, le site s'affiche mais le paiement reste volontairement désactivé.

## Activer les paiements

1. Créer un compte Stripe et utiliser d'abord le mode test.
2. Dans Stripe, créer deux tarifs récurrents : mensuel et saisonnier (pour le Pass Saison, choisir une durée/échéance adaptée à votre offre).
3. Copier les identifiants `price_...` dans `STRIPE_MONTHLY_PRICE_ID` et `STRIPE_SEASON_PRICE_ID`.
4. Ajouter la clé secrète de test dans `STRIPE_SECRET_KEY`.
5. Définir `BASE_URL` avec l'URL de votre site.
6. Configurer le webhook Stripe vers `https://votre-domaine/webhook` et renseigner `STRIPE_WEBHOOK_SECRET`.
7. Tester les paiements, annulations, remboursements et renouvellements avant toute mise en production.

## Important : ce qui reste nécessaire avant commercialisation

- Ajouter une base de données (par ex. PostgreSQL) et une authentification sécurisée.
- Traiter les événements Stripe webhook pour créer, renouveler et suspendre les droits d'accès membre.
- Protéger les pages et API réservées aux abonnés côté serveur. Masquer un élément dans le navigateur ne constitue pas un contrôle d'accès.
- Ajouter les pages CGV, mentions légales, politique de confidentialité, politique cookies et coordonnées de l'éditeur.
- Configurer le support client, factures, remboursements et résiliation.
- Vérifier les informations, droits sur les photos, horaires, tarifs et autorisations de chaque établissement.
- Remplacer l'adresse e-mail de démonstration `contact@courchevel5v.fr` par une adresse que vous contrôlez.
- Connecter un nom de domaine et un hébergement HTTPS.

## Tarifs affichés

Les montants 4,99 €/mois et 29,90 €/saison sont des propositions éditoriales modifiables. Ils ne constituent pas des tarifs publiés ou validés.

## Contenu

Le répertoire inclus est une sélection de démonstration non exhaustive. Les établissements doivent confirmer leurs coordonnées, horaires, prix et disponibilités avant publication.

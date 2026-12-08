Règles de Nadia (PO) : quantité de 1 au stock (tajine de Safi : 250 MAD, stock 12) ; livraison selon la ville (Rabat 35 MAD), offerte dès 1 000 MAD après remise ; RAMADAN20 retire 20 %.

| ID | Objectif / Description | Données | Résultat attendu |
| --- | --- | --- | --- |
| TC01 | Quantité minimale valide dans le panier | Tajine de Safi (250 MAD, stock 12), quantité = 1 | Quantité acceptée / valide (`true`) |
| TC02 | Limite haute valide égale au stock disponible | Tajine de Safi (250 MAD, stock 12), quantité = 12 | Quantité acceptée / valide (`true`) |
| TC03 | Quantité nulle ou inférieure au minimum | Tajine de Safi (250 MAD, stock 12), quantité = 0 | Quantité refusée / invalide (`false`) |
| TC04 | Quantité supérieure au stock disponible | Tajine de Safi (250 MAD, stock 12), quantité = 13 | Quantité refusée / invalide (`false`) |
| TC05 | Calcul du total avec livraison à Rabat | 2 tajines de Safi (2 x 250 = 500 MAD), livraison Rabat (35 MAD) | Total = 535 MAD (500 + 35) |
| TC06 | Livraison offerte dès 1 000 MAD après remise | Montant après remise >= 1 000 MAD, ville = Rabat | Frais de livraison = 0 MAD |
| TC07 | Code promo RAMADAN20 saisi deux fois | 2 tajines de Safi (500 MAD), Rabat (35 MAD), `RAMADAN20` x2 | Remise de 20 % (-100 MAD) appliquée 1 seule fois + 35 MAD = 435 MAD |

/* Chapitres ajoutés après coup. apres(matière, chapitre, texte) les place juste après un chapitre existant. */
{
const apres=(mat,ch,txt)=>{const m=COURS.find(m=>m.id==mat),l=m.t.split(/\n(?=# )/),i=l.findIndex(x=>x.trim().startsWith('# '+ch+' '));l.splice(i<0?l.length:i+1,0,txt.trim()+'\n');m.t=l.join('\n')};

apres('ch','ch1',String.raw`
# ch7 :: Configuration électronique :: 35
> Remplir, lire et utiliser la configuration d'un atome ou d'un ion.
## Lire une configuration
D: Configuration électronique :: Répartition des électrons d'un atome dans les sous-couches, écrite $n\ell^x$ : $x$ électrons dans la sous-couche $n\ell$.
S: cases :: Change Z : les cases se remplissent selon Klechkowski et Hund
F: Ordre de remplissage :: 1s\;2s\;2p\;3s\;3p\;4s\;3d\;4p\;5s\;4d\;5p\;6s\;4f\;5d\;6p
D: Capacité d'une sous-couche :: $2(2\ell+1)$ électrons : 2 en s, 6 en p, 10 en d, 14 en f. Une couche $n$ en contient au plus $2n^2$.
D: Notation abrégée :: On remplace le cœur par le gaz noble précédent entre crochets. Exemple : $\mathrm{Na}$ s'écrit $[\mathrm{Ne}]\,3s^1$.
## Cases quantiques
D: Case quantique :: Une case représente une orbitale. On y place au plus deux électrons, de spins opposés (Pauli).
D: Électron célibataire :: Électron seul dans son orbitale. Deux électrons dans la même case forment un doublet.
D: Atome paramagnétique :: Atome qui possède au moins un électron célibataire : il est attiré par un champ magnétique. Sans électron célibataire, il est diamagnétique.
E: Azote et oxygène :: $\mathrm N$ ($Z=7$) : $1s^2\,2s^2\,2p^3$, trois électrons célibataires. $\mathrm O$ ($Z=8$) : $1s^2\,2s^2\,2p^4$, un doublet et deux célibataires dans $2p$.
## Les exceptions
- Une sous-couche $d$ **à moitié pleine** ($d^5$) ou **pleine** ($d^{10}$) apporte de la stabilité.
- **Chrome** ($Z=24$) : $[\mathrm{Ar}]\,3d^5\,4s^1$ et non $3d^4\,4s^2$.
- **Cuivre** ($Z=29$) : $[\mathrm{Ar}]\,3d^{10}\,4s^1$ et non $3d^9\,4s^2$.
## Les ions
D: Configuration d'un cation :: On retire d'abord les électrons de $n$ le plus grand, donc $4s$ avant $3d$, même si $4s$ s'est rempli en premier.
D: Configuration d'un anion :: On ajoute les électrons dans la sous-couche en cours de remplissage.
D: Espèces isoélectroniques :: Espèces qui ont le même nombre d'électrons, donc la même configuration : $\mathrm{O^{2-}}$, $\mathrm{F^-}$, $\mathrm{Ne}$, $\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$.
W: Même configuration ne veut pas dire même taille :: À nombre d'électrons égal, plus $Z$ est grand, plus l'espèce est petite : $\mathrm{Mg^{2+}}<\mathrm{Na^+}<\mathrm{F^-}<\mathrm{O^{2-}}$.
## De la configuration au tableau périodique
- **Période** = plus grand $n$ occupé.
- **Bloc** = dernière sous-couche remplie : s (colonnes 1 et 2), p (13 à 18), d (3 à 12).
- **Colonne** : électrons de valence en bloc s, électrons de valence + 10 en bloc p, $ns+(n-1)d$ en bloc d.
## Charge effective de Slater
F: Charge effective :: Z^*=Z-\sigma
- Électrons du même groupe $(ns,np)$ : écran 0,35 chacun (0,30 pour $1s$).
- Couche $n-1$ : 0,85 chacun. Couches plus internes : 1 chacun.
E: Électron 3s du sodium :: $\sigma=8\times0{,}85+2\times1=8{,}8$, donc $Z^*=11-8{,}8=2{,}2$ : l'électron est peu retenu, le sodium le perd facilement.
C: Quelle règle interdit $1s^3$ ? :: Le principe de Pauli : une orbitale contient au plus 2 électrons.
C: Quels sont les électrons retirés en premier quand on forme $\mathrm{Fe^{2+}}$ ? :: Les deux électrons $4s$. Il reste $[\mathrm{Ar}]\,3d^6$.
C: Comment lire la période à partir de la configuration ? :: C'est le plus grand nombre quantique $n$ occupé.
C: Configuration du chrome et du cuivre ? :: Cr : $[\mathrm{Ar}]\,3d^5\,4s^1$. Cu : $[\mathrm{Ar}]\,3d^{10}\,4s^1$.
C: Différence entre état fondamental et état excité ? :: Le fondamental a l'énergie la plus basse et suit les trois règles. Dans un état excité, un électron occupe une orbitale plus haute.
Q: La configuration du phosphore ($Z=15$) est… :: $[\mathrm{Ne}]\,3s^2\,3p^3$ || $[\mathrm{Ne}]\,3s^2\,3p^5$ || $[\mathrm{Ar}]\,3s^2\,3p^3$ || $[\mathrm{Ne}]\,3p^5$ :: $15-10=5$ électrons après le néon.
Q: Combien d'électrons célibataires a le manganèse ($[\mathrm{Ar}]\,3d^5\,4s^2$) ? :: 5 || 7 || 2 || 1 :: Un dans chacune des 5 orbitales $3d$ ; $4s$ est pleine.
Q: La configuration de $\mathrm{Fe^{3+}}$ ($Z=26$) est… :: $[\mathrm{Ar}]\,3d^5$ || $[\mathrm{Ar}]\,3d^3\,4s^2$ || $[\mathrm{Ar}]\,3d^6$ || $[\mathrm{Ar}]\,3d^4\,4s^1$ :: On retire $4s^2$, puis un électron $3d$.
Q: Laquelle correspond à un état excité ? :: $1s^2\,2s^1\,2p^1$ || $1s^2\,2s^2$ || $1s^2\,2s^2\,2p^1$ || $1s^2\,2s^1$ :: C'est le béryllium dont un électron $2s$ est passé en $2p$.
Q: Combien d'électrons au maximum dans la couche $n=3$ ? :: 18 || 8 || 9 || 32 :: $2n^2=18$.
Q: Un élément se termine par $4s^2\,3d^{10}\,4p^5$. Il est dans… :: la période 4, colonne 17 || la période 3, colonne 15 || la période 4, colonne 7 || la période 5, colonne 17 :: $n_{max}=4$, et 7 électrons de valence + 10. C'est le brome.
Q: Le plus petit de ces ions isoélectroniques est… :: $\mathrm{Mg^{2+}}$ || $\mathrm{Na^+}$ || $\mathrm{F^-}$ || $\mathrm{O^{2-}}$ :: C'est lui qui a le plus de protons.
Q: Un atome diamagnétique est… :: $\mathrm{Zn}$ ($3d^{10}\,4s^2$) || $\mathrm{Fe}$ ($3d^6\,4s^2$) || $\mathrm{N}$ ($2p^3$) || $\mathrm{Cl}$ ($3p^5$) :: Tous ses électrons sont appariés.
X: 1 :: Donner la configuration du calcium ($Z=20$), du vanadium ($Z=23$) et du sélénium ($Z=34$). Préciser le bloc de chacun. :: Remplis $4s$ avant $3d$. :: Ca : $[\mathrm{Ar}]\,4s^2$, bloc s. ;; V : $[\mathrm{Ar}]\,3d^3\,4s^2$, bloc d. ;; Se : $[\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^4$, bloc p.
X: 1 :: Représenter les cases quantiques du carbone ($Z=6$) dans son état fondamental. Combien d'électrons célibataires ? :: Applique la règle de Hund en $2p$. :: $1s^2\,2s^2\,2p^2$. ;; $1s$ : un doublet. $2s$ : un doublet. $2p$ : une flèche dans deux cases différentes, la troisième est vide. ;; Deux électrons célibataires. Pour former 4 liaisons, le carbone passe par l'état $2s^1\,2p^3$.
X: 1 :: Donner la configuration de $\mathrm{Cu^{+}}$, $\mathrm{Cu^{2+}}$ et $\mathrm{Zn^{2+}}$ (Cu : 29, Zn : 30). Lesquels sont paramagnétiques ? :: Retire $4s$ d'abord. :: $\mathrm{Cu^+}$ : $[\mathrm{Ar}]\,3d^{10}$. ;; $\mathrm{Cu^{2+}}$ : $[\mathrm{Ar}]\,3d^9$, un électron célibataire. ;; $\mathrm{Zn^{2+}}$ : $[\mathrm{Ar}]\,3d^{10}$. ;; Seul $\mathrm{Cu^{2+}}$ est paramagnétique.
X: 2 :: Un élément $X$ a pour ion stable $X^{2-}$, isoélectronique du krypton ($Z=36$). Identifier $X$, sa configuration, sa période et sa colonne. :: $X^{2-}$ a 36 électrons. :: $X$ a $36-2=34$ électrons : c'est le sélénium. ;; $[\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^4$. ;; $n_{max}=4$ : période 4. ;; 6 électrons de valence en bloc p : colonne 16.
X: 2 :: Ces configurations respectent-elles les règles ? a) $1s^2\,2s^2\,2p^7$ b) $1s^2\,2s^2\,2p^6\,3p^1$ c) $1s^2\,2s^3$ d) $[\mathrm{Ar}]\,3d^5\,4s^1$ :: Pauli, puis énergie. :: a) Impossible : $2p$ contient au plus 6 électrons. ;; b) Possible, mais excité : l'électron devrait être en $3s$. ;; c) Impossible : $2s$ contient au plus 2 électrons. ;; d) Correct : c'est l'état fondamental du chrome.
X: 2 :: Calculer la charge effective vue par un électron de valence du carbone ($Z=6$) et du fluor ($Z=9$). Conclure sur leur rayon. :: Slater : 0,35 pour le groupe, 0,85 pour la couche $n-1$. :: Carbone : $\sigma=3\times0{,}35+2\times0{,}85=2{,}75$, $Z^*=3{,}25$. ;; Fluor : $\sigma=6\times0{,}35+2\times0{,}85=3{,}80$, $Z^*=5{,}20$. ;; Même couche, mais le fluor attire bien plus ses électrons : il est plus petit et plus électronégatif.
`);

apres('ch','ch4',String.raw`
# ch9 :: Molécules organiques : fonctions et nomenclature :: 30
> Reconnaître une molécule, la nommer et compter ses isomères.
## Écrire une molécule
D: Formule topologique :: Chaîne en zigzag où chaque sommet est un carbone. Les C et les H portés par C ne sont pas écrits ; les autres atomes et leurs H le sont.
F: Degré d'insaturation :: DI=\frac{2n_C+2+n_N-n_H-n_X}{2}
D: Sens du degré d'insaturation :: Nombre total de cycles et de liaisons $\pi$. Une double liaison ou un cycle compte 1, une triple liaison compte 2. L'oxygène ne change rien.
## Les fonctions à connaître
- **Alcool** $\mathrm{R{-}OH}$ (-ol), **éther** $\mathrm{R{-}O{-}R'}$, **amine** $\mathrm{R{-}NH_2}$ (-amine).
- **Aldéhyde** $\mathrm{R{-}CHO}$ (-al), **cétone** $\mathrm{R{-}CO{-}R'}$ (-one).
- **Acide carboxylique** $\mathrm{R{-}COOH}$ (acide …oïque), **ester** $\mathrm{R{-}COO{-}R'}$ (…oate de …yle), **amide** $\mathrm{R{-}CO{-}NH_2}$ (-amide).
D: Classe d'un alcool :: Primaire, secondaire ou tertiaire selon que le carbone portant OH est lié à 1, 2 ou 3 carbones.
## Nommer en 4 étapes
- Repérer la **fonction prioritaire** : acide > ester > amide > aldéhyde > cétone > alcool > amine.
- Prendre la **chaîne la plus longue** qui la contient : méth, éth, prop, but, pent, hex, hept, oct…
- **Numéroter** pour donner le plus petit numéro à la fonction prioritaire, puis aux insaturations, puis aux ramifications.
- Écrire les **substituants par ordre alphabétique**, sans compter di, tri, tétra.
E: Un nom complet :: $\mathrm{CH_3{-}CH(CH_3){-}CH(OH){-}CH_3}$ : chaîne de 4 C, OH en 2, méthyle en 3, soit **3-méthylbutan-2-ol**.
## Isomérie de constitution
D: Isomères de constitution :: Même formule brute, mais enchaînement différent des atomes : isomérie de chaîne, de position ou de fonction.
W: L'aldéhyde est toujours en bout de chaîne :: Son carbone porte le numéro 1. On écrit butanal, sans numéro. Une cétone n'est jamais en bout de chaîne.
C: Différence entre aldéhyde et cétone ? :: Le carbone du groupe C=O porte au moins un H dans l'aldéhyde, et deux carbones dans la cétone.
C: Degré d'insaturation du benzène $\mathrm{C_6H_6}$ ? :: $\frac{14-6}2=4$ : un cycle et trois doubles liaisons.
C: Suffixe d'un ester formé à partir d'acide éthanoïque et de méthanol ? :: Éthanoate de méthyle.
Q: $\mathrm{CH_3{-}CO{-}CH_2{-}CH_3}$ est… :: la butanone || le butanal || l'acide butanoïque || le butan-2-ol :: Un C=O entre deux carbones : cétone.
Q: Le degré d'insaturation de $\mathrm{C_4H_8O}$ vaut… :: 1 || 0 || 2 || 4 :: $\frac{8+2-8}2=1$.
Q: Le 2-méthylpropan-2-ol est un alcool… :: tertiaire || secondaire || primaire || aromatique :: Le carbone portant OH est lié à 3 carbones.
Q: Dans $\mathrm{HO{-}CH_2{-}CH_2{-}COOH}$, la fonction prioritaire est… :: l'acide carboxylique || l'alcool || l'éther || la cétone :: L'alcool devient le préfixe hydroxy : acide 3-hydroxypropanoïque.
Q: Le propan-1-ol et le propan-2-ol sont des isomères de… :: position || fonction || chaîne || conformation :: Même chaîne, même fonction, place différente.
X: 1 :: Nommer : a) $\mathrm{CH_3{-}CH_2{-}CH(CH_3){-}CH_3}$ b) $\mathrm{CH_3{-}CH_2{-}CHO}$ c) $\mathrm{CH_3{-}CH_2{-}COO{-}CH_2{-}CH_3}$ :: Chaîne la plus longue, puis fonction. :: a) 2-méthylbutane. ;; b) Propanal. ;; c) Propanoate d'éthyle.
X: 1 :: Calculer le degré d'insaturation de l'aspirine $\mathrm{C_9H_8O_4}$ et vérifier avec sa structure (un cycle benzénique, un acide, un ester). :: Formule du DI. :: $DI=\frac{2\times9+2-8}2=6$. ;; Cycle benzénique : 4. ;; Deux C=O (acide et ester) : 2. ;; Total 6, c'est cohérent.
X: 2 :: Trouver tous les isomères de constitution de formule $\mathrm{C_4H_{10}O}$. :: DI = 0 : alcools ou éthers, sans cycle. :: Alcools : butan-1-ol, butan-2-ol, 2-méthylpropan-1-ol, 2-méthylpropan-2-ol. ;; Éthers : éthoxyéthane, 1-méthoxypropane, 2-méthoxypropane. ;; Il y en a 7.
X: 2 :: Dessiner puis nommer la molécule $\mathrm{(CH_3)_2C{=}CH{-}CO{-}CH_3}$. Donner son degré d'insaturation. :: La cétone est prioritaire. :: Chaîne contenant C=O et C=C : 5 carbones. ;; On numérote depuis la cétone : C=O en 2, C=C en 3, méthyle en 4. ;; 4-méthylpent-3-én-2-one. ;; $\mathrm{C_6H_{10}O}$ : $DI=2$, une liaison C=C et une C=O.
# ch8 :: Stéréochimie : configurations R/S et Z/E :: 35
> Mêmes atomes, mêmes liaisons, mais une géométrie différente dans l'espace.
## Configuration ou conformation ?
D: Conformations :: Formes d'une même molécule qui se transforment l'une en l'autre par simple rotation autour de liaisons simples, sans rien casser.
D: Configuration :: Disposition des atomes dans l'espace. Pour en changer, il faut **casser** une liaison.
S: newman :: Éthane en projection de Newman : tourne la liaison C–C
D: Conformation décalée ou éclipsée :: En projection de Newman, les liaisons avant et arrière sont décalées de 60° (stable) ou alignées (instable). Écart d'environ 12 kJ/mol pour l'éthane.
D: Conformation chaise :: Forme la plus stable du cyclohexane. Les gros substituants se placent en position **équatoriale**.
## Représenter en 3D
- **Cram** : trait plein dans le plan, triangle plein vers l'avant, triangle hachuré vers l'arrière.
- **Newman** : on regarde dans l'axe d'une liaison C–C.
- **Fischer** : chaîne verticale vers l'arrière, liaisons horizontales vers l'avant.
## Chiralité
D: Molécule chirale :: Molécule non superposable à son image dans un miroir, comme une main. Un plan ou un centre de symétrie la rend **achirale**.
D: Carbone asymétrique C* :: Carbone lié à quatre groupes tous différents. On dit aussi centre stéréogène.
D: Énantiomères :: Deux molécules images l'une de l'autre dans un miroir et non superposables. Mêmes propriétés physiques, sauf le signe du pouvoir rotatoire et le comportement en milieu chiral.
D: Diastéréoisomères :: Stéréoisomères de configuration qui ne sont pas images dans un miroir. Leurs propriétés physiques sont différentes.
D: Mélange racémique :: Mélange 50/50 de deux énantiomères. Il est optiquement inactif.
D: Composé méso :: Molécule qui a des C* mais reste achirale grâce à un plan de symétrie interne.
F: Nombre maximal de stéréoisomères :: N_{max}=2^{n}\qquad n=\text{nombre de C* et de C=C stéréogènes}
## Règles de Cahn, Ingold et Prelog
- **1.** L'atome lié de plus grand numéro atomique est prioritaire : $\mathrm{Br>Cl>O>N>C>H}$.
- **2.** En cas d'égalité, on compare les atomes suivants, de proche en proche, jusqu'à la première différence.
- **3.** Une liaison multiple compte comme autant de liaisons simples : C=O vaut (O, O).
S: rs :: Le groupe 4 est à l'arrière : horaire = R, antihoraire = S
D: Configuration R ou S :: On place le groupe 4 à l'arrière et on tourne de 1 vers 2 vers 3. Sens horaire : **R** (rectus). Sens antihoraire : **S** (sinister).
D: Configuration Z ou E :: Sur chaque carbone de la double liaison, on repère le groupe prioritaire. Du même côté : **Z** (zusammen). De côtés opposés : **E** (entgegen).
E: Acide lactique :: $\mathrm{CH_3{-}CH(OH){-}COOH}$ : $\mathrm{OH>COOH>CH_3>H}$. COOH passe avant $\mathrm{CH_3}$ car son carbone porte (O, O, O) contre (H, H, H).
W: Si le groupe 4 est vers l'avant :: Lis le sens comme il se présente, puis **inverse** le résultat. Autre astuce : échanger deux groupes change R en S.
W: R/S et (+)/(−) n'ont aucun lien :: R ou S se lit sur la molécule. Le signe (+) ou (−) se mesure au polarimètre.
## Activité optique
F: Loi de Biot :: \alpha=[\alpha]_\lambda^T\;\ell\;c
D: Lévogyre et dextrogyre :: Une substance dextrogyre (+) fait tourner le plan de polarisation vers la droite, une lévogyre (−) vers la gauche.
F: Excès énantiomérique :: ee=\frac{|n_R-n_S|}{n_R+n_S}\times100
C: Quelle est la différence entre configuration et conformation ? :: Changer de conformation demande une simple rotation, changer de configuration demande de casser une liaison.
C: Condition pour qu'une C=C présente une isomérie Z/E ? :: Chacun des deux carbones porte deux groupes différents.
C: Relation entre (R,R) et (R,S) d'une même molécule à deux C* ? :: Diastéréoisomères : un seul centre change.
C: Relation entre (R,R) et (S,S) ? :: Énantiomères : tous les centres changent.
Q: Laquelle de ces molécules est chirale ? :: Le butan-2-ol || Le propan-2-ol || Le butan-1-ol || L'éthanol :: Son C2 porte OH, H, $\mathrm{CH_3}$ et $\mathrm{C_2H_5}$.
Q: Le groupe prioritaire selon CIP est… :: $\mathrm{-OH}$ || $\mathrm{-NH_2}$ || $\mathrm{-CH_3}$ || $\mathrm{-COOH}$ :: On compare d'abord l'atome lié : O ($Z=8$) passe avant N et C.
Q: Entre $\mathrm{-CH_2OH}$ et $\mathrm{-C(CH_3)_3}$, le prioritaire est… :: $\mathrm{-CH_2OH}$ || $\mathrm{-C(CH_3)_3}$ || ils sont égaux || on ne peut pas savoir :: (O, H, H) bat (C, C, C) : on compare le plus grand d'abord.
Q: Le but-2-ène présente une isomérie Z/E, le but-1-ène… :: non, car un carbone porte deux H || oui aussi || seulement à chaud || seulement avec un catalyseur :: Il faut deux groupes différents sur chaque carbone.
Q: Deux énantiomères ont des… :: pouvoirs rotatoires opposés || températures de fusion différentes || masses différentes || formules brutes différentes :: C'est la seule propriété physique usuelle qui change.
Q: L'acide tartrique a deux C* identiques. Combien de stéréoisomères ? :: 3 || 4 || 2 || 1 :: (R,R), (S,S) et la forme méso.
Q: Pour passer d'une forme chaise à l'autre, il faut… :: des rotations autour de liaisons simples || casser une liaison || un catalyseur || changer un atome :: Ce sont deux conformations.
X: 1 :: Classer selon CIP les groupes de l'alanine $\mathrm{CH_3{-}CH(NH_2){-}COOH}$. Le C2 est-il asymétrique ? :: Regarde l'atome directement lié. :: N ($Z=7$) passe avant C : $\mathrm{NH_2}$ est 1. ;; COOH a (O, O, O), $\mathrm{CH_3}$ a (H, H, H) : COOH est 2, $\mathrm{CH_3}$ est 3, H est 4. ;; Quatre groupes différents : C2 est asymétrique.
X: 1 :: Sur un C*, H est à l'arrière. Vu de face, OH est en haut, COOH en bas à droite et $\mathrm{CH_3}$ en bas à gauche. Configuration ? :: Tourne de 1 vers 2 vers 3. :: Priorités : OH (1), COOH (2), $\mathrm{CH_3}$ (3), H (4). ;; Haut, puis bas droite, puis bas gauche : sens horaire. ;; H est déjà à l'arrière : configuration **R**.
X: 1 :: Le 1-bromo-1-chloropropène a, sur C1, Br et Cl ; sur C2, $\mathrm{CH_3}$ et H. Br et $\mathrm{CH_3}$ sont du même côté. Z ou E ? :: Un groupe prioritaire par carbone. :: Sur C1 : Br passe avant Cl. ;; Sur C2 : $\mathrm{CH_3}$ passe avant H. ;; Les deux prioritaires sont du même côté : **Z**.
X: 2 :: Donner tous les stéréoisomères du butane-2,3-diol et leurs relations. :: Deux C* identiques : cherche une forme méso. :: C2 et C3 portent chacun OH, H, $\mathrm{CH_3}$ et le reste : deux C*. ;; Combinaisons : (R,R), (S,S), (R,S) et (S,R). ;; (R,S) et (S,R) sont la même molécule, avec un plan de symétrie : forme méso, achirale. ;; Il y a 3 stéréoisomères. (R,R) et (S,S) sont énantiomères ; la forme méso est diastéréoisomère des deux autres.
X: 2 :: Une solution de saccharose ($[\alpha]=+66{,}5$ °·mL·g⁻¹·dm⁻¹) dans un tube de 2,0 dm dévie de $+13{,}3$°. Concentration ? :: Loi de Biot. :: $c=\frac{\alpha}{[\alpha]\,\ell}=\frac{13{,}3}{66{,}5\times2{,}0}$. ;; $c=0{,}10$ g/mL. ;; Soit 100 g/L.
X: 2 :: Un mélange contient 80 % de (R) et 20 % de (S). L'énantiomère (R) pur a $[\alpha]=+20$° (mêmes unités). Excès énantiomérique et pouvoir rotatoire du mélange ? :: Les deux effets s'opposent. :: $ee=80-20=60$ %. ;; $[\alpha]_{mel}=0{,}80\times20-0{,}20\times20$. ;; $[\alpha]_{mel}=+12$°, soit 60 % de $+20$°.
# ch10 :: Effets électroniques et réactivité :: 30
> Voir où sont les électrons, c'est prévoir où la réaction se fait.
## Effet inductif
D: Effet inductif :: Déplacement des électrons le long des liaisons $\sigma$, dû à l'électronégativité. Il s'affaiblit vite et devient négligeable après 3 ou 4 liaisons.
- **Attracteurs (−I)** : F, Cl, Br, OH, $\mathrm{NO_2}$, COOH.
- **Donneurs (+I)** : groupes alkyles ($\mathrm{CH_3}$, $\mathrm{C_2H_5}$…), métaux.
## Mésomérie
D: Mésomérie :: Description d'une molécule par plusieurs formules de Lewis (formes limites). La molécule réelle est unique : c'est leur hybride, plus stable que chacune.
D: Effet mésomère :: Déplacement d'électrons $\pi$ ou de doublets dans un système conjugué. Donneur (+M) : OH, $\mathrm{NH_2}$, halogènes. Attracteur (−M) : C=O, $\mathrm{NO_2}$, CN.
- Motifs conjugués : $\pi$–$\sigma$–$\pi$, $n$–$\sigma$–$\pi$, $\pi$–$\sigma$–case vide.
- On déplace seulement des **électrons**, jamais des atomes.
- Les meilleures formes : octets respectés, peu de charges, charge négative sur l'atome le plus électronégatif.
D: Composé aromatique :: Cycle plan, entièrement conjugué, qui contient $4n+2$ électrons $\pi$ (règle de Hückel). Le benzène en a 6.
E: Le benzène :: Ses six liaisons C–C mesurent toutes 139 pm, entre une simple (154 pm) et une double (134 pm).
## Acteurs d'une réaction
D: Nucléophile :: Espèce riche en électrons qui donne un doublet : $\mathrm{HO^-}$, $\mathrm{NH_3}$, $\mathrm{CN^-}$, double liaison C=C.
D: Électrophile :: Espèce pauvre en électrons qui accepte un doublet : $\mathrm{H^+}$, carbocation, carbone d'un C=O ou d'un C–X.
D: Flèche courbe :: Elle part d'un **doublet** et arrive là où il va. Elle va donc toujours du nucléophile vers l'électrophile.
D: Stabilité des carbocations :: Tertiaire > secondaire > primaire > méthyle, grâce aux groupes alkyles donneurs. La mésomérie stabilise encore davantage.
## Grands types de réactions
- **Addition** : une liaison $\pi$ disparaît, deux $\sigma$ apparaissent.
- **Élimination** : l'inverse, avec formation d'une double liaison.
- **Substitution** : un groupe en remplace un autre.
D: SN2 :: Substitution en **une étape**. Le nucléophile arrive à l'opposé du groupe partant : inversion de configuration. Favorisée sur carbone primaire. $v=k[\mathrm{RX}][\mathrm{Nu}]$.
D: SN1 :: Substitution en **deux étapes**, par un carbocation plan : racémisation. Favorisée sur carbone tertiaire. $v=k[\mathrm{RX}]$.
W: La double flèche de mésomérie n'est pas un équilibre :: La molécule n'oscille pas entre les formes limites. On écrit $\leftrightarrow$ et jamais $\rightleftharpoons$.
C: Pourquoi l'acide trichloroéthanoïque est-il plus fort que l'acide éthanoïque ? :: Les trois Cl attracteurs (−I) stabilisent la base conjuguée en dispersant sa charge.
C: Combien d'électrons $\pi$ pour qu'un cycle plan conjugué soit aromatique ? :: $4n+2$ : 2, 6, 10, 14…
C: D'où part une flèche courbe ? :: D'un doublet d'électrons, liant ou non liant.
Q: Le carbocation le plus stable est… :: $\mathrm{(CH_3)_3C^+}$ || $\mathrm{(CH_3)_2CH^+}$ || $\mathrm{CH_3CH_2^+}$ || $\mathrm{CH_3^+}$ :: Trois groupes alkyles donneurs.
Q: Une SN2 sur un carbone asymétrique donne… :: une inversion de configuration || un racémique || une rétention || aucune réaction :: Attaque du côté opposé au groupe partant.
Q: Le phénol ($\mathrm pK_a\approx10$) est plus acide que l'éthanol ($\mathrm pK_a\approx16$) car… :: l'ion phénolate est stabilisé par mésomérie || il est plus lourd || il a plus d'H || l'éthanol est une base forte :: La charge se répartit sur le cycle.
Q: Lequel est un nucléophile ? :: $\mathrm{NH_3}$ || $\mathrm{H^+}$ || $\mathrm{BF_3}$ || $\mathrm{CH_3^+}$ :: Il possède un doublet non liant.
Q: $\mathrm{CH_2{=}CH_2+Br_2\to CH_2Br{-}CH_2Br}$ est une… :: addition || élimination || substitution || réaction acide-base :: La liaison $\pi$ disparaît.
X: 1 :: Classer par acidité croissante : acide éthanoïque, chloroéthanoïque, trichloroéthanoïque, propanoïque. :: Compare les effets inductifs. :: Un alkyle donneur diminue l'acidité, Cl attracteur l'augmente. ;; propanoïque < éthanoïque < chloroéthanoïque < trichloroéthanoïque. ;; Leurs $\mathrm pK_a$ : environ 4,9 ; 4,8 ; 2,9 ; 0,7.
X: 1 :: Écrire les formes mésomères de l'ion éthanoate $\mathrm{CH_3COO^-}$. Que dire des deux liaisons C–O ? :: Motif doublet–$\sigma$–$\pi$. :: Un doublet de $\mathrm{O^-}$ forme une liaison $\pi$ avec C, et la liaison $\pi$ de C=O passe sur l'autre O. ;; Deux formes équivalentes, la charge étant sur l'un ou l'autre O. ;; Les deux liaisons C–O ont la même longueur, intermédiaire entre simple et double. Chaque O porte en moyenne une demi-charge.
X: 2 :: On traite séparément le 1-bromobutane et le 2-bromo-2-méthylpropane par un nucléophile. Quel mécanisme domine dans chaque cas ? Effet d'un doublement de la concentration en nucléophile ? :: Regarde la classe du carbone. :: 1-bromobutane : carbone primaire, peu encombré, donc SN2. ;; 2-bromo-2-méthylpropane : carbone tertiaire, carbocation stable, donc SN1. ;; Doubler $[\mathrm{Nu}]$ double la vitesse de la SN2, et ne change pas celle de la SN1.
X: 2 :: Le cyclobutadiène $\mathrm{C_4H_4}$ et l'ion cyclopentadiényle $\mathrm{C_5H_5^-}$ sont-ils aromatiques ? :: Compte les électrons $\pi$. :: $\mathrm{C_4H_4}$ : 4 électrons $\pi$. $4n+2=4$ n'a pas de solution entière : non aromatique, et même instable. ;; $\mathrm{C_5H_5^-}$ : 4 électrons $\pi$ + 1 doublet = 6. ;; $n=1$ convient, le cycle est plan et conjugué : aromatique.
`);

apres('ch','ch6',String.raw`
# ch13 :: Oxydoréduction et piles :: 30
> Des électrons qui s'échangent, et parfois un courant.
## Nombre d'oxydation
D: Nombre d'oxydation (n.o.) :: Charge qu'aurait un atome si chaque liaison était totalement ionique. Un corps simple a un n.o. de 0.
- O vaut **−II** (sauf −I dans $\mathrm{H_2O_2}$), H vaut **+I** (sauf −I dans les hydrures métalliques).
- La somme des n.o. est égale à la **charge** de l'espèce.
- Oxydation : le n.o. **augmente**. Réduction : il **diminue**.
## Équilibrer
- Équilibrer l'élément principal, puis O avec $\mathrm{H_2O}$, puis H avec $\mathrm{H^+}$, puis la charge avec $\mathrm e^-$.
- Multiplier les demi-équations pour échanger le **même nombre d'électrons**, puis additionner.
- En milieu basique : ajouter autant de $\mathrm{HO^-}$ que de $\mathrm{H^+}$ des deux côtés.
## Prévoir le sens
D: Potentiel standard E° :: Potentiel d'un couple dans les conditions standard, mesuré par rapport à l'électrode standard à hydrogène ($E^\circ=0$ V).
D: Règle du gamma :: L'oxydant du couple de plus grand $E^\circ$ réagit avec le réducteur du couple de plus petit $E^\circ$.
F: Constante d'équilibre à 25 °C :: \log K^\circ=\frac{n\,(E^\circ_{ox}-E^\circ_{red})}{0{,}059}
## Les piles
S: pile :: Pile Daniell : Zn s'oxyde à l'anode, Cu²⁺ se réduit à la cathode
D: Anode et cathode :: À l'**anode** a lieu l'**oxydation**, à la **cathode** la **réduction**. Dans une pile, l'anode est la borne − et la cathode la borne +.
D: Pont salin :: Il ferme le circuit et maintient la neutralité des solutions grâce au déplacement d'ions.
F: Force électromotrice :: \mathrm{fem}=E_{+}-E_{-}
F: Quantité d'électricité :: Q=I\,\Delta t=n(\mathrm e^-)\,F\qquad F=96\,500\ \mathrm{C/mol}
D: Électrolyse :: Transformation forcée par un générateur, dans le sens inverse du sens spontané. L'anode est alors reliée à la borne + du générateur.
W: Moyen de retenir :: Anode et Oxydation commencent par une voyelle, Cathode et Réduction par une consonne. C'est vrai pour les piles **et** les électrolyses.
C: Dans une pile, dans quel sens vont les électrons ? :: Dans le circuit extérieur, de l'anode (−) vers la cathode (+).
C: Nombre d'oxydation du manganèse dans $\mathrm{MnO_4^-}$ ? :: $x+4\times(-2)=-1$, donc +VII.
Q: Le n.o. du chrome dans $\mathrm{Cr_2O_7^{2-}}$ est… :: +VI || +VII || +III || +XII :: $2x-14=-2$.
Q: La fem standard d'une pile $\mathrm{Zn^{2+}/Zn}$ (−0,76 V) et $\mathrm{Cu^{2+}/Cu}$ (+0,34 V) est… :: 1,10 V || 0,42 V || −1,10 V || 0,26 V :: $0{,}34-(-0{,}76)$.
Q: À la cathode d'une électrolyse a lieu… :: une réduction || une oxydation || une neutralisation || rien :: Toujours une réduction à la cathode.
Q: Le fer ($E^\circ=-0{,}44$ V) est-il attaqué par $\mathrm{H^+}$ ? :: Oui, avec dégagement de $\mathrm{H_2}$ || Non || Oui, avec dégagement de $\mathrm{O_2}$ || Seulement à chaud :: $\mathrm{H^+/H_2}$ a un $E^\circ$ plus grand (0 V).
X: 1 :: Équilibrer en milieu acide la réaction entre $\mathrm{MnO_4^-}$ et $\mathrm{Fe^{2+}}$ ($\mathrm{MnO_4^-/Mn^{2+}}$ et $\mathrm{Fe^{3+}/Fe^{2+}}$). :: Deux demi-équations. :: $\mathrm{MnO_4^-+8H^++5e^-\to Mn^{2+}+4H_2O}$. ;; $\mathrm{Fe^{2+}\to Fe^{3+}+e^-}$, à multiplier par 5. ;; $\mathrm{MnO_4^-+8H^++5Fe^{2+}\to Mn^{2+}+4H_2O+5Fe^{3+}}$.
X: 1 :: On dose 10,0 mL d'une solution de $\mathrm{Fe^{2+}}$ par $\mathrm{MnO_4^-}$ à 0,020 mol/L. Équivalence à 12,0 mL. Concentration en $\mathrm{Fe^{2+}}$ ? :: 5 $\mathrm{Fe^{2+}}$ pour 1 $\mathrm{MnO_4^-}$. :: $n(\mathrm{MnO_4^-})=0{,}020\times12{,}0=0{,}24$ mmol. ;; $n(\mathrm{Fe^{2+}})=5\times0{,}24=1{,}2$ mmol. ;; $C=\frac{1{,}2}{10{,}0}=0{,}12$ mol/L.
X: 2 :: Pile Daniell avec $[\mathrm{Cu^{2+}}]=1{,}0$ et $[\mathrm{Zn^{2+}}]=0{,}010$ mol/L. Calculer sa fem, puis la constante d'équilibre de la réaction. :: Nernst pour chaque couple. :: $E_{Cu}=0{,}34$ V. ;; $E_{Zn}=-0{,}76+\frac{0{,}059}2\log(0{,}010)=-0{,}82$ V. ;; fem $\approx1{,}16$ V. ;; $\log K^\circ=\frac{2\times1{,}10}{0{,}059}\approx37$ : réaction totale.
X: 2 :: On électrolyse une solution de $\mathrm{Cu^{2+}}$ avec $I=2{,}0$ A pendant 30 min. Masse de cuivre déposée ? ($M=63{,}5$ g/mol) :: 2 électrons par atome de Cu. :: $Q=2{,}0\times1800=3600$ C. ;; $n(\mathrm e^-)=\frac{3600}{96\,500}=0{,}0373$ mol. ;; $n(\mathrm{Cu})=0{,}0187$ mol. ;; $m\approx1{,}2$ g.
# ch11 :: Cinétique chimique :: 30
> À quelle vitesse une réaction avance, et comment l'accélérer.
## Vitesse et ordre
F: Vitesse de réaction pour aA → produits :: v=-\frac1a\frac{\mathrm d[A]}{\mathrm dt}
F: Loi de vitesse :: v=k\,[A]^{p}[B]^{q}
D: Ordre global :: Somme $p+q$ des exposants. Il se trouve **par l'expérience** : ce ne sont pas toujours les coefficients de l'équation.
D: Temps de demi-réaction :: Durée au bout de laquelle la moitié du réactif limitant a été consommée.
## Lois intégrées
- **Ordre 0** : $[A]=[A]_0-kt$, droite $[A]=f(t)$, $t_{1/2}=\frac{[A]_0}{2k}$.
- **Ordre 1** : $[A]=[A]_0\,e^{-kt}$, droite $\ln[A]=f(t)$, $t_{1/2}=\frac{\ln2}k$.
- **Ordre 2** : $\frac1{[A]}=\frac1{[A]_0}+kt$, droite $\frac1{[A]}=f(t)$, $t_{1/2}=\frac1{k[A]_0}$.
W: Seul l'ordre 1 a un temps de demi-réaction constant :: C'est le test le plus rapide : si $t_{1/2}$ ne dépend pas de $[A]_0$, l'ordre est 1. Toutes ces formules valent pour un coefficient $a=1$.
## Température et catalyse
F: Loi d'Arrhenius :: k=A\,e^{-\frac{E_a}{RT}}
S: activation :: Un catalyseur abaisse l'énergie d'activation, pas l'énergie de réaction
D: Énergie d'activation :: Énergie minimale à franchir pour que des molécules qui se rencontrent réagissent.
D: Catalyseur :: Espèce qui accélère la réaction en proposant un autre chemin, et qui est régénérée. Il ne change pas l'état d'équilibre.
## Mécanisme
D: Acte élémentaire :: Réaction qui se fait en une seule étape. Pour elle seulement, les ordres sont égaux aux coefficients.
D: Étape cinétiquement déterminante :: Étape la plus lente du mécanisme. C'est elle qui impose la vitesse globale.
D: Intermédiaire réactionnel :: Espèce formée puis consommée. C'est un minimum d'énergie, alors que l'état de transition est un maximum.
C: Unité de $k$ pour un ordre 1 ? Pour un ordre 2 ? :: $\mathrm{s^{-1}}$ ; $\mathrm{L\,mol^{-1}\,s^{-1}}$.
C: Quelle courbe est une droite pour un ordre 2 ? :: $\frac1{[A]}$ en fonction de $t$.
C: Un catalyseur change-t-il le rendement à l'équilibre ? :: Non. On atteint le même équilibre, plus vite.
Q: On double $[A]$ et la vitesse est multipliée par 4. L'ordre par rapport à A est… :: 2 || 1 || 4 || 0 :: $2^p=4$.
Q: Une réaction d'ordre 1 a $t_{1/2}=10$ min. Après 30 min, il reste… :: 12,5 % || 25 % || 33 % || 0 % :: Trois demi-vies : $\frac18$.
Q: Augmenter la température augmente la vitesse surtout parce que… :: plus de molécules dépassent $E_a$ || $E_a$ diminue || l'ordre augmente || les molécules grossissent :: Facteur $e^{-E_a/RT}$.
Q: Dans un profil énergétique, un creux entre deux bosses est… :: un intermédiaire réactionnel || un état de transition || un catalyseur || un produit final :: Les états de transition sont les sommets.
X: 1 :: Dans une réaction d'ordre 1, $[A]$ passe de 0,80 à 0,20 mol/L en 30 min. Trouver $t_{1/2}$ et $k$. :: Combien de fois a-t-on divisé par 2 ? :: $0{,}80\to0{,}40\to0{,}20$ : deux demi-vies. ;; $t_{1/2}=15$ min. ;; $k=\frac{\ln2}{15}=0{,}046\ \mathrm{min^{-1}}$.
X: 1 :: Vitesses initiales : (A 0,10 ; B 0,10) donne 2,0 ; (0,20 ; 0,10) donne 4,0 ; (0,10 ; 0,20) donne 8,0, en $10^{-3}\ \mathrm{mol\,L^{-1}\,s^{-1}}$. Loi de vitesse et $k$ ? :: Compare les expériences deux à deux. :: Doubler A double $v$ : ordre 1 en A. ;; Doubler B multiplie $v$ par 4 : ordre 2 en B. ;; $v=k[A][B]^2$. ;; $k=\frac{2{,}0\times10^{-3}}{0{,}10\times0{,}10^2}=2{,}0\ \mathrm{L^2\,mol^{-2}\,s^{-1}}$.
X: 2 :: Une constante de vitesse double entre 25 °C et 35 °C. Calculer l'énergie d'activation. ($R=8{,}314$) :: $\ln\frac{k_2}{k_1}=\frac{E_a}R\left(\frac1{T_1}-\frac1{T_2}\right)$. :: $T_1=298$ K et $T_2=308$ K. ;; $\frac1{T_1}-\frac1{T_2}=1{,}09\times10^{-4}\ \mathrm{K^{-1}}$. ;; $E_a=\frac{8{,}314\times0{,}693}{1{,}09\times10^{-4}}\approx5{,}3\times10^4$ J/mol. ;; $E_a\approx53$ kJ/mol.
X: 2 :: Mécanisme : $\mathrm{NO_2+NO_2\to NO_3+NO}$ (lent), puis $\mathrm{NO_3+CO\to NO_2+CO_2}$ (rapide). Bilan, loi de vitesse et rôle de $\mathrm{NO_3}$ ? :: L'étape lente décide. :: Bilan : $\mathrm{NO_2+CO\to NO+CO_2}$. ;; $v=k[\mathrm{NO_2}]^2$ : CO n'apparaît pas. ;; $\mathrm{NO_3}$ est formé puis consommé : c'est un intermédiaire réactionnel.
# ch12 :: Thermochimie et équilibres chimiques :: 35
> Une réaction dégage-t-elle de la chaleur, et jusqu'où va-t-elle ?
## Chaleur de réaction
D: Enthalpie standard de réaction :: $\Delta_rH^\circ$, chaleur échangée à pression constante pour un avancement de 1 mol. Négative : **exothermique**. Positive : **endothermique**.
F: Loi de Hess :: \Delta_rH^\circ=\sum\nu_p\,\Delta_fH^\circ(\text{produits})-\sum\nu_r\,\Delta_fH^\circ(\text{réactifs})
D: Enthalpie de formation :: Enthalpie de la réaction qui forme 1 mol du composé à partir des corps simples dans leur état le plus stable. Elle est nulle pour un corps simple, comme $\mathrm{O_2(g)}$ ou C graphite.
F: Avec les énergies de liaison (en phase gaz) :: \Delta_rH^\circ=\sum E(\text{liaisons rompues})-\sum E(\text{liaisons formées})
## Sens d'évolution
F: Enthalpie libre standard :: \Delta_rG^\circ=\Delta_rH^\circ-T\,\Delta_rS^\circ
F: Lien avec la constante d'équilibre :: \Delta_rG^\circ=-RT\ln K^\circ
F: Enthalpie libre de réaction :: \Delta_rG=RT\ln\frac{Q}{K^\circ}
- $Q<K^\circ$ : évolution dans le sens **direct**.
- $Q>K^\circ$ : évolution dans le sens **inverse**.
- $Q=K^\circ$ : **équilibre**.
W: Solides et solvant n'apparaissent pas dans Q :: L'activité d'un solide pur ou de l'eau solvant vaut 1. Pour un gaz, on prend $\frac{P}{P^\circ}$, pour un soluté $\frac{C}{C^\circ}$.
## Déplacer un équilibre
D: Principe de Le Chatelier :: Un système à l'équilibre que l'on perturbe évolue dans le sens qui s'oppose à la perturbation.
- **Température** : une hausse favorise le sens endothermique. C'est le seul facteur qui change $K^\circ$.
- **Pression** : une hausse favorise le sens qui diminue la quantité de gaz.
- **Ajout d'un réactif** : favorise le sens direct.
## Solubilité
F: Produit de solubilité de AgCl :: K_s=[\mathrm{Ag^+}][\mathrm{Cl^-}]
D: Précipitation :: Il y a précipité si $Q>K_s$. À l'équilibre avec le solide, $Q=K_s$.
D: Effet d'ion commun :: La solubilité d'un sel diminue si la solution contient déjà l'un de ses ions.
C: Une réaction avec $\Delta_rH^\circ<0$ et $\Delta_rS^\circ>0$ est favorisée… :: À toute température : $\Delta_rG^\circ$ est toujours négatif.
C: Quel est le seul facteur qui modifie $K^\circ$ ? :: La température.
Q: Si $\Delta_rG^\circ<0$, alors… :: $K^\circ>1$ || $K^\circ<1$ || $K^\circ=0$ || la réaction est rapide :: Cela ne dit rien de la vitesse.
Q: Pour $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$, augmenter la pression… :: favorise $\mathrm{NH_3}$ || favorise $\mathrm{N_2}$ || ne change rien || change $K^\circ$ :: 4 moles de gaz donnent 2 moles.
Q: L'enthalpie standard de formation de $\mathrm{O_2(g)}$ vaut… :: 0 || 498 kJ/mol || −286 kJ/mol || 249 kJ/mol :: C'est un corps simple dans son état de référence.
Q: Ajouter du sel NaCl à une solution saturée d'AgCl… :: fait précipiter de l'AgCl || dissout de l'AgCl || ne fait rien || change $K_s$ :: Effet d'ion commun.
X: 1 :: Calculer $\Delta_rH^\circ$ de $\mathrm{CH_4+2O_2\to CO_2+2H_2O(l)}$. Données ($\Delta_fH^\circ$ en kJ/mol) : $\mathrm{CH_4}$ −74,8 ; $\mathrm{CO_2}$ −393,5 ; $\mathrm{H_2O(l)}$ −285,8. :: Loi de Hess. :: $\Delta_rH^\circ=[-393{,}5+2\times(-285{,}8)]-[-74{,}8+0]$. ;; $\Delta_rH^\circ=-890{,}3$ kJ/mol. ;; Réaction très exothermique.
X: 1 :: À 298 K, $\Delta_rG^\circ=-20$ kJ/mol. Calculer $K^\circ$. :: $\ln K^\circ=-\frac{\Delta_rG^\circ}{RT}$, attention aux joules. :: $\ln K^\circ=\frac{20\,000}{8{,}314\times298}=8{,}07$. ;; $K^\circ\approx3{,}2\times10^3$. ;; Les produits sont nettement favorisés.
X: 2 :: Synthèse de l'ammoniac $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$ : $\Delta_rH^\circ=-92{,}2$ kJ/mol et $\Delta_rS^\circ=-198{,}7\ \mathrm{J\,K^{-1}\,mol^{-1}}$. À quelle température $K^\circ=1$ ? Pourquoi travaille-t-on pourtant vers 700 K ? :: $K^\circ=1$ quand $\Delta_rG^\circ=0$. :: $T=\frac{92\,200}{198{,}7}\approx464$ K. ;; Au-dessus, $K^\circ<1$ : l'équilibre est défavorable. ;; Mais à basse température la réaction est trop lente. On chauffe pour la vitesse, et on compense avec une forte pression et un catalyseur au fer.
X: 2 :: On mélange 1,0 mol d'acide éthanoïque et 1,0 mol d'éthanol. L'estérification a $K=4{,}0$. Composition à l'équilibre ? :: Tableau d'avancement. L'eau n'est pas le solvant : elle compte. :: $K=\frac{x^2}{(1-x)^2}=4{,}0$. ;; $\frac x{1-x}=2$, donc $x=\frac23$. ;; 0,67 mol d'ester et d'eau, 0,33 mol d'acide et d'alcool. ;; Rendement : 67 %.
X: 2 :: $K_s(\mathrm{AgCl})=1{,}8\times10^{-10}$. Solubilité dans l'eau pure, puis dans NaCl à 0,10 mol/L ? :: $K_s=s^2$, puis $K_s=s(0{,}10+s)$. :: Eau pure : $s=\sqrt{1{,}8\times10^{-10}}=1{,}3\times10^{-5}$ mol/L. ;; Avec NaCl : $s\ll0{,}10$, donc $s\approx\frac{1{,}8\times10^{-10}}{0{,}10}=1{,}8\times10^{-9}$ mol/L. ;; La solubilité est environ 7000 fois plus faible : effet d'ion commun.
# ch14 :: Solides cristallins :: 30
> Un motif répété à l'infini.
## Décrire un cristal
D: Maille :: Plus petit volume qui, répété par translation, reconstruit tout le cristal.
D: Multiplicité Z :: Nombre d'atomes appartenant en propre à la maille. Un atome au sommet d'un cube compte $\frac18$, sur une arête $\frac14$, sur une face $\frac12$, au centre 1.
D: Coordinence :: Nombre de plus proches voisins d'un atome.
D: Compacité :: Fraction du volume de la maille occupée par les atomes, vus comme des sphères dures.
F: Compacité :: C=\frac{Z\times\frac43\pi r^3}{a^3}
F: Masse volumique :: \rho=\frac{Z\,M}{\mathcal N_A\,a^3}
## Les structures cubiques
S: mailles :: Cubique centré et cubique à faces centrées
- **Cubique simple** : Z = 1, coordinence 6, $a=2r$, compacité 52 %.
- **Cubique centré (cc)** : Z = 2, coordinence 8, $a\sqrt3=4r$, compacité 68 %. Exemple : fer $\alpha$.
- **Cubique à faces centrées (cfc)** : Z = 4, coordinence 12, $a\sqrt2=4r$, compacité 74 %. Exemples : Cu, Al, Au.
D: Empilement compact :: Compacité maximale de 74 %. Deux possibilités : ABCABC (cfc) et ABAB (hexagonal compact).
D: Sites interstitiels d'une maille cfc :: 4 sites octaédriques et 8 sites tétraédriques, où peuvent se loger de petits atomes ou ions.
## Quatre familles de solides
- **Métalliques** : électrons délocalisés, conducteurs, malléables.
- **Ioniques** (NaCl) : durs, cassants, isolants à l'état solide mais conducteurs fondus.
- **Covalents** (diamant, silice) : très durs, température de fusion très élevée.
- **Moléculaires** (glace, diiode) : tendres, température de fusion basse.
E: Chlorure de sodium :: Les $\mathrm{Cl^-}$ forment un réseau cfc et les $\mathrm{Na^+}$ occupent tous les sites octaédriques : 4 NaCl par maille, coordinence 6–6.
W: Où se touchent les atomes ? :: Sur la **diagonale du cube** en cc ($a\sqrt3=4r$), sur la **diagonale d'une face** en cfc ($a\sqrt2=4r$).
C: Combien d'atomes en propre dans une maille cfc ? Montre le calcul. :: $8\times\frac18+6\times\frac12=4$.
C: Pourquoi un cristal ionique est-il cassant ? :: Un décalage d'une rangée met face à face des ions de même signe, qui se repoussent.
Q: La multiplicité d'une maille cubique centrée est… :: 2 || 1 || 4 || 9 :: $8\times\frac18+1$.
Q: La compacité maximale d'un empilement de sphères identiques est… :: 74 % || 68 % || 52 % || 100 % :: Structures cfc et hexagonale compacte.
Q: Un solide dur, isolant, qui conduit une fois fondu est… :: ionique || métallique || moléculaire || covalent :: Les ions deviennent mobiles.
Q: Dans une maille, un atome au milieu d'une arête compte pour… :: 1/4 || 1/8 || 1/2 || 1 :: Une arête est partagée par 4 cubes.
X: 1 :: Montrer que la compacité d'une structure cfc vaut 74 %. :: $a\sqrt2=4r$ et $Z=4$. :: $a=2\sqrt2\,r$, donc $a^3=16\sqrt2\,r^3$. ;; $C=\frac{4\times\frac43\pi r^3}{16\sqrt2\,r^3}=\frac{\pi}{3\sqrt2}$. ;; $C\approx0{,}74$.
X: 1 :: Le cuivre est cfc, $r=128$ pm, $M=63{,}5$ g/mol. Calculer $a$ puis sa masse volumique. :: $a=\frac{4r}{\sqrt2}$. :: $a=\frac{4\times128}{1{,}414}=362$ pm $=3{,}62\times10^{-8}$ cm. ;; $a^3=4{,}74\times10^{-23}\ \mathrm{cm^3}$. ;; $\rho=\frac{4\times63{,}5}{6{,}02\times10^{23}\times4{,}74\times10^{-23}}\approx8{,}9\ \mathrm{g/cm^3}$.
X: 2 :: Un métal cubique a $a=286{,}6$ pm, $M=55{,}85$ g/mol et $\rho=7{,}87\ \mathrm{g/cm^3}$. Trouver sa structure, puis le rayon de ses atomes. :: Calcule Z. :: $a^3=2{,}354\times10^{-23}\ \mathrm{cm^3}$. ;; $Z=\frac{\rho\,\mathcal N_A\,a^3}M=\frac{7{,}87\times6{,}02\times10^{23}\times2{,}354\times10^{-23}}{55{,}85}\approx2{,}0$. ;; Structure cubique centrée : c'est le fer $\alpha$. ;; $r=\frac{a\sqrt3}4=124$ pm.
`);

apres('bi','bi4',String.raw`
# bi7 :: Réplication et transcription en détail (Poly 2) :: 40
> Les expériences du Poly 2, et les mécanismes qu'elles démontrent.
## Chromatine et cycle
D: Nucléosome :: Unité de base de la chromatine : environ 146 paires de bases d'ADN enroulées sur 1,7 tour autour d'un octamère d'histones. Il forme un collier de perles de 11 nm.
D: Œil de réplication :: Région où les deux brins sont séparés et en cours de copie. Il a deux fourches, qui partent en sens opposés depuis une origine.
## Suivre une molécule
D: Autoradiographie :: On dépose une émulsion photographique sur l'échantillon. La radioactivité y fait apparaître des grains d'argent visibles au microscope.
D: Pulse-chase :: Courte incubation avec un précurseur marqué (pulse), puis avec le même précurseur non marqué (chase). On suit le devenir de ce qui a été synthétisé pendant le pulse.
- **ADN** : thymidine tritiée. **ARN** : uridine tritiée. **Protéines** : leucine tritiée.
## La fourche de réplication
D: Brin précoce et brin tardif :: Le brin précoce est copié en continu. Le brin tardif l'est par fragments d'Okazaki, chacun avec son amorce d'ARN.
F: Distance entre deux paires de bases :: 0{,}34\ \mathrm{nm}
## Transcription chez les eucaryotes
- **ARN pol I** : nucléole, ARNr 45S, insensible à l'α-amanitine.
- **ARN pol II** : nucléoplasme, ARNm, **très sensible** à l'α-amanitine.
- **ARN pol III** : nucléoplasme, ARNt et ARNr 5S, sensible à forte dose.
D: Actinomycine D :: Molécule qui s'intercale entre les bases de l'ADN et bloque la transcription, chez les eucaryotes et les procaryotes.
D: Promoteur minimal :: TATA box (entre −30 et −25) et INR box (à partir de +1). Il fixe l'ARN pol II grâce aux facteurs généraux.
D: Enhancer et silencer :: Séquences d'ADN, parfois à des milliers de nucléotides du promoteur, qui activent ou freinent la transcription grâce à une courbure de l'ADN.
D: TFIID :: Premier facteur général à se fixer. Il contient TBP, qui reconnaît la TATA box et courbe l'ADN.
D: TFIIH :: Facteur à activité hélicase (ouvre l'ADN) et kinase : il phosphoryle le CTD de l'ARN pol II, qui part alors en élongation.
D: Éléments cis et facteurs trans :: Cis : séquences d'ADN sur le même chromosome que le gène. Trans : protéines qui se fixent dessus.
## Maturation du pré-ARNm
D: Coiffe en 5' :: Guanine méthylée (m7G) ajoutée par une liaison 5'-5' triphosphate. Elle protège l'ARNm, permet son export et la fixation du ribosome.
D: Queue poly(A) :: 200 à 250 A ajoutés en 3' par la poly-A polymérase, sans matrice, après le signal AAUAAA.
D: Splicéosome :: Complexe de 5 snRNP (U1, U2, U4, U5, U6) qui catalyse l'épissage.
- **Site donneur** : GU au début de l'intron. **Site accepteur** : AG à la fin. **Branchement** : une adénine.
- **Réaction 1** : le 2'-OH de l'adénine attaque le site donneur, l'intron forme un **lasso**.
- **Réaction 2** : le 3'-OH de l'exon 1 attaque le site accepteur, les deux exons sont soudés.
W: Réplication et transcription, les vraies différences :: La réplication copie **tout** le génome, sur les **deux** brins, avec amorce. La transcription copie **quelques gènes**, sur **un seul** brin, **sans** amorce.
C: Quel précurseur pour marquer l'ARN ? Pourquoi ? :: L'uridine tritiée, car l'uracile n'existe que dans l'ARN.
C: Quelle ARN polymérase fabrique les ARNm ? :: L'ARN polymérase II.
C: Que fait la phosphorylation du CTD ? :: Elle libère l'ARN pol II du complexe d'initiation : l'élongation commence.
C: Repères d'un intron ? :: GU en 5', une adénine de branchement, AG en 3'.
Q: La ³H-thymidine marque… :: l'ADN néosynthétisé || l'ARN || les protéines || tout l'ADN de la cellule :: La thymine n'existe que dans l'ADN, et seul l'ADN en cours de synthèse l'incorpore.
Q: Une dose d'α-amanitine bloque d'abord la synthèse… :: des ARNm || des ARNr 45S || de l'ADN || des ARNt :: Elle vise surtout l'ARN pol II.
Q: Dans un arbre de Miller, la DNase fait disparaître… :: le tronc || les branches || les points à la base des branches || rien :: Le tronc est l'ADN du gène.
Q: La TATA box est reconnue par… :: TBP, dans TFIID || TFIIH || l'ARN pol II seule || le ribosome :: L'ARN pol II ne reconnaît pas seule le promoteur.
Q: Pendant la réaction 1 de l'épissage, l'intron forme… :: un lasso || une double hélice || une coiffe || une queue poly(A) :: Le 2'-OH de l'adénine attaque le site donneur.
Q: Le brin d'ADN identique à l'ARNm (T remplacé par U) est le brin… :: codant (sens) || matrice (antisens) || tardif || précoce :: Le brin matrice est complémentaire.
X: 1 :: **Poly 2, réplication Q1 à Q2.** Des cellules reçoivent de la ³H-thymidine. Que met-elle en évidence ? À quelle condition est-elle incorporée ? :: Où trouve-t-on la thymine ? :: Elle marque l'ADN néosynthétisé, car la thymine n'existe que dans l'ADN. ;; La cellule doit être en phase S, en train de répliquer son ADN.
X: 2 :: **Poly 2, réplication Q3 à Q4.** Après 30 min de ³H-thymidine peu radioactive puis 15 min de très radioactive, une fibre montre au centre 60 µm sans marquage, puis de chaque côté 30 µm peu marqués et 15 µm très marqués. Que conclure ? Où sont l'origine et les fourches ? :: Le plus marqué est le plus récent. :: Le marquage est symétrique : la réplication est **bidirectionnelle**. ;; Les 60 µm centraux ont été copiés avant le marquage : l'origine est en leur milieu. ;; Les deux fourches sont aux deux bouts très marqués et s'éloignent l'une de l'autre.
X: 2 :: **Poly 2, calculs Q3 à Q4.** Avec les mêmes données, calculer la vitesse d'une fourche en µm/min et en pb/min, puis l'ADN copié par une fourche en 5 h. :: 0,34 nm par paire de bases. :: 15 µm en 15 min : 1 µm/min. ;; $\frac{1000}{0{,}34}\approx2900$ pb/min. ;; En 300 min : 300 µm. ;; Soit environ 880 000 pb.
X: 2 :: **Poly 2, calcul Q5.** Un chromosome contient 4,2 cm d'ADN, répliqué en 5 h. Combien d'origines faut-il au minimum ? :: Une origine a deux fourches. :: Une origine copie $2\times300=600$ µm en 5 h. ;; 4,2 cm = 42 000 µm. ;; $\frac{42\,000}{600}=70$ origines.
X: 2 :: **Poly 2, réplication Q6.** Pourquoi la cycloheximide, qui bloque la synthèse des protéines, arrête-t-elle la réplication au bout de quelques heures ? :: De quoi la réplication a-t-elle besoin ? :: Il faut sans cesse des histones pour emballer l'ADN neuf, des enzymes et des protéines d'activation des origines. ;; La cellule utilise d'abord son stock. ;; Quand il est épuisé, la réplication s'arrête.
X: 1 :: **Poly 2, réplication Q7 à Q8.** Sur une lame, plusieurs amas de grains de tailles différentes sont alignés sur la même fibre. Où sont les origines ? La réplication est-elle synchrone ? :: Un amas correspond à un œil. :: L'origine est au centre de chaque amas. ;; Les tailles diffèrent : les origines n'ont pas démarré en même temps. ;; La réplication n'est donc pas synchrone.
X: 1 :: **Poly 2, exercices 1 et 2.** Après un pulse d'uridine tritiée, les grains sont dans le noyau, surtout dans le nucléole. Pendant le chase, ils passent dans le cytoplasme. Interpréter. :: L'uridine marque l'ARN. :: L'ARN est synthétisé dans le noyau, et l'ARNr dans le nucléole. ;; Il est ensuite exporté vers le cytoplasme. ;; C'est compatible avec un rôle d'intermédiaire entre l'ADN et les protéines.
X: 2 :: **Poly 2, exercice 3.** Des rats reçoivent de la cytosine tritiée (lot A, coupes traitées à la DNase) ou de la leucine tritiée (lot B). A : signal au noyau vers 30 min, puis au cytoplasme vers 4 h. B : signal d'abord au cytoplasme, puis au noyau. Expliquer. :: Quelle molécule reste marquée dans chaque lot ? :: Lot A : la cytosine marque les acides nucléiques et la DNase enlève l'ADN, il reste l'**ARN**. ;; Lot B : la leucine marque les **protéines**. ;; L'ARN est fait au noyau puis part au cytoplasme. ;; Les protéines sont faites au cytoplasme, et certaines sont importées dans le noyau.
X: 2 :: **Poly 2, exercice 4.** Au microscope électronique, un gène d'ARNr ressemble à un sapin. La DNase ne laisse que les branches, la RNase les supprime. Identifier tronc, branches et points, puis donner le sens de la transcription. :: Compare la longueur des branches. :: Tronc : ADN. Branches : ARN en cours de synthèse. ;; Point à la base de chaque branche : une ARN polymérase. ;; La transcription va des branches courtes vers les longues. ;; L'extrémité 5' de l'ARN est libre, la 3' est du côté de la polymérase.
X: 1 :: **Poly 2, exercice 5.** Le brin sens d'un gène est 5'-ATGGCT-3'. Donner le brin matrice et l'ARN. Combien de brins sont transcrits ? :: L'ARN ressemble au brin sens. :: Brin matrice : 3'-TACCGA-5'. ;; ARN : 5'-AUGGCU-3'. ;; Un seul brin est transcrit, le brin matrice.
X: 2 :: **Poly 2, exercice 6, Q1 à Q3.** On passe des ARN sur des billes poly-U. Tube 1 : non retenus. Tube 2 : retenus. Une sonde du gène de la globine donne un signal avec les ARN d'hématies, pas avec ceux de muscle. Expliquer. :: Quel ARN a une queue poly(A) ? :: Tube 1 : ARN sans queue poly(A), donc ARNr, ARNt et petits ARN. ;; Tube 2 : ARNm matures. ;; Le gène de la globine existe dans toutes les cellules, mais n'est transcrit que dans la lignée des hématies. ;; La transcription est **tissu-spécifique**.
X: 2 :: **Poly 2, exercice 6, Q4 à Q5.** On hybride l'ADN d'un gène à trois exons avec son ARNm mature. Pourquoi voit-on des boucles ? Combien ? :: Que manque-t-il à l'ARNm ? :: L'ARNm mature n'a plus d'introns. ;; Ces régions de l'ADN ne trouvent pas de partenaire et forment des boucles. ;; Trois exons, donc deux introns : deux boucles.
`);

apres('ig','ig2',String.raw`
# ig5 :: Électronique numérique (TD 1 et 2) :: 35
> Des 0, des 1 et des portes : toute la logique d'un circuit.
## Portes et algèbre de Boole
D: Table de vérité :: Tableau qui donne la sortie pour chacune des $2^n$ combinaisons de $n$ entrées.
- **ET** $A\cdot B$ : 1 si toutes les entrées valent 1. **OU** $A+B$ : 1 si au moins une vaut 1. **NON** $\overline A$ : inverse.
- **NAND** : ET puis NON. **NOR** : OU puis NON. **XOR** $A\oplus B$ : 1 si les entrées sont différentes.
F: Lois de De Morgan :: \overline{A\cdot B}=\overline A+\overline B\qquad\overline{A+B}=\overline A\cdot\overline B
F: XOR développé :: A\oplus B=A\,\overline B+\overline A\,B
D: Minterme :: Produit de toutes les entrées, inversées quand elles valent 0, qui vaut 1 pour une seule ligne de la table. Une fonction est la somme de ses mintermes.
D: Tableau de Karnaugh :: Table de vérité en grille, dans l'ordre de Gray (00, 01, 11, 10). On regroupe les 1 voisins par 1, 2, 4 ou 8 et on garde les variables qui ne changent pas.
## Multiplexeur et démultiplexeur
D: Multiplexeur :: Circuit qui envoie vers la sortie F l'entrée choisie par le sélecteur. $n$ bits de sélection pour $2^n$ entrées.
F: Multiplexeur 2 entrées :: F=\overline{S_0}\,E_0+S_0\,E_1
F: Multiplexeur 4 entrées :: F=\overline{S_1}\,\overline{S_0}E_0+\overline{S_1}S_0E_1+S_1\overline{S_0}E_2+S_1S_0E_3
D: Démultiplexeur :: Circuit inverse : l'entrée E est envoyée sur une seule sortie $S_i$, celle dont le numéro est donné par le sélecteur. Les autres valent 0.
## Décodeur 7 segments
S: segments :: Change le chiffre : le décodeur allume les bons segments
D: Code BCD :: Un chiffre décimal de 0 à 9 codé sur 4 bits. Les codes 1010 à 1111 ne sont pas utilisés.
## Marges de bruit
F: Marges de bruit :: NM_L=V_{IL}-V_{OL}\qquad NM_H=V_{OH}-V_{IH}
D: Buffer :: Circuit qui lit un niveau encore valide et redonne en sortie un niveau propre.
W: L'ordre des colonnes de Karnaugh :: C'est 00, 01, **11, 10** et non l'ordre binaire. Deux cases voisines ne doivent différer que d'un bit.
C: Quand un XOR à 3 entrées vaut-il 1 ? :: Quand le nombre d'entrées à 1 est impair.
C: Combien de multiplexeurs 2 entrées pour en faire un à 4 entrées ? :: 3 : deux au premier étage, un au second.
C: Que veut dire une entrée de validation active à l'état bas ? :: Le circuit fonctionne quand elle vaut 0.
Q: Une porte NAND avec A = 1 et B = 1 donne… :: 0 || 1 || A || indéterminé :: ET donne 1, puis NON donne 0.
Q: $\overline A+\overline B$ est équivalent à… :: NAND || NOR || XOR || ET :: Loi de De Morgan.
Q: Combien de lignes a la table de vérité de 4 entrées ? :: 16 || 8 || 4 || 32 :: $2^4$.
Q: Dans Karnaugh, un groupe de 4 cases élimine… :: 2 variables || 1 variable || 4 variables || 0 variable :: $4=2^2$.
Q: Un démultiplexeur à 3 bits de sélection a… :: 8 sorties || 3 sorties || 6 sorties || 9 sorties :: $2^3$.
X: 1 :: **TD 1, exercice I (gauche).** $X=B\oplus C$ puis $Y=A\oplus X$. Donner Y pour (A, B, C) = (1,0,0), (1,1,0), (1,1,1), puis décrire Y en une phrase. :: Compte les 1. :: (1,0,0) : X = 0, Y = 1. ;; (1,1,0) : X = 1, Y = 0. ;; (1,1,1) : X = 0, Y = 1. ;; $Y=A\oplus B\oplus C$ vaut 1 quand le nombre d'entrées à 1 est impair.
X: 1 :: **TD 1, exercice I (droite).** Une porte OU a ses deux entrées inversées. Quelle fonction réalise-t-elle ? Comment obtenir un ET ? :: Écris $\overline A+\overline B$. :: $S=\overline A+\overline B=\overline{A\cdot B}$ : c'est un NAND. ;; S ne vaut 0 que pour A = B = 1. ;; Pour un ET, il suffit d'ajouter une porte NON en sortie.
X: 2 :: **TD 1, exercice II.** Une alarme doit sonner si un passager est assis ($P=1$) sans ceinture ($C=0$). Donner la fonction pour un siège, pour deux sièges, puis avec le contact K. :: Commence par la seule ligne à 1. :: Un siège : $P_1\overline{C_1}$, une porte ET avec C inversé. ;; Deux sièges : $P_1\overline{C_1}+P_2\overline{C_2}$, avec une porte OU. ;; Avec le contact : $S=K\cdot(P_1\overline{C_1}+P_2\overline{C_2})$.
X: 2 :: **TD 1, exercice II-3.** Dans le tableau de Karnaugh de l'alarme à deux sièges (P₁, C₁, P₂, C₂), combien de cases valent 1 et quels groupes fait-on ? :: Deux conditions qui se recouvrent. :: $P_1\overline{C_1}$ couvre 4 cases, $P_2\overline{C_2}$ aussi. ;; Elles ont une case en commun : $4+4-1=7$ cases à 1. ;; Deux groupes de 4, d'où $P_1\overline{C_1}+P_2\overline{C_2}$.
X: 2 :: **TD 1, exercice III.** Dans un décodeur BCD, une porte ET reçoit $\overline{A_3}$, $\overline{A_2}$, $A_1$ et $\overline{A_0}$, puis sa sortie est inversée par un NOR. Quel chiffre détecte-t-elle ? Quel segment commande-t-elle ? :: Quel segment n'est éteint que pour un seul chiffre ? :: La porte vaut 1 pour 0010 : le chiffre 2. ;; Après inversion, la sortie vaut 0 pour 2 et 1 pour les autres chiffres. ;; Seul le segment **c** est éteint pour le 2 et allumé pour tous les autres.
X: 1 :: **TD 2, exercice I.** Écrire la fonction d'un multiplexeur à 2 entrées et compter les portes nécessaires. Puis montrer qu'un multiplexeur à 4 entrées s'obtient avec trois multiplexeurs à 2 entrées. :: Factorise par $S_1$. :: $F=\overline{S_0}E_0+S_0E_1$ : 1 NON, 2 ET, 1 OU. ;; $F=\overline{S_1}(\overline{S_0}E_0+S_0E_1)+S_1(\overline{S_0}E_2+S_0E_3)$. ;; Chaque parenthèse est un multiplexeur commandé par $S_0$, le tout est un multiplexeur commandé par $S_1$ : 3 au total.
X: 2 :: **TD 2, exercice II.** Réaliser un XOR à 3 entrées avec un démultiplexeur à 8 sorties et une porte OU. :: Pour quels numéros ABC la fonction vaut-elle 1 ? :: Nombre impair de 1 : 001, 010, 100 et 111. ;; Ce sont les numéros 1, 2, 4 et 7. ;; On met E = 1 et on relie : $S=S_1+S_2+S_4+S_7$.
X: 2 :: **TD 2, exercice III.** $V_{OL}=1$ V, $V_{OH}=4$ V, $V_{IL}=2$ V, $V_{IH}=3$ V. Un fil de 2 m ajoute 0,6 V de bruit par mètre. Combien de buffers faut-il ? :: Compare le bruit aux marges. :: $NM_L=2-1=1$ V et $NM_H=4-3=1$ V. ;; Bruit sur 2 m : 1,2 V, plus que la marge. ;; Avec un buffer au milieu, chaque mètre ajoute 0,6 V < 1 V. ;; Un seul buffer suffit.
`);

apres('ma','ma1',String.raw`
# ma7 :: Équations, fonctions et systèmes :: 35
> Les bases de calcul des semaines 2 à 4, avec les exercices du cours.
## Équations
F: Discriminant :: \Delta=b^2-4ac\qquad x=\frac{-b\pm\sqrt\Delta}{2a}
D: Factoriser un trinôme :: $x^2+bx+c=(x+p)(x+q)$ avec $p+q=b$ et $pq=c$. Un produit est nul si l'un des facteurs est nul.
W: Équation avec des fractions :: Note d'abord les valeurs interdites, multiplie par le dénominateur commun, puis vérifie qu'aucune solution n'est interdite.
## Valeur absolue
D: Valeur absolue :: $|a|$ est la distance entre $a$ et 0.
F: Valeur absolue et inégalités (k > 0) :: |A|<k\iff-k<A<k\qquad|A|>k\iff A<-k\ \text{ou}\ A>k
## Composer et inverser
D: Fonction composée :: $(f\circ g)(x)=f(g(x))$ : on applique $g$ d'abord. En général $f\circ g\neq g\circ f$.
D: Fonction réciproque :: $f^{-1}$ défait $f$. On écrit $y=f(x)$, on isole $x$, puis on échange les noms. Son graphe est le symétrique de celui de $f$ par rapport à $y=x$.
## Déplacer un graphe
- $f(x)+c$ : vers le haut. $f(x-c)$ : vers la droite.
- $-f(x)$ : symétrie par rapport à l'axe des x. $f(-x)$ : par rapport à l'axe des y.
## Droites et paraboles
F: Droite de pente m passant par un point :: y-y_1=m(x-x_1)
D: Droites parallèles et perpendiculaires :: Parallèles : même pente. Perpendiculaires : le produit des pentes vaut $-1$.
F: Sommet de la parabole :: x_S=-\frac b{2a}
## Systèmes
D: Substitution :: On isole une inconnue dans une équation et on la remplace dans l'autre.
D: Combinaison :: On multiplie les équations pour qu'une inconnue disparaisse par addition.
D: Seuil de rentabilité :: Quantité pour laquelle la recette est égale au coût total. Profit = recette − coût.
C: Nombre de solutions réelles selon $\Delta$ ? :: $\Delta>0$ : deux. $\Delta=0$ : une. $\Delta<0$ : aucune.
C: Solution de $|x-3|<2$ ? :: $1<x<5$ : les points à moins de 2 de 3.
C: Que devient le graphe de $f$ pour $f(x-2)$ ? :: Il se décale de 2 vers la droite.
Q: Les solutions de $x^2-5x+6=0$ sont… :: 2 et 3 || −2 et −3 || 1 et 6 || −1 et 6 :: Somme 5, produit 6.
Q: $|2x|>6$ équivaut à… :: $x<-3$ ou $x>3$ || $-3<x<3$ || $x>3$ || $x<-3$ :: Deux intervalles.
Q: La pente d'une droite perpendiculaire à $y=2x+1$ est… :: $-\frac12$ || $-2$ || $\frac12$ || 2 :: Le produit des pentes vaut −1.
Q: Le sommet de $y=x^2-4x+1$ a pour abscisse… :: 2 || −2 || 4 || 1 :: $-\frac b{2a}$.
Q: Si $f(x)=x+1$ et $g(x)=x^2$, alors $(f\circ g)(2)$ vaut… :: 5 || 9 || 6 || 4 :: $g(2)=4$, puis $f(4)=5$.
X: 1 :: **Semaine 2, exercice 31.** Résoudre $x^2+2x-24=0$. :: Produit −24, somme 2. :: Les nombres sont 6 et −4. ;; $(x+6)(x-4)=0$. ;; $x=-6$ ou $x=4$.
X: 1 :: **Semaine 2, exercice 55.** Résoudre $x^2=\frac{x+3}2$. :: Multiplie par 2. :: $2x^2-x-3=0$. ;; $\Delta=1+24=25$. ;; $x=\frac{1\pm5}4$, soit $\frac32$ ou $-1$.
X: 2 :: **Semaine 2, exercice 57.** Résoudre $\frac3{x-4}+\frac{x-3}x=2$. :: Multiplie par $x(x-4)$. :: Valeurs interdites : 0 et 4. ;; $3x+(x-3)(x-4)=2x(x-4)$. ;; $x^2-4x-12=0$, soit $(x-6)(x+2)=0$. ;; $x=6$ ou $x=-2$, aucune n'est interdite.
X: 1 :: **Semaine 2, clôture.** Un terrain rectangulaire de 800 pieds carrés est deux fois plus long que large. Longueur de clôture nécessaire ? :: Pose $w$ la largeur. :: $2w\times w=800$, donc $w=20$. ;; Longueur : 40. ;; Périmètre : $2(20+40)=120$ pieds.
X: 2 :: **Semaine 2, profit.** Un produit coûte 6,50 par unité, plus 5000 de frais fixes, et se vend 7,40. Combien en vendre pour faire un profit ? :: Profit = recette − coût. :: Profit : $7{,}40q-(5000+6{,}50q)=0{,}90q-5000$. ;; $0{,}90q>5000$ donne $q>5555{,}6$. ;; Au moins 5556 unités.
X: 1 :: **Semaine 2, exercices 23 et 29.** Résoudre $|7-4x|=5$, puis $|x+7|<3$. :: Deux cas, puis un encadrement. :: $7-4x=5$ donne $x=\frac12$ ; $7-4x=-5$ donne $x=3$. ;; $-3<x+7<3$ donne $-10<x<-4$.
X: 2 :: **Semaine 2, exercice 35.** Résoudre $\left|\frac{3x-8}2\right|\ge4$. :: Multiplie par 2. :: $|3x-8|\ge8$. ;; $3x-8\le-8$ donne $x\le0$. ;; $3x-8\ge8$ donne $x\ge\frac{16}3$. ;; $]-\infty,0]\cup[\frac{16}3,+\infty[$.
X: 1 :: **Semaine 3, exercice 6.** $f(p)=\frac4p$ et $g(p)=\frac{p-2}3$. Calculer $f\circ g$ et $g\circ f$. :: Remplace toute la variable. :: $(f\circ g)(p)=\frac4{(p-2)/3}=\frac{12}{p-2}$. ;; $(g\circ f)(p)=\frac{4/p-2}3=\frac{4-2p}{3p}$. ;; Les deux sont différentes.
X: 1 :: **Semaine 3, exercices 1 et 4.** Réciproque de $f(x)=3x+7$, puis de $f(x)=(4x-5)^2$ pour $x\ge\frac54$. :: Isole $x$. :: $x=\frac{y-7}3$, donc $f^{-1}(x)=\frac{x-7}3$. ;; $4x-5\ge0$, donc $\sqrt y=4x-5$. ;; $f^{-1}(x)=\frac{\sqrt x+5}4$ pour $x\ge0$.
X: 2 :: **Semaine 3, exercice 17.** Étudier $3x+y^2=9$ : intersections avec les axes et symétries. :: Remplace $y$ par $-y$, puis $x$ par $-x$. :: $y=0$ donne $x=3$ ; $x=0$ donne $y=\pm3$. ;; Remplacer $y$ par $-y$ ne change rien : symétrie par rapport à l'axe des x. ;; Les autres symétries ne marchent pas. ;; C'est une parabole ouverte vers la gauche, de sommet $(3,0)$.
X: 2 :: **Semaine 4, exercice 58.** Droite passant par $(4,-5)$ et perpendiculaire à $3y=-\frac25x+3$. :: Trouve d'abord la pente. :: $y=-\frac2{15}x+1$ : pente $-\frac2{15}$. ;; Pente perpendiculaire : $\frac{15}2$. ;; $y+5=\frac{15}2(x-4)$, soit $y=\frac{15}2x-35$.
X: 1 :: **Semaine 4, exercice 13.** Sommet, zéros et image de $f(x)=x^2-6x+5$. :: $x_S=-\frac b{2a}$. :: $x_S=3$ et $f(3)=-4$ : sommet $(3,-4)$. ;; $(x-1)(x-5)=0$ : zéros 1 et 5. ;; Image : $[-4,+\infty[$.
X: 1 :: **Semaine 4, systèmes 1 et 8.** Résoudre $x+4y=3$ avec $3x-2y=-5$, puis $4x+12y=12$ avec $2x+4y=12$. :: Substitution, puis combinaison. :: $x=3-4y$ donne $9-14y=-5$, donc $y=1$ et $x=-1$. ;; La deuxième fois −2 plus la première : $4y=-12$, $y=-3$. ;; $x=12$.
X: 2 :: **Semaine 4, système non linéaire.** Résoudre $y=x^2-9$ avec $2x+y=3$. :: Égalise les deux $y$. :: $x^2-9=3-2x$, soit $x^2+2x-12=0$. ;; $\Delta=52$, $x=-1\pm\sqrt{13}$. ;; $y=3-2x=5\mp2\sqrt{13}$.
X: 2 :: **Semaine 4, seuil de rentabilité.** Recette $R=8q$ et coût $C=5000+\frac{22}9q$. Seuil, puis profit pour 1800 unités ? :: $R=C$. :: $\frac{50}9q=5000$, donc $q=900$ unités, pour une recette de 7200. ;; Profit : $\frac{50}9\times1800-5000=5000$.
`);

/* Exercices des semaines 5 et 6, rangés dans les chapitres existants */
window.PLUS=window.PLUS||[];
PLUS.push(String.raw`
# ma2
X: 1 :: **Semaine 5, exercices 45 et 46.** Résoudre $2+\log_2(4)=3x-1$, puis $\log_3(x+2)=-2$. :: Reviens à la définition du log. :: $\log_2(4)=2$, donc $4=3x-1$ et $x=\frac53$. ;; $x+2=3^{-2}=\frac19$. ;; $x=-\frac{17}9$.
X: 2 :: **Semaine 5, exercice 47.** Résoudre $\log_x(2x+8)=2$. :: La base est positive et différente de 1. :: $x^2=2x+8$, soit $(x-4)(x+2)=0$. ;; On rejette $-2$ : une base est positive. ;; $x=4$.
X: 2 :: **Semaine 5, exercice 61.** Une population suit $N=N_0\,2^{t/k}$. Que vaut N pour $t=k$ ? Que représente $k$ ? Exprimer $t$ en fonction de N. :: Prends le log en base 2. :: $N=2N_0$. ;; $k$ est le temps de doublement. ;; $t=k\log_2\frac N{N_0}$.
X: 1 :: **Semaine 5, exercice 32.** Développer $\ln\sqrt[4]{\frac{x^2(x+2)^3}{(x+1)^5}}$. :: La racine donne un facteur $\frac14$. :: $\frac14\left[2\ln x+3\ln(x+2)-5\ln(x+1)\right]$. ;; $\frac12\ln x+\frac34\ln(x+2)-\frac54\ln(x+1)$.
X: 2 :: **Semaine 5, exercice 20.** Résoudre $7^{2x+3}=9$ en notant $a=\ln9$ et $b=\ln7$. :: Prends le ln des deux côtés. :: $(2x+3)\,b=a$. ;; $2x+3=\frac ab$. ;; $x=\frac{a-3b}{2b}$.
X: 2 :: **Semaine 5, exercice 35.** Résoudre $\log_2\frac2x=3+\log_2x$. :: Log d'un quotient. :: $1-\log_2x=3+\log_2x$. ;; $\log_2x=-1$. ;; $x=\frac12$, qui est bien positif.
# ma3
X: 1 :: **Semaine 6, exercices 25, 26 et 29.** Limite en $+\infty$ d'un quotient dont les termes dominants sont : a) $\frac{3t^3}{5t^2}$ b) $\frac{4x^2}{3x^3}$ c) $\frac{-2x^3}{5x^3}$ :: Compare les degrés. :: a) $\frac35t\to+\infty$. ;; b) $\frac4{3x}\to0$. ;; c) $-\frac25$.
X: 1 :: **Semaine 6, exercice 13.** Limite de $\frac{-3}{x+2}$ quand $x\to-2^-$. :: Signe du dénominateur. :: Pour $x$ un peu inférieur à $-2$, $x+2$ est petit et négatif. ;; Négatif divisé par négatif : positif. ;; La limite est $+\infty$.
X: 2 :: **Semaine 6, exercice 56.** $f(x)=2-x$ si $x\le3$, et $-1+3x-x^2$ si $x>3$. Limites en 3, en $+\infty$ et en $-\infty$ ? :: Une formule de chaque côté. :: À droite de 3 : $-1+9-9=-1$. ;; À gauche : $2-3=-1$. Les deux sont égales, la limite vaut $-1$. ;; En $+\infty$ : $-x^2$ domine, $-\infty$. ;; En $-\infty$ : $2-x\to+\infty$.
X: 2 :: **Semaine 6, exercices 11 et 30.** Continuité en 2 de $f(x)=x^2$ si $x<2$, $x+2$ si $x\ge2$. Continuité en $-2$ de $g(x)=2$ si $x<-2$, $3x+5$ si $x\ge-2$. :: Compare gauche, droite et valeur. :: $f$ : à gauche 4, à droite 4, $f(2)=4$. Continue. ;; $g$ : à gauche 2, à droite et en $-2$ : $-1$. ;; $g$ est discontinue en $-2$ (saut).
X: 2 :: **Semaine 6, exercice 20.** Résoudre $\frac3{x^2-5x+6}>0$. :: Factorise le dénominateur. :: $x^2-5x+6=(x-2)(x-3)$. ;; Le numérateur est positif : il faut un dénominateur positif. ;; Il est négatif entre 2 et 3. ;; $]-\infty,2[\,\cup\,]3,+\infty[$.
`);
}

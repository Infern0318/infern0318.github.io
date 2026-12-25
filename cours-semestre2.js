COURS.push({id:'en', nom:'Sciences et énergie', sem:2, coul:'#d9261c', encre:'#fff', t:String.raw`
# en1 :: Premier principe de la thermodynamique :: 25
> L'énergie ne se crée pas, elle change de forme.
## Systèmes et états
D: Système isolé, fermé, ouvert :: Isolé : n'échange ni matière ni énergie. Fermé : échange de l'énergie mais pas de matière. Ouvert : échange les deux.
F: Loi des gaz parfaits :: PV=nRT\qquad R=8{,}314\ \mathrm{J\,mol^{-1}\,K^{-1}}
F: Conversion en kelvins :: T(\mathrm K)=\theta(°\mathrm C)+273{,}15
D: Fonction d'état :: Grandeur dont la variation ne dépend que des états initial et final, pas du chemin ($U$, $H$, $S$). $W$ et $Q$ n'en sont pas.
## Bilan d'énergie
F: Premier principe (système fermé au repos) :: \Delta U=W+Q
F: Travail des forces de pression :: W=-\int P_{ext}\,dV
F: Transfert thermique sans changement d'état :: Q=m\,c\,\Delta T
F: Changement d'état :: Q=m\,L
D: Chaleur latente :: Énergie par kilogramme nécessaire pour changer d'état à température constante. Fusion de la glace : environ 334 kJ/kg.
D: Enthalpie :: $H=U+PV$. À pression constante, $\Delta H=Q_p$.
E: Chauffer un litre d'eau :: De 20 à 100 °C : $Q=1{,}0\times4180\times80\approx334$ kJ, soit environ 0,093 kWh.
## Trois modes de transfert
- **Conduction** : de proche en proche, sans déplacement de matière.
- **Convection** : avec un fluide en mouvement.
- **Rayonnement** : par ondes électromagnétiques, même dans le vide.
F: Flux conductif à travers une paroi :: \Phi=\frac{\lambda S}{e}\,\Delta T
W: Convention de signe :: Ce que le système **reçoit** est compté positif. Un gaz qui se détend fournit du travail : $W<0$.
C: Différence entre température et chaleur ? :: La température décrit l'état d'un corps (agitation microscopique). La chaleur est un transfert d'énergie.
Q: Dans une transformation adiabatique… :: $Q=0$ || $\Delta T=0$ || $W=0$ || $\Delta P=0$ :: Pas d'échange thermique, mais la température peut changer.
Q: Une compression rapide d'un gaz isolé thermiquement… :: augmente sa température || diminue sa température || ne change rien || diminue sa pression :: $\Delta U=W>0$.
X: 1 :: On mélange 200 g d'eau à 80 °C et 300 g d'eau à 20 °C dans un calorimètre idéal. Température finale ? :: Somme des transferts nulle. :: $200(T-80)+300(T-20)=0$. ;; $500T=16\,000+6\,000$. ;; $T=44$ °C.
X: 2 :: Énergie pour transformer 100 g de glace à 0 °C en eau à 25 °C ? ($L_f=334$ kJ/kg) :: Deux étapes. :: Fusion : $0{,}100\times334=33{,}4$ kJ. ;; Chauffage : $0{,}100\times4{,}18\times25=10{,}45$ kJ. ;; Total : environ 43,9 kJ.
# en2 :: Second principe et machines thermiques :: 25
> Pourquoi on ne peut pas tout convertir en travail.
## Entropie
D: Second principe :: L'entropie d'un système isolé ne peut qu'augmenter ou rester constante. Une transformation réelle est irréversible.
F: Bilan d'entropie :: \Delta S=S_{\text{échangée}}+S_{\text{créée}},\qquad S_{\text{créée}}\ge0
F: Entropie échangée avec un thermostat :: S_{\text{éch}}=\frac Q{T_{ext}}
F: Formule de Boltzmann :: S=k_B\ln\Omega
## Machines
S: machine :: Moteur thermique : une partie de la chaleur est toujours rejetée
F: Rendement d'un moteur :: \eta=\frac{|W|}{Q_c}=1-\frac{|Q_f|}{Q_c}
F: Rendement maximal de Carnot :: \eta_{max}=1-\frac{T_f}{T_c}
F: Efficacité d'une pompe à chaleur (COP) :: COP=\frac{|Q_c|}{W}\le\frac{T_c}{T_c-T_f}
E: Centrale à vapeur :: Entre 550 K et 300 K : $\eta_{max}=1-\frac{300}{550}\approx45\,\%$. En réel, autour de 33 à 35 %.
W: Les températures en kelvins, toujours :: $1-\frac{20}{100}$ avec des °C donne un résultat absurde.
C: Un COP de 4 viole-t-il le premier principe ? :: Non : la pompe à chaleur transfère de l'énergie prise à l'extérieur, elle ne la crée pas.
C: Énergie libre de Gibbs : critère de spontanéité ? :: À $T$ et $P$ constantes, une réaction est spontanée si $\Delta G=\Delta H-T\Delta S<0$.
Q: Ouvrir la porte d'un réfrigérateur en marche dans une pièce fermée… :: réchauffe la pièce || refroidit la pièce || ne change rien || refroidit puis stabilise :: Le moteur consomme de l'électricité, qui finit en chaleur dans la pièce.
Q: Pour améliorer le rendement de Carnot, on peut… :: augmenter $T_c$ || augmenter $T_f$ || diminuer $T_c$ || ajouter des frottements :: $1-T_f/T_c$ croît avec $T_c$.
X: 1 :: Un moteur reçoit 1000 J d'une source à 600 K et rejette dans l'air à 300 K. Il fournit 400 J. Est-ce possible ? Entropie créée ? :: Compare à Carnot. :: $\eta=40\,\%<\eta_{max}=50\,\%$ : c'est possible. ;; Chaleur rejetée : 600 J. ;; $S_{\text{créée}}=\frac{600}{300}-\frac{1000}{600}\approx0{,}33$ J/K par cycle, bien positif.
# en3 :: Énergie du vivant :: 30
> Photosynthèse, respiration, enzymes : la cellule est une usine énergétique.
## ATP
D: ATP :: Adénosine triphosphate, monnaie énergétique de la cellule. Son hydrolyse en ADP + Pi libère environ 30,5 kJ/mol en conditions standards.
D: Métabolisme :: Ensemble des réactions de la cellule. Catabolisme : dégradation, libère de l'énergie. Anabolisme : synthèse, en consomme.
## Respiration et fermentation
F: Bilan de la respiration du glucose :: \mathrm{C_6H_{12}O_6+6\,O_2\to6\,CO_2+6\,H_2O}
- **Glycolyse** (cytosol) : glucose → 2 pyruvates, gain net de 2 ATP et 2 NADH.
- **Cycle de Krebs** (matrice mitochondriale) : libère du $\mathrm{CO_2}$, produit NADH et $\mathrm{FADH_2}$.
- **Chaîne respiratoire** (membrane interne) : gradient de protons, ATP synthase, $\mathrm{O_2}$ accepteur final.
D: Fermentation :: Dégradation du glucose sans dioxygène. Lactique ou alcoolique. Seulement 2 ATP par glucose, contre environ 30 à 32 par respiration.
S: bioenergie :: Photosynthèse et respiration se complètent
## Photosynthèse
F: Bilan de la photosynthèse :: \mathrm{6\,CO_2+6\,H_2O\xrightarrow{\text{lumière}}C_6H_{12}O_6+6\,O_2}
D: Phase photochimique :: Dans les thylakoïdes : la lumière oxyde l'eau, libère $\mathrm{O_2}$ et produit ATP et NADPH.
D: Cycle de Calvin :: Dans le stroma : fixation du $\mathrm{CO_2}$ par la Rubisco et synthèse de sucres, avec l'ATP et le NADPH.
W: L'O₂ rejeté par les plantes vient de l'eau :: Et pas du $\mathrm{CO_2}$. Démontré par marquage à l'oxygène 18.
## Enzymes
D: Enzyme :: Catalyseur biologique, protéique le plus souvent. Elle abaisse l'énergie d'activation sans changer l'équilibre et se retrouve intacte à la fin.
S: enzyme :: L'enzyme abaisse l'énergie d'activation, pas la différence d'énergie
F: Équation de Michaelis-Menten :: v=\frac{V_{max}[S]}{K_M+[S]}
D: Constante de Michaelis KM :: Concentration en substrat pour laquelle $v=\frac{V_{max}}2$. Plus elle est faible, plus l'affinité est grande.
D: Inhibiteur compétitif :: Molécule qui prend la place du substrat dans le site actif. $K_M$ apparent augmente, $V_{max}$ est inchangée.
E: Lire la formule de Michaelis :: Si $[S]=K_M$, alors $v=\frac{V_{max}}2$. Si $[S]=9K_M$, alors $v=0{,}9V_{max}$.
C: Pourquoi une enzyme perd-elle son activité à haute température ? :: Elle est dénaturée : son site actif perd sa forme.
Q: Où se trouve l'ATP synthase mitochondriale ? :: dans la membrane interne || dans la membrane externe || dans le cytosol || dans le noyau :: Elle utilise le gradient de protons entre l'espace intermembranaire et la matrice.
Q: L'accepteur final d'électrons de la respiration aérobie est… :: $\mathrm{O_2}$ || $\mathrm{CO_2}$ || $\mathrm{NAD^+}$ || l'ATP :: Il est réduit en eau.
X: 1 :: Une enzyme a $V_{max}=60$ µmol/min et $K_M=2$ mM. Vitesse pour $[S]=4$ mM ? :: Applique la formule. :: $v=\frac{60\times4}{2+4}$. ;; $v=40$ µmol/min. ;; Soit les deux tiers de $V_{max}$.
# en4 :: Énergie nucléaire et transition énergétique :: 25
> Du noyau au réseau électrique.
## Le noyau
F: Équivalence masse-énergie :: E=\Delta m\,c^2
D: Défaut de masse :: Différence entre la masse des nucléons séparés et la masse du noyau. Multiplié par $c^2$, il donne l'énergie de liaison.
S: aston :: Énergie de liaison par nucléon : maximale vers le fer et le nickel
D: Fission :: Cassure d'un noyau lourd (uranium 235) en noyaux plus légers sous l'impact d'un neutron. Utilisée dans les centrales.
D: Fusion :: Réunion de noyaux légers (deutérium et tritium). Source d'énergie du Soleil.
F: Loi de décroissance radioactive :: N(t)=N_0e^{-\lambda t},\qquad t_{1/2}=\frac{\ln2}\lambda
- **α** : émission d'un noyau d'hélium 4.
- **β⁻** : un neutron devient un proton, avec un électron et un antineutrino.
- **γ** : photon émis lors de la désexcitation du noyau.
## Énergie et société
D: Énergie primaire :: Énergie disponible dans la nature avant transformation (pétrole brut, uranium, vent). L'énergie finale est celle livrée au consommateur.
D: Facteur de charge :: Énergie réellement produite divisée par celle qui serait produite à pleine puissance en permanence.
D: Énergie renouvelable :: Énergie dont la source se reconstitue à l'échelle d'une vie humaine : solaire, vent, eau, biomasse, géothermie.
D: Effet de serre :: Une partie du rayonnement infrarouge émis par la Terre est absorbée puis réémise par des gaz ($\mathrm{H_2O}$, $\mathrm{CO_2}$, $\mathrm{CH_4}$), ce qui réchauffe la surface.
E: Datation au carbone 14 :: $t_{1/2}\approx5730$ ans. S'il reste 25 % du $^{14}\mathrm C$, deux demi-vies ont passé : environ 11 460 ans.
W: Puissance et énergie :: Le watt est une puissance, le wattheure une énergie. $E=P\times t$.
C: Différence entre renouvelable et bas carbone ? :: Le nucléaire est bas carbone mais pas renouvelable. La biomasse est renouvelable, mais son bilan carbone dépend de sa gestion.
Q: Après 3 demi-vies, il reste… :: 12,5 % || 33 % || 25 % || 0 % :: $\left(\frac12\right)^3=\frac18$.
Q: Une éolienne de 3 MW a un facteur de charge de 25 %. Énergie par an (8760 h) ? :: 6570 MWh || 26 280 MWh || 750 MWh || 2190 MWh :: $3\times8760\times0{,}25$.
X: 1 :: Un ballon d'eau de 200 L passe de 15 à 60 °C avec une résistance de 2,4 kW. Durée de chauffe sans pertes ? :: Énergie puis durée. :: $E=200\times4{,}18\times45=37\,620$ kJ. ;; $t=\frac{37\,620}{2{,}4}\approx15\,700$ s. ;; Environ 4 h 20 min, et 10,5 kWh consommés.
`});

COURS.push({id:'lu', nom:'Sciences et lumière', sem:2, coul:'#25c4e8', encre:'#03212a', t:String.raw`
# lu1 :: Réflexion et réfraction :: 20
> La lumière va tout droit, jusqu'à ce qu'elle change de milieu.
## Propagation
D: Indice de réfraction :: $n=\frac cv\ge1$, rapport entre la vitesse de la lumière dans le vide et dans le milieu. Air : 1,00. Eau : 1,33. Verre : environ 1,5.
F: Loi de la réflexion :: i=r
F: Loi de Snell-Descartes :: n_1\sin i_1=n_2\sin i_2
S: refraction :: Change l'angle et les milieux. Au-delà de l'angle limite, tout est réfléchi
## Réflexion totale
D: Réflexion totale :: Quand la lumière va d'un milieu plus réfringent vers un milieu moins réfringent ($n_1>n_2$) avec un angle supérieur à l'angle limite, il n'y a plus de rayon réfracté.
F: Angle limite :: \sin i_{lim}=\frac{n_2}{n_1}
E: Fibre optique :: La gaine a un indice un peu plus faible que le cœur. La lumière est guidée par réflexions totales successives.
D: Dispersion :: Dépendance de l'indice avec la longueur d'onde. Dans le verre, le bleu est plus dévié que le rouge.
F: Loi de Cauchy :: n(\lambda)=A+\frac B{\lambda^2}
W: Les angles se mesurent par rapport à la normale :: Jamais par rapport à la surface.
C: Les deux conditions de la réflexion totale ? :: $n_1>n_2$ et $i_1>i_{lim}$.
Q: Un rayon passe de l'air dans l'eau. Il… :: se rapproche de la normale || s'écarte de la normale || n'est jamais dévié || est totalement réfléchi :: $n_2>n_1$ donc $i_2<i_1$.
Q: Dans un verre d'indice 1,5, la lumière va à… :: $2{,}0\times10^8$ m/s || $3{,}0\times10^8$ m/s || $4{,}5\times10^8$ m/s || $1{,}5\times10^8$ m/s :: $v=c/n$.
X: 1 :: Un rayon arrive de l'air sur l'eau ($n=1{,}33$) avec $i_1=45°$. Angle réfracté ? Et angle limite pour le trajet inverse ? :: Snell-Descartes deux fois. :: $\sin i_2=\frac{\sin45°}{1{,}33}=0{,}532$. ;; $i_2\approx32°$. ;; De l'eau vers l'air : $\sin i_{lim}=\frac1{1{,}33}$, donc $i_{lim}\approx48{,}8°$.
# lu2 :: Lentilles et instruments :: 25
> Former une image nette.
## Lentilles minces
D: Lentille convergente :: Elle rabat les rayons parallèles à l'axe vers son foyer image F'. Bords plus minces que le centre. $f'>0$.
D: Vergence :: $V=\frac1{f'}$, en dioptries (δ), avec $f'$ en mètres.
F: Relation de conjugaison (Descartes) :: \frac1{\overline{OA'}}-\frac1{\overline{OA}}=\frac1{\overline{OF'}}
F: Grandissement :: \gamma=\frac{\overline{A'B'}}{\overline{AB}}=\frac{\overline{OA'}}{\overline{OA}}
S: lentille :: Déplace l'objet : l'image change de place, de taille et de nature
## Les trois rayons à tracer
- Un rayon passant par le centre O n'est pas dévié.
- Un rayon parallèle à l'axe ressort en passant par F'.
- Un rayon passant par F ressort parallèle à l'axe.
D: Image réelle :: Image située après la lentille, qu'on peut projeter sur un écran. Une image virtuelle se voit à travers la lentille mais ne se projette pas.
## L'œil et les instruments
- **Myopie** : l'image se forme avant la rétine, on corrige avec une lentille divergente.
- **Hypermétropie** : l'image se forme après la rétine, on corrige avec une lentille convergente.
F: Grossissement d'une lunette afocale :: |G|=\frac{f'_{\text{objectif}}}{f'_{\text{oculaire}}}
E: Appliquer la conjugaison :: $f'=10$ cm, objet à 30 cm : $\frac1{OA'}=\frac1{10}-\frac1{30}=\frac1{15}$, donc $OA'=15$ cm et $\gamma=-0{,}5$ : image réelle, renversée, deux fois plus petite.
W: OA est négatif :: Les distances sont algébriques. Pour un objet réel, $\overline{OA}<0$.
C: Où placer l'objet pour utiliser une lentille comme une loupe ? :: Entre le foyer objet F et la lentille : l'image est virtuelle, droite et agrandie.
C: Que signifie un grandissement négatif ? :: L'image est renversée. Si $|\gamma|>1$, elle est agrandie.
Q: Une lentille de vergence 5 δ a une focale de… :: 20 cm || 5 cm || 50 cm || 2 cm :: $f'=\frac15=0{,}2$ m.
Q: Un objet à l'infini donne une image… :: dans le plan focal image || à l'infini || au centre optique || dans le plan focal objet :: $\frac1{OA}\to0$ donc $OA'=f'$.
X: 1 :: Un objet de 2,0 cm est à 15 cm d'une lentille de focale 10 cm. Position, taille et nature de l'image ? :: $\overline{OA}=-15$ cm. :: $\frac1{OA'}=\frac1{10}-\frac1{15}=\frac1{30}$, donc $OA'=30$ cm. ;; $\gamma=\frac{30}{-15}=-2$. ;; Image réelle, renversée, de 4,0 cm.
# lu3 :: Ondes, interférences et diffraction :: 30
> Quand lumière + lumière donne de l'ombre.
## Décrire une onde
D: Onde progressive :: Propagation d'une perturbation sans transport de matière, avec transport d'énergie.
F: Longueur d'onde :: \lambda=v\,T=\frac vf
F: Onde progressive sinusoïdale :: s(x,t)=A\cos\left(\omega t-kx+\varphi\right),\quad k=\frac{2\pi}\lambda
S: onde :: Amplitude et longueur d'onde
S: spectre :: Le visible occupe une bande étroite, d'environ 400 à 800 nm
## Interférences
D: Interférences constructives :: Les ondes arrivent en phase : différence de marche $\delta=k\lambda$, $k$ entier.
D: Interférences destructives :: Les ondes arrivent en opposition de phase : $\delta=\left(k+\frac12\right)\lambda$.
F: Interfrange des fentes d'Young :: i=\frac{\lambda D}a
S: young :: Fentes d'Young : des franges régulières sur l'écran
D: Sources cohérentes :: Sources de même fréquence dont le déphasage reste constant. C'est nécessaire pour voir des interférences.
## Diffraction
F: Demi-angle de diffraction par une fente :: \sin\theta\approx\theta=\frac\lambda a
F: Largeur de la tache centrale :: L=\frac{2\lambda D}a
F: Réseau de diffraction (incidence normale) :: a\sin\theta_k=k\lambda
W: La fréquence ne change pas d'un milieu à l'autre :: Seules la vitesse et la longueur d'onde changent : $\lambda=\frac{\lambda_0}n$.
E: Mesurer un cheveu :: Laser à 650 nm, écran à 2,0 m, tache centrale de 3,25 cm : $a=\frac{2\lambda D}L=\frac{2\times650\cdot10^{-9}\times2{,}0}{0{,}0325}=80$ µm.
C: Qu'est-ce que l'effet Doppler ? :: Variation de la fréquence reçue quand la source et l'observateur se déplacent l'un par rapport à l'autre. Plus aigu en approche, plus grave en éloignement.
C: Quand la diffraction est-elle nette ? :: Quand la taille de l'ouverture est comparable à la longueur d'onde, ou jusqu'à environ 100 fois plus grande pour la lumière.
Q: On écarte les deux fentes d'Young. L'interfrange… :: diminue || augmente || ne change pas || s'annule :: $i=\frac{\lambda D}a$.
Q: Le visible a une fréquence de l'ordre de… :: $5\times10^{14}$ Hz || $5\times10^{9}$ Hz || $5\times10^{6}$ Hz || $5\times10^{20}$ Hz :: $\frac{3\times10^8}{600\times10^{-9}}$.
X: 1 :: Fentes espacées de 0,20 mm, écran à 1,5 m, 10 interfranges mesurent 47 mm. Longueur d'onde ? :: $i=4{,}7$ mm. :: $\lambda=\frac{i\,a}D=\frac{4{,}7\cdot10^{-3}\times0{,}20\cdot10^{-3}}{1{,}5}$. ;; $\lambda\approx6{,}27\times10^{-7}$ m. ;; Environ 627 nm : du rouge.
# lu4 :: Lumière et matière :: 25
> Photons, couleurs et spectroscopie.
## Le photon
F: Énergie d'un photon :: E=h\nu=\frac{hc}\lambda\qquad E(\mathrm{eV})\approx\frac{1240}{\lambda(\mathrm{nm})}
D: Effet photoélectrique :: Émission d'électrons par un métal éclairé par une lumière de fréquence suffisante. Expliqué par Einstein en 1905.
F: Bilan de l'effet photoélectrique :: E_{c,max}=h\nu-W_{ext}
D: Dualité onde-corpuscule :: La lumière et la matière montrent selon l'expérience un comportement d'onde ou de particule.
F: Relation de De Broglie :: \lambda=\frac hp
W: Une lumière plus intense n'arrache pas forcément d'électrons :: Sous la fréquence seuil, augmenter l'intensité ajoute des photons, mais chacun reste trop peu énergétique.
## Corps chaud et spectres
F: Loi de Wien :: \lambda_{max}T=2{,}898\times10^{-3}\ \mathrm{m\,K}
F: Loi de Stefan-Boltzmann :: \varphi=\sigma T^4
D: Spectre de raies :: Spectre d'un gaz excité ou traversé par la lumière, avec des longueurs d'onde précises, signature des éléments présents.
## Absorption
F: Loi de Beer-Lambert :: A=\log\frac{I_0}I=\varepsilon\,\ell\,C
D: Absorbance :: Grandeur sans unité, proportionnelle à la concentration de l'espèce colorée pour des solutions diluées.
D: Fluorescence :: Émission de lumière après absorption, à une longueur d'onde plus grande que celle absorbée (décalage de Stokes).
D: Spectroscopie infrarouge :: Elle repère les liaisons chimiques par leurs vibrations. Exemple : C=O vers 1700 cm⁻¹.
E: Température du Soleil :: $\lambda_{max}\approx500$ nm : $T=\frac{2{,}898\cdot10^{-3}}{500\cdot10^{-9}}\approx5800$ K.
C: Pourquoi une solution qui absorbe dans l'orange paraît-elle bleue ? :: On voit la couleur complémentaire de la couleur absorbée.
C: Synthèse additive et soustractive ? :: Additive : lumières rouge, vert, bleu (écrans). Soustractive : filtres ou encres cyan, magenta, jaune (impression).
Q: Quel photon est le plus énergétique ? :: ultraviolet || rouge || infrarouge || micro-onde :: Plus la longueur d'onde est courte, plus l'énergie est grande.
Q: On double la concentration d'une solution diluée. L'absorbance… :: double || est divisée par 2 || quadruple || ne change pas :: Beer-Lambert : $A\propto C$.
X: 1 :: Une solution étalon à $2{,}0\times10^{-4}$ mol/L a $A=0{,}50$. Une inconnue dans la même cuve a $A=0{,}35$. Sa concentration ? :: Proportionnalité. :: $\frac{C}{C_0}=\frac{A}{A_0}=0{,}70$. ;; $C=0{,}70\times2{,}0\times10^{-4}$. ;; $C=1{,}4\times10^{-4}$ mol/L.
X: 2 :: Travail d'extraction du césium : 2,1 eV. Longueur d'onde seuil ? Énergie cinétique maximale à 400 nm ? :: $E=1240/\lambda$. :: $\lambda_s=\frac{1240}{2{,}1}\approx590$ nm. ;; Photon à 400 nm : 3,1 eV. ;; $E_{c,max}=3{,}1-2{,}1=1{,}0$ eV.
`});

COURS.push({id:'co', nom:'Codage et information', sem:2, coul:'#0b7a75', encre:'#fff', t:String.raw`
# co1 :: Représenter les nombres :: 25
> Tout finit en 0 et en 1.
## Bases
D: Bit :: Plus petite unité d'information : 0 ou 1. Un octet vaut 8 bits et code 256 valeurs.
F: Valeur d'un nombre binaire :: (b_{n-1}\dots b_1b_0)_2=\sum_{k=0}^{n-1}b_k2^k
S: binaire :: Touche les bits pour composer un octet
E: Binaire vers décimal :: $(1011)_2=8+0+2+1=11$.
E: Décimal vers binaire :: Divisions par 2, restes lus de bas en haut : $13=6\times2+1$, $6=3\times2+0$, $3=1\times2+1$, $1=0\times2+1$, donc $(1101)_2$.
D: Hexadécimal :: Base 16, chiffres 0 à 9 puis A à F. Un chiffre hexadécimal correspond exactement à 4 bits : $(\mathrm{FF})_{16}=255$.
## Entiers signés et réels
D: Complément à deux :: Codage des entiers signés. Pour obtenir $-x$ : inverser tous les bits de $x$, puis ajouter 1.
F: Plage des entiers signés sur n bits :: -2^{n-1}\ \text{à}\ 2^{n-1}-1
D: Virgule flottante (IEEE 754) :: Un réel est codé par un signe, un exposant et une mantisse. En double précision : 1 + 11 + 52 bits, soit environ 15 à 16 chiffres significatifs.
W: Dépassement de capacité :: Sur 8 bits signés, $127+1$ donne $-128$. Les entiers de Python n'ont pas cette limite, mais ceux de numpy ou du C, si.
C: Combien de valeurs avec $n$ bits ? :: $2^n$
C: Un Kio vaut combien d'octets ? Et un ko ? :: 1 Kio = 1024 octets. 1 ko = 1000 octets.
Q: $(1010\,1100)_2$ en hexadécimal s'écrit… :: AC || CA || 172 || A12 :: $1010=\mathrm A$ et $1100=\mathrm C$.
Q: Combien de bits faut-il au minimum pour coder 100 valeurs ? :: 7 || 6 || 100 || 8 :: $2^6=64<100\le128=2^7$.
X: 1 :: Coder $-20$ sur 8 bits en complément à deux. :: Pars de $+20$. :: $20=(0001\,0100)_2$. ;; Inversion : $1110\,1011$. ;; Ajout de 1 : $1110\,1100$. Vérification : $-128+64+32+8+4=-20$.
# co2 :: Coder le texte, l'image et le son :: 25
> Transformer le monde en fichiers.
## Texte
D: ASCII :: Code de 128 caractères sur 7 bits. « A » vaut 65 et « a » vaut 97. Pas d'accents.
D: UTF-8 :: Encodage d'Unicode sur 1 à 4 octets par caractère, compatible avec l'ASCII. « é » prend 2 octets.
## Image
D: Image matricielle :: Tableau de pixels. Une image vectorielle est décrite par des formes et s'agrandit sans perte.
F: Taille d'une image non compressée :: \text{taille (bits)}=\text{largeur}\times\text{hauteur}\times\text{bits par pixel}
D: Codage RVB :: Couleur codée par trois composantes rouge, vert, bleu, souvent 8 bits chacune : plus de 16 millions de couleurs.
E: Photo 4000 × 3000 en RVB 24 bits :: $12\cdot10^6\times3=36$ Mo sans compression. En JPEG : quelques Mo.
## Son et échantillonnage
S: echant :: Baisse la fréquence d'échantillonnage : le signal reconstruit devient faux
D: Échantillonnage :: Mesure du signal à intervalles réguliers $T_e=\frac1{f_e}$.
D: Quantification :: Arrondi de chaque échantillon à l'un des $2^n$ niveaux disponibles.
F: Théorème de Shannon-Nyquist :: f_e>2f_{max}
D: Repliement de spectre :: Si $f_e<2f_{max}$, des fréquences qui n'existaient pas apparaissent dans le signal numérisé.
F: Débit d'un son numérique :: D=f_e\times n\times\text{nombre de voies}
W: ko, Ko, kb :: Un octet (o, ou B en anglais) vaut 8 bits (b). Un débit de 100 Mbit/s correspond à 12,5 Mo/s.
C: Pourquoi le CD est-il échantillonné à 44,1 kHz ? :: L'oreille perçoit jusqu'à environ 20 kHz : il faut plus de 40 kHz.
Q: Taille d'une minute de son CD (44,1 kHz, 16 bits, stéréo) ? :: environ 10,6 Mo || environ 1,4 Mo || environ 85 Mo || environ 5,3 Mo :: $44\,100\times16\times2\times60=84{,}7$ Mbit, à diviser par 8.
Q: Un signal contient des fréquences jusqu'à 3 kHz. $f_e$ minimale ? :: supérieure à 6 kHz || 3 kHz || 1,5 kHz || 1 kHz :: Shannon-Nyquist.
X: 1 :: Une image en niveaux de gris de 1024 × 768, 8 bits par pixel, est envoyée à 2 Mbit/s. Durée ? :: Tout en bits. :: $1024\times768\times8=6\,291\,456$ bits. ;; $\frac{6{,}29\cdot10^6}{2\cdot10^6}$. ;; Environ 3,1 s.
# co3 :: Information, compression et erreurs :: 25
> Mesurer l'information, la réduire, la protéger.
## Entropie de Shannon
D: Quantité d'information :: $I=-\log_2p$ : un événement rare apporte plus d'information qu'un événement probable.
F: Entropie de Shannon :: H=-\sum_ip_i\log_2p_i\quad\text{(bits par symbole)}
S: entropie :: Entropie d'une source à deux symboles : maximale quand p = 0,5
E: Source à 4 symboles équiprobables :: $H=\log_24=2$ bits par symbole : on ne peut pas faire mieux que 2 bits en moyenne.
## Compression
D: Compression sans perte :: Le fichier d'origine est retrouvé à l'identique (ZIP, PNG, FLAC). L'entropie est la limite en moyenne.
D: Compression avec perte :: Une partie de l'information, peu perceptible, est supprimée (JPEG, MP3).
D: Codage de Huffman :: Code préfixe qui donne des mots courts aux symboles fréquents. On regroupe à chaque étape les deux probabilités les plus faibles.
D: Code préfixe :: Code où aucun mot n'est le début d'un autre. On peut le décoder sans séparateur.
F: Taux de compression :: \tau=\frac{\text{taille d'origine}}{\text{taille compressée}}
## Détecter et corriger
D: Bit de parité :: Bit ajouté pour que le nombre total de 1 soit pair. Il détecte un nombre impair d'erreurs, sans les corriger.
D: Distance de Hamming :: Nombre de positions où deux mots de même longueur diffèrent.
F: Capacité d'un code de distance minimale d :: \text{détecte }d-1\text{ erreurs},\quad \text{corrige }\left\lfloor\frac{d-1}2\right\rfloor
F: Capacité d'un canal (Shannon-Hartley) :: C=B\log_2\left(1+\frac SN\right)
D: Chiffrement symétrique et asymétrique :: Symétrique : une même clé secrète chiffre et déchiffre (AES). Asymétrique : clé publique pour chiffrer, clé privée pour déchiffrer (RSA).
W: Coder n'est pas chiffrer :: Le codage change la représentation, le chiffrement protège la confidentialité.
C: Pourquoi ne peut-on pas compresser deux fois un fichier ZIP avec profit ? :: La redondance a déjà été retirée : le fichier est proche de son entropie.
Q: Distance de Hamming entre 10110 et 11100 ? :: 2 || 1 || 3 || 5 :: Ils diffèrent en positions 2 et 4.
Q: Une source a deux symboles de probabilités 0,5 et 0,5. Son entropie est… :: 1 bit || 0,5 bit || 2 bits || 0 bit :: $-2\times0{,}5\times\log_2 0{,}5$.
X: 1 :: Coder avec Huffman A (0,5), B (0,25), C (0,15), D (0,10). Longueur moyenne ? Comparer à l'entropie. :: Regroupe C et D d'abord. :: C + D = 0,25 ; puis B + CD = 0,5 ; puis A. Codes : A = 0, B = 10, C = 110, D = 111. ;; Longueur moyenne : $0{,}5+0{,}5+0{,}45+0{,}30=1{,}75$ bit. ;; Entropie : $0{,}5+0{,}5+0{,}41+0{,}33\approx1{,}74$ bit : le code est presque optimal.
`});

COURS.push({id:'an', nom:'Anglais scientifique', sem:1, coul:'#ff9cc2', encre:'#330a1b', t:String.raw`
# an1 :: Présenter un travail à l'oral :: 20
> Structure, phrases prêtes à l'emploi et prononciation.
## Structure d'un exposé
- **Hook** : a question, a figure or a short story.
- **Outline** : « First I'll…, then I'll…, and finally I'll… »
- **Body** : methods, results, discussion.
- **Take-home message** then questions.
D: To carry out an experiment :: Réaliser une expérience. « Do an experiment » se dit aussi ; « make an experience » est faux.
D: Take-home message :: Idée principale que le public doit retenir.
D: To highlight :: Mettre en évidence. « These results highlight the role of light. »
D: Outcome :: Résultat, issue d'une étude ou d'un processus.
## Décrire un graphique
S: courbeanglais :: Les verbes pour commenter une courbe
E: Commenter un résultat :: « As shown in Figure 2, the temperature rose sharply between 2 and 4 minutes, then levelled off at 80 °C. »
D: To level off :: Se stabiliser, atteindre un plateau.
D: Steady increase :: Augmentation régulière. « Sharp increase » : augmentation brusque. « Slight increase » : légère.
## Répondre aux questions
E: Gagner du temps :: « That's a good question. » « If I understand correctly, you're asking whether… » « I'm not sure, but my guess would be… »
W: Data est un pluriel en anglais soigné :: « These data show… » dans un article. À l'oral, « the data shows » est courant.
C: Comment se lit $3\times10^{8}$ ? :: « Three times ten to the (power of) eight »
C: Comment se lit $x^2$, $x^3$, $\sqrt x$ ? :: « x squared », « x cubed », « the square root of x »
Q: Quelle phrase est correcte ? :: We carried out an experiment || We made an experience || We did an experience || We realised an experiment :: « Experience » désigne le vécu, « to realise » veut dire se rendre compte.
Q: « The curve peaks at 5 V » signifie… :: la courbe atteint son maximum à 5 V || la courbe commence à 5 V || la courbe chute à 5 V || la courbe est constante à 5 V :: « A peak » est un sommet.
X: 1 :: Traduire : « On a mesuré la tension toutes les dix secondes, puis on a tracé la courbe. » :: « Tracer » se dit « to plot ». :: Mesurer la tension : to measure the voltage. ;; Toutes les dix secondes : every ten seconds. ;; « We measured the voltage every ten seconds, then we plotted the curve. »
# an2 :: Grammaire utile et faux amis :: 20
> Les points qui reviennent dans les copies.
## Temps et voix
- **Present simple** : vérités générales. « Water boils at 100 °C. »
- **Past simple** : ce que tu as fait. « We heated the sample. »
- **Present perfect** : lien avec le présent. « Several studies have shown… »
D: Voix passive :: be + participe passé. « The solution was heated to 60 °C. » Très utilisée dans les méthodes.
E: Hypothèses :: Zero conditional : « If you heat ice, it melts. » First : « If we increase the voltage, the current will rise. » Second : « If we had more time, we would repeat the test. »
W: Present perfect ou past simple :: Avec une date finie (yesterday, in 2019), c'est toujours le past simple.
## Connecteurs
- Ajouter : moreover, in addition
- Opposer : however, whereas, although
- Conséquence : therefore, thus, as a result
- Cause : because of, due to, since
## Faux amis
D: Eventually :: Finalement, à la fin. « Éventuellement » se dit « possibly ».
D: Actually :: En fait, en réalité. « Actuellement » se dit « currently ».
D: Sensible :: Raisonnable. « Sensible » se dit « sensitive ».
D: Evidence :: Des preuves (indénombrable). « Évident » se dit « obvious ».
D: Library :: Bibliothèque. « Librairie » se dit « bookshop ».
D: Physician :: Médecin. « Physicien » se dit « physicist ».
D: To assume :: Supposer. « Assumer » se dit « to take responsibility for ».
C: Vocabulaire du labo : bécher, tube à essai, balance, burette ? :: Beaker, test tube, scale (ou balance), burette.
C: Pluriels irréguliers scientifiques : phenomenon, hypothesis, bacterium, spectrum ? :: Phenomena, hypotheses, bacteria, spectra.
Q: « The detector is sensitive to infrared » signifie que le détecteur est… :: sensible à l'infrarouge || raisonnable || protégé de l'infrarouge || cassé par l'infrarouge :: « Sensitive » veut dire sensible.
Q: Compléter : « The samples ___ analysed in 2024. » :: were || have been || are || was :: Date finie et sujet pluriel : past simple passif.
X: 1 :: Mettre à la voix passive : « The team collected 200 pictures of ducks. » :: Le complément devient sujet. :: Sujet : 200 pictures of ducks. ;; Verbe : were collected. ;; « 200 pictures of ducks were collected by the team. »
`});

COURS.push({id:'sc', nom:'Sens critique et méthode', sem:1, coul:'#d6cdbb', encre:'#26200f', t:String.raw`
# sc1 :: Démarche scientifique et biais :: 20
> Savoir pourquoi on croit quelque chose.
## Démarche
S: demarche :: Un cycle, pas une ligne droite
D: Hypothèse réfutable :: Hypothèse dont on peut dire à l'avance quel résultat la contredirait. Critère de Popper pour distinguer un énoncé scientifique.
D: Groupe témoin :: Groupe traité comme les autres sauf pour le facteur étudié. Il sert de comparaison.
D: Double aveugle :: Ni les participants ni les expérimentateurs ne savent qui reçoit le traitement. Cela limite les biais d'attente.
D: Évaluation par les pairs :: Relecture d'un article par d'autres spécialistes avant publication. Elle réduit les erreurs, sans garantir que tout est vrai.
## Corrélation et causalité
D: Corrélation :: Variation conjointe de deux grandeurs. Elle ne prouve pas que l'une cause l'autre.
D: Facteur de confusion :: Troisième variable qui influence les deux premières et crée une corrélation trompeuse.
E: Glaces et noyades :: Les ventes de glaces et les noyades augmentent ensemble. Facteur de confusion : la chaleur de l'été.
D: Valeur p :: Probabilité d'obtenir un résultat au moins aussi extrême que celui observé **si** l'hypothèse nulle est vraie. Ce n'est pas la probabilité que l'hypothèse soit vraie.
## Biais fréquents
D: Biais de confirmation :: Tendance à chercher et retenir ce qui confirme ce qu'on pense déjà.
D: Biais du survivant :: Conclure à partir des seuls cas qui ont « survécu », en oubliant ceux qui ont disparu des données.
D: Appel à la nature :: Argument fallacieux : « c'est naturel, donc c'est bon ».
W: Un pourcentage sans valeur de départ ne dit rien :: « Risque augmenté de 100 % » peut vouloir dire passer de 1 à 2 cas sur un million.
C: Hiérarchie des preuves, du plus faible au plus solide ? :: Témoignage, étude observationnelle, essai contrôlé randomisé, méta-analyse.
C: 5 questions face à une source ? :: Qui parle ? Avec quelles preuves ? Publié où ? Quel intérêt en jeu ? Que disent les autres sources ?
Q: Quel énoncé est réfutable ? :: Tous les cygnes sont blancs || Un dragon invisible et indétectable vit ici || Il pleuvra ou il ne pleuvra pas || Tout arrive pour une raison :: Un seul cygne noir suffit à le contredire.
Q: Une étude trouve que les gros lecteurs ont de meilleures notes. On peut conclure… :: à une corrélation || que lire augmente les notes || que les bonnes notes font lire || que la lecture est inutile :: Il faudrait contrôler d'autres facteurs, comme le milieu social.
X: 1 :: Une publicité affirme : « 9 utilisateurs sur 10 dorment mieux avec notre tisane ». Donner trois critiques. :: Pense à l'échantillon et au témoin. :: Combien de personnes, et choisies comment ? L'échantillon peut être minuscule ou fait de clients satisfaits. ;; Il n'y a pas de groupe témoin : effet placebo ou amélioration spontanée possibles. ;; « Dormir mieux » est subjectif, non mesuré, et l'annonceur a un intérêt financier.
# sc2 :: Méthode pour les partiels :: 20
> Des points faciles, dans toutes les matières.
## Réviser efficacement
D: Rappel actif (active recall) :: Se tester de mémoire au lieu de relire. C'est le principe des flashcards.
D: Répétition espacée :: Revoir une notion à intervalles croissants (1, 3, 7, 14 jours…), juste avant de l'oublier.
D: Entrelacement :: Alterner plusieurs types d'exercices ou matières dans une même séance, pour apprendre à choisir la méthode.
S: oubli :: Chaque révision ralentit l'oubli
- Une séance : 25 minutes de travail, 5 minutes de pause.
- Refais les TD **sans** regarder la correction, puis compare.
- Fais au moins une annale en temps réel.
## Le jour J
- Lis tout le sujet pendant 5 minutes et repère les questions faciles.
- Répartis le temps selon le barème : sur 2 h notées sur 20, 1 point = 6 minutes.
- Écris l'expression littérale, puis l'application numérique, puis l'unité.
- Garde 10 minutes pour relire : homogénéité, signe, ordre de grandeur.
E: Une réponse de physique complète :: « D'après la conservation de l'énergie mécanique (pas de frottement), $v=\sqrt{2gh}$. A.N. : $v=\sqrt{2\times9{,}8\times5}=9{,}9\ \mathrm{m\,s^{-1}}$. »
W: Ne reste pas bloqué :: Au bout de 5 minutes sans avancer, passe à la suite en admettant le résultat. Dis-le clairement sur la copie.
## Compte rendu de TP
D: Structure IMRaD :: Introduction, Méthodes, Résultats and Discussion : plan standard d'un article ou d'un compte rendu.
C: Que doit porter un graphique de TP ? :: Un titre, les grandeurs et unités sur les axes, une échelle adaptée, les barres d'incertitude, et le modèle si on en ajuste un.
Q: La méthode la plus efficace pour mémoriser est en général… :: se tester à intervalles espacés || relire plusieurs fois le cours || surligner || recopier le cours :: Les études sur l'apprentissage donnent l'avantage au test et à l'espacement.
Q: Un examen dure 1 h 30, noté sur 20. Temps pour une question à 4 points ? :: 18 min || 4 min || 30 min || 9 min :: $\frac{90}{20}=4{,}5$ min par point.
X: 1 :: Tu trouves une masse d'électron de $9{,}1\times10^{31}$ kg. Que fais-tu ? :: Ordre de grandeur. :: C'est plus lourd que le Soleil ($2\times10^{30}$ kg) : impossible. ;; L'erreur probable est un signe d'exposant. ;; La bonne valeur est $9{,}1\times10^{-31}$ kg. Si tu ne trouves pas l'erreur, signale sur la copie que le résultat est aberrant.
`});

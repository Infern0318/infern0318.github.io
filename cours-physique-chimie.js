COURS.push({id:'ph', nom:'Physique', sem:1, coul:'#ff6a1a', encre:'#1a0c02', t:String.raw`
# ph1 :: Grandeurs, dimensions et incertitudes :: 20
> Avant de calculer, on vérifie que ça peut avoir un sens.
## Dimensions
D: Dimension d'une grandeur :: Nature physique d'une grandeur, indépendante de l'unité choisie. Les 7 dimensions de base sont M, L, T, I, Θ, N et J.
F: Dimension d'une force :: [F]=M\,L\,T^{-2}
F: Dimension d'une énergie :: [E]=M\,L^2\,T^{-2}
D: Équation homogène :: Équation dont les deux membres ont la même dimension. Une équation non homogène est forcément fausse.
W: L'argument de exp, ln, sin, cos est sans dimension :: $e^{-t/\tau}$ est correct, $e^{-t}$ ne l'est pas si $t$ est un temps.
E: Retrouver la période d'un pendule :: On cherche $T=k\,\ell^ag^b$. $[g]=LT^{-2}$ donc $T^1=L^{a+b}T^{-2b}$ : $b=-\frac12$, $a=\frac12$, d'où $T=k\sqrt{\ell/g}$.
## Mesures et incertitudes
D: Incertitude-type de type A :: Évaluée par la statistique sur une série de mesures répétées : $u=\frac{s}{\sqrt n}$.
D: Incertitude-type de type B :: Évaluée autrement que par la statistique (notice, graduation). Pour une demi-étendue $a$ et une loi uniforme : $u=\frac a{\sqrt3}$.
F: Propagation pour une somme ou une différence :: u(x\pm y)=\sqrt{u(x)^2+u(y)^2}
F: Propagation pour un produit ou un quotient :: \frac{u(z)}{z}=\sqrt{\left(\frac{u(x)}x\right)^2+\left(\frac{u(y)}y\right)^2}
F: Écart normalisé (z-score) :: E_N=\frac{|x_1-x_2|}{\sqrt{u(x_1)^2+u(x_2)^2}}
C: À partir de quand deux mesures sont-elles jugées incompatibles ? :: Par convention quand l'écart normalisé dépasse 2.
C: Comment écrire un résultat de mesure ? :: Valeur ± incertitude avec l'unité, et le dernier chiffre de la valeur au même rang que celui de l'incertitude. Exemple : $g=9{,}81\pm0{,}03\ \mathrm{m\,s^{-2}}$.
Q: Quelle est la dimension d'une pression ? :: $ML^{-1}T^{-2}$ || $MLT^{-2}$ || $ML^2T^{-2}$ || $ML^{-2}T^{-1}$ :: Force divisée par surface : $MLT^{-2}/L^2$.
Q: $72\ \mathrm{km/h}$ valent… :: 20 m/s || 25,9 m/s || 7,2 m/s || 259 m/s :: On divise par 3,6.
X: 1 :: La relation $v^2=2gh$ est-elle homogène ? :: Écris la dimension de chaque membre. :: $[v^2]=L^2T^{-2}$. ;; $[gh]=LT^{-2}\times L=L^2T^{-2}$. ;; Les deux membres ont la même dimension : la relation est homogène.
X: 2 :: On mesure $U=5{,}00\pm0{,}05\ \mathrm V$ et $I=20{,}0\pm0{,}4\ \mathrm{mA}$ (incertitudes-types). Donner $R$ avec son incertitude. :: Quotient : ajoute les incertitudes relatives au carré. :: $R=\frac{5{,}00}{0{,}0200}=250\ \Omega$. ;; Incertitudes relatives : 1 % et 2 %, donc $\sqrt{1^2+2^2}\approx2{,}24\,\%$. ;; $u(R)\approx5{,}6\ \Omega$, soit $R=250\pm6\ \Omega$.
# ph9 :: Électrostatique :: 25
> Les charges au repos : force, champ et potentiel.
## Force et champ
F: Loi de Coulomb :: F=\frac1{4\pi\varepsilon_0}\frac{|q_1q_2|}{r^2}\qquad\frac1{4\pi\varepsilon_0}\approx9{,}0\times10^9\ \mathrm{N\,m^2\,C^{-2}}
F: Champ créé par une charge ponctuelle :: \vec E=\frac1{4\pi\varepsilon_0}\frac q{r^2}\,\vec u_r
F: Force sur une charge dans un champ :: \vec F=q\vec E
S: champ :: Lignes de champ d'un dipôle : elles vont de + vers −
D: Principe de superposition des champs :: Le champ créé par plusieurs charges est la somme **vectorielle** des champs créés par chacune.
D: Ligne de champ :: Courbe tangente en chaque point au champ électrique. Elle part des charges positives et arrive aux charges négatives.
## Potentiel
F: Potentiel d'une charge ponctuelle :: V=\frac1{4\pi\varepsilon_0}\frac qr
F: Énergie potentielle électrique :: E_p=qV
D: Surface équipotentielle :: Surface où $V$ est constant. Elle est perpendiculaire aux lignes de champ, qui descendent les potentiels.
F: Théorème de Gauss :: \oint\vec E\cdot d\vec S=\frac{Q_{int}}{\varepsilon_0}
F: Condensateur plan :: E=\frac Ud,\qquad C=\frac{\varepsilon_0S}d
E: Dans l'atome d'hydrogène :: À 53 pm, proton et électron s'attirent avec $F=\frac{9{,}0\cdot10^9\times(1{,}6\cdot10^{-19})^2}{(5{,}3\cdot10^{-11})^2}\approx8{,}2\times10^{-8}$ N, environ $10^{39}$ fois l'attraction gravitationnelle.
W: Champ nul ne veut pas dire potentiel nul :: Au milieu de deux charges égales, $\vec E=\vec 0$ mais $V\ne0$.
C: Champ électrique dans un conducteur à l'équilibre ? :: Nul. Les charges se placent en surface et le potentiel est uniforme (cage de Faraday).
Q: On triple la distance entre deux charges. La force est… :: divisée par 9 || divisée par 3 || multipliée par 3 || inchangée :: Elle varie en $\frac1{r^2}$.
Q: Un électron placé dans un champ $\vec E$ subit une force… :: opposée à $\vec E$ || dans le sens de $\vec E$ || perpendiculaire à $\vec E$ || nulle :: Sa charge est négative.
X: 1 :: Deux charges de 2,0 µC et −3,0 µC sont à 30 cm. Force ? Attraction ou répulsion ? :: Loi de Coulomb, en unités SI. :: $F=9{,}0\cdot10^9\times\frac{2{,}0\cdot10^{-6}\times3{,}0\cdot10^{-6}}{0{,}30^2}$. ;; $F=0{,}60$ N. ;; Signes opposés : les charges s'attirent.
X: 2 :: Un électron part du repos et traverse une tension de 100 V. Vitesse finale ? ($m=9{,}1\times10^{-31}$ kg) :: Conservation de l'énergie. :: $\frac12mv^2=eU$. ;; $v=\sqrt{\frac{2\times1{,}6\cdot10^{-19}\times100}{9{,}1\cdot10^{-31}}}$. ;; $v\approx5{,}9\times10^6$ m/s, soit 2 % de la vitesse de la lumière.
# ph10 :: Mécanique des fluides :: 25
> Pression, flottaison et écoulements.
## Fluide au repos
F: Pression :: P=\frac FS\qquad1\ \mathrm{bar}=10^5\ \mathrm{Pa}
F: Loi de l'hydrostatique :: P(h)=P_0+\rho gh
D: Principe de Pascal :: Une variation de pression en un point d'un liquide incompressible au repos se transmet intégralement à tout le liquide. C'est le principe de la presse hydraulique.
D: Condition de flottaison :: Un corps homogène flotte si sa masse volumique est inférieure à celle du fluide. À l'équilibre, le poids du fluide déplacé est égal au poids du corps.
E: Iceberg :: Fraction immergée : $\frac{\rho_{glace}}{\rho_{mer}}=\frac{917}{1025}\approx89\,\%$.
## Fluide en mouvement
F: Conservation du débit volumique :: D_v=S_1v_1=S_2v_2
F: Relation de Bernoulli :: P+\tfrac12\rho v^2+\rho gz=\text{constante}
D: Hypothèses de Bernoulli :: Fluide parfait (sans viscosité), incompressible, en écoulement stationnaire, le long d'une ligne de courant.
F: Formule de Torricelli :: v=\sqrt{2gh}
F: Nombre de Reynolds :: Re=\frac{\rho vL}\eta
D: Écoulement laminaire ou turbulent :: Laminaire : couches régulières. Turbulent : tourbillons. Dans une conduite, la transition se fait vers $Re\approx2000$ à $3000$.
W: Là où ça va vite, la pression baisse :: À altitude constante, $P+\frac12\rho v^2$ est constant : c'est l'effet Venturi.
C: De combien augmente la pression tous les 10 m sous l'eau ? :: Environ 1 bar.
Q: Un tuyau voit son diamètre divisé par 2. La vitesse de l'eau est… :: multipliée par 4 || multipliée par 2 || divisée par 2 || divisée par 4 :: La section est divisée par 4.
Q: La pression au fond d'un récipient ouvert dépend… :: de la hauteur de liquide || de la forme du récipient || de la masse totale de liquide || de la surface du fond :: $P=P_0+\rho gh$.
X: 1 :: Une presse hydraulique a des pistons de 10 cm² et 500 cm². On pousse avec 100 N sur le petit. Force sur le grand ? :: Même pression des deux côtés. :: $\frac{F_1}{S_1}=\frac{F_2}{S_2}$. ;; $F_2=100\times\frac{500}{10}$. ;; $F_2=5000$ N. Mais le grand piston avance 50 fois moins : le travail est conservé.
X: 2 :: De l'eau circule à 1,5 m/s dans un tube horizontal de 4 cm de diamètre qui se resserre à 2 cm. Chute de pression ? :: Débit, puis Bernoulli. :: $v_2=1{,}5\times4=6{,}0$ m/s. ;; $P_1-P_2=\frac12\rho(v_2^2-v_1^2)=500\times(36-2{,}25)$. ;; Environ 16,9 kPa, soit 0,17 bar.
`});

COURS.push({id:'me', nom:'Mécanique', sem:1, coul:'#b9ee45', encre:'#0a0a12', t:String.raw`
# ph2 :: Cinématique du point :: 25
> Décrire un mouvement sans se demander ce qui le provoque.
## Position, vitesse, accélération
D: Référentiel :: Solide de référence muni d'une horloge, par rapport auquel on étudie un mouvement.
F: Vecteur vitesse :: \vec v=\frac{d\overrightarrow{OM}}{dt}
F: Vecteur accélération :: \vec a=\frac{d\vec v}{dt}=\frac{d^2\overrightarrow{OM}}{dt^2}
La vitesse est toujours tangente à la trajectoire. L'accélération pointe vers l'intérieur de la courbure.
## Mouvements à connaître
F: Mouvement uniformément accéléré :: v(t)=at+v_0,\qquad x(t)=\tfrac12at^2+v_0t+x_0
F: Accélération dans un mouvement circulaire (Frenet) :: \vec a=\frac{dv}{dt}\,\vec T+\frac{v^2}R\,\vec N
F: Vitesse angulaire :: v=R\omega,\qquad T=\frac{2\pi}\omega
F: Vitesse et accélération en coordonnées polaires :: \vec v=\dot r\,\vec u_r+r\dot\theta\,\vec u_\theta,\quad \vec a=(\ddot r-r\dot\theta^2)\vec u_r+(r\ddot\theta+2\dot r\dot\theta)\vec u_\theta
S: projectile :: Tir sans frottement : règle l'angle et observe la portée
F: Portée d'un tir depuis le sol :: d=\frac{v_0^2\sin2\alpha}g
W: Uniforme ne veut pas dire sans accélération :: Dans un mouvement circulaire uniforme, la norme de la vitesse est constante mais sa direction change : $a=\frac{v^2}R\neq0$.
E: Virage :: Une voiture prend un virage de rayon 50 m à 15 m/s : $a=\frac{225}{50}=4{,}5\ \mathrm{m\,s^{-2}}$, vers le centre.
C: Pour quel angle la portée est-elle maximale (sans frottement, depuis le sol) ? :: 45°.
C: Que vaut $\vec a\cdot\vec v$ si le mouvement est accéléré ? :: Positif. Négatif si le mouvement est ralenti, nul s'il est uniforme.
Q: Un objet lâché sans vitesse tombe 20 m ($g=10\ \mathrm{m\,s^{-2}}$). La durée est… :: 2 s || 4 s || 1 s || 20 s :: $t=\sqrt{2h/g}=\sqrt4$.
Q: Au sommet d'un tir parabolique… :: la composante verticale de la vitesse est nulle || la vitesse est nulle || l'accélération est nulle || l'accélération est horizontale :: La composante horizontale subsiste et $\vec a=\vec g$ tout le temps.
X: 1 :: Un train à 30 m/s freine à $-0{,}5\ \mathrm{m\,s^{-2}}$. Distance d'arrêt ? :: $v^2-v_0^2=2a\,\Delta x$. :: À l'arrêt $v=0$, donc $\Delta x=\frac{-v_0^2}{2a}$. ;; $\Delta x=\frac{900}{1}=900\ \mathrm m$. ;; La durée est $\frac{30}{0{,}5}=60\ \mathrm s$.
X: 2 :: Établir l'équation de la trajectoire d'un projectile lancé de l'origine avec $v_0$ et un angle $\alpha$. :: Intègre $\vec a=\vec g$, puis élimine $t$. :: $a_x=0$, $a_y=-g$ donnent $x=v_0\cos\alpha\,t$ et $y=-\frac12gt^2+v_0\sin\alpha\,t$. ;; $t=\frac x{v_0\cos\alpha}$. ;; $y=-\frac{g}{2v_0^2\cos^2\alpha}x^2+x\tan\alpha$ : une parabole.
# ph3 :: Dynamique et lois de Newton :: 30
> Relier les forces au mouvement.
## Les trois lois
D: Première loi de Newton (inertie) :: Dans un référentiel galiléen, un point isolé ou pseudo-isolé est au repos ou en mouvement rectiligne uniforme.
F: Deuxième loi de Newton :: \sum\vec F=\frac{d\vec p}{dt}=m\vec a\qquad(m\text{ constante})
D: Troisième loi de Newton (actions réciproques) :: Si A exerce une force sur B, B exerce sur A une force opposée : $\vec F_{A/B}=-\vec F_{B/A}$. Ces deux forces s'appliquent à deux corps différents.
D: Référentiel galiléen :: Référentiel dans lequel la première loi de Newton est vérifiée. Le référentiel terrestre l'est de façon approchée pour des expériences courtes.
## Forces usuelles
F: Poids :: \vec P=m\vec g
F: Interaction gravitationnelle :: F=G\frac{m_1m_2}{r^2}
F: Force de rappel d'un ressort :: \vec F=-k(\ell-\ell_0)\,\vec u
F: Poussée d'Archimède :: \vec\Pi=-\rho_{\text{fluide}}V_{\text{immergé}}\,\vec g
F: Frottement solide (Coulomb) :: \text{glissement : }T=f\,N\qquad\text{adhérence : }T\le f_sN
F: Frottement fluide à faible vitesse :: \vec f=-\alpha\,\vec v
S: planincline :: Plan incliné : poids, réaction normale et frottement
## Méthode en 5 étapes
- Système étudié.
- Référentiel, supposé galiléen.
- Bilan des forces avec un schéma.
- Deuxième loi, projetée sur des axes bien choisis.
- Intégration avec les conditions initiales.
E: Plan incliné sans frottement :: En projetant sur la pente d'angle $\alpha$ : $ma=mg\sin\alpha$, donc $a=g\sin\alpha$. La masse n'intervient pas.
W: La réaction normale n'est pas toujours égale au poids :: Sur un plan incliné, $N=mg\cos\alpha$.
C: Vitesse limite d'une chute avec frottement $\vec f=-\alpha\vec v$ ? :: Quand $a=0$ : $v_{\lim}=\frac{mg}\alpha$.
Q: Un livre est posé sur une table. La force opposée au poids au sens de la 3e loi est… :: la force exercée par le livre sur la Terre || la réaction de la table || le frottement || la force du livre sur la table :: Les forces réciproques sont de même nature et s'exercent entre les deux mêmes corps.
Q: Une masse de 2 kg subit une force résultante de 10 N. Son accélération est… :: $5\ \mathrm{m\,s^{-2}}$ || $20\ \mathrm{m\,s^{-2}}$ || $0{,}2\ \mathrm{m\,s^{-2}}$ || $9{,}8\ \mathrm{m\,s^{-2}}$ :: $a=F/m$.
X: 1 :: Un bloc glisse sur un plan incliné à 30° avec un coefficient $f=0{,}2$. Calculer son accélération ($g=9{,}8$). :: Projette sur la normale puis sur la pente. :: Normale : $N=mg\cos30°$. Donc $T=f\,mg\cos30°$. ;; Pente : $a=g(\sin30°-f\cos30°)=9{,}8\,(0{,}5-0{,}173)$. ;; $a\approx3{,}2\ \mathrm{m\,s^{-2}}$.
X: 2 :: Une bille part du repos dans un fluide avec $\vec f=-\alpha\vec v$ (Archimède négligé). Donner $v(t)$. :: Mets l'équation sous la forme $\dot v+\frac v\tau=g$. :: $m\dot v=mg-\alpha v$, donc $\dot v+\frac v\tau=g$ avec $\tau=\frac m\alpha$. ;; Solution : $v=Ce^{-t/\tau}+g\tau$, et $v(0)=0$ donne $C=-g\tau$. ;; $v(t)=\frac{mg}\alpha\left(1-e^{-t/\tau}\right)$.
# ph4 :: Travail et énergie mécanique :: 25
> Un bilan entre deux instants remplace souvent une équation différentielle.
## Travail et puissance
F: Travail d'une force constante :: W_{AB}(\vec F)=\vec F\cdot\overrightarrow{AB}=F\,AB\cos\theta
F: Puissance :: P=\frac{\delta W}{dt}=\vec F\cdot\vec v
D: Travail moteur ou résistant :: Moteur si $W>0$ (la force aide le mouvement), résistant si $W<0$. Une force perpendiculaire au déplacement ne travaille pas.
## Énergies
F: Énergie cinétique :: E_c=\tfrac12mv^2
F: Théorème de l'énergie cinétique :: \Delta E_c=\sum W(\vec F)
D: Force conservative :: Force dont le travail ne dépend pas du chemin suivi. Elle dérive d'une énergie potentielle : $W_{AB}=-\Delta E_p$.
F: Énergies potentielles :: E_{p,\text{pesanteur}}=mgz,\qquad E_{p,\text{élastique}}=\tfrac12k(\ell-\ell_0)^2
F: Énergie mécanique :: E_m=E_c+E_p,\qquad \Delta E_m=W(\vec F_{\text{non conservatives}})
S: puits :: Équilibre stable au fond d'un puits de potentiel, instable au sommet d'une bosse
D: Équilibre stable :: Minimum local de l'énergie potentielle : $\frac{dE_p}{dx}=0$ et $\frac{d^2E_p}{dx^2}>0$.
E: Chute libre :: De la hauteur $h$ sans vitesse : $mgh=\frac12mv^2$ donc $v=\sqrt{2gh}$. Pour 5 m : $v\approx9{,}9$ m/s.
W: Conserver l'énergie mécanique a une condition :: Il faut que les forces non conservatives (frottements) ne travaillent pas.
C: Unité et équivalence du kilowattheure ? :: $1\ \mathrm{kWh}=3{,}6\times10^6\ \mathrm J$.
Q: Si la vitesse double, l'énergie cinétique est multipliée par… :: 4 || 2 || 8 || $\sqrt2$ :: $E_c$ dépend de $v^2$.
Q: Le travail de la réaction normale lors d'un glissement sur un sol fixe est… :: nul || positif || négatif || égal au poids fois la distance :: Elle est perpendiculaire au déplacement.
X: 1 :: Une skieuse de 60 kg part du repos et descend un dénivelé de 40 m. Elle arrive à 20 m/s. Quelle énergie a été dissipée ? ($g=9{,}8$) :: Variation d'énergie mécanique. :: Énergie potentielle perdue : $60\times9{,}8\times40=23\,520\ \mathrm J$. ;; Énergie cinétique gagnée : $\frac12\times60\times400=12\,000\ \mathrm J$. ;; Énergie dissipée : $11\,520\ \mathrm J\approx11{,}5\ \mathrm{kJ}$.
X: 2 :: Une bille est lâchée d'une hauteur $h$ sur un rail finissant en boucle verticale de rayon $R$. Hauteur minimale pour faire le tour sans frottement ? :: Au sommet, à la limite du contact, $N=0$. :: Au sommet, $N=0$ donne $mg=\frac{mv^2}R$, donc $v^2=gR$. ;; Conservation : $mgh=mg(2R)+\frac12mgR$. ;; $h=\frac52R$.
# ph5 :: Oscillateurs :: 25
> Pendule, ressort, circuit : la même équation partout.
## Oscillateur harmonique
F: Équation de l'oscillateur harmonique :: \ddot x+\omega_0^2x=0\ \Rightarrow\ x(t)=A\cos(\omega_0t+\varphi)
F: Masse-ressort :: \omega_0=\sqrt{\frac km},\qquad T_0=2\pi\sqrt{\frac mk}
F: Pendule simple (petits angles) :: \omega_0=\sqrt{\frac g\ell},\qquad T_0=2\pi\sqrt{\frac\ell g}
S: pendule :: Pendule simple : le poids ramène la masse vers l'équilibre
D: Isochronisme :: Propriété d'un oscillateur dont la période ne dépend pas de l'amplitude. Vrai pour le pendule seulement aux petits angles.
## Oscillateur amorti
F: Équation avec amortissement :: \ddot x+\frac{\omega_0}Q\dot x+\omega_0^2x=0
S: amorti :: Change le facteur de qualité Q pour voir les trois régimes
D: Régime pseudo-périodique :: $Q>\frac12$ : le système oscille avec une amplitude qui décroît.
D: Régime critique :: $Q=\frac12$ : retour à l'équilibre le plus rapide sans osciller.
D: Régime apériodique :: $Q<\frac12$ : retour lent à l'équilibre, sans oscillation.
D: Résonance :: Réponse maximale d'un oscillateur forcé quand la fréquence d'excitation est proche de sa fréquence propre.
E: Longueur d'un pendule battant la seconde :: Pour $T_0=2$ s : $\ell=g\left(\frac{T_0}{2\pi}\right)^2=9{,}81\times0{,}1013\approx0{,}99$ m.
C: Répartition de l'énergie d'un oscillateur harmonique ? :: $E_c$ et $E_p$ s'échangent, leur somme $\frac12kA^2$ est constante.
Q: Si on quadruple la masse accrochée au ressort, la période est… :: doublée || quadruplée || divisée par 2 || inchangée :: $T\propto\sqrt m$.
Q: Sur la Lune, où $g$ est plus faible, un pendule oscille… :: plus lentement || plus vite || à la même vitesse || pas du tout :: $T=2\pi\sqrt{\ell/g}$ augmente quand $g$ diminue.
X: 1 :: Un ressort vertical s'allonge de 5,0 cm sous une masse de 200 g. Trouver $k$ puis $T_0$ ($g=9{,}8$). :: Équilibre : $mg=k\,\Delta\ell$. :: $k=\frac{0{,}200\times9{,}8}{0{,}050}=39{,}2\ \mathrm{N\,m^{-1}}$. ;; $T_0=2\pi\sqrt{\frac{0{,}200}{39{,}2}}$. ;; $T_0\approx0{,}45\ \mathrm s$.
# ph6 :: Quantité de mouvement et chocs :: 25
> Dans un choc, les forces sont inconnues, mais le bilan reste simple.
## Quantité de mouvement
F: Quantité de mouvement :: \vec p=m\vec v
D: Conservation de la quantité de mouvement :: Dans un référentiel galiléen, la quantité de mouvement totale d'un système isolé ou pseudo-isolé reste constante.
D: Centre de masse :: Point $G$ défini par $M\,\overrightarrow{OG}=\sum m_i\,\overrightarrow{OM_i}$. Il se déplace comme si toute la masse et toutes les forces extérieures y étaient réunies.
F: Impulsion d'une force :: \Delta\vec p=\int_{t_1}^{t_2}\vec F\,dt
## Les deux types de chocs
S: choc :: Avant et après un choc mou : les deux corps repartent ensemble
D: Choc élastique :: Choc qui conserve la quantité de mouvement **et** l'énergie cinétique totale.
D: Choc inélastique :: Choc qui conserve la quantité de mouvement mais pas l'énergie cinétique. Il est parfaitement mou si les corps restent collés.
F: Vitesse après un choc mou :: \vec v'=\frac{m_1\vec v_1+m_2\vec v_2}{m_1+m_2}
F: Choc élastique frontal, cible au repos :: v_1'=\frac{m_1-m_2}{m_1+m_2}v_1,\qquad v_2'=\frac{2m_1}{m_1+m_2}v_1
E: Pendule de Newton :: Les billes ont la même masse : $v_1'=0$ et $v_2'=v_1$. La première s'arrête et la dernière part avec la même vitesse.
E: Recul d'une arme :: Fusil de 4,0 kg, balle de 8,0 g à 800 m/s : $V=\frac{0{,}0080\times800}{4{,}0}=1{,}6$ m/s vers l'arrière.
W: L'énergie cinétique perdue ne disparaît pas :: Dans un choc mou, elle est convertie en chaleur, en déformation et en son.
C: Pourquoi un airbag protège-t-il ? :: La variation $\Delta p$ est la même, mais elle est étalée sur une durée plus longue : la force moyenne $F=\frac{\Delta p}{\Delta t}$ est plus faible.
C: Principe de la propulsion d'une fusée ? :: La fusée éjecte du gaz vers l'arrière. Par conservation de la quantité de mouvement, elle est poussée vers l'avant, même dans le vide.
Q: Un choc élastique conserve… :: la quantité de mouvement et l'énergie cinétique || seulement l'énergie cinétique || seulement la quantité de mouvement || la vitesse de chaque corps :: C'est la définition d'un choc élastique.
Q: Deux patineurs immobiles se repoussent. Leur quantité de mouvement totale est ensuite… :: nulle || double || égale à celle du plus lourd || négative :: Elle était nulle au départ et le système est pseudo-isolé.
X: 1 :: Une voiture de 1000 kg à 20 m/s percute une voiture arrêtée de 1500 kg. Elles restent accrochées. Vitesse commune et énergie cinétique dissipée ? :: Choc mou. :: $v'=\frac{1000\times20}{2500}=8{,}0$ m/s. ;; Avant : $\frac12\times1000\times400=200$ kJ. Après : $\frac12\times2500\times64=80$ kJ. ;; Énergie dissipée : 120 kJ, soit 60 %.
X: 2 :: Pendule balistique : une balle de masse $m$ et de vitesse $v$ se plante dans un bloc de masse $M$ suspendu, qui monte de $h$. Exprimer $v$. :: Deux étapes : choc, puis montée. :: Choc mou : $mv=(m+M)V$. ;; Montée, énergie mécanique conservée : $V=\sqrt{2gh}$. ;; $v=\frac{m+M}m\sqrt{2gh}$. On ne peut pas appliquer la conservation de l'énergie pendant le choc.
# ph7 :: Moments et rotation :: 30
> Pour la rotation, le moment joue le rôle de la force.
## Moment d'une force
F: Moment d'une force en O :: \vec{\mathcal M}_O(\vec F)=\overrightarrow{OM}\wedge\vec F
F: Norme du moment :: \mathcal M=F\,d\qquad d=\text{bras de levier}
D: Bras de levier :: Distance entre l'axe et la droite d'action de la force. Une force dont la droite passe par l'axe a un moment nul.
## Moment cinétique
F: Moment cinétique d'un point :: \vec L_O=\overrightarrow{OM}\wedge m\vec v
F: Théorème du moment cinétique :: \frac{d\vec L_O}{dt}=\sum\vec{\mathcal M}_O(\vec F)\qquad(O\text{ fixe})
D: Conservation du moment cinétique :: Si la somme des moments est nulle, $\vec L$ est constant. C'est le cas pour une force centrale, toujours dirigée vers $O$.
## Solide en rotation autour d'un axe fixe
F: Moment d'inertie :: J=\sum m_ir_i^2\qquad L=J\omega
F: Loi de la rotation :: J\,\ddot\theta=\sum\mathcal M
F: Énergie cinétique de rotation :: E_c=\tfrac12J\omega^2
- Anneau : $J=mR^2$
- Disque ou cylindre plein : $J=\frac12mR^2$
- Boule pleine : $J=\frac25mR^2$
- Tige, axe au milieu : $J=\frac1{12}m\ell^2$
E: La patineuse :: Elle ramène les bras : $J$ passe de 4,0 à 1,6 kg·m². $J\omega$ est constant, donc $\omega$ passe de 2,0 à 5,0 rad/s.
W: Le moment d'inertie dépend de l'axe :: Une tige tourne plus difficilement autour de son extrémité ($\frac13m\ell^2$) que de son milieu ($\frac1{12}m\ell^2$).
C: Quels sont les équivalents en rotation de $m$, $v$, $F$ et $p$ ? :: $J$, $\omega$, $\mathcal M$ et $L$.
C: Pourquoi la poignée d'une porte est-elle loin des gonds ? :: Pour augmenter le bras de levier : la même force donne un moment plus grand.
Q: Une force de 20 N est appliquée perpendiculairement au bout d'une clé de 30 cm. Son moment vaut… :: 6 N·m || 600 N·m || 0,6 N·m || 66 N·m :: $20\times0{,}30$.
Q: À même masse et même rayon, qui arrive en premier en bas d'une pente en roulant sans glisser ? :: la boule pleine || le cylindre plein || l'anneau || ils arrivent ensemble :: Son moment d'inertie est le plus petit : moins d'énergie part dans la rotation.
X: 1 :: Retrouver l'équation du pendule simple avec le théorème du moment cinétique. :: La tension passe par $O$. :: $L=m\ell^2\dot\theta$. Le moment de la tension est nul, celui du poids vaut $-mg\ell\sin\theta$. ;; $m\ell^2\ddot\theta=-mg\ell\sin\theta$. ;; $\ddot\theta+\frac g\ell\sin\theta=0$, soit $\ddot\theta+\frac g\ell\theta=0$ aux petits angles.
X: 2 :: Un cylindre plein roule sans glisser sur une pente d'angle $\alpha$. Trouver son accélération par l'énergie. :: $v=R\omega$ et le frottement ne travaille pas. :: $E_c=\frac12mv^2+\frac12\cdot\frac12mR^2\cdot\frac{v^2}{R^2}=\frac34mv^2$. ;; Conservation : $\frac34mv^2-mgx\sin\alpha=\text{cste}$, dérivée : $\frac32mva=mgv\sin\alpha$. ;; $a=\frac23g\sin\alpha$, moins que les $g\sin\alpha$ d'un glissement sans frottement.
# ph8 :: Gravitation, planètes et satellites :: 25
> La même loi fait tomber une pomme et tourner la Lune.
## Force et champ
F: Champ de gravitation :: g(r)=\frac{GM}{r^2}\qquad G=6{,}67\times10^{-11}\ \mathrm{N\,m^2\,kg^{-2}}
F: Énergie potentielle de gravitation :: E_p=-\frac{GMm}r
D: Force centrale :: Force dont la droite d'action passe toujours par un point fixe. Le mouvement est alors plan et suit la loi des aires.
## Lois de Kepler
S: kepler :: Loi des aires : les deux secteurs colorés sont balayés en des durées égales
D: Première loi de Kepler :: Les planètes décrivent des ellipses dont le Soleil occupe un foyer.
D: Deuxième loi de Kepler (loi des aires) :: Le segment Soleil-planète balaie des aires égales en des durées égales. La planète va plus vite près du Soleil.
F: Troisième loi de Kepler :: \frac{T^2}{a^3}=\frac{4\pi^2}{GM}
## Satellites
F: Vitesse sur une orbite circulaire :: v=\sqrt{\frac{GM}r}
F: Vitesse de libération :: v_\ell=\sqrt{\frac{2GM}R}
D: Satellite géostationnaire :: Satellite fixe pour un observateur terrestre : orbite circulaire dans le plan de l'équateur, période de 23 h 56 min, altitude d'environ 35 800 km.
E: La station spatiale :: À 400 km d'altitude, $r=6{,}78\times10^6$ m : $v=\sqrt{\frac{3{,}99\cdot10^{14}}{6{,}78\cdot10^6}}\approx7{,}7$ km/s, soit un tour en 93 min environ.
W: r se compte depuis le centre de l'astre :: Il faut ajouter le rayon de la Terre (6370 km) à l'altitude.
C: Pourquoi les astronautes flottent-ils dans la station ? :: Ils sont en chute libre avec elle. La gravité à cette altitude vaut encore environ 90 % de celle au sol.
C: Signe de l'énergie mécanique d'un satellite en orbite fermée ? :: Négatif : l'état est lié. Pour une orbite circulaire, $E_m=-\frac{GMm}{2r}$.
Q: Un satellite passe sur une orbite circulaire plus haute. Sa vitesse… :: diminue || augmente || ne change pas || double :: $v=\sqrt{GM/r}$.
Q: Si le demi-grand axe est multiplié par 4, la période est multipliée par… :: 8 || 4 || 16 || 2 :: $T^2\propto a^3$, donc $T\propto4^{3/2}=8$.
X: 1 :: Démontrer la troisième loi de Kepler pour une orbite circulaire. :: Deuxième loi de Newton en base de Frenet. :: $m\frac{v^2}r=\frac{GMm}{r^2}$, donc $v^2=\frac{GM}r$. ;; Or $v=\frac{2\pi r}T$, donc $\frac{4\pi^2r^2}{T^2}=\frac{GM}r$. ;; $\frac{T^2}{r^3}=\frac{4\pi^2}{GM}$, qui ne dépend pas de la masse du satellite.
`});

COURS.push({id:'ch', nom:'Chimie', sem:1, coul:'#e0246f', encre:'#fff', t:String.raw`
# ch1 :: L'atome et sa structure électronique :: 30
> Les électrons externes décident presque toute la chimie.
## Le noyau
D: Numéro atomique Z :: Nombre de protons du noyau. Il définit l'élément chimique.
D: Isotopes :: Atomes de même $Z$ mais de nombre de neutrons différent. Exemple : $^{12}\mathrm C$, $^{13}\mathrm C$ et $^{14}\mathrm C$.
F: Notation d'un noyau :: {}^{A}_{Z}X\qquad A=Z+N
## Niveaux d'énergie
F: Énergie de l'hydrogène :: E_n=-\frac{13{,}6}{n^2}\ \mathrm{eV}
F: Relation de Planck-Einstein :: E=h\nu=\frac{hc}\lambda
S: niveaux :: Niveaux de l'hydrogène et émission d'un photon
## Nombres quantiques
D: Nombre quantique principal n :: Entier $n\ge1$. Il fixe la couche et l'essentiel de l'énergie et de la taille de l'orbitale.
D: Nombre quantique secondaire l :: Entier de $0$ à $n-1$. Il fixe la forme : $\ell=0$ (s), $1$ (p), $2$ (d), $3$ (f).
D: Nombre quantique magnétique mₗ :: Entier de $-\ell$ à $+\ell$. Il fixe l'orientation, soit $2\ell+1$ orbitales par sous-couche.
D: Nombre quantique de spin mₛ :: Vaut $+\frac12$ ou $-\frac12$.
D: Orbitale atomique :: Fonction d'onde décrivant l'état d'un électron dans l'atome. Son carré donne la densité de probabilité de présence.
## Règles de remplissage
D: Principe d'exclusion de Pauli :: Deux électrons d'un même atome ne peuvent pas avoir leurs quatre nombres quantiques identiques. Une orbitale contient donc au plus 2 électrons.
D: Règle de Klechkowski :: Les sous-couches se remplissent par $n+\ell$ croissant, puis par $n$ croissant en cas d'égalité.
D: Règle de Hund :: Dans une sous-couche, les électrons occupent un maximum d'orbitales avec des spins parallèles.
S: klech :: Ordre de Klechkowski : suis les diagonales
E: Configuration du fer (Z = 26) :: Ordre de remplissage : $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$. L'ion $\mathrm{Fe^{2+}}$ perd d'abord les électrons $4s$ : $[\mathrm{Ar}]\,3d^6$.
W: On remplit 4s avant 3d, mais on ionise 4s avant 3d :: Les électrons qui partent en premier sont ceux de $n$ le plus grand. Exceptions de remplissage à connaître : Cr $[\mathrm{Ar}]\,4s^1\,3d^5$ et Cu $[\mathrm{Ar}]\,4s^1\,3d^{10}$.
C: Nombre maximal d'électrons dans s, p, d, f ? :: 2, 6, 10 et 14.
C: Que sont les électrons de valence ? :: Ceux de la couche de $n$ le plus élevé, plus ceux des sous-couches $d$ ou $f$ en cours de remplissage.
Q: Combien d'électrons célibataires possède l'azote ($Z=7$) ? :: 3 || 1 || 5 || 0 :: $2p^3$ : trois électrons seuls, selon la règle de Hund.
Q: Quel jeu $(n,\ell,m_\ell)$ est impossible ? :: $(2,2,0)$ || $(3,2,-1)$ || $(1,0,0)$ || $(4,3,3)$ :: $\ell$ doit être strictement inférieur à $n$.
X: 1 :: Donner la configuration du soufre ($Z=16$), ses électrons de valence et l'ion qu'il forme. :: Remplis jusqu'à 16. :: $1s^2\,2s^2\,2p^6\,3s^2\,3p^4$. ;; Valence : $3s^2\,3p^4$, soit 6 électrons. ;; Il gagne 2 électrons et forme $\mathrm{S^{2-}}$, isoélectronique de l'argon.
X: 2 :: Longueur d'onde émise par l'hydrogène pour la transition $n=3\to n=2$ ? ($hc=1240\ \mathrm{eV\,nm}$) :: Calcule $|\Delta E|$. :: $\Delta E=13{,}6\left(\frac14-\frac19\right)=1{,}89\ \mathrm{eV}$. ;; $\lambda=\frac{1240}{1{,}89}\approx656\ \mathrm{nm}$. ;; C'est la raie rouge Hα de la série de Balmer.
# ch2 :: Classification périodique :: 20
> Un tableau où la position prédit les propriétés.
## Organisation
D: Période :: Ligne du tableau. Son numéro est le $n$ maximal occupé.
D: Famille :: Colonne du tableau. Les éléments ont la même configuration de valence, donc des propriétés proches.
D: Alcalins :: Colonne 1 sauf H, valence $ns^1$. Ils donnent des ions $M^+$.
D: Halogènes :: Colonne 17, valence $ns^2np^5$. Ils donnent des ions $X^-$.
D: Gaz nobles :: Colonne 18, couche de valence saturée. Très peu réactifs.
## Évolution des propriétés
S: periodique :: Sens d'évolution : rayon, énergie d'ionisation, électronégativité
D: Énergie d'ionisation :: Énergie minimale à fournir pour arracher un électron à un atome gazeux : $\mathrm{X(g)\to X^+(g)+e^-}$.
D: Électronégativité :: Aptitude d'un atome à attirer vers lui les électrons d'une liaison. Le fluor est le plus électronégatif (3,98 sur l'échelle de Pauling).
D: Rayon atomique :: Augmente en descendant une colonne et diminue de gauche à droite dans une période.
F: Charge effective (Slater) :: Z^*=Z-\sigma
E: Comparer Na et Cl :: Même période : $Z^*$ augmente de Na à Cl, les électrons sont plus retenus. Cl est donc plus petit et plus électronégatif que Na.
W: Un cation est plus petit que son atome, un anion est plus gros :: $\mathrm{Na^+}$ a perdu sa couche externe ; $\mathrm{Cl^-}$ a plus de répulsion entre électrons.
C: Pourquoi le rayon diminue-t-il le long d'une période ? :: La charge effective $Z^*$ augmente alors que $n$ reste le même : le nuage électronique se contracte.
Q: Quel élément a la plus grande énergie de première ionisation ? :: He || F || H || Fr :: L'hélium, tout en haut à droite, retient ses électrons le plus fortement.
Q: Un élément de configuration $[\mathrm{Ne}]\,3s^2\,3p^5$ est dans… :: la période 3, colonne 17 || la période 5, colonne 3 || la période 3, colonne 7 || la période 2, colonne 17 :: $n_{max}=3$, et $s^2p^5$ correspond aux halogènes : c'est le chlore.
X: 1 :: Classer par rayon croissant : $\mathrm{Mg^{2+}}$, $\mathrm{Na^+}$, $\mathrm{F^-}$, $\mathrm{O^{2-}}$. :: Compte les électrons de chacun. :: Ils ont tous 10 électrons : ils sont isoélectroniques. ;; Plus $Z$ est grand, plus le nuage est contracté. $Z$ : O 8, F 9, Na 11, Mg 12. ;; $\mathrm{Mg^{2+}<Na^+<F^-<O^{2-}}$.
# ch3 :: Liaison covalente, Lewis et VSEPR :: 30
> De la formule brute à la forme dans l'espace.
## Schéma de Lewis
D: Liaison covalente :: Mise en commun d'un doublet d'électrons entre deux atomes.
D: Règle de l'octet :: Les atomes C, N, O et F s'entourent de 8 électrons de valence. L'hydrogène suit la règle du duet (2 électrons).
D: Doublet non liant :: Paire d'électrons de valence qui appartient à un seul atome.
F: Charge formelle :: q_F=N_{\text{valence}}-N_{\text{non liants}}-\tfrac12N_{\text{liants}}
D: Mésomérie :: Description d'une espèce par plusieurs schémas de Lewis qui ne diffèrent que par la place des électrons. La réalité est un hybride de ces formes.
E: Construire CO₂ :: Électrons de valence : $4+2\times6=16$, soit 8 doublets. On obtient O=C=O avec 2 doublets non liants sur chaque O.
## Géométrie VSEPR
D: Théorie VSEPR :: Les doublets autour de l'atome central se repoussent et se placent le plus loin possible. On note la molécule $AX_mE_n$ : $m$ atomes liés, $n$ doublets non liants.
S: vsepr :: Les géométries de base
- $AX_2$ : linéaire, 180° ($\mathrm{CO_2}$)
- $AX_3$ : triangulaire plane, 120° ($\mathrm{BF_3}$)
- $AX_4$ : tétraédrique, 109,5° ($\mathrm{CH_4}$)
- $AX_3E$ : pyramidale, environ 107° ($\mathrm{NH_3}$)
- $AX_2E_2$ : coudée, environ 104,5° ($\mathrm{H_2O}$)
- $AX_5$ : bipyramide trigonale ; $AX_6$ : octaédrique, 90° ($\mathrm{SF_6}$)
## Polarité
F: Moment dipolaire d'une liaison :: \mu=\delta\,e\,d
D: Molécule polaire :: Molécule dont la somme vectorielle des moments dipolaires est non nulle : les barycentres des charges + et − sont distincts.
W: Des liaisons polaires ne font pas toujours une molécule polaire :: Dans $\mathrm{CO_2}$, linéaire et symétrique, les deux dipôles s'annulent.
C: Une liaison double compte pour combien de « directions » en VSEPR ? :: Une seule.
C: Pourquoi l'angle de l'eau est-il inférieur à 109,5° ? :: Les 2 doublets non liants prennent plus de place et repoussent davantage que les doublets liants.
Q: La géométrie de $\mathrm{NH_4^+}$ est… :: tétraédrique || pyramidale || plane carrée || coudée :: $AX_4$ : le doublet de l'azote est devenu une liaison N–H.
Q: Laquelle est apolaire ? :: $\mathrm{CCl_4}$ || $\mathrm{NH_3}$ || $\mathrm{H_2O}$ || $\mathrm{CHCl_3}$ :: Le tétraèdre est parfaitement symétrique : les dipôles s'annulent.
X: 1 :: Schéma de Lewis et géométrie de $\mathrm{SO_2}$. :: 18 électrons de valence. :: 18 électrons, soit 9 doublets. S est central, lié aux deux O, avec 1 doublet non liant. ;; Deux formes mésomères équivalentes avec une double liaison à gauche ou à droite. ;; Type $AX_2E$ : molécule coudée, angle proche de 119°, donc polaire.
X: 2 :: Écrire les formes mésomères de l'ion nitrate $\mathrm{NO_3^-}$ et en déduire l'ordre de liaison N–O. :: 24 électrons de valence. :: $5+3\times6+1=24$ électrons, soit 12 doublets. ;; N central porte une charge formelle $+1$, avec une double liaison et deux simples ; les deux O simples portent $-1$. Il y a 3 formes équivalentes. ;; Les trois liaisons sont identiques, d'ordre $\frac{2+1+1}3=\frac43$. Géométrie $AX_3$ plane.
# ch4 :: Orbitales moléculaires, hybridation, interactions :: 30
> Ce que Lewis n'explique pas, et ce qui tient les molécules entre elles.
## Orbitales moléculaires
D: Orbitale moléculaire (méthode CLOA) :: Combinaison linéaire des orbitales atomiques. Deux orbitales atomiques donnent deux orbitales moléculaires : une liante, plus stable, et une antiliante.
S: om :: Diagramme de H₂ : les deux électrons occupent l'orbitale liante
F: Ordre (indice) de liaison :: p=\frac{n_{\text{liants}}-n_{\text{antiliants}}}2
D: Liaison σ :: Recouvrement axial des orbitales. Toute liaison simple est une liaison σ.
D: Liaison π :: Recouvrement latéral de deux orbitales p. Une double liaison = 1 σ + 1 π ; elle empêche la rotation.
E: Pourquoi He₂ n'existe pas :: 4 électrons : 2 liants et 2 antiliants. $p=\frac{2-2}2=0$ : aucune liaison.
## Hybridation du carbone
- $sp^3$ : 4 liaisons σ, tétraédrique, 109,5° (méthane)
- $sp^2$ : 3 σ + 1 π, plan, 120° (éthylène)
- $sp$ : 2 σ + 2 π, linéaire, 180° (acétylène)
D: Hybridation :: Mélange d'orbitales atomiques d'un même atome pour former des orbitales équivalentes orientées dans les directions des liaisons.
## Interactions entre molécules
D: Interactions de Van der Waals :: Interactions faibles entre dipôles : Keesom (permanent-permanent), Debye (permanent-induit), London (induit-induit). Leur énergie varie en $-\frac1{r^6}$.
D: Liaison hydrogène :: Interaction entre un H lié à un atome très électronégatif (N, O, F) et un doublet non liant d'un autre N, O ou F. De l'ordre de 10 à 40 kJ/mol.
W: Une liaison hydrogène n'est pas une liaison covalente :: Une liaison covalente vaut plutôt 150 à 1000 kJ/mol. Quand l'eau bout, on rompt des liaisons hydrogène, pas des liaisons O–H.
C: Pourquoi l'eau bout-elle à 100 °C alors que $\mathrm{H_2S}$ bout à −60 °C ? :: L'eau forme des liaisons hydrogène fortes et nombreuses, pas $\mathrm{H_2S}$.
C: Quelle interaction existe entre toutes les molécules, même apolaires ? :: L'interaction de London (dispersion). Elle augmente avec la taille et la polarisabilité.
Q: L'ordre de liaison de $\mathrm{O_2}$ (8 électrons de valence liants, 4 antiliants) est… :: 2 || 1 || 3 || 1,5 :: $\frac{8-4}2=2$.
Q: Le carbone du groupe C=O est hybridé… :: $sp^2$ || $sp^3$ || $sp$ || $sp^3d$ :: Trois directions de liaison : plan, 120°.
X: 1 :: Classer par température d'ébullition croissante : $\mathrm{CH_4}$, $\mathrm{CH_3OH}$, $\mathrm{CH_3Cl}$. :: Quelles interactions dans chaque corps ? :: $\mathrm{CH_4}$ : London seulement. ;; $\mathrm{CH_3Cl}$ : London + dipôles permanents. $\mathrm{CH_3OH}$ : liaisons hydrogène en plus. ;; $\mathrm{CH_4}$ (−161 °C) < $\mathrm{CH_3Cl}$ (−24 °C) < $\mathrm{CH_3OH}$ (65 °C).
X: 2 :: Indice de liaison de $\mathrm{O_2^+}$, et comparaison avec $\mathrm{O_2}$. :: L'électron part d'une orbitale antiliante π*. :: $\mathrm{O_2}$ a 8 électrons de valence liants et 4 antiliants. $\mathrm{O_2^+}$ a 8 liants et 3 antiliants. ;; $p=\frac{8-3}2=2{,}5$ au lieu de 2. ;; La liaison de $\mathrm{O_2^+}$ est plus forte et plus courte.
# ch5 :: Chimie macromoléculaire :: 30
> Des petites briques répétées des milliers de fois : plastiques, ADN, cellulose.
## Vocabulaire
D: Macromolécule :: Molécule de grande masse molaire, formée par la répétition d'un ou plusieurs motifs reliés par des liaisons covalentes.
D: Monomère :: Petite molécule capable de se lier à d'autres pour former un polymère.
D: Motif (unité de répétition) :: Plus petit groupe d'atomes qui, répété, donne la chaîne du polymère.
D: Copolymère :: Polymère formé à partir d'au moins deux monomères différents. Il peut être statistique, alterné, à blocs ou greffé.
S: polymere :: Du monomère au polymère, et les trois architectures de chaînes
F: Degré de polymérisation :: \overline{DP}_n=\frac{\overline M_n}{M_0}
## Deux façons de polymériser
D: Polymérisation en chaîne (polyaddition) :: Ajout successif de monomères sur un centre actif (radical, ion). Étapes : amorçage, propagation, terminaison. Aucune petite molécule n'est éliminée.
D: Polycondensation :: Réaction par étapes entre fonctions complémentaires, avec élimination d'une petite molécule comme l'eau. Exemples : polyesters (PET), polyamides (Nylon).
F: Polymérisation de l'éthylène :: n\,\ce{CH2=CH2}\longrightarrow \ce{-[CH2-CH2]_n -}
F: Équation de Carothers (quantités stœchiométriques) :: \overline{DP}_n=\frac1{1-p}\qquad p=\text{taux de conversion des fonctions}
W: Il faut une conversion énorme en polycondensation :: Avec $p=95\,\%$, on n'a que $\overline{DP}_n=20$. Il faut $p=99\,\%$ pour atteindre 100.
## Masses molaires
F: Masse molaire moyenne en nombre :: \overline M_n=\frac{\sum N_iM_i}{\sum N_i}
F: Masse molaire moyenne en masse :: \overline M_w=\frac{\sum N_iM_i^2}{\sum N_iM_i}
F: Dispersité :: Đ=\frac{\overline M_w}{\overline M_n}\ge1
## Structure et propriétés
D: Tacticité :: Régularité de la position des groupes latéraux : isotactique (tous du même côté), syndiotactique (alternés), atactique (au hasard).
D: Température de transition vitreuse Tg :: Température au-dessus de laquelle les zones amorphes passent d'un état dur et cassant à un état caoutchouteux.
D: Thermoplastique :: Polymère à chaînes linéaires ou ramifiées, sans réticulation : il ramollit à chaud et se remodèle (PE, PET, PS).
D: Thermodurcissable :: Polymère fortement réticulé en trois dimensions : il ne fond pas, il se dégrade à forte température (résine époxy, bakélite).
D: Élastomère :: Polymère faiblement réticulé, utilisé au-dessus de sa Tg, capable de grandes déformations réversibles (caoutchouc vulcanisé).
E: DP d'un polyéthylène :: $\overline M_n=56\,000\ \mathrm{g/mol}$ et $M_0=28\ \mathrm{g/mol}$ : $\overline{DP}_n=2000$.
C: Quels polymères isotactiques ou atactiques cristallisent ? :: Les chaînes régulières (isotactiques, syndiotactiques) peuvent cristalliser. Les atactiques restent en général amorphes.
C: Cite 3 macromolécules naturelles et leur monomère. :: Cellulose (glucose), protéines (acides aminés), caoutchouc naturel (isoprène).
Q: Le Nylon 6,6 est obtenu par… :: polycondensation d'un diacide et d'une diamine || polyaddition de l'éthylène || polymérisation radicalaire du styrène || vulcanisation :: Chaque liaison amide formée libère une molécule d'eau.
Q: Si $\overline M_w=\overline M_n$, alors… :: toutes les chaînes ont la même longueur || le polymère est réticulé || le polymère est amorphe || il reste du monomère :: Une dispersité de 1 correspond à un échantillon parfaitement isométrique.
X: 1 :: Un échantillon contient 1 mol de chaînes à 10 000 g/mol et 1 mol à 30 000 g/mol. Calculer $\overline M_n$, $\overline M_w$ et la dispersité. :: Applique les définitions. :: $\overline M_n=\frac{10\,000+30\,000}2=20\,000\ \mathrm{g/mol}$. ;; $\overline M_w=\frac{10^8+9\times10^8}{4\times10^4}=25\,000\ \mathrm{g/mol}$. ;; $Đ=1{,}25$.
X: 2 :: On veut un polyester de $\overline{DP}_n=200$ en quantités stœchiométriques. Quel taux de conversion ? :: Inverse la relation de Carothers. :: $p=1-\frac1{\overline{DP}_n}$. ;; $p=1-\frac1{200}=0{,}995$. ;; Il faut 99,5 % de conversion, d'où l'élimination continue de l'eau.
# ch6 :: Réactions en solution :: 30
> Quantités de matière, acides, bases et oxydoréduction.
## Quantité de matière
F: Quantité de matière :: n=\frac mM=C\,V=\frac{V_{gaz}}{V_m}
F: Dilution :: C_1V_1=C_2V_2
D: Réactif limitant :: Réactif entièrement consommé le premier. Il fixe l'avancement maximal.
F: Quotient de réaction et constante d'équilibre :: K^\circ=\frac{[C]^c[D]^d}{[A]^a[B]^b}\quad\text{pour }a\mathrm A+b\mathrm B\rightleftharpoons c\mathrm C+d\mathrm D
## Acides et bases
D: Acide de Brønsted :: Espèce capable de céder un proton $\mathrm{H^+}$. Une base est capable d'en capter un.
F: pH :: \mathrm{pH}=-\log\frac{[\mathrm{H_3O^+}]}{c^\circ}
F: Produit ionique de l'eau à 25 °C :: K_e=[\mathrm{H_3O^+}][\mathrm{HO^-}]=10^{-14}
F: Relation de Henderson-Hasselbalch :: \mathrm{pH}=\mathrm pK_a+\log\frac{[A^-]}{[AH]}
F: pH d'un acide faible peu dissocié :: \mathrm{pH}=\tfrac12(\mathrm pK_a-\log C)
S: titrage :: Titrage d'un acide faible par une base forte
D: Solution tampon :: Mélange d'un acide faible et de sa base conjuguée en proportions voisines. Son pH varie peu par ajout modéré d'acide ou de base, ou par dilution.
## Oxydoréduction
D: Oxydant :: Espèce capable de capter des électrons. Il est réduit au cours de la réaction.
D: Réducteur :: Espèce capable de céder des électrons. Il est oxydé.
F: Potentiel de Nernst à 25 °C :: E=E^\circ+\frac{0{,}059}{n}\log\frac{[\text{Ox}]}{[\text{Red}]}
E: Équilibrer une demi-équation en milieu acide :: $\mathrm{MnO_4^-+8H^++5e^-\to Mn^{2+}+4H_2O}$ : on équilibre O avec $\mathrm{H_2O}$, H avec $\mathrm{H^+}$, puis la charge avec $\mathrm e^-$.
W: La formule pH = −log C ne marche que pour un acide fort :: Pour un acide faible, il faut le $K_a$. Et un acide fort très dilué ne donne jamais un pH supérieur à 7.
C: Au point de demi-équivalence d'un titrage d'acide faible, que vaut le pH ? :: $\mathrm{pH}=\mathrm pK_a$, car $[AH]=[A^-]$.
C: Moyen mnémotechnique oxydation / réduction ? :: L'oxydation est une perte d'électrons, la réduction est un gain d'électrons.
Q: Le pH d'une solution d'acide chlorhydrique à $10^{-2}\ \mathrm{mol/L}$ est… :: 2 || 12 || 0,01 || 1 :: Acide fort : $\mathrm{pH}=-\log10^{-2}$.
Q: Dans $\mathrm{Zn+Cu^{2+}\to Zn^{2+}+Cu}$, le réducteur est… :: Zn || $\mathrm{Cu^{2+}}$ || $\mathrm{Zn^{2+}}$ || Cu :: Zn cède 2 électrons.
X: 1 :: Quel volume de solution à 2,0 mol/L faut-il pour préparer 250 mL à 0,10 mol/L ? :: $C_1V_1=C_2V_2$. :: $V_1=\frac{0{,}10\times250}{2{,}0}$. ;; $V_1=12{,}5\ \mathrm{mL}$. ;; On prélève à la pipette ou burette graduée, puis on complète au trait de jauge dans une fiole de 250 mL.
X: 2 :: pH d'une solution d'acide éthanoïque ($\mathrm pK_a=4{,}8$) à $0{,}010\ \mathrm{mol/L}$. Vérifier l'hypothèse. :: Acide faible peu dissocié. :: $\mathrm{pH}=\frac12(4{,}8+2)=3{,}4$. ;; $[\mathrm{H_3O^+}]=10^{-3{,}4}\approx4\times10^{-4}\ \mathrm{mol/L}$. ;; Le taux de dissociation est d'environ 4 %, inférieur à 10 % : l'hypothèse est valable.
`});

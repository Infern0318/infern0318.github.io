/* Annales corrigées. Chaque exercice : ex(niveau, énoncé, indice, méthode, [[étape, pourquoi], …], à retenir).
   Les explications (EXPLIC) et leurs identifiants sont fabriqués ici : rien à recopier dans explic.js.
   À charger après cours-*.js, explic.js et schemas.js, avant app.js. */
{
const r=String.raw,hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const annale=(mat,id,titre,min,cours,exos)=>{
  COURS.find(m=>m.id==mat).t+=`\n# ${id} :: ${titre} :: ${min}\n${cours.trim()}\n`+exos.map(e=>`X: ${e[0]} :: ${e[1]} :: ${e[2]} :: ${e[4].map(x=>x[0]).join(' ;; ')}`).join('\n')+'\n';
  for(const e of exos)EXPLIC[id+'-'+hash(e[1])]=[e[3],e[4].map(x=>x[1]),e[5]];
};

annale('me','me1','Annale corrigée : Type I du 09/01/2024',90,r`
> Le sujet de janvier 2024, corrigé pas à pas. Cherche dans l'onglet Exos, et reviens ici pour les schémas et la méthode.
## La méthode qui marche partout
- Je choisis le système et le référentiel (terrestre, supposé galiléen).
- Je fais le bilan des forces avec un schéma.
- On parle de forces ou d'accélération : deuxième loi de Newton (PFD). On parle de vitesse et de hauteur : énergie.
- Je projette, je calcule avec des lettres, puis je vérifie les unités et les cas limites.
W: Trois erreurs dans l'énoncé :: $g$ s'exprime en $\mathrm{m\,s^{-2}}$, pas en $\mathrm{m\,s^{-1}}$. Les exercices 3 et 4 parlent d'une « bille qui chute », mais c'est une bulle qui monte. Dans l'exercice 5, « altitude $2R_T$ » veut dire distance au centre de la Terre.
## Exercice 1 : la piste
S: an24piste :: Le bloc part de la hauteur h et sort en haut de la boucle, à la hauteur 2R
F: Vitesse de sortie de la piste :: v=\sqrt{2g(h-2R)}
W: La sortie est à 2R, pas à R :: Le haut de la boucle est à un diamètre du sol.
## Exercice 2 : le camion
S: an24camion :: Change l'accélération : la corde s'incline jusqu'à ce que tan θ = a/g
F: Accélération sur route horizontale :: a=g\tan\theta
F: Tension de la corde :: T=M\sqrt{a^2+g^2}
S: an24pente :: Route inclinée : les axes tournent avec la route, le poids reste vertical
F: Accélération sur route inclinée :: a=g(\sin\alpha+\cos\alpha\tan\theta)
W: Dans la pente, le poids a deux composantes :: $Mg\sin\alpha$ le long de la route et $-Mg\cos\alpha$ perpendiculairement. C'est le seul changement par rapport à la route horizontale.
## Exercices 3 et 4 : la bulle
S: an24bulle :: Trois forces : Archimède vers le haut, poids et frottement vers le bas
F: Équation de la vitesse de la bulle :: \frac{dv}{dt}+\frac v\tau=\frac{\rho_{eau}-\rho_{air}}{\rho_{air}}g,\qquad\tau=\frac{2r^2\rho_{air}}{9\eta}
F: Vitesse limite de la bulle :: v_{lim}=\frac{2r^2(\rho_{eau}-\rho_{air})g}{9\eta}
## Exercice 5 : la collision orbitale
F: Accélération du satellite à la distance $2R_T$ :: a=\frac{v^2}{2R_T}=\frac{GM}{4R_T^2}
D: Vitesse de libération (sens physique) :: Vitesse minimale pour s'échapper à l'infini sans moteur. L'énergie mécanique vaut alors exactement 0.
C: Un sceau pend derrière un camion qui roule à vitesse constante. Quel angle fait la corde avec la verticale ? :: Zéro : $a=0$, donc $\tan\theta=0$.
C: Pourquoi le travail de la réaction d'une piste sans frottement est-il nul ? :: La réaction est toujours perpendiculaire au déplacement.
C: Quelle masse volumique met-on dans la poussée d'Archimède ? :: Celle du fluide déplacé (ici l'eau), jamais celle de l'objet.
C: Dans une équation différentielle, quand applique-t-on la condition initiale ? :: À la fin, sur la solution complète (homogène + particulière).
Q: Tu pousses un mur immobile avec 300 N. Le travail de ta force vaut… :: 0 J || 300 J || 3000 J || −300 J :: Le mur ne se déplace pas, donc $W=F\,d\cos\theta=0$.
Q: Une voiture tourne à droite à vitesse constante. La force totale pointe… :: vers la droite || vers l'avant || vers la gauche || nulle part, elle est nulle :: L'accélération est centripète, donc la force totale va vers le centre du virage.
Q: La solution de $\ddot x=-\omega^2x$ avec $x(0)=x_m$ et $\dot x(0)=0$ est… :: $x_m\cos(\omega t)$ || $x_m\sin(\omega t)$ || $x_me^{-\omega t}$ || $x_m\omega\cos(\omega t)$ :: Le cosinus vaut 1 en 0 et sa dérivée y est nulle.
Q: Le camion accélère sur route plate. Si on double la masse du sceau, l'angle θ… :: ne change pas || double || est divisé par 2 || augmente un peu :: $\tan\theta=a/g$ : la masse n'apparaît pas.
Q: Camion en chute sur une route verticale ($\alpha=\frac\pi2$) : la tension de la corde vaut… :: 0 || $Mg$ || $2Mg$ || $Mg\sqrt2$ :: Tout tombe avec l'accélération $g$, rien ne tire sur la corde.
Q: Le rayon de la bulle double. Sa vitesse limite est multipliée par… :: 4 || 2 || 8 || 1 :: $v_{lim}$ est proportionnelle à $r^2$.
Q: L'équation $\frac{dv}{dt}+\frac v\tau=K$ est d'ordre… :: 1 || 2 || 0 || $\tau$ :: La dérivée la plus haute est une dérivée première.
Q: À la distance $2R_T$ du centre, la pesanteur est, par rapport au sol, … :: 4 fois plus faible || 2 fois plus faible || identique || 8 fois plus faible :: La force varie en $1/r^2$.
`,[
[1,r`**Exercice 1, question 1.** Une boule de pâte à modeler de 100 g arrive sur un mur à $2\ \mathrm{m\,s^{-1}}$ et s'y écrase. Quelle énergie est dissipée ? Comment évolue la température de la pâte ?`,
 r`Compare l'énergie cinétique avant et après le choc.`,
 r`On fait un bilan d'énergie entre « juste avant » et « juste après ». La boule s'arrête : toute son énergie cinétique a été convertie en autre chose.`,
 [[r`Avant le choc : $E_c=\frac12mv^2$, avec $m=0{,}100$ kg.`,r`Dans la formule, la masse est en kilogrammes : 100 g = 0,1 kg. C'est le piège de la question.`],
  [r`Après le choc, $v=0$ donc $E_c=0$. Énergie dissipée : $\frac12\times0{,}1\times2^2=0{,}2$ J.`,r`On calcule d'abord le carré : $2^2=4$, puis $0{,}5\times0{,}1\times4=0{,}2$.`],
  [r`La température de la pâte augmente légèrement.`,r`L'énergie ne disparaît jamais : elle a déformé la pâte et s'est transformée en énergie thermique. 0,2 J, c'est très peu, donc l'échauffement est minuscule.`]],
 r`Énergie « dissipée » veut dire convertie en chaleur et en déformation, pas détruite.`],
[1,r`**Exercice 1, question 2.** Tu pousses un mur de toutes tes forces, avec 300 N. Que vaut le travail de ta force ?`,
 r`Le mur se déplace-t-il ?`,
 r`On écrit la définition du travail et on regarde chaque facteur.`,
 [[r`$W=F\,d\cos\theta$, où $d$ est le déplacement du point d'application.`,r`Le travail mesure l'énergie transférée par une force qui accompagne un déplacement.`],
  [r`Le mur ne bouge pas : $d=0$, donc $W=0$ J.`,r`La valeur 300 N est là pour te piéger. Tu te fatigues car tes muscles consomment de l'énergie, mais le mur n'en reçoit pas.`]],
 r`Pas de déplacement, ou force perpendiculaire au déplacement : travail nul.`],
[1,r`**Exercice 1, question 3.** Une voiture tourne à droite, à vitesse angulaire constante, sur un circuit circulaire. Vers où pointe la force totale : droite, avant, bas, haut ou gauche ?`,
 r`Cherche d'abord la direction de l'accélération.`,
 r`La force totale a toujours la direction de l'accélération, car $\sum\vec F=m\vec a$. On cherche donc $\vec a$ dans un mouvement circulaire uniforme.`,
 [[r`La norme de la vitesse est constante, mais sa direction change : il y a une accélération.`,r`$\vec v$ est un vecteur. Changer sa direction suffit pour que $\vec a\neq\vec0$.`],
  [r`Mouvement circulaire uniforme : $\vec a$ est centripète, $a=\frac{v^2}R$.`,r`La partie tangentielle $\frac{dv}{dt}$ est nulle, il ne reste que la partie dirigée vers le centre.`],
  [r`La voiture tourne à droite, le centre est à droite : la force totale pointe vers la droite.`,r`Le poids et la réaction verticale du sol se compensent. Ce qui reste, c'est le frottement des pneus, dirigé vers le centre.`]],
 r`La sensation d'être poussé vers l'extérieur n'est pas une force réelle dans le référentiel terrestre.`],
[1,r`**Exercice 1, question 4.** Des électrons parcourent un cercle de 100 m de rayon à la vitesse de la lumière. Calculer leur vitesse angulaire.`,
 r`$v=R\omega$.`,
 r`On relie la vitesse linéaire (en m/s) à la vitesse angulaire (en rad/s) avec le rayon.`,
 [[r`$v=R\omega$, donc $\omega=\frac cR$.`,r`En un tour, on parcourt $2\pi R$ mètres et $2\pi$ radians : le rapport des deux est bien $R$.`],
  [r`$\omega=\frac{3\times10^8}{100}=3\times10^6\ \mathrm{rad\,s^{-1}}$.`,r`Diviser par $100=10^2$ enlève 2 à la puissance : $8-2=6$.`]],
 r`$\omega$ est en rad/s. Le nombre de tours par seconde serait $\frac\omega{2\pi}\approx4{,}8\times10^5$.`],
[2,r`**Exercice 1, question 5.** Un bloc est lâché sans vitesse en haut d'une piste, à la hauteur $h$, et glisse sans frottement. La piste finit par une boucle de rayon $R$, et le bloc est éjecté au sommet de la boucle. Vitesse d'éjection ?`,
 r`Conservation de l'énergie mécanique. À quelle hauteur est la sortie ?`,
 r`On connaît des hauteurs et on cherche une vitesse, sans frottement : c'est la conservation de l'énergie mécanique. On compare seulement le départ et l'arrivée.`,
 [[r`Le poids est conservatif et la réaction de la piste ne travaille pas : $E_m$ est constante.`,r`La réaction est perpendiculaire à la piste, donc au déplacement. Cette phrase de justification rapporte des points.`],
  [r`Départ : $E_m=mgh$. Sortie : $E_m=\frac12mv^2+mg(2R)$.`,r`Le sommet de la boucle est à un diamètre du sol, donc $2R$. Écrire $R$ est l'erreur classique.`],
  [r`$mgh=\frac12mv^2+2mgR$, donc $v^2=2g(h-2R)$.`,r`La masse se simplifie partout : le résultat ne dépend pas du bloc.`],
  [r`$v=\sqrt{2g(h-2R)}$.`,r`Vérification : il faut $h>2R$, c'est logique, sinon le bloc n'arrive pas en haut. Pour rester collé à la piste au sommet, il faut même $v^2\ge gR$, soit $h\ge\frac52R$.`]],
 r`Hauteur et vitesse sans frottement : pense tout de suite à l'énergie.`],
[1,r`**Exercice 1, question 6.** $x(t)=A\sin(\omega t+\varphi)$, avec $A$, $\omega$ et $\varphi$ constants. Déterminer $v(t)$ et $a(t)$.`,
 r`Dérive deux fois, sans oublier le $\omega$.`,
 r`La vitesse est la dérivée de la position, l'accélération est la dérivée de la vitesse.`,
 [[r`$v(t)=\dot x=A\omega\cos(\omega t+\varphi)$.`,r`Dérivée d'une fonction composée : la dérivée de $\sin(u)$ est $u'\cos(u)$, et ici $u'=\omega$.`],
  [r`$a(t)=\dot v=-A\omega^2\sin(\omega t+\varphi)$.`,r`La dérivée de $\cos(u)$ est $-u'\sin(u)$. Un deuxième $\omega$ sort, d'où le carré.`],
  [r`On reconnaît $a(t)=-\omega^2x(t)$.`,r`On retrouve l'équation de l'oscillateur harmonique $\ddot x+\omega^2x=0$ : c'est une bonne vérification.`]],
 r`À chaque dérivation, un facteur $\omega$ sort.`],
[1,r`**Exercice 1, question 7.** $x(t)=A\cos(\omega t)+B\sin(\omega t)$, avec $x(0)=x_m$ et $\dot x(0)=0$. Trouver $x(t)$.`,
 r`Remplace $t$ par 0 dans $x$, puis dans $\dot x$.`,
 r`Deux inconnues, $A$ et $B$, et deux conditions initiales : chacune donne une constante.`,
 [[r`$x(0)=A\cos0+B\sin0=A$, donc $A=x_m$.`,r`$\cos0=1$ et $\sin0=0$ : seul $A$ survit.`],
  [r`$\dot x(t)=-A\omega\sin(\omega t)+B\omega\cos(\omega t)$.`,r`Il faut dériver avant de remplacer $t$ par 0, jamais après.`],
  [r`$\dot x(0)=B\omega=0$, donc $B=0$.`,r`$\omega$ n'est pas nul, sinon il n'y aurait pas d'oscillation.`],
  [r`$x(t)=x_m\cos(\omega t)$.`,r`C'est une masse écartée de $x_m$ puis lâchée sans vitesse.`]],
 r`Lâché sans vitesse : cosinus. Lancé depuis l'équilibre : sinus.`],

[2,r`**Exercice 2, questions 1 à 3.** Un sceau de masse $M$ pend par une corde à l'arrière d'un camion d'accélération constante $\vec a=a\vec u_x$ sur route plate. La corde fait un angle $\theta$ avec l'arrière (vertical) du camion. Écrire le PFD, le projeter, puis exprimer $a$.`,
 r`Deux forces seulement. Pour éliminer $T$ et $M$, divise les deux équations.`,
 r`Le sceau est immobile par rapport au camion, donc il a la même accélération $\vec a$ que lui. On applique la deuxième loi de Newton au sceau dans le référentiel terrestre.`,
 [[r`Système : le sceau. Forces : poids $M\vec g$ et tension $\vec T$. PFD : $\vec T+M\vec g=M\vec a$.`,r`La masse de la corde est négligée. La masse $m$ du camion ne sert à rien ici : le système, c'est le sceau.`],
  [r`Sur $Ox$ : $T\sin\theta=Ma$.`,r`$\theta$ est mesuré depuis la verticale, donc la composante horizontale est en sinus. Le poids n'a pas de composante horizontale.`],
  [r`Sur $Oy$ : $T\cos\theta-Mg=0$.`,r`L'accélération est horizontale, donc sa projection sur $Oy$ est nulle.`],
  [r`On divise $Ox$ par $Oy$ : $\frac{T\sin\theta}{T\cos\theta}=\frac{Ma}{Mg}$, donc $a=g\tan\theta$.`,r`La division fait disparaître $T$ et $M$ d'un coup. La corde inclinée est un accéléromètre.`]],
 r`Angle mesuré depuis un axe : cosinus sur cet axe, sinus sur l'autre.`],
[1,r`**Exercice 2, questions 4 et 5.** Avec $T\sin\theta=Ma$ et $T\cos\theta=Mg$ : que vaut $\theta$ si le camion roule à vitesse constante ? Montrer que $T=M\sqrt{a^2+g^2}$.`,
 r`$\cos^2\theta+\sin^2\theta=1$.`,
 r`On veut $T$ sans $\theta$. Quand on a un sinus et un cosinus du même angle, on met au carré et on additionne.`,
 [[r`Vitesse constante : $a=0$, donc $\tan\theta=0$ et $\theta=0$.`,r`La corde pend verticalement, comme si le camion était à l'arrêt.`],
  [r`$T^2\sin^2\theta+T^2\cos^2\theta=M^2a^2+M^2g^2$.`,r`On a mis chaque équation au carré, puis additionné membre à membre.`],
  [r`$T^2=M^2(a^2+g^2)$, donc $T=M\sqrt{a^2+g^2}$.`,r`À gauche, $\sin^2+\cos^2=1$. On garde la racine positive car $T$ est une norme. Vérification : si $a=0$, $T=Mg$.`]],
 r`Diviser élimine $T$ et donne l'angle. Additionner les carrés élimine l'angle et donne $T$.`],
[2,r`**Exercice 2, questions 6 et 7.** Le camion descend maintenant une route inclinée d'un angle $\alpha$. $Ox$ est le long de la route vers le bas, $Oy$ perpendiculaire, $\theta$ toujours mesuré depuis l'arrière du camion. Projeter le PFD, exprimer $a$, puis étudier $\alpha=\frac\pi2$.`,
 r`La tension se projette comme avant. C'est le poids qui change.`,
 r`On garde des axes liés à la route, car l'accélération est le long de $Ox$. Le prix à payer : le poids, toujours vertical, a maintenant deux composantes.`,
 [[r`Sur $Ox$ : $T\sin\theta+Mg\sin\alpha=Ma$.`,r`Le poids tire vers le bas de la pente, dans le sens de $Ox$ : signe plus. Test : si $\alpha=0$, ce terme disparaît, c'est bien un sinus.`],
  [r`Sur $Oy$ : $T\cos\theta-Mg\cos\alpha=0$.`,r`Pas d'accélération perpendiculaire à la route. Avec $\alpha=0$ on retrouve $T\cos\theta=Mg$.`],
  [r`$T=\frac{Mg\cos\alpha}{\cos\theta}$, donc $a=g(\sin\alpha+\cos\alpha\tan\theta)$.`,r`On remplace $T$ dans la première équation, $\frac{\sin\theta}{\cos\theta}$ donne $\tan\theta$, et $M$ se simplifie.`],
  [r`Si $\alpha=\frac\pi2$ : $a=g$.`,r`$\sin\frac\pi2=1$ et $\cos\frac\pi2=0$. La route est verticale : le camion est en chute libre, c'est logique. La tension est nulle, le sceau tombe avec lui.`]],
 r`Pour savoir si c'est sin ou cos, teste $\alpha=0$ : la composante le long de la pente doit disparaître.`],
[1,r`**Exercice 2, question 8.** Avec $a=g(\sin\alpha+\cos\alpha\tan\theta)$, que vaut l'accélération pour que $\theta=\alpha$ ?`,
 r`Écris $\tan\alpha=\frac{\sin\alpha}{\cos\alpha}$.`,
 r`On remplace $\theta$ par $\alpha$ et on simplifie.`,
 [[r`$a=g(\sin\alpha+\cos\alpha\tan\alpha)$.`,r`Simple remplacement.`],
  [r`$\cos\alpha\times\frac{\sin\alpha}{\cos\alpha}=\sin\alpha$, donc $a=2g\sin\alpha$.`,r`C'est le double de l'accélération $g\sin\alpha$ d'un objet qui glisse librement : le moteur doit pousser.`]],
 r`Sans moteur ni frottement, $a=g\sin\alpha$ et la corde reste parallèle à l'arrière du camion ($\theta=0$).`],

[2,r`**Exercices 3 et 4, questions 1 et 2.** Une bulle d'air (rayon $r$, masse volumique $\rho_{air}$) monte dans l'eau ($\rho_{eau}$) avec un frottement $\vec f=-6\pi\eta r\vec v$. Axe $Oz$ vers le haut. Bilan des forces, puis montrer que $\frac{dv}{dt}+\frac v\tau=\frac{\rho_{eau}-\rho_{air}}{\rho_{air}}g$ et trouver $\tau$.`,
 r`Masse de la bulle : $m=\rho_{air}V$. À la fin, divise tout par $\rho_{air}V$.`,
 r`Bilan des forces, PFD projeté sur $Oz$, puis on range l'équation pour qu'elle ressemble à celle demandée.`,
 [[r`Trois forces : poids $\rho_{air}Vg$ (vers le bas), poussée d'Archimède $\rho_{eau}Vg$ (vers le haut), frottement $6\pi\eta rv$ (vers le bas).`,r`Archimède est le poids du fluide déplacé, donc c'est $\rho_{eau}$. Le frottement s'oppose à la vitesse : la bulle monte, il tire vers le bas.`],
  [r`PFD sur $Oz$ : $\rho_{air}V\frac{dv}{dt}=\rho_{eau}Vg-\rho_{air}Vg-6\pi\eta rv$.`,r`La masse qui accélère est celle de la bulle, donc $\rho_{air}V$.`],
  [r`On divise par $\rho_{air}V$ : $\frac{dv}{dt}+\frac{6\pi\eta r}{\rho_{air}V}v=\frac{\rho_{eau}-\rho_{air}}{\rho_{air}}g$.`,r`On veut un coefficient 1 devant $\frac{dv}{dt}$, et le terme en $v$ à gauche.`],
  [r`Par identification $\frac1\tau=\frac{6\pi\eta r}{\rho_{air}V}$, et avec $V=\frac43\pi r^3$ : $\tau=\frac{2r^2\rho_{air}}{9\eta}$.`,r`$\tau=\frac{\rho_{air}\frac43\pi r^3}{6\pi\eta r}$ : $\pi$ se simplifie, $\frac{r^3}r=r^2$, et $\frac{4}{3\times6}=\frac29$.`]],
 r`$\tau$ est un temps : le facteur devant $v$ est toujours $\frac1\tau$.`],
[2,r`**Exercices 3 et 4, résolution.** Résoudre $\frac{dv}{dt}+\frac v\tau=Kg$ avec $K=\frac{\rho_{eau}-\rho_{air}}{\rho_{air}}$ et $v(0)=0$. Donner l'ordre de l'équation.`,
 r`Solution homogène, plus solution particulière, puis condition initiale.`,
 r`C'est toujours le même plan en trois temps : homogène, particulière, condition initiale.`,
 [[r`L'équation est d'ordre 1, linéaire, à coefficients constants.`,r`La dérivée la plus haute est $\frac{dv}{dt}$, une dérivée première.`],
  [r`Homogène $\frac{dv}{dt}+\frac v\tau=0$ : $v=Ce^{-t/\tau}$.`,r`On vérifie en remplaçant : $-\frac C\tau e^{-t/\tau}+\frac C\tau e^{-t/\tau}=0$.`],
  [r`Particulière : on cherche $v$ constante, donc $\frac v\tau=Kg$ et $v=Kg\tau$.`,r`Le second membre est constant, alors on essaie une constante. Sa dérivée est nulle.`],
  [r`Solution complète $v=Ce^{-t/\tau}+Kg\tau$, et $v(0)=0$ donne $C=-Kg\tau$.`,r`$e^0=1$, donc $C+Kg\tau=0$. On applique la condition à la solution complète, jamais à l'homogène seule.`],
  [r`$v(t)=\frac{\rho_{eau}-\rho_{air}}{\rho_{air}}g\tau\left(1-e^{-t/\tau}\right)$.`,r`On factorise par $Kg\tau$. Contrôle : à $t=0$, $1-1=0$, la bulle part bien du repos.`]],
 r`Si l'énoncé donne la solution (exercice 3), il suffit de la remplacer dans l'équation et de vérifier $v(0)$.`],
[1,r`**Exercice 3 question 4, exercice 4 question 6.** La vitesse de la bulle est $v(t)=\frac{\rho_{eau}-\rho_{air}}{\rho_{air}}g\tau\left(1-e^{-t/\tau}\right)$ avec $\tau=\frac{2r^2\rho_{air}}{9\eta}$. Vitesse limite pour $t\gg\tau$ ?`,
 r`Que devient l'exponentielle ?`,
 r`« $t\gg\tau$ » veut dire qu'on attend très longtemps : on prend la limite de l'exponentielle.`,
 [[r`$e^{-t/\tau}\to0$, donc $v_{lim}=\frac{\rho_{eau}-\rho_{air}}{\rho_{air}}g\tau$.`,r`Une exponentielle dont l'exposant devient très négatif tend vers 0.`],
  [r`En remplaçant $\tau$ : $v_{lim}=\frac{2r^2(\rho_{eau}-\rho_{air})g}{9\eta}$.`,r`$\rho_{air}$ se simplifie. Une bulle deux fois plus grosse monte quatre fois plus vite.`]],
 r`À la vitesse limite, les forces se compensent : on retrouve le résultat en posant $\frac{dv}{dt}=0$.`],

[2,r`**Exercice 5, questions 1 et 2.** Un projectile est tiré verticalement du sol avec $v=\sqrt{\frac{2MG}{R_T}}$, sans frottement. On donne $E_p=-G\frac{mM}R$. Énergie mécanique au départ ? Vitesse à la distance $2R_T$ du centre ?`,
 r`Calcule $E_c+E_p$ au départ, puis utilise la conservation.`,
 r`Sans frottement, l'énergie mécanique reste la même du début à la fin. On la calcule là où on connaît tout : au départ.`,
 [[r`$E_c=\frac12m\frac{2MG}{R_T}=\frac{GmM}{R_T}$.`,r`Le carré enlève la racine, et le 2 se simplifie avec le $\frac12$.`],
  [r`$E_m=\frac{GmM}{R_T}-\frac{GmM}{R_T}=0$.`,r`C'est la vitesse de libération : juste assez pour partir à l'infini.`],
  [r`À $2R_T$ : $\frac12mv^2-\frac{GmM}{2R_T}=0$.`,r`$E_m$ vaut toujours 0. On remplace $R$ par $2R_T$ dans $E_p$.`],
  [r`$v=\sqrt{\frac{GM}{R_T}}$.`,r`$\frac12v^2=\frac{GM}{2R_T}$ donne $v^2=\frac{GM}{R_T}$. C'est plus petit qu'au départ : normal, le projectile ralentit en montant.`]],
 r`$E_p$ de gravitation est négative. N'utilise pas $mgh$ dès que l'altitude est comparable au rayon de la Terre.`],
[2,r`**Exercice 5, questions 3 et 4.** Un satellite décrit un cercle de rayon $2R_T$ à la vitesse constante $v=\sqrt{\frac{MG}{2R_T}}$. Exprimer $v$ et $a$ avec $\dot\theta$, montrer que $a=\frac{v^2}{2R_T}$, puis l'exprimer avec $G$, $M$, $R_T$. Est-ce en accord avec le PFD ?`,
 r`Mouvement circulaire uniforme de rayon $R=2R_T$.`,
 r`On écrit les formules du mouvement circulaire uniforme avec le bon rayon, puis on vérifie avec la force de gravitation.`,
 [[r`$v=2R_T\dot\theta$ et $a=2R_T\dot\theta^2$.`,r`Ce sont $v=R\dot\theta$ et $a=R\dot\theta^2$ avec $R=2R_T$. L'accélération est centripète.`],
  [r`$\dot\theta=\frac v{2R_T}$, donc $a=2R_T\frac{v^2}{4R_T^2}=\frac{v^2}{2R_T}$.`,r`Attention au carré : $(2R_T)^2=4R_T^2$.`],
  [r`$a=\frac1{2R_T}\times\frac{MG}{2R_T}=\frac{GM}{4R_T^2}$.`,r`On remplace $v^2$ par $\frac{MG}{2R_T}$.`],
  [r`PFD : $ma=\frac{GmM}{(2R_T)^2}$, donc $a=\frac{GM}{4R_T^2}$. C'est en accord.`,r`La gravitation est la seule force. La masse du satellite se simplifie.`]],
 r`La distance se compte toujours depuis le centre de la Terre.`],
[1,r`**Exercice 5, question 5.** À la distance $2R_T$, le projectile (masse $m$, vitesse $\sqrt{\frac{GM}{R_T}}$) percute le satellite et s'arrête. Quelle énergie transfère-t-il au satellite ?`,
 r`Quelle énergie perd le projectile ?`,
 r`Le choc se fait en un point : l'énergie potentielle ne change pas. On regarde seulement l'énergie cinétique perdue.`,
 [[r`Avant : $E_c=\frac12m\frac{GM}{R_T}$. Après : $E_c=0$.`,r`On utilise la vitesse trouvée à la question 2, pas celle du départ.`],
  [r`Énergie transférée : $E=\frac{GmM}{2R_T}$.`,r`On suppose que rien n'est dissipé : tout ce que perd le projectile, le satellite le gagne.`]],
 r`Énergie transférée = énergie perdue par l'un = énergie gagnée par l'autre, s'il n'y a pas de dissipation.`]
]);

/* Schémas du sujet */
const L=(x1,y1,x2,y2,c='l')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`,T=(x,y,s,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`,P=(d,c='l')=>`<path d="${d}" class="${c}"/>`,C=(x,y,q,c='l')=>`<circle cx="${x}" cy="${y}" r="${q}" class="${c}"/>`,R=(x,y,w,h,c='l',q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" class="${c}"/>`;
const F=(x1,y1,x2,y2,c='l2')=>{const a=Math.atan2(y2-y1,x2-x1),p=k=>`${(x2-9*Math.cos(a+k)).toFixed(1)} ${(y2-9*Math.sin(a+k)).toFixed(1)}`;return L(x1,y1,x2,y2,c)+P(`M${p(.45)}L${x2} ${y2}L${p(-.45)}`,c)};
const n=(x,d=1)=>x.toFixed(d).replace('.',','),rad=Math.PI/180;
SCH.an24piste={h:190,d:()=>L(20,165,320,165)+P('M300 25L134 149Q112 165 90 165A55 55 0 0 1 90 55','a')+C(296,20,7,'f')+F(90,55,136,55)+T(142,59,'v','start','i')+L(90,110,90,55,'g')+T(97,88,'R','start','i')+C(90,110,2.5,'f')+F(312,95,312,28,'l')+F(312,95,312,162,'l')+T(304,112,'h','end','i')+F(20,110,20,58,'l')+F(20,110,20,162,'l')+T(13,48,'2R','start','i')};
/* Camion vu de côté, point d'attache de la corde en (0,0) */
const cam=()=>R(0,0,120,74,'fp',3)+R(0,0,120,74,'l',3)+P('M122 74V20H146L158 46L172 52V74Z','f')+L(0,80,172,80,'b')+[28,66,146].map(x=>C(x,86,10,'lp')+C(x,86,3,'f')).join('');
const sceau=(t,l)=>{const x=-l*Math.sin(t),y=l*Math.cos(t);return [x,y,L(0,0,x,y,'l2')+`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t/rad).toFixed(1)})">${P('M-9 2H9L6 20H-6Z','f')}</g>`]};
SCH.an24camion={h:190,r:[{k:'a',l:'Accélération',min:0,max:12,step:.5,v:5,u:' m/s²'}],d:v=>{const t=Math.atan(v.a/10),[x,y,s]=sceau(t,52);return L(10,146,330,146)+`<g transform="translate(130 50)">${cam()+L(0,0,0,66,'g')+s+F(x,y+12,x,y+44,'l')+T(x-7,y+42,'P','end','i')+T(x/2-9,y/2-3,'T','end','i')}</g>`+(v.a?F(215,30,215+v.a*6,30,'a')+T(223+v.a*6,35,'a','start','i'):T(215,35,'vitesse constante','start','x'))+T(12,176,'θ = '+Math.round(t/rad)+'°','start','i')+T(328,176,'T = '+n(Math.hypot(v.a,10)/10,2)+' × Mg','end','i')}};
SCH.an24pente={h:255,r:[{k:'p',l:'Pente α',min:0,max:35,step:1,v:15,u:'°'},{k:'t',l:'Angle θ',min:0,max:45,step:1,v:25,u:'°'}],d:v=>{const t=v.t*rad,p=v.p*rad,[x,y,s]=sceau(t,52),gx=120+x*Math.cos(p)-(y+12)*Math.sin(p),gy=62+x*Math.sin(p)+(y+12)*Math.cos(p);return `<g transform="translate(120 62) rotate(${v.p})">${L(-90,96,196,96)+cam()+L(0,0,0,66,'g')+s+F(178,30,212,30,'a')+T(x/2-9,y/2-3,'T','end','i')}</g>`+F(gx,gy,gx,gy+36,'l')+T(gx-7,gy+34,'P','end','i')+T(12,246,'a = g(sin α + cos α tan θ) = '+n(10*(Math.sin(p)+Math.cos(p)*Math.tan(t)))+' m/s²','start','i')}};
SCH.an24bulle={h:210,d:()=>R(90,10,180,190,'fp',6)+R(90,10,180,190,'l',6)+C(170,110,15,'lp')+F(170,95,170,28,'a')+T(180,42,'Archimède','start','i')+F(164,125,164,148)+T(155,146,'poids','end','i')+F(176,125,176,182)+T(186,176,'frottement','start','i')+F(50,195,50,25,'l')+T(38,34,'z','middle','i')+F(118,120,118,80,'l')+T(108,90,'v','end','i')};
}

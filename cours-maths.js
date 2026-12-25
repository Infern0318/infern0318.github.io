/* Format d'une ligne : D définition, F formule, E exemple, W piège, S schéma, C carte, Q QCM (1re réponse = la bonne), X exercice. */
window.COURS = window.COURS || [];
COURS.push({id:'ma', nom:'Mathématiques', sem:1, coul:'#2b4bff', encre:'#fff', t:String.raw`
# ma1 :: Logique, ensembles et raisonnements :: 25
> Tout le reste des maths de L1 s'écrit dans ce langage. Un quantificateur mal placé change le sens d'une phrase.
## Propositions et connecteurs
D: Proposition :: Énoncé qui est soit vrai, soit faux, sans ambiguïté.
D: Implication $P\Rightarrow Q$ :: Fausse uniquement quand $P$ est vraie et $Q$ fausse. Elle équivaut à « (non $P$) ou $Q$ ».
D: Contraposée :: La contraposée de $P\Rightarrow Q$ est $(\text{non }Q)\Rightarrow(\text{non }P)$. Elle a toujours la même valeur de vérité que l'implication de départ.
D: Réciproque :: La réciproque de $P\Rightarrow Q$ est $Q\Rightarrow P$. Elle peut être fausse même si l'implication est vraie.
F: Négation d'une implication :: \text{non}(P\Rightarrow Q)\iff P\text{ et }(\text{non }Q)
F: Lois de De Morgan :: \text{non}(P\text{ et }Q)\iff(\text{non }P)\text{ ou }(\text{non }Q)
## Quantificateurs
Pour nier une phrase quantifiée, on échange $\forall$ et $\exists$, puis on nie la propriété finale.
F: Négation avec quantificateurs :: \text{non}\big(\forall x\in E,\ P(x)\big)\iff\exists x\in E,\ \text{non }P(x)
W: L'ordre des quantificateurs compte :: « $\forall x,\ \exists y,\ x<y$ » est vraie dans $\mathbb R$. « $\exists y,\ \forall x,\ x<y$ » est fausse : aucun réel ne dépasse tous les autres.
## Ensembles et applications
S: ensembles :: Intersection et réunion de deux ensembles
D: Application injective :: Tout élément de l'arrivée a **au plus un** antécédent : $f(x)=f(x')\Rightarrow x=x'$.
D: Application surjective :: Tout élément de l'arrivée a **au moins un** antécédent : $\forall y\in F,\ \exists x\in E,\ y=f(x)$.
D: Application bijective :: Injective et surjective : tout élément de l'arrivée a exactement un antécédent. Elle possède alors une réciproque $f^{-1}$.
F: Cardinal d'une réunion :: \mathrm{Card}(A\cup B)=\mathrm{Card}(A)+\mathrm{Card}(B)-\mathrm{Card}(A\cap B)
## Les raisonnements à maîtriser
- **Direct** : on suppose $P$, on en déduit $Q$.
- **Contraposée** : on suppose non $Q$, on en déduit non $P$.
- **Absurde** : on suppose le contraire de ce qu'on veut, on aboutit à une contradiction.
- **Récurrence** : initialisation, hérédité, conclusion.
E: Récurrence complète :: Montrons $1+2+\dots+n=\frac{n(n+1)}2$ pour $n\ge1$. **Initialisation** : pour $n=1$, $1=\frac{1\times2}2$. **Hérédité** : si c'est vrai au rang $n$, alors $1+\dots+n+(n+1)=\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2$. **Conclusion** : vrai pour tout $n\ge1$.
C: Quelles sont les 3 étapes rédigées d'une récurrence ? :: Initialisation, hérédité (on suppose $P(n)$ pour un $n$ fixé et on montre $P(n+1)$), conclusion.
C: Négation de « $\forall\varepsilon>0,\ \exists n,\ u_n<\varepsilon$ » ? :: $\exists\varepsilon>0,\ \forall n,\ u_n\ge\varepsilon$
Q: Quelle est la contraposée de « s'il pleut, je prends mon parapluie » ? :: Si je ne prends pas mon parapluie, il ne pleut pas || S'il ne pleut pas, je ne prends pas mon parapluie || Si je prends mon parapluie, il pleut || Il pleut et je ne prends pas mon parapluie :: On nie les deux et on inverse le sens. La dernière réponse est la négation, pas la contraposée.
Q: $f:\mathbb R\to\mathbb R,\ x\mapsto x^2$ est… :: ni injective ni surjective || injective seulement || surjective seulement || bijective :: $f(-1)=f(1)$ donc pas injective, et $-1$ n'a pas d'antécédent donc pas surjective.
Q: Une implication $P\Rightarrow Q$ est vraie dès que… :: $P$ est fausse || $P$ est vraie || $Q$ est fausse || $P$ et $Q$ ont le même sens :: Avec $P$ fausse, l'implication est automatiquement vraie.
X: 1 :: Montrer par contraposée : si $n^2$ est pair, alors $n$ est pair. :: Quelle est la contraposée ? Écris un entier impair sous la forme $2k+1$. :: La contraposée est : si $n$ est impair, alors $n^2$ est impair. ;; Soit $n=2k+1$. Alors $n^2=4k^2+4k+1=2(2k^2+2k)+1$. ;; C'est un nombre impair, donc la contraposée est vraie, et l'énoncé aussi.
X: 2 :: Montrer que $\sqrt2$ est irrationnel. :: Raisonne par l'absurde avec une fraction irréductible $p/q$. :: Supposons $\sqrt2=\frac pq$ avec $p,q$ sans facteur commun. Alors $p^2=2q^2$, donc $p^2$ est pair, donc $p$ est pair : $p=2k$. ;; On obtient $4k^2=2q^2$, soit $q^2=2k^2$ : $q$ est pair aussi. ;; $p$ et $q$ sont tous deux pairs, ce qui contredit l'irréductibilité. Donc $\sqrt2\notin\mathbb Q$.
# ma2 :: Fonctions usuelles et trigonométrie :: 30
> Le répertoire de fonctions à connaître par cœur : domaine, courbe, dérivée, limites.
## Exponentielle et logarithme
D: Logarithme népérien :: Fonction $\ln:\ ]0,+\infty[\to\mathbb R$, primitive de $x\mapsto\frac1x$ qui s'annule en 1. C'est la réciproque de l'exponentielle.
S: expln :: exp et ln sont symétriques par rapport à la droite y = x
F: Propriétés du logarithme :: \ln(ab)=\ln a+\ln b,\quad \ln\frac ab=\ln a-\ln b,\quad \ln(a^n)=n\ln a
F: Puissance réelle :: a^b=e^{b\ln a}\qquad(a>0)
F: Logarithme décimal :: \log_{10}(x)=\frac{\ln x}{\ln 10}
W: Pas de formule pour ln d'une somme :: $\ln(a+b)$ ne vaut **pas** $\ln a+\ln b$.
## Trigonométrie
S: cercle :: Cercle trigonométrique : cos se lit en abscisse, sin en ordonnée
F: Relation fondamentale :: \cos^2x+\sin^2x=1
F: Cosinus d'une somme :: \cos(a+b)=\cos a\cos b-\sin a\sin b
F: Sinus d'une somme :: \sin(a+b)=\sin a\cos b+\cos a\sin b
F: Angle double :: \cos 2x=2\cos^2x-1=1-2\sin^2x,\qquad \sin2x=2\sin x\cos x
E: Valeurs remarquables :: $\cos\frac\pi6=\frac{\sqrt3}2$, $\cos\frac\pi4=\frac{\sqrt2}2$, $\cos\frac\pi3=\frac12$. Pour le sinus, on lit la liste dans l'autre sens.
## Réciproques et fonctions hyperboliques
D: Arcsinus :: Réciproque de sin restreint à $[-\frac\pi2,\frac\pi2]$. $\arcsin:[-1,1]\to[-\frac\pi2,\frac\pi2]$.
D: Arctangente :: Réciproque de tan restreinte à $]-\frac\pi2,\frac\pi2[$. Définie sur $\mathbb R$, limites $\pm\frac\pi2$ en $\pm\infty$.
F: Cosinus et sinus hyperboliques :: \cosh x=\frac{e^x+e^{-x}}2,\quad \sinh x=\frac{e^x-e^{-x}}2,\quad \cosh^2x-\sinh^2x=1
C: Domaine de $\arccos$ et ensemble des valeurs ? :: Domaine $[-1,1]$, valeurs dans $[0,\pi]$.
C: Parité de cos, sin et tan ? :: cos est paire ; sin et tan sont impaires.
Q: $\ln(e^3\times e^{-1})$ vaut… :: 2 || −3 || 3 || $e^2$ :: On ajoute les exposants : $e^{3-1}=e^2$, et $\ln e^2=2$.
Q: $\arcsin(\sin\frac{5\pi}6)$ vaut… :: $\frac\pi6$ || $\frac{5\pi}6$ || $-\frac\pi6$ || $\frac12$ :: Le résultat doit être dans $[-\frac\pi2,\frac\pi2]$. Or $\sin\frac{5\pi}6=\frac12=\sin\frac\pi6$.
Q: Les solutions de $\cos x=\frac12$ sur $[0,2\pi[$ sont… :: $\frac\pi3$ et $\frac{5\pi}3$ || $\frac\pi3$ et $\frac{2\pi}3$ || $\frac\pi6$ et $\frac{11\pi}6$ || $\frac\pi3$ seulement :: Même abscisse sur le cercle : $x=\pm\frac\pi3$ modulo $2\pi$.
X: 1 :: Résoudre dans $\mathbb R$ : $e^{2x}-3e^x+2=0$. :: Pose $X=e^x$, avec $X>0$. :: On obtient $X^2-3X+2=0$, soit $(X-1)(X-2)=0$. ;; $X=1$ donne $x=0$ ; $X=2$ donne $x=\ln2$. ;; Les solutions sont $0$ et $\ln 2$.
X: 2 :: Résoudre $\ln(x-1)+\ln(x+2)=\ln4$. :: Commence par le domaine de définition. :: Il faut $x-1>0$ et $x+2>0$, donc $x>1$. ;; L'équation devient $(x-1)(x+2)=4$, soit $x^2+x-6=0$, donc $(x-2)(x+3)=0$. ;; $x=-3$ est exclu par le domaine. L'unique solution est $x=2$.
# ma3 :: Limites et continuité :: 30
> Lever une indétermination, c'est comparer des vitesses.
## Définition d'une limite
D: Limite finie en un point :: $\lim_{x\to a}f(x)=\ell$ signifie $\forall\varepsilon>0,\ \exists\delta>0,\ |x-a|<\delta\Rightarrow|f(x)-\ell|<\varepsilon$.
D: Formes indéterminées :: $\infty-\infty$, $0\times\infty$, $\frac00$, $\frac\infty\infty$, et avec les puissances $1^\infty$, $0^0$, $\infty^0$.
F: Croissances comparées en l'infini :: \lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0,\qquad \lim_{x\to+\infty}\frac{x^\alpha}{e^x}=0\quad(\alpha>0)
F: Limites de taux d'accroissement en 0 :: \frac{\sin x}x\to1,\quad \frac{e^x-1}x\to1,\quad \frac{\ln(1+x)}x\to1
E: Quantité conjuguée :: $\sqrt{x^2+x}-x=\frac{x}{\sqrt{x^2+x}+x}=\frac1{\sqrt{1+1/x}+1}\to\frac12$ en $+\infty$.
## Théorèmes de passage
D: Théorème des gendarmes :: Si $g\le f\le h$ au voisinage de $a$ et si $g$ et $h$ ont la même limite $\ell$, alors $f\to\ell$.
D: Équivalent :: $f\sim_a g$ signifie $\frac{f}{g}\to1$ en $a$. On peut multiplier et diviser des équivalents, mais jamais les additionner sans précaution.
## Continuité
D: Continuité en un point :: $f$ est continue en $a$ si $\lim_{x\to a}f(x)=f(a)$.
D: Théorème des valeurs intermédiaires :: Si $f$ est continue sur $[a,b]$, elle prend toute valeur comprise entre $f(a)$ et $f(b)$. Si de plus $f$ est strictement monotone, l'antécédent est unique.
D: Prolongement par continuité :: Si $f$ n'est pas définie en $a$ mais admet une limite finie $\ell$ en $a$, on pose $f(a)=\ell$ et la fonction obtenue est continue en $a$.
W: Vérifie la continuité avant d'appliquer le TVI :: Une fonction comme $\frac1x$ passe de $-1$ à $1$ sans jamais s'annuler, car elle n'est pas continue en 0.
C: Que garantit le théorème des bornes atteintes ? :: Une fonction continue sur un segment $[a,b]$ est bornée et atteint son minimum et son maximum.
Q: $\lim_{x\to+\infty}\frac{x^{100}}{e^x}$ vaut… :: 0 || $+\infty$ || 1 || 100 :: L'exponentielle l'emporte sur toute puissance.
Q: $\lim_{x\to0}\frac{\sin 3x}{x}$ vaut… :: 3 || 1 || 0 || $\frac13$ :: $\frac{\sin3x}x=3\cdot\frac{\sin3x}{3x}\to3$.
Q: $\lim_{x\to+\infty}\frac{2x^2-x}{5x^2+1}$ vaut… :: $\frac25$ || $+\infty$ || 0 || $-1$ :: En l'infini, on garde les termes de plus haut degré.
X: 1 :: Calculer $\lim_{x\to0}\frac{1-\cos x}{x^2}$. :: Utilise $1-\cos x=2\sin^2\frac x2$. :: $\frac{1-\cos x}{x^2}=\frac{2\sin^2(x/2)}{x^2}=\frac12\left(\frac{\sin(x/2)}{x/2}\right)^2$. ;; Or $\frac{\sin u}u\to1$ quand $u\to0$. ;; La limite est $\frac12$.
X: 2 :: Montrer que $x^3+x-1=0$ a une unique solution réelle, comprise entre 0 et 1. :: Continuité, monotonie, signes aux bornes. :: $f(x)=x^3+x-1$ est continue, et $f'(x)=3x^2+1>0$ : $f$ est strictement croissante sur $\mathbb R$. ;; $f(0)=-1<0$ et $f(1)=1>0$. ;; Par le TVI, $f$ s'annule dans $]0,1[$ ; par stricte monotonie, cette solution est unique sur $\mathbb R$.
# ma4 :: Dérivation et étude de fonctions :: 30
> La dérivée est la pente de la tangente, et la vitesse de variation en physique.
## Nombre dérivé
F: Nombre dérivé :: f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h
F: Équation de la tangente en a :: y=f'(a)(x-a)+f(a)
S: tangente :: Déplace le point : la pente de la tangente est f'(a)
## Calculer une dérivée
F: Dérivée d'un produit :: (uv)'=u'v+uv'
F: Dérivée d'un quotient :: \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}
F: Dérivée d'une composée :: (g\circ f)'(x)=f'(x)\,g'(f(x))
F: Dérivées usuelles (1) :: (x^n)'=nx^{n-1},\quad (\ln x)'=\frac1x,\quad (e^{x})'=e^{x}
F: Dérivées usuelles (2) :: \sin'=\cos,\quad \cos'=-\sin,\quad \tan'=1+\tan^2=\frac1{\cos^2}
F: Dérivées des réciproques :: \arctan'(x)=\frac1{1+x^2},\qquad \arcsin'(x)=\frac1{\sqrt{1-x^2}}
E: Composée pas à pas :: Pour $f(x)=\ln(1+x^2)$ : on pose $u=1+x^2$, $u'=2x$, donc $f'(x)=\frac{u'}u=\frac{2x}{1+x^2}$.
## Théorèmes et variations
D: Théorème de Rolle :: Si $f$ est continue sur $[a,b]$, dérivable sur $]a,b[$ et $f(a)=f(b)$, alors il existe $c\in]a,b[$ tel que $f'(c)=0$.
D: Égalité des accroissements finis :: Si $f$ est continue sur $[a,b]$ et dérivable sur $]a,b[$, il existe $c\in]a,b[$ tel que $f(b)-f(a)=f'(c)(b-a)$.
D: Fonction convexe :: Si $f$ est deux fois dérivable, $f$ est convexe sur $I$ si et seulement si $f''\ge0$ sur $I$. La courbe est alors au-dessus de ses tangentes.
W: Dérivée nulle n'est pas toujours extremum :: $x\mapsto x^3$ a une dérivée nulle en 0 sans extremum. Il faut que $f'$ **change de signe**.
C: Dérivable implique-t-il continue ? Et l'inverse ? :: Dérivable implique continue. L'inverse est faux : $|x|$ est continue en 0 mais pas dérivable.
C: Plan d'une étude de fonction ? :: Domaine, parité ou périodicité, limites et asymptotes, dérivée et signe, tableau de variations, tracé.
Q: La dérivée de $x\mapsto e^{-3x}$ est… :: $-3e^{-3x}$ || $e^{-3x}$ || $-3xe^{-3x-1}$ || $3e^{-3x}$ :: $(e^u)'=u'e^u$ avec $u'=-3$.
Q: La tangente à $y=x^2$ au point d'abscisse 1 est… :: $y=2x-1$ || $y=2x+1$ || $y=x$ || $y=2x$ :: $f(1)=1$, $f'(1)=2$, donc $y=2(x-1)+1$.
Q: Si $f''>0$ sur $\mathbb R$, alors… :: $f$ est convexe || $f$ est croissante || $f$ est positive || $f$ est concave :: $f''$ renseigne sur la courbure, pas sur le signe ni les variations de $f$.
X: 1 :: Étudier les variations de $f(x)=x\,e^{-x}$ sur $\mathbb R$ et donner son maximum. :: Dérive le produit, puis factorise par $e^{-x}$. :: $f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}$. ;; Le signe est celui de $1-x$ : $f$ croît sur $]-\infty,1]$ et décroît sur $[1,+\infty[$. ;; Le maximum est $f(1)=\frac1e\approx0{,}37$. Limites : $-\infty$ en $-\infty$ et $0$ en $+\infty$.
X: 2 :: Montrer que pour tout $x>0$, $\ln(1+x)<x$. :: Étudie $g(x)=x-\ln(1+x)$. :: $g'(x)=1-\frac1{1+x}=\frac x{1+x}>0$ pour $x>0$. ;; $g$ est strictement croissante sur $[0,+\infty[$ et $g(0)=0$. ;; Donc $g(x)>0$ pour $x>0$, c'est-à-dire $\ln(1+x)<x$.
# ma5 :: Nombres complexes :: 30
> Un outil de géométrie, d'électricité et d'ondes.
## Formes d'un complexe
D: Nombre complexe :: Nombre $z=a+ib$ avec $a,b$ réels et $i^2=-1$. $a=\mathrm{Re}(z)$ et $b=\mathrm{Im}(z)$.
S: complexe :: Le point d'affixe z : module = distance à l'origine, argument = angle
F: Module :: |z|=\sqrt{a^2+b^2}=\sqrt{z\bar z}
F: Forme exponentielle :: z=|z|\,e^{i\theta}=|z|(\cos\theta+i\sin\theta)
F: Produit en forme exponentielle :: r e^{i\theta}\times r'e^{i\theta'}=rr'e^{i(\theta+\theta')}
E: Passer en exponentielle :: $z=1+i$ : $|z|=\sqrt2$, $\cos\theta=\sin\theta=\frac1{\sqrt2}$, donc $\theta=\frac\pi4$ et $z=\sqrt2\,e^{i\pi/4}$.
## Formules clés
F: Formule de Moivre :: (\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta
F: Formules d'Euler :: \cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2,\qquad \sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}
F: Racines n-ièmes de l'unité :: z^n=1\iff z=e^{2ik\pi/n},\quad k=0,\dots,n-1
## Équation du second degré
Pour $az^2+bz+c=0$ à coefficients réels et $\Delta=b^2-4ac<0$, il y a deux solutions conjuguées.
F: Racines si le discriminant est négatif :: z=\frac{-b\pm i\sqrt{-\Delta}}{2a}
W: Le module n'est pas additif :: $|z+z'|\le|z|+|z'|$ (inégalité triangulaire), sans égalité en général.
C: Que fait géométriquement la multiplication par $e^{i\theta}$ ? :: Une rotation d'angle $\theta$ autour de l'origine.
C: Comment mettre $\frac1{a+ib}$ sous forme algébrique ? :: On multiplie en haut et en bas par le conjugué : $\frac{a-ib}{a^2+b^2}$.
Q: Le module de $3-4i$ est… :: 5 || 7 || 1 || 25 :: $\sqrt{9+16}=5$.
Q: $i^{2027}$ vaut… :: $-i$ || $i$ || 1 || $-1$ :: $2027=4\times506+3$, donc $i^{2027}=i^3=-i$.
Q: Un argument de $-2$ est… :: $\pi$ || 0 || $-\frac\pi2$ || $-2$ :: $-2$ est sur la demi-droite des réels négatifs : $-2=2e^{i\pi}$.
X: 1 :: Résoudre dans $\mathbb C$ : $z^2-2z+5=0$. :: Calcule $\Delta$. :: $\Delta=4-20=-16$. ;; $z=\frac{2\pm4i}2$. ;; Les solutions sont $1+2i$ et $1-2i$.
X: 2 :: Linéariser $\cos^3x$. :: Formule d'Euler puis binôme de Newton. :: $\cos^3x=\frac18(e^{ix}+e^{-ix})^3=\frac18(e^{3ix}+3e^{ix}+3e^{-ix}+e^{-3ix})$. ;; On regroupe : $\frac18(2\cos3x+6\cos x)$. ;; $\cos^3x=\frac14\cos3x+\frac34\cos x$.
# ma6 :: Intégration :: 30
> Aire sous la courbe, et opération inverse de la dérivation.
## Primitive et intégrale
D: Primitive :: $F$ est une primitive de $f$ sur un intervalle si $F'=f$. Deux primitives diffèrent d'une constante.
F: Théorème fondamental :: \int_a^bf(x)\,dx=F(b)-F(a)
S: aire :: Change le nombre de rectangles : la somme se rapproche de l'intégrale
F: Valeur moyenne :: \langle f\rangle=\frac1{b-a}\int_a^bf(x)\,dx
F: Primitives usuelles :: \int x^n=\frac{x^{n+1}}{n+1}\ (n\ne-1),\quad \int\frac1x=\ln|x|,\quad \int e^{ax}=\frac{e^{ax}}a
F: Primitives de composées :: \int u'e^u=e^u,\quad \int\frac{u'}u=\ln|u|,\quad \int u'u^n=\frac{u^{n+1}}{n+1}
## Deux techniques
F: Intégration par parties :: \int_a^bu'v=\big[uv\big]_a^b-\int_a^buv'
F: Changement de variable :: \int_a^bf(\varphi(t))\,\varphi'(t)\,dt=\int_{\varphi(a)}^{\varphi(b)}f(x)\,dx
E: Intégration par parties :: $\int_0^1xe^x\,dx$ avec $v=x$, $u'=e^x$ : $[xe^x]_0^1-\int_0^1e^x\,dx=e-(e-1)=1$.
W: Change aussi les bornes :: Dans un changement de variable, on change **trois** choses : la fonction, l'élément $dx$ et les bornes.
C: Dans une IPP de $x^ne^x$, que dérive-t-on ? :: Le polynôme $x^n$, pour faire baisser son degré. Avec un $\ln$, on dérive toujours le $\ln$.
Q: $\int_0^1x^2\,dx$ vaut… :: $\frac13$ || $\frac12$ || 1 || 2 :: $[\frac{x^3}3]_0^1=\frac13$.
Q: Une primitive de $\frac{2x}{1+x^2}$ est… :: $\ln(1+x^2)$ || $\arctan x$ || $\frac{x^2}{1+x^2}$ || $2\ln x$ :: C'est la forme $\frac{u'}u$ avec $u=1+x^2$.
Q: $\int_{-2}^{2}x^3\,dx$ vaut… :: 0 || 8 || 4 || 16 :: Fonction impaire sur un intervalle symétrique.
X: 1 :: Calculer $\int_1^e\ln x\,dx$. :: Écris $\ln x=1\times\ln x$ et fais une IPP. :: $u'=1$, $u=x$, $v=\ln x$, $v'=\frac1x$. ;; $[x\ln x]_1^e-\int_1^e1\,dx=e-(e-1)$. ;; L'intégrale vaut 1.
X: 2 :: Calculer $\int_0^{1}\frac{dx}{(1+x^2)}$ puis $\int_0^{\pi/2}\cos x\,\sin^2x\,dx$. :: Primitive usuelle, puis forme $u'u^2$. :: La première vaut $[\arctan x]_0^1=\frac\pi4$. ;; Pour la seconde, $u=\sin x$ et $u'=\cos x$ : $\left[\frac{\sin^3x}3\right]_0^{\pi/2}$. ;; Elle vaut $\frac13$.
`});

COURS.push({id:'mb', nom:'Maths à son rythme', sem:2, coul:'#10206b', encre:'#fff', t:String.raw`
# mb1 :: Équations différentielles :: 25
> Une équation dont l'inconnue est une fonction. Tu en croises en électricité, en mécanique et en cinétique.
## Premier ordre
D: Équation différentielle linéaire du 1er ordre :: Équation de la forme $y'+a(x)y=b(x)$. Elle est homogène si $b=0$.
F: Solutions de y' + ay = 0 (a constant) :: y(x)=C\,e^{-ax}
F: Solutions de y' + ay = b (a, b constants) :: y(x)=C\,e^{-ax}+\frac ba
S: eqdiff :: Quelle que soit la condition initiale, la solution tend vers b/a si a > 0
D: Principe de superposition :: Solution générale = solution générale de l'équation homogène + une solution particulière.
D: Variation de la constante :: Méthode pour trouver une solution particulière : on remplace $C$ par une fonction $C(x)$ dans la solution homogène, puis on calcule $C'(x)$.
## Second ordre à coefficients constants
On associe à $ay''+by'+cy=0$ l'équation caractéristique $ar^2+br+c=0$.
F: Discriminant positif, racines r₁ et r₂ :: y=Ae^{r_1x}+Be^{r_2x}
F: Discriminant nul, racine double r :: y=(Ax+B)e^{rx}
F: Discriminant négatif, racines α ± iβ :: y=e^{\alpha x}(A\cos\beta x+B\sin\beta x)
E: Oscillateur :: $y''+4y=0$ : $r^2=-4$, $r=\pm2i$, donc $y=A\cos2x+B\sin2x$.
W: La constante se calcule à la fin :: On applique la condition initiale à la solution **complète**, pas à la solution homogène seule.
C: Combien de conditions initiales faut-il pour une équation d'ordre 2 ? :: Deux, en général $y(0)$ et $y'(0)$.
Q: Les solutions de $y'=3y$ sont… :: $Ce^{3x}$ || $Ce^{-3x}$ || $3x+C$ || $\frac32y^2$ :: $y'-3y=0$ donne $a=-3$, donc $Ce^{3x}$.
Q: L'équation caractéristique de $y''-5y'+6y=0$ a pour racines… :: 2 et 3 || −2 et −3 || 1 et 6 || $5\pm i$ :: $(r-2)(r-3)=r^2-5r+6$.
X: 1 :: Résoudre $y'+2y=6$ avec $y(0)=1$. :: Solution constante d'abord. :: Solution homogène : $Ce^{-2x}$. Solution particulière constante : $y=3$. ;; $y=Ce^{-2x}+3$ et $y(0)=C+3=1$, donc $C=-2$. ;; $y(x)=3-2e^{-2x}$.
X: 2 :: Résoudre $y''+2y'+5y=0$, $y(0)=0$, $y'(0)=2$. :: Discriminant négatif. :: $\Delta=4-20=-16$, $r=-1\pm2i$, donc $y=e^{-x}(A\cos2x+B\sin2x)$. ;; $y(0)=A=0$, puis $y'(0)=2B=2$ donc $B=1$. ;; $y(x)=e^{-x}\sin2x$.
# mb2 :: Développements limités :: 30
> Remplacer une fonction par un polynôme près d'un point.
## Principe
D: Développement limité d'ordre n en 0 :: Écriture $f(x)=a_0+a_1x+\dots+a_nx^n+o(x^n)$ quand $x\to0$. S'il existe, il est unique.
D: Négligeable (petit o) :: $f=o(g)$ en $a$ signifie $\frac fg\to0$ en $a$.
F: Formule de Taylor-Young en 0 :: f(x)=\sum_{k=0}^n\frac{f^{(k)}(0)}{k!}x^k+o(x^n)
S: dl :: Monte l'ordre : le polynôme colle au sinus de plus en plus loin
## DL à connaître en 0
F: DL de l'exponentielle :: e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots+\frac{x^n}{n!}+o(x^n)
F: DL du cosinus :: \cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^5)
F: DL du sinus :: \sin x=x-\frac{x^3}{6}+\frac{x^5}{120}+o(x^6)
F: DL de ln(1+x) :: \ln(1+x)=x-\frac{x^2}2+\frac{x^3}3+o(x^3)
F: DL de 1/(1−x) :: \frac1{1-x}=1+x+x^2+\dots+x^n+o(x^n)
F: DL de (1+x)^α :: (1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}2x^2+o(x^2)
E: Lever une indétermination :: $\frac{\sin x-x}{x^3}=\frac{-x^3/6+o(x^3)}{x^3}\to-\frac16$.
W: Garde le même ordre partout :: Quand on ajoute deux DL d'ordres différents, le résultat n'est valable qu'à l'ordre le plus petit.
C: Que valent les coefficients impairs du DL d'une fonction paire en 0 ? :: Ils sont tous nuls.
Q: Le DL d'ordre 2 de $\sqrt{1+x}$ en 0 est… :: $1+\frac x2-\frac{x^2}8+o(x^2)$ || $1+\frac x2+\frac{x^2}8+o(x^2)$ || $1+x-\frac{x^2}2+o(x^2)$ || $1-\frac x2+o(x^2)$ :: $\alpha=\frac12$ : $\frac{\alpha(\alpha-1)}2=-\frac18$.
Q: $\lim_{x\to0}\frac{e^x-1-x}{x^2}$ vaut… :: $\frac12$ || 1 || 0 || $+\infty$ :: Le premier terme restant est $\frac{x^2}2$.
X: 1 :: Donner le DL d'ordre 3 en 0 de $e^x\cos x$. :: Multiplie et jette tout ce qui dépasse $x^3$. :: $\left(1+x+\frac{x^2}2+\frac{x^3}6\right)\left(1-\frac{x^2}2\right)$. ;; $x^2$ : $\frac12-\frac12=0$. $x^3$ : $\frac16-\frac12=-\frac13$. ;; $e^x\cos x=1+x-\frac{x^3}3+o(x^3)$.
X: 2 :: Position de la courbe de $f(x)=\ln(1+x)$ par rapport à sa tangente en 0. :: Lis le premier terme non affine du DL. :: $\ln(1+x)=x-\frac{x^2}2+o(x^2)$. ;; La tangente est $y=x$, et $f(x)-x\sim-\frac{x^2}2<0$. ;; La courbe est en dessous de sa tangente au voisinage de 0.
# mb3 :: Suites et séries :: 25
> Étudier ce qui se passe « à la longue ».
## Suites de référence
F: Suite arithmétique :: u_n=u_0+nr,\qquad \sum_{k=0}^nu_k=(n+1)\frac{u_0+u_n}2
F: Suite géométrique :: u_n=u_0q^n,\qquad \sum_{k=0}^nq^k=\frac{1-q^{n+1}}{1-q}\ (q\ne1)
D: Suite convergente :: $u_n\to\ell$ signifie $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|\le\varepsilon$.
D: Théorème de la limite monotone :: Une suite croissante et majorée converge. Une suite croissante non majorée tend vers $+\infty$.
D: Suites adjacentes :: L'une croît, l'autre décroît et leur différence tend vers 0. Elles convergent alors vers la même limite.
S: suite :: Suite récurrente en escalier : elle converge vers le point fixe f(x) = x
W: Majorée par 5 ne veut pas dire limite 5 :: Le théorème de la limite monotone donne l'existence de la limite, pas sa valeur.
## Séries
D: Série convergente :: La série $\sum u_n$ converge si la suite des sommes partielles $S_N=\sum_{n=0}^Nu_n$ a une limite finie.
F: Série géométrique :: \sum_{n=0}^{+\infty}q^n=\frac1{1-q}\qquad(|q|<1)
F: Séries de Riemann :: \sum_{n\ge1}\frac1{n^\alpha}\text{ converge}\iff\alpha>1
D: Critère de d'Alembert :: Pour $u_n>0$, si $\frac{u_{n+1}}{u_n}\to L$ : convergence si $L<1$, divergence si $L>1$, pas de conclusion si $L=1$.
C: La condition $u_n\to0$ suffit-elle pour que $\sum u_n$ converge ? :: Non, elle est nécessaire mais pas suffisante : $\sum\frac1n$ diverge.
Q: $\sum_{n=0}^{+\infty}\frac1{3^n}$ vaut… :: $\frac32$ || $\frac13$ || 3 || $+\infty$ :: $\frac1{1-1/3}=\frac32$.
Q: La série $\sum\frac1{\sqrt n}$… :: diverge || converge vers 1 || converge vers 2 || a un terme général qui ne tend pas vers 0 :: Riemann avec $\alpha=\frac12\le1$.
X: 1 :: Soit $u_0=0$ et $u_{n+1}=\frac{u_n+3}2$. Trouver la limite. :: Pose $v_n=u_n-\ell$ avec $\ell$ point fixe. :: Point fixe : $\ell=\frac{\ell+3}2$ donc $\ell=3$. ;; $v_n=u_n-3$ vérifie $v_{n+1}=\frac{v_n}2$, donc $v_n=-3\left(\frac12\right)^n$. ;; $u_n=3-\frac3{2^n}\to3$.
X: 2 :: Nature de $\sum\frac{n}{2^n}$ ? :: Critère de d'Alembert. :: $\frac{u_{n+1}}{u_n}=\frac{n+1}{2n}$. ;; Ce rapport tend vers $\frac12<1$. ;; La série converge.
# mb4 :: Matrices et systèmes linéaires :: 30
> Résoudre beaucoup d'équations à la fois.
## Calcul matriciel
F: Produit matriciel :: (AB)_{ij}=\sum_kA_{ik}B_{kj}
Le produit $AB$ existe si le nombre de colonnes de $A$ est égal au nombre de lignes de $B$ : $(n,p)\times(p,q)\to(n,q)$.
W: Le produit n'est pas commutatif :: En général $AB\ne BA$, et $AB=0$ n'implique pas $A=0$ ou $B=0$.
F: Déterminant 2×2 :: \det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc
F: Inverse 2×2 :: \begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}
D: Matrice inversible :: Matrice carrée $A$ pour laquelle il existe $B$ avec $AB=BA=I_n$. Équivaut à $\det A\ne0$.
F: Transposée et inverse d'un produit :: {}^t(AB)={}^tB\,{}^tA,\qquad (AB)^{-1}=B^{-1}A^{-1}
S: matrice :: Une matrice 2×2 transforme le carré unité en parallélogramme d'aire |det|
## Pivot de Gauss
D: Pivot de Gauss :: Méthode qui rend un système triangulaire avec trois opérations : échanger deux lignes, multiplier une ligne par un nombre non nul, ajouter à une ligne un multiple d'une autre.
D: Rang d'une matrice :: Nombre de pivots non nuls après échelonnement. C'est aussi la dimension de l'espace engendré par les colonnes.
E: Système 2×2 :: $\begin{cases}x+y=3\\2x-y=0\end{cases}$ : $L_2\leftarrow L_2-2L_1$ donne $-3y=-6$, donc $y=2$ puis $x=1$.
C: Combien de solutions peut avoir un système linéaire ? :: Zéro, une seule, ou une infinité.
Q: Une matrice $(2,3)$ multipliée par une matrice $(3,4)$ donne une matrice… :: $(2,4)$ || $(3,3)$ || $(4,2)$ || le produit n'existe pas :: On garde les dimensions extérieures.
Q: $\det\begin{pmatrix}2&3\\4&6\end{pmatrix}$ vaut… :: 0 || 24 || 12 || −12 :: $2\times6-3\times4=0$ : les lignes sont proportionnelles.
X: 1 :: Inverser $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$. :: Commence par le déterminant. :: $\det A=6-5=1\ne0$. ;; $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$. ;; Vérification : première ligne de $AA^{-1}$ : $(6-5,\,-2+2)=(1,0)$.
X: 2 :: Résoudre $\begin{cases}x+y+z=6\\x-y+z=2\\2x+y-z=1\end{cases}$ :: Élimine $x$ dans $L_2$ et $L_3$. :: $L_2-L_1$ : $-2y=-4$, donc $y=2$. ;; $L_3-2L_1$ : $-y-3z=-11$, donc $3z=9$ et $z=3$. ;; $x=6-2-3=1$. Solution $(1,2,3)$.
# mb5 :: Espaces vectoriels et applications linéaires :: 30
> Le même raisonnement marche pour des flèches, des polynômes ou des fonctions.
## Sous-espaces et familles
D: Sous-espace vectoriel :: Partie $F$ de $E$ qui contient $0$ et qui est stable par combinaison linéaire : $\forall u,v\in F,\ \forall\lambda,\ \lambda u+v\in F$.
D: Famille libre :: Famille telle que $\lambda_1u_1+\dots+\lambda_nu_n=0$ implique tous les $\lambda_i=0$.
D: Famille génératrice :: Famille telle que tout vecteur de $E$ s'écrit comme combinaison linéaire de ses vecteurs.
D: Base :: Famille libre et génératrice. Toutes les bases ont le même nombre de vecteurs : la dimension de $E$.
## Applications linéaires
D: Application linéaire :: $f:E\to F$ telle que $f(\lambda u+v)=\lambda f(u)+f(v)$. En particulier $f(0)=0$.
D: Noyau :: $\ker f=\{u\in E,\ f(u)=0\}$. $f$ est injective si et seulement si $\ker f=\{0\}$.
D: Image :: $\mathrm{Im}f=\{f(u),\ u\in E\}$. $f$ est surjective si et seulement si $\mathrm{Im}f=F$.
F: Théorème du rang :: \dim E=\dim\ker f+\mathrm{rg}\,f
E: Noyau d'une projection :: $f(x,y)=(x,0)$ : $\ker f$ est la droite $x=0$ (dimension 1), l'image est l'axe des $x$ (dimension 1), et $1+1=2$.
## Valeurs propres
D: Valeur propre :: $\lambda$ est valeur propre de $A$ s'il existe $u\ne0$ tel que $Au=\lambda u$. On les trouve en résolvant $\det(A-\lambda I)=0$.
W: Un plan ou une droite qui ne passe pas par 0 n'est pas un sous-espace :: Teste toujours en premier si le vecteur nul appartient à l'ensemble.
C: Dans un espace de dimension $n$, une famille libre de $n$ vecteurs est… ? :: Une base, inutile de vérifier qu'elle est génératrice.
C: Dimension de $\mathbb R_n[X]$ ? :: $n+1$, avec la base $(1,X,\dots,X^n)$.
Q: Laquelle de ces parties de $\mathbb R^2$ est un sous-espace vectoriel ? :: $\{y=2x\}$ || $\{y=2x+1\}$ || $\{x\ge0\}$ || $\{xy=0\}$ :: La 2e ne contient pas 0, la 3e n'est pas stable par $\times(-1)$, la 4e n'est pas stable par somme.
Q: $f:\mathbb R^3\to\mathbb R^2$ linéaire et surjective. $\dim\ker f$ vaut… :: 1 || 0 || 2 || 3 :: $3=\dim\ker f+2$.
X: 1 :: La famille $(1,2),(2,1)$ est-elle une base de $\mathbb R^2$ ? :: Calcule un déterminant. :: $\det\begin{pmatrix}1&2\\2&1\end{pmatrix}=1-4=-3\ne0$. ;; La famille est libre, avec 2 vecteurs en dimension 2. ;; C'est une base.
X: 2 :: Valeurs propres de $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ et vecteurs propres associés. :: $\det(A-\lambda I)=(2-\lambda)^2-1$. :: $(2-\lambda)^2=1$ donc $\lambda=1$ ou $\lambda=3$. ;; Pour $\lambda=3$ : $-x+y=0$, vecteur propre $(1,1)$. ;; Pour $\lambda=1$ : $x+y=0$, vecteur propre $(1,-1)$.
# mb6 :: Probabilités et statistiques :: 25
> Quantifier l'incertain, pour les TP comme pour les données.
## Probabilités
F: Probabilité conditionnelle :: P_B(A)=\frac{P(A\cap B)}{P(B)}
F: Formule des probabilités totales :: P(B)=P(A)P_A(B)+P(\bar A)P_{\bar A}(B)
F: Formule de Bayes :: P_B(A)=\frac{P(A)\,P_A(B)}{P(B)}
D: Événements indépendants :: $A$ et $B$ sont indépendants si $P(A\cap B)=P(A)P(B)$.
W: Indépendant n'est pas incompatible :: Deux événements incompatibles ($A\cap B=\varnothing$) de probabilités non nulles ne sont **jamais** indépendants.
## Variables aléatoires
F: Espérance et variance :: E(X)=\sum_ix_ip_i,\qquad V(X)=E(X^2)-E(X)^2
F: Loi binomiale B(n, p) :: P(X=k)=\binom nkp^k(1-p)^{n-k},\quad E=np,\quad V=np(1-p)
F: Loi de Poisson P(λ) :: P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!},\quad E=V=\lambda
S: gauss :: Loi normale : environ 68 % des valeurs à ±1σ, 95 % à ±2σ, 99,7 % à ±3σ
## Statistiques
D: Écart-type :: Racine carrée de la variance, exprimée dans la même unité que la variable. Il mesure la dispersion autour de la moyenne.
F: Incertitude sur une moyenne :: u(\bar x)=\frac{s}{\sqrt n}
E: Test médical et Bayes :: Maladie : 1 % de la population. Test positif chez 99 % des malades et 5 % des non-malades. $P(M|+)=\frac{0{,}01\times0{,}99}{0{,}01\times0{,}99+0{,}99\times0{,}05}=\frac{0{,}0099}{0{,}0594}\approx17\,\%$.
C: Médiane ou moyenne : laquelle résiste aux valeurs extrêmes ? :: La médiane.
Q: On lance 10 fois une pièce équilibrée. L'espérance du nombre de « pile » est… :: 5 || 0,5 || 2,5 || 10 :: $np=10\times0{,}5$.
Q: Pour diviser par 2 l'incertitude sur une moyenne, il faut multiplier le nombre de mesures par… :: 4 || 2 || $\sqrt2$ || 8 :: L'incertitude varie comme $1/\sqrt n$.
X: 1 :: On lance 3 fois un dé. Probabilité d'obtenir au moins un 6 ? :: Passe par l'événement contraire. :: Contraire : aucun 6, de probabilité $\left(\frac56\right)^3=\frac{125}{216}$. ;; $P=1-\frac{125}{216}=\frac{91}{216}$. ;; Soit environ 42 %.
`});

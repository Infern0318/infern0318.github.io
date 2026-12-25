/* QCM et exercices en plus, chapitre par chapitre. Même format que les cours : Q (1re réponse = la bonne) et X. */
window.PLUS = window.PLUS || [];
PLUS.push(String.raw`
# ma1
Q: La négation de « tous les étudiants ont réussi » est… :: au moins un étudiant n'a pas réussi || aucun étudiant n'a réussi || tous les étudiants ont échoué || un seul étudiant a réussi :: La négation de $\forall$ est $\exists$ suivi de la propriété niée.
Q: L'application $f:\mathbb N\to\mathbb N,\ n\mapsto n+1$ est… :: injective mais pas surjective || surjective mais pas injective || bijective || ni l'une ni l'autre :: 0 n'a pas d'antécédent dans $\mathbb N$, mais deux entiers différents ont des images différentes.
Q: Si $\mathrm{Card}(A)=12$, $\mathrm{Card}(B)=9$ et $\mathrm{Card}(A\cap B)=4$, alors $\mathrm{Card}(A\cup B)$ vaut… :: 17 || 21 || 25 || 13 :: $12+9-4=17$.
Q: Pour montrer qu'une propriété « pour tout $x$ » est fausse, il suffit de… :: donner un contre-exemple || donner un exemple où elle est vraie || la vérifier pour trois valeurs || faire une récurrence :: Un seul contre-exemple suffit à la réfuter.
Q: $P\iff Q$ signifie… :: $P\Rightarrow Q$ et $Q\Rightarrow P$ || $P\Rightarrow Q$ ou $Q\Rightarrow P$ || $P$ et $Q$ sont vraies || non $P$ ou $Q$ :: L'équivalence est la double implication.
Q: Combien de sous-ensembles possède un ensemble à 4 éléments ? :: 16 || 4 || 8 || 24 :: Il y en a $2^n$ : chaque élément est pris ou non.
X: 1 :: Montrer par récurrence que $2^n\ge n+1$ pour tout $n\in\mathbb N$. :: Pour l'hérédité, multiplie par 2. :: Initialisation : $2^0=1\ge1$. ;; Hérédité : si $2^n\ge n+1$, alors $2^{n+1}\ge2n+2\ge n+2$ car $n\ge0$. ;; Conclusion : la propriété est vraie pour tout $n\in\mathbb N$.
X: 1 :: Nier : « $\exists M\in\mathbb R,\ \forall x\in\mathbb R,\ f(x)\le M$ ». Que signifie la négation ? :: Échange les quantificateurs. :: $\forall M\in\mathbb R,\ \exists x\in\mathbb R,\ f(x)>M$. ;; La phrase de départ dit que $f$ est majorée. ;; La négation dit que $f$ n'est pas majorée.
X: 2 :: Montrer que $f:\mathbb R\setminus\{1\}\to\mathbb R\setminus\{2\},\ x\mapsto\frac{2x+1}{x-1}$ est bijective et donner $f^{-1}$. :: Résous $y=f(x)$ d'inconnue $x$. :: $y(x-1)=2x+1$ équivaut à $x(y-2)=y+1$. ;; Pour $y\ne2$, il y a une unique solution $x=\frac{y+1}{y-2}$, et elle est différente de 1. ;; $f$ est bijective et $f^{-1}(y)=\frac{y+1}{y-2}$.
# ma2
Q: $\cos\frac{2\pi}3$ vaut… :: $-\frac12$ || $\frac12$ || $-\frac{\sqrt3}2$ || $\frac{\sqrt3}2$ :: $\cos(\pi-\frac\pi3)=-\cos\frac\pi3$.
Q: $\log_{10}(1000)$ vaut… :: 3 || 100 || $\ln1000$ || 2 :: $1000=10^3$.
Q: Le domaine de définition de $\ln(3-x)$ est… :: $]-\infty,3[$ || $]3,+\infty[$ || $]-\infty,3]$ || $\mathbb R^*$ :: Il faut $3-x>0$.
Q: $\cosh(0)+\sinh(0)$ vaut… :: 1 || 0 || 2 || $e$ :: $\cosh0=1$ et $\sinh0=0$.
Q: $\arctan(1)$ vaut… :: $\frac\pi4$ || $\frac\pi2$ || 1 || $\frac\pi3$ :: $\tan\frac\pi4=1$.
Q: $\sin(\pi-x)$ est égal à… :: $\sin x$ || $-\sin x$ || $\cos x$ || $-\cos x$ :: Les deux angles ont la même ordonnée sur le cercle.
X: 1 :: Simplifier $A=\ln(8)-2\ln(2)+\ln\frac12$. :: Tout s'écrit avec $\ln2$. :: $\ln8=3\ln2$ et $\ln\frac12=-\ln2$. ;; $A=3\ln2-2\ln2-\ln2$. ;; $A=0$.
X: 1 :: Résoudre $2\sin x=1$ sur $[0,2\pi[$. :: Cherche les deux angles de même sinus. :: $\sin x=\frac12=\sin\frac\pi6$. ;; $x=\frac\pi6$ ou $x=\pi-\frac\pi6$. ;; Les solutions sont $\frac\pi6$ et $\frac{5\pi}6$.
X: 2 :: Calculer la valeur exacte de $\cos\frac\pi{12}$. :: $\frac\pi{12}=\frac\pi3-\frac\pi4$. :: $\cos(a-b)=\cos a\cos b+\sin a\sin b$. ;; $\cos\frac\pi{12}=\frac12\cdot\frac{\sqrt2}2+\frac{\sqrt3}2\cdot\frac{\sqrt2}2$. ;; $\cos\frac\pi{12}=\frac{\sqrt2+\sqrt6}4\approx0{,}966$.
# ma3
Q: $\lim_{x\to0^+}x\ln x$ vaut… :: 0 || $-\infty$ || 1 || $+\infty$ :: Croissance comparée : la puissance l'emporte sur le logarithme.
Q: $\lim_{x\to+\infty}\left(1+\frac1x\right)^x$ vaut… :: $e$ || 1 || $+\infty$ || 0 :: Passe à l'exponentielle : $x\ln(1+\frac1x)\to1$.
Q: Laquelle de ces formes n'est pas indéterminée ? :: $\frac0\infty$ || $\frac00$ || $\infty-\infty$ || $1^\infty$ :: $\frac0\infty$ tend vers 0.
Q: $\lim_{x\to2}\frac{x^2-4}{x-2}$ vaut… :: 4 || 0 || 2 || $+\infty$ :: On simplifie : $x+2\to4$.
Q: $\lim_{x\to+\infty}\frac{\sin x}x$ vaut… :: 0 || 1 || elle n'existe pas || $+\infty$ :: Gendarmes : $-\frac1x\le\frac{\sin x}x\le\frac1x$.
Q: Une fonction continue sur $[0,1]$ avec $f(0)=-2$ et $f(1)=3$… :: s'annule au moins une fois || s'annule exactement une fois || est croissante || ne s'annule pas forcément :: Théorème des valeurs intermédiaires. L'unicité demande la stricte monotonie.
X: 1 :: Calculer $\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt x\right)$. :: Quantité conjuguée. :: On multiplie et divise par $\sqrt{x+1}+\sqrt x$. ;; $\sqrt{x+1}-\sqrt x=\frac1{\sqrt{x+1}+\sqrt x}$. ;; La limite est 0.
X: 1 :: Calculer $\lim_{x\to0}\frac{e^{2x}-1}{\sin 3x}$. :: Fais apparaître les taux d'accroissement connus. :: $\frac{e^{2x}-1}{2x}\to1$ et $\frac{\sin3x}{3x}\to1$. ;; Le quotient s'écrit $\frac{e^{2x}-1}{2x}\cdot\frac{3x}{\sin3x}\cdot\frac23$. ;; La limite est $\frac23$.
X: 2 :: Trouver $a$ pour que $f(x)=\frac{\sin(ax)}x$ si $x\ne0$ et $f(0)=5$ soit continue en 0. :: Calcule la limite en 0. :: $\frac{\sin(ax)}x=a\cdot\frac{\sin(ax)}{ax}\to a$ (et la limite vaut 0 si $a=0$). ;; La continuité demande $a=f(0)$. ;; $a=5$.
# ma4
Q: La dérivée de $x\ln x$ est… :: $1+\ln x$ || $\frac1x$ || $\ln x$ || $x+\ln x$ :: $1\cdot\ln x+x\cdot\frac1x$.
Q: La dérivée de $\sqrt x$ est… :: $\frac1{2\sqrt x}$ || $\frac1{\sqrt x}$ || $2\sqrt x$ || $-\frac1{2\sqrt x}$ :: $(x^{1/2})'=\frac12x^{-1/2}$.
Q: La dérivée de $\cos(3x)$ est… :: $-3\sin(3x)$ || $-\sin(3x)$ || $3\sin(3x)$ || $-3\cos(3x)$ :: Fonction composée : on multiplie par 3.
Q: Si $f'(2)=0$ et $f''(2)=5$, alors en 2 la fonction $f$ a… :: un minimum local || un maximum local || un point d'inflexion || une asymptote :: Dérivée nulle et fonction convexe au voisinage de 2.
Q: Le théorème de Rolle s'applique à $f$ sur $[a,b]$ si $f$ est continue, dérivable sur $]a,b[$ et… :: $f(a)=f(b)$ || $f(a)=0$ || $f'(a)=f'(b)$ || $f$ est croissante :: L'égalité aux bornes garantit un point à tangente horizontale.
Q: La pente de la tangente à $y=e^x$ en $x=0$ est… :: 1 || 0 || $e$ || 2 :: $f'(0)=e^0$.
X: 1 :: Dériver $f(x)=\frac{x}{x^2+1}$ et donner ses extremums. :: Quotient, puis signe du numérateur. :: $f'(x)=\frac{(x^2+1)-2x^2}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$. ;; $f'$ est positive sur $]-1,1[$ et négative ailleurs. ;; Minimum $f(-1)=-\frac12$, maximum $f(1)=\frac12$.
X: 1 :: Équation de la tangente à $y=\ln x$ au point d'abscisse $e$. :: $y=f'(a)(x-a)+f(a)$. :: $f(e)=1$ et $f'(e)=\frac1e$. ;; $y=\frac1e(x-e)+1$. ;; $y=\frac xe$ : la tangente passe par l'origine.
X: 2 :: On plie un carton carré de côté 12 cm en boîte sans couvercle, en coupant un carré de côté $x$ à chaque coin. Quel $x$ donne le volume maximal ? :: $V(x)=x(12-2x)^2$. :: $V'(x)=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)$. ;; Sur $]0,6[$, $V'$ s'annule en $x=2$ en passant de positif à négatif. ;; $x=2$ cm, et $V=2\times8^2=128\ \mathrm{cm^3}$.
# ma5
Q: Le conjugué de $\frac{1}{i}$ est… :: $i$ || $-i$ || 1 || $-1$ :: $\frac1i=-i$, dont le conjugué est $i$.
Q: $(1+i)^2$ vaut… :: $2i$ || 2 || $1+2i$ || 0 :: $1+2i+i^2=2i$.
Q: $|e^{i\theta}|$ vaut… :: 1 || $\theta$ || $e^\theta$ || $\cos\theta$ :: $\sqrt{\cos^2\theta+\sin^2\theta}=1$.
Q: L'équation $z^4=1$ a dans $\mathbb C$… :: 4 solutions || 2 solutions || 1 solution || une infinité de solutions :: Ce sont $1,\ i,\ -1,\ -i$.
Q: Multiplier par $i$ revient à… :: tourner de $\frac\pi2$ autour de l'origine || tourner de $\pi$ autour de l'origine || faire une symétrie d'axe réel || doubler le module :: $i=e^{i\pi/2}$.
Q: L'ensemble des points tels que $|z-2|=3$ est… :: le cercle de centre 2 et de rayon 3 || le cercle de centre −2 et de rayon 3 || une droite || le disque de rayon 2 :: $|z-2|$ est la distance entre $z$ et le point d'affixe 2.
X: 1 :: Mettre $\frac{3+i}{1-2i}$ sous forme algébrique. :: Multiplie par le conjugué du dénominateur. :: $\frac{(3+i)(1+2i)}{1^2+2^2}$. ;; Numérateur : $3+6i+i+2i^2=1+7i$. ;; Résultat : $\frac15+\frac75i$.
X: 1 :: Calculer $(1+i)^8$. :: Forme exponentielle. :: $1+i=\sqrt2\,e^{i\pi/4}$. ;; $(1+i)^8=(\sqrt2)^8e^{2i\pi}$. ;; Résultat : 16.
X: 2 :: Trouver les racines carrées de $3+4i$. :: Pose $z=a+ib$ et utilise aussi le module. :: $a^2-b^2=3$, $2ab=4$ et $a^2+b^2=|3+4i|=5$. ;; $a^2=4$ et $b^2=1$, avec $a$ et $b$ de même signe. ;; Les racines sont $2+i$ et $-2-i$.
# ma6
Q: $\int_0^{\pi}\sin x\,dx$ vaut… :: 2 || 0 || 1 || $\pi$ :: $[-\cos x]_0^\pi=1+1$.
Q: Une primitive de $e^{-2x}$ est… :: $-\frac12e^{-2x}$ || $-2e^{-2x}$ || $\frac12e^{-2x}$ || $e^{-2x}$ :: On divise par le coefficient $-2$.
Q: $\int_1^{e}\frac{dx}x$ vaut… :: 1 || $e$ || 0 || $e-1$ :: $\ln e-\ln1$.
Q: Si $\int_0^2f=5$ et $\int_0^5f=8$, alors $\int_2^5f$ vaut… :: 3 || 13 || −3 || 40 :: Relation de Chasles.
Q: Pour calculer $\int x\cos x\,dx$, la bonne méthode est… :: une intégration par parties || la forme $\frac{u'}u$ || une décomposition en éléments simples || la parité :: On dérive $x$ et on intègre $\cos x$.
Q: La valeur moyenne de $x\mapsto x^2$ sur $[0,3]$ est… :: 3 || 9 || 4,5 || 1 :: $\frac13\times\frac{27}3=3$.
X: 1 :: Calculer $\int_0^{\pi/2}x\cos x\,dx$. :: IPP avec $v=x$, $u'=\cos x$. :: $[x\sin x]_0^{\pi/2}-\int_0^{\pi/2}\sin x\,dx$. ;; $=\frac\pi2-[-\cos x]_0^{\pi/2}=\frac\pi2-1$. ;; Résultat : $\frac\pi2-1\approx0{,}571$.
X: 1 :: Calculer l'aire entre $y=x$ et $y=x^2$ pour $x\in[0,1]$. :: Sur $[0,1]$, $x\ge x^2$. :: Aire $=\int_0^1(x-x^2)\,dx$. ;; $=\left[\frac{x^2}2-\frac{x^3}3\right]_0^1$. ;; Aire $=\frac16$.
X: 2 :: Calculer $\int_0^1\frac{dx}{x^2+3x+2}$. :: Factorise et décompose en éléments simples. :: $\frac1{(x+1)(x+2)}=\frac1{x+1}-\frac1{x+2}$. ;; $\left[\ln\frac{x+1}{x+2}\right]_0^1=\ln\frac23-\ln\frac12$. ;; Résultat : $\ln\frac43\approx0{,}288$.
# mb1
Q: La solution de $y'+y=0$ avec $y(0)=5$ est… :: $5e^{-x}$ || $5e^{x}$ || $e^{-5x}$ || $5-x$ :: $Ce^{-x}$ avec $C=5$.
Q: L'équation $y''+9y=0$ a pour solutions… :: $A\cos3x+B\sin3x$ || $Ae^{3x}+Be^{-3x}$ || $A\cos9x+B\sin9x$ || $(Ax+B)e^{3x}$ :: $r^2=-9$ donne $r=\pm3i$.
Q: Une solution particulière constante de $y'+4y=8$ est… :: 2 || 8 || 4 || 32 :: Si $y$ est constante, $4y=8$.
Q: L'équation $y'+xy=0$ est… :: linéaire homogène d'ordre 1 || linéaire d'ordre 2 || non linéaire || linéaire à coefficients constants :: Le coefficient $x$ n'est pas constant, mais l'équation reste linéaire.
Q: Si l'équation caractéristique a une racine double $r=-1$, les solutions sont… :: $(Ax+B)e^{-x}$ || $Ae^{-x}+Be^{-x}$ || $Ae^{-x}+B$ || $A\cos x+B\sin x$ :: Une racine double fait apparaître un facteur affine.
Q: Une population suit $N'=0{,}02\,N$ ($t$ en années). Elle double en environ… :: 35 ans || 50 ans || 100 ans || 14 ans :: $t=\frac{\ln2}{0{,}02}\approx34{,}7$.
X: 1 :: Résoudre $y'=2xy$ avec $y(0)=3$. :: Primitive de $2x$. :: Les solutions de $y'=a(x)y$ sont $Ce^{A(x)}$ avec $A'=a$. ;; $y=Ce^{x^2}$. ;; $y(0)=C=3$, donc $y=3e^{x^2}$.
X: 1 :: Un café à 80 °C refroidit dans une pièce à 20 °C selon $\theta'=-0{,}1(\theta-20)$, $t$ en minutes. Température après 10 min ? :: Pose $u=\theta-20$. :: $u'=-0{,}1u$ donc $\theta=20+60e^{-0{,}1t}$. ;; À $t=10$ : $\theta=20+60e^{-1}$. ;; $\theta\approx42$ °C.
X: 2 :: Résoudre $y'+y=e^{-x}$ avec $y(0)=1$. :: Variation de la constante. :: Homogène : $Ce^{-x}$. On cherche $y=C(x)e^{-x}$, d'où $C'(x)e^{-x}=e^{-x}$. ;; $C(x)=x+K$, donc $y=(x+K)e^{-x}$. ;; $y(0)=K=1$ : $y=(x+1)e^{-x}$.
# mb2
Q: Le DL d'ordre 1 de $\cos x$ en 0 est… :: $1+o(x)$ || $x+o(x)$ || $1-x+o(x)$ || $1+x+o(x)$ :: Le terme en $x$ est nul car cos est paire.
Q: Le coefficient de $x^3$ dans le DL de $e^x$ en 0 est… :: $\frac16$ || $\frac13$ || $\frac12$ || $3$ :: $\frac1{3!}$.
Q: Un équivalent de $1-\cos x$ en 0 est… :: $\frac{x^2}2$ || $x$ || $-\frac{x^2}2$ || $x^2$ :: $1-(1-\frac{x^2}2+o(x^2))$.
Q: Le DL d'ordre 2 de $\frac1{1+x}$ en 0 est… :: $1-x+x^2+o(x^2)$ || $1+x+x^2+o(x^2)$ || $1-x-x^2+o(x^2)$ || $1-x+\frac{x^2}2+o(x^2)$ :: On remplace $x$ par $-x$ dans le DL de $\frac1{1-x}$.
Q: $x^3=o(x^2)$ quand $x\to0$ est… :: vrai || faux || vrai seulement si $x>0$ || vrai seulement en $+\infty$ :: $\frac{x^3}{x^2}=x\to0$.
Q: $\lim_{x\to0}\frac{\ln(1+x)-x}{x^2}$ vaut… :: $-\frac12$ || $\frac12$ || 0 || $-1$ :: $\ln(1+x)-x\sim-\frac{x^2}2$.
X: 1 :: DL d'ordre 2 en 0 de $\ln(1+2x)$. :: Pose $u=2x$. :: $u\to0$ quand $x\to0$, on peut composer. ;; $\ln(1+u)=u-\frac{u^2}2+o(u^2)$. ;; $\ln(1+2x)=2x-2x^2+o(x^2)$.
X: 1 :: Donner une valeur approchée de $\sqrt{1{,}02}$ avec un DL d'ordre 1, puis d'ordre 2. :: $\sqrt{1+x}$ avec $x=0{,}02$. :: Ordre 1 : $1+\frac{0{,}02}2=1{,}01$. ;; Ordre 2 : $1{,}01-\frac{0{,}0004}8=1{,}00995$. ;; Valeur exacte : $1{,}0099505$ : l'erreur devient minuscule.
X: 2 :: Calculer $\lim_{x\to0}\frac{\tan x-x}{x^3}$. :: $\tan x=\frac{\sin x}{\cos x}$, DL à l'ordre 3. :: $\frac1{\cos x}=1+\frac{x^2}2+o(x^3)$. ;; $\tan x=\left(x-\frac{x^3}6\right)\left(1+\frac{x^2}2\right)+o(x^3)=x+\frac{x^3}3+o(x^3)$. ;; La limite est $\frac13$.
# mb3
Q: $1+2+4+\dots+2^{10}$ vaut… :: 2047 || 2048 || 1023 || 1024 :: $\frac{2^{11}-1}{2-1}$.
Q: Une suite croissante et majorée par 7… :: converge vers une limite inférieure ou égale à 7 || converge vers 7 || diverge || est constante :: Le théorème donne l'existence, pas la valeur.
Q: $\lim\frac{3n^2+1}{n^2-n}$ vaut… :: 3 || 0 || $+\infty$ || 1 :: On compare les termes de plus haut degré.
Q: La suite $(-1)^n$… :: est bornée mais diverge || converge vers 0 || tend vers $+\infty$ || est monotone :: Elle prend sans fin les valeurs 1 et −1.
Q: La série $\sum\frac1{n^2}$… :: converge || diverge || a un terme général qui ne tend pas vers 0 || est géométrique :: Riemann avec $\alpha=2>1$.
Q: Si $u_n\to2$, la série $\sum u_n$… :: diverge grossièrement || converge vers 2 || converge || on ne peut rien dire :: Le terme général ne tend pas vers 0.
X: 1 :: On place 1000 € à 3 % par an, intérêts composés. Somme au bout de 10 ans ? :: Suite géométrique. :: $u_n=1000\times1{,}03^n$. ;; $1{,}03^{10}\approx1{,}3439$. ;; Environ 1344 €.
X: 1 :: Écrire $0{,}272727\dots$ sous forme de fraction. :: Série géométrique de raison $\frac1{100}$. :: $0{,}2727\dots=27\sum_{k\ge1}\frac1{100^k}$. ;; $=27\times\frac{1/100}{1-1/100}=\frac{27}{99}$. ;; $=\frac3{11}$.
X: 2 :: Calculer $\sum_{n=1}^{+\infty}\frac1{n(n+1)}$. :: Décompose, la somme est télescopique. :: $\frac1{n(n+1)}=\frac1n-\frac1{n+1}$. ;; $S_N=1-\frac1{N+1}$. ;; La somme vaut 1.
# mb4
Q: Si $A$ est inversible, $AX=B$ a pour solution… :: $X=A^{-1}B$ || $X=BA^{-1}$ || $X=AB^{-1}$ || $X=B-A$ :: On multiplie à gauche par $A^{-1}$.
Q: $\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}$ vaut… :: $\begin{pmatrix}3\\7\end{pmatrix}$ || $\begin{pmatrix}4\\6\end{pmatrix}$ || $\begin{pmatrix}1\\4\end{pmatrix}$ || $\begin{pmatrix}2\\12\end{pmatrix}$ :: Ligne par colonne : $1+2$ et $3+4$.
Q: $\det(2A)$ pour une matrice $A$ de taille $2\times2$ vaut… :: $4\det A$ || $2\det A$ || $\det A$ || $8\det A$ :: Chaque ligne est multipliée par 2.
Q: Un système de 2 équations à 3 inconnues peut avoir… :: aucune solution ou une infinité || exactement une solution || exactement deux solutions || toujours une infinité :: Deux plans de l'espace sont parallèles, confondus ou sécants selon une droite.
Q: La transposée d'une matrice $(2,5)$ est de taille… :: $(5,2)$ || $(2,5)$ || $(5,5)$ || $(2,2)$ :: Lignes et colonnes s'échangent.
Q: Le rang de $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ est… :: 1 || 2 || 0 || 4 :: La 2e ligne est le double de la 1re.
X: 1 :: Calculer $AB$ et $BA$ avec $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$. :: Ligne par colonne. :: $AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}$. ;; $BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$. ;; $AB\ne BA$ : le produit n'est pas commutatif.
X: 1 :: Pour quelles valeurs de $m$ la matrice $\begin{pmatrix}m&4\\1&m\end{pmatrix}$ est-elle inversible ? :: Déterminant non nul. :: $\det=m^2-4$. ;; Il s'annule pour $m=2$ et $m=-2$. ;; La matrice est inversible si et seulement si $m\notin\{-2,2\}$.
X: 2 :: Soit $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Conjecturer et démontrer $A^n$. :: Calcule $A^2$ et $A^3$. :: $A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ : on conjecture $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$. ;; Hérédité : $A^{n+1}=\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&n+1\\0&1\end{pmatrix}$. ;; La formule est vraie pour tout $n\ge1$ par récurrence.
# mb5
Q: Trois vecteurs de $\mathbb R^2$ sont toujours… :: liés || libres || une base || orthogonaux :: Une famille libre de $\mathbb R^2$ a au plus 2 vecteurs.
Q: Laquelle de ces applications est linéaire ? :: $(x,y)\mapsto(x+y,2x)$ || $(x,y)\mapsto(x+1,y)$ || $(x,y)\mapsto xy$ || $(x,y)\mapsto(x^2,y)$ :: Une application linéaire n'a ni constante, ni produit, ni carré.
Q: Si $\ker f=\{0\}$, alors $f$ est… :: injective || surjective || nulle || bijective dans tous les cas :: C'est la caractérisation de l'injectivité.
Q: La dimension de $\{(x,y,z)\in\mathbb R^3,\ x+y+z=0\}$ est… :: 2 || 1 || 3 || 0 :: Une équation indépendante fait perdre une dimension.
Q: Les valeurs propres d'une matrice triangulaire sont… :: ses coefficients diagonaux || toujours 0 et 1 || ses coefficients hors diagonale || les sommes de ses lignes :: $\det(A-\lambda I)$ est le produit des $a_{ii}-\lambda$.
Q: L'intersection de deux sous-espaces vectoriels est… :: un sous-espace vectoriel || toujours vide || jamais un sous-espace || toujours réduite à 0 :: Elle contient 0 et reste stable par combinaison linéaire.
X: 1 :: Montrer que $F=\{(x,y,z),\ x=2y\}$ est un sous-espace de $\mathbb R^3$ et en donner une base. :: Écris un vecteur de $F$ avec ses paramètres. :: Un vecteur de $F$ s'écrit $(2y,y,z)=y(2,1,0)+z(0,0,1)$. ;; $F$ est donc l'espace engendré par ces deux vecteurs : c'est un sous-espace. ;; Ils ne sont pas colinéaires : $((2,1,0),(0,0,1))$ est une base, $\dim F=2$.
X: 1 :: Écrire la matrice dans la base canonique de $f(x,y)=(3x-y,\ x+2y)$. $f$ est-elle bijective ? :: Colonnes = images des vecteurs de base. :: $f(1,0)=(3,1)$ et $f(0,1)=(-1,2)$. ;; $M=\begin{pmatrix}3&-1\\1&2\end{pmatrix}$. ;; $\det M=7\ne0$ : $f$ est bijective.
X: 2 :: Déterminer noyau, image et rang de $f(x,y,z)=(x+y,\ y+z)$. :: Résous $f=0$, puis théorème du rang. :: $x=-y$ et $z=-y$ : $\ker f$ est engendré par $(1,-1,1)$, dimension 1. ;; Théorème du rang : $\mathrm{rg}f=3-1=2$. ;; L'image est de dimension 2 dans $\mathbb R^2$ : $f$ est surjective.
# mb6
Q: $\binom52$ vaut… :: 10 || 20 || 25 || 7 :: $\frac{5\times4}2$.
Q: Si $A$ et $B$ sont indépendants avec $P(A)=0{,}5$ et $P(B)=0{,}4$, alors $P(A\cup B)$ vaut… :: 0,7 || 0,9 || 0,2 || 0,1 :: $0{,}5+0{,}4-0{,}2$.
Q: $E(2X+3)$ vaut… :: $2E(X)+3$ || $2E(X)$ || $4E(X)+3$ || $E(X)+3$ :: L'espérance est linéaire.
Q: $V(2X+3)$ vaut… :: $4V(X)$ || $2V(X)+3$ || $2V(X)$ || $4V(X)+9$ :: La constante ne change rien, le facteur est mis au carré.
Q: Pour une loi normale de moyenne 100 et d'écart-type 15, environ 95 % des valeurs sont entre… :: 70 et 130 || 85 et 115 || 55 et 145 || 90 et 110 :: Moyenne ± 2 écarts-types.
Q: La loi du nombre de succès dans $n$ essais indépendants identiques est… :: binomiale || normale || uniforme || de Poisson :: Chaque essai est une épreuve de Bernoulli.
X: 1 :: Un QCM a 5 questions à 4 choix. On répond au hasard. Probabilité d'avoir exactement 2 bonnes réponses ? :: Loi binomiale $B(5;0{,}25)$. :: $P(X=2)=\binom52\times0{,}25^2\times0{,}75^3$. ;; $=10\times0{,}0625\times0{,}421875$. ;; $\approx0{,}264$.
X: 1 :: Mesures : 9,8 ; 10,2 ; 10,0 ; 10,4 ; 9,6. Calculer la moyenne, l'écart-type expérimental ($n-1$) et l'incertitude sur la moyenne. :: Écarts à la moyenne au carré. :: Moyenne : $10{,}0$. ;; Somme des carrés : $0{,}04+0{,}04+0+0{,}16+0{,}16=0{,}40$, donc $s=\sqrt{0{,}40/4}\approx0{,}32$. ;; $u=\frac{0{,}32}{\sqrt5}\approx0{,}14$.
X: 2 :: Deux machines produisent 60 % et 40 % des pièces, avec 2 % et 5 % de défauts. Une pièce est défectueuse. Probabilité qu'elle vienne de la seconde ? :: Probabilités totales, puis Bayes. :: $P(D)=0{,}6\times0{,}02+0{,}4\times0{,}05=0{,}032$. ;; $P(M_2|D)=\frac{0{,}020}{0{,}032}$. ;; $=0{,}625$, soit 62,5 %.
`);

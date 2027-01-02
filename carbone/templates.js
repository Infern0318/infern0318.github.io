// Points de départ proposés sur l'écran d'accueil. files : chemin -> contenu.
const TEMPLATES = [
{ id: 'web', tag: '<>', color: 'k', name: 'Site web', desc: 'HTML, CSS et JavaScript avec aperçu en direct', open: 'index.html', files: {
'index.html': `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mon site</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>Bonjour !</h1>
    <p>Modifie ce fichier, l'aperçu suit.</p>
    <button id="compteur">0 clic</button>
  </main>
  <script src="script.js"></script>
</body>
</html>
`, 'style.css': `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #f4e9d8;
  color: #22302c;
}

h1 {
  font-size: 3rem;
  margin: 0;
}

button {
  font: inherit;
  padding: 12px 20px;
  border: 0;
  border-radius: 8px;
  background: #d9482b;
  color: white;
}
`, 'script.js': `const bouton = document.querySelector('#compteur');
let clics = 0;

bouton.addEventListener('click', () => {
  clics += 1;
  bouton.textContent = clics + (clics > 1 ? ' clics' : ' clic');
  console.log('Clic numéro', clics);
});
` } },
{ id: 'py', tag: 'py', color: 'f', name: 'Python', desc: 'Python 3 avec numpy et sympy', open: 'main.py', files: {
'main.py': `from outils import moyenne

nom = input("Ton prénom ? ")
print(f"Salut {nom} !")

notes = [12, 15.5, 9, 17]
print("Moyenne :", moyenne(notes))
`, 'outils.py': `def moyenne(valeurs):
    """Moyenne arithmétique d'une liste de nombres."""
    return sum(valeurs) / len(valeurs)
` } },
{ id: 'js', tag: 'js', color: 'n', name: 'JavaScript', desc: 'Un script qui écrit dans le terminal', open: 'main.js', files: {
'main.js': `import { tirage } from './des.js';

const lancers = Array.from({ length: 5 }, () => tirage(6));
console.log('Lancers :', lancers);
console.log('Total :', lancers.reduce((a, b) => a + b, 0));
`, 'des.js': `export function tirage(faces) {
  return 1 + Math.floor(Math.random() * faces);
}
` } },
{ id: 'react', tag: 'tsx', color: 't', name: 'React', desc: 'Composants en TypeScript, sans installation', open: 'src/App.tsx', files: {
'index.html': `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>App React</title>
  <link rel="stylesheet" href="src/style.css">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="src/main.tsx"></script>
</body>
</html>
`, 'src/main.tsx': `import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')!).render(<App />);
`, 'src/App.tsx': `import { useState } from 'react';

type Tache = { id: number; texte: string; faite: boolean };

export default function App() {
  const [taches, setTaches] = useState<Tache[]>([
    { id: 1, texte: 'Apprendre React', faite: false },
  ]);
  const [texte, setTexte] = useState('');

  function ajouter(e: React.FormEvent) {
    e.preventDefault();
    if (!texte.trim()) return;
    setTaches([...taches, { id: Date.now(), texte, faite: false }]);
    setTexte('');
  }

  return (
    <main>
      <h1>Mes tâches</h1>
      <form onSubmit={ajouter}>
        <input value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Nouvelle tâche" />
        <button>Ajouter</button>
      </form>
      <ul>
        {taches.map((t) => (
          <li
            key={t.id}
            className={t.faite ? 'faite' : ''}
            onClick={() => setTaches(taches.map((x) => (x.id === t.id ? { ...x, faite: !x.faite } : x)))}
          >
            {t.texte}
          </li>
        ))}
      </ul>
    </main>
  );
}
`, 'src/style.css': `body {
  font-family: system-ui, sans-serif;
  background: #17324a;
  color: #f5f1e6;
}

main {
  max-width: 420px;
  margin: 40px auto;
  padding: 0 20px;
}

input,
button {
  font: inherit;
  padding: 10px;
}

li {
  padding: 8px 0;
  cursor: pointer;
}

.faite {
  text-decoration: line-through;
  opacity: 0.6;
}
` } },
{ id: 'forge', tag: 'java', color: 's', name: 'Mod Minecraft', desc: 'Forge 1.20.1, avec un premier objet', open: 'src/main/java/com/example/monmod/MonMod.java', files: {
'LISEZMOI.md': `# Mon mod (Forge 1.20.1)

Pour le compiler sans PC : menu du projet, « Compiler le mod » (version écran
d'accueil, avec GitHub connecté). Sur un PC : \`gradle build\` avec Java 17.

À changer : \`monmod\`, \`com.example\` et le nom affiché.
Texture à ajouter : src/main/resources/assets/monmod/textures/item/rubis.png
`, 'settings.gradle': `pluginManagement {
    repositories {
        gradlePluginPortal()
        maven { url = 'https://maven.minecraftforge.net/' }
    }
}

rootProject.name = 'monmod'
`, 'gradle.properties': `org.gradle.jvmargs=-Xmx3G
org.gradle.daemon=false
`, 'build.gradle': `plugins {
    id 'java'
    id 'net.minecraftforge.gradle' version '[6.0,6.2)'
}

version = '1.0.0'
group = 'com.example.monmod'

base {
    archivesName = 'monmod'
}

java.toolchain.languageVersion = JavaLanguageVersion.of(17)

minecraft {
    mappings channel: 'official', version: '1.20.1'
}

dependencies {
    minecraft 'net.minecraftforge:forge:1.20.1-47.3.0'
}

tasks.named('jar', Jar).configure {
    finalizedBy 'reobfJar'
}

tasks.withType(JavaCompile).configureEach {
    options.encoding = 'UTF-8'
}
`, 'src/main/java/com/example/monmod/MonMod.java': `package com.example.monmod;

import net.minecraft.world.item.CreativeModeTabs;
import net.minecraft.world.item.Item;
import net.minecraftforge.event.BuildCreativeModeTabContentsEvent;
import net.minecraftforge.eventbus.api.IEventBus;
import net.minecraftforge.fml.common.Mod;
import net.minecraftforge.fml.javafmlmod.FMLJavaModLoadingContext;
import net.minecraftforge.registries.DeferredRegister;
import net.minecraftforge.registries.ForgeRegistries;
import net.minecraftforge.registries.RegistryObject;

@Mod(MonMod.MODID)
public class MonMod {
    public static final String MODID = "monmod";

    public static final DeferredRegister<Item> ITEMS =
            DeferredRegister.create(ForgeRegistries.ITEMS, MODID);

    public static final RegistryObject<Item> RUBIS =
            ITEMS.register("rubis", () -> new Item(new Item.Properties()));

    public MonMod() {
        IEventBus bus = FMLJavaModLoadingContext.get().getModEventBus();
        ITEMS.register(bus);
        bus.addListener(this::remplirOnglets);
    }

    private void remplirOnglets(BuildCreativeModeTabContentsEvent event) {
        if (event.getTabKey() == CreativeModeTabs.INGREDIENTS) {
            event.accept(RUBIS);
        }
    }
}
`, 'src/main/resources/META-INF/mods.toml': `modLoader="javafml"
loaderVersion="[47,)"
license="All Rights Reserved"

[[mods]]
modId="monmod"
version="1.0.0"
displayName="Mon mod"
description='''Mon premier objet.'''

[[dependencies.monmod]]
modId="forge"
mandatory=true
versionRange="[47,)"
ordering="NONE"
side="BOTH"

[[dependencies.monmod]]
modId="minecraft"
mandatory=true
versionRange="[1.20.1,1.21)"
ordering="NONE"
side="BOTH"
`, 'src/main/resources/pack.mcmeta': `{
  "pack": {
    "description": "Mon mod",
    "pack_format": 15
  }
}
`, 'src/main/resources/assets/monmod/lang/fr_fr.json': `{
  "item.monmod.rubis": "Rubis"
}
`, 'src/main/resources/assets/monmod/models/item/rubis.json': `{
  "parent": "item/generated",
  "textures": {
    "layer0": "monmod:item/rubis"
  }
}
` } },
{ id: 'vide', tag: '+', color: 'c', name: 'Projet vide', desc: 'Un seul fichier, à toi de jouer', open: 'notes.md', files: { 'notes.md': '# Notes\n\n' } },
];


//import { dictionary } from "./store";
import { insertString } from "./openrouter";

/*export function myFunction2(key:string){
    alert(`${key} clicked!`);
  } */

//(window as any).myFunction2 = myFunction2;

export function Replace(text:string, dict:object) {


  const link = '<a href="#" class="text-blue-500 underline"></a> to activate the function.';

  const i1 = 32;
  const i2 = 45;

  let used = [""];
  text = text.replace(/["'()]/g, '');
  const words = text.split(/\s+/).map(word => word.replace(/[.,!?]/g, ""));

  for (let i = 0; i < words.length; i++) {
    for (const key of Object.keys(dict)){
      const regex = new RegExp(words[i], "gi");

      let alreadyUsed = false;
      for (const item of used) {
        if (item.includes(words[i])) {
          alreadyUsed = true;
          break;
        }
      
      }   
      if (words[i].length > 4 && key.includes(words[i]) && ! used.includes(key) && ! used.includes(words[i]) && ! alreadyUsed) {
      //let word = insertString(link, words[i], i2);

      text = text.replace(
      regex,
    `<a onclick="myFunction('${key}')" class="text-green-500 font-bold">${words[i]}</a>`

  );
      console.log(`Match found at position ${i}: "${words[i]}"`);

      used.push(key);
      used.push(words[i]);

    }

    }
  }
  
  used = [""];
  
  return text;

    
}



export const swedishToFinnish = {
  "ett sommarlov, -lovet, -lov, -loven 5": "kesäloma",
  "bestämma, bestämmer, bestämde, bestämt II sig": "päättää",
  "tågluffa, tågluffar, tågluffade, tågluffat I": "reppureissata (junalla), reilata",
  "en resplan, resplanen, resplaner, resplanerna 3": "matkasuunnitelma",
  "Hur är läget?": "Miten menee?",
  "inför": "edessä, eteen, kynnyksellä",
  "tillräcklig, tillräckligt, tillräckliga": "riittävä",
  "en reskassa, reskassan, reskassor, reskassorna 1": "matkakassa",
  "ur en annan synvinkel": "eri näkökulmasta",
  "miljövänlig, miljövänligt, miljövänliga [miljøːvenlɪ]": "ympäristöystävällinen",
  "ett sätt, sättet, sätt, sätten 5": "tapa, keino",
  "åka, åker, åkte, åkt II": "mennä, matkustaa",
  "en utbyteselev, -eleven, -elever, -eleverna 3": "vaihto-oppilas",
  "pengar, pengarna": "raha",
  "en rutt, rutten, rutter, rutterna 3": "reitti",
  "ta färjan": "mennä laivalla",
  "över": "yli",
  "från": "-lta, -ltä, -sta,- stä, luota, jostakin",
  "otrolig, otroligt, otroliga [uːtruːlɪ]": "uskomaton",
  "snabb, snabbt, snabba": "nopea",
  "verkligen": "todellakin",
  "byta, byter, bytte, bytt II tåg": "vaihtaa junaa",
  "ett nattåg, nattåget, nattåg, nattågen 5": "yöjuna",
  "västerut": "länteen",
  "som plan": "suunnitelmana",
  "vandra, vandrar, vandrade, vandrat I": "vaeltaa",
  "planera, planerar, planerade, planerat I": "suunnitella",
  "låta, låter, lät, låtit IV": "kuulostaa jltk, antaa, sallia",
  "en budget, budgeten, budgetar, budgetarna 2": "budjetti",
  "ett interrailkort, -kortet, -kort, -korten 5": "interrail-kortti",
  "gälla, gäller, gällde, gällt II [jella]": "täytyy, pitää, olla voimassa",
  "ett land, landet, länder, länderna 3*": "maa",
  "obegränsad, obegränsat, obegränsade [uːbegrenssad]": "rajoittamaton",
  "inom": "sisällä, sisässä",
  "billig, billigt, billiga": "halpa",
  "en app, appen, appar, apparna 2": "sovellus, appi",
  "så billigt som möjligt": "mahdollisimman halvalla",
  "rimlig, rimligt, rimliga": "kohtuullinen",
  "ett vandrarhem, -hemmet, -hem, -hemmen 5": "retkeilymaja",
  "en bokning, bokningen, bokningar, bokningarna 2": "varaus",
  "på förhand": "etukäteen",
  "missa, missar, missade, missat I": "jäädä jostain paitsi",
  "ett ställe, stället, ställen, ställena 4": "paikka",
  "ett järnvägsnät, -nätet, -nät, -näten 5 [jæːrnveːgsneːt]": "rautatieverkko",
  "udda": "yksittäinen, pariton, eriparinen",
  "en bana, banan, banor, banorna 1": "rata",
  "ett berg, berget, berg, bergen 5": "vuori",
  "höjd, höjden": "korkeus",
  "uppleva, upplever, upplevde, upplevt II": "kokea",
  "en chans, chansen, chanser, chanserna 3 [ʃans]": "mahdollisuus, tilaisuus",
  "ha, har, hade, haft IV lust (till)": "huvittaa, haluta"
};




// Split text into words (basic version, removes punctuation)
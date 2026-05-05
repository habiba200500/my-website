const list = document.getElementById("list");
const search = document.getElementById("search");

const dictionary = [
{type:"noun",german:"Haus",arabic:"منزل",artikel:"das",plural:"Häuser"},
{type:"noun",german:"Auto",arabic:"سيارة",artikel:"das",plural:"Autos"},
{type:"noun",german:"Buch",arabic:"كتاب",artikel:"das",plural:"Bücher"},
{type:"noun",german:"Tisch",arabic:"طاولة",artikel:"der",plural:"Tische"},
{type:"noun",german:"Stuhl",arabic:"كرسي",artikel:"der",plural:"Stühle"},
{type:"noun",german:"Freund",arabic:"صديق",artikel:"der",plural:"Freunde"},
{type:"noun",german:"Schule",arabic:"مدرسة",artikel:"die",plural:"Schulen"},
{type:"noun",german:"Stadt",arabic:"مدينة",artikel:"die",plural:"Städte"},
{type:"noun",german:"Mann",arabic:"رجل",artikel:"der",plural:"Männer"},
{type:"noun",german:"Frau",arabic:"امرأة",artikel:"die",plural:"Frauen"},
{type:"noun",german:"Kind",arabic:"طفل",artikel:"das",plural:"Kinder"},
{type:"noun",german:"Zimmer",arabic:"غرفة",artikel:"das",plural:"Zimmer"},
{type:"noun",german:"Tür",arabic:"باب",artikel:"die",plural:"Türen"},
{type:"noun",german:"Fenster",arabic:"نافذة",artikel:"das",plural:"Fenster"},
{type:"noun",german:"Baum",arabic:"شجرة",artikel:"der",plural:"Bäume"},
{type:"noun",german:"Blume",arabic:"زهرة",artikel:"die",plural:"Blumen"},
{type:"noun",german:"Hund",arabic:"كلب",artikel:"der",plural:"Hunde"},
{type:"noun",german:"Katze",arabic:"قطة",artikel:"die",plural:"Katzen"},
{type:"noun",german:"Vogel",arabic:"طائر",artikel:"der",plural:"Vögel"},
{type:"noun",german:"Fisch",arabic:"سمك",artikel:"der",plural:"Fische"},
{type:"noun",german:"Brot",arabic:"خبز",artikel:"das",plural:"Brote"},
{type:"noun",german:"Milch",arabic:"حليب",artikel:"die",plural:"-"},
{type:"noun",german:"Wasser",arabic:"ماء",artikel:"das",plural:"-"},
{type:"noun",german:"Reis",arabic:"أرز",artikel:"der",plural:"-"},
{type:"noun",german:"Zucker",arabic:"سكر",artikel:"der",plural:"-"},
{type:"noun",german:"Salz",arabic:"ملح",artikel:"das",plural:"-"},
{type:"noun",german:"Apfel",arabic:"تفاحة",artikel:"der",plural:"Äpfel"},
{type:"noun",german:"Banane",arabic:"موز",artikel:"die",plural:"Bananen"},
{type:"noun",german:"Orange",arabic:"برتقال",artikel:"die",plural:"Orangen"},
{type:"noun",german:"Kartoffel",arabic:"بطاطس",artikel:"die",plural:"Kartoffeln"},
{type:"noun",german:"Tomate",arabic:"طماطم",artikel:"die",plural:"Tomaten"},
{type:"noun",german:"Ei",arabic:"بيضة",artikel:"das",plural:"Eier"},
{type:"noun",german:"Fleisch",arabic:"لحم",artikel:"das",plural:"-"},
{type:"noun",german:"Kaffee",arabic:"قهوة",artikel:"der",plural:"-"},
{type:"noun",german:"Tee",arabic:"شاي",artikel:"der",plural:"Tees"},
{type:"noun",german:"Saft",arabic:"عصير",artikel:"der",plural:"Säfte"},
{type:"noun",german:"Bier",arabic:"بيرة",artikel:"das",plural:"Biere"},
{type:"noun",german:"Wein",arabic:"نبيذ",artikel:"der",plural:"Weine"},
{type:"noun",german:"Arzt",arabic:"طبيب",artikel:"der",plural:"Ärzte"},
{type:"noun",german:"Lehrer",arabic:"مدرس",artikel:"der",plural:"Lehrer"},
{type:"noun",german:"Student",arabic:"طالب",artikel:"der",plural:"Studenten"},
{type:"noun",german:"Chef",arabic:"مدير",artikel:"der",plural:"Chefs"},
{type:"noun",german:"Arbeiter",arabic:"عامل",artikel:"der",plural:"Arbeiter"},
{type:"noun",german:"Polizist",arabic:"شرطي",artikel:"der",plural:"Polizisten"},
{type:"noun",german:"Krankenhaus",arabic:"مستشفى",artikel:"das",plural:"Krankenhäuser"},
{type:"noun",german:"Apotheke",arabic:"صيدلية",artikel:"die",plural:"Apotheken"},
{type:"noun",german:"Bank",arabic:"بنك",artikel:"die",plural:"Banken"},
{type:"noun",german:"Flughafen",arabic:"مطار",artikel:"der",plural:"Flughäfen"},
{type:"noun",german:"Bahnhof",arabic:"محطة قطار",artikel:"der",plural:"Bahnhöfe"},
/* ========= VERBS ========= */
{type:"verb",german:"sein",arabic:"يكون"},
{type:"verb",german:"haben",arabic:"يملك"},
{type:"verb",german:"gehen",arabic:"يذهب"},
{type:"verb",german:"kommen",arabic:"يأتي"},
{type:"verb",german:"sehen",arabic:"يرى"},
{type:"verb",german:"hören",arabic:"يسمع"},
{type:"verb",german:"sprechen",arabic:"يتحدث"},
{type:"verb",german:"lernen",arabic:"يتعلم"},
{type:"verb",german:"arbeiten",arabic:"يعمل"},
{type:"verb",german:"spielen",arabic:"يلعب"},
{type:"verb",german:"lesen",arabic:"يقرأ"},
{type:"verb",german:"schreiben",arabic:"يكتب"},
{type:"verb",german:"fahren",arabic:"يقود"},
{type:"verb",german:"laufen",arabic:"يجري"},
{type:"verb",german:"essen",arabic:"يأكل"},
{type:"verb",german:"trinken",arabic:"يشرب"},
{type:"verb",german:"schlafen",arabic:"ينام"},
{type:"verb",german:"aufstehen",arabic:"يستيقظ"},
{type:"verb",german:"denken",arabic:"يفكر"},
{type:"verb",german:"lieben",arabic:"يحب"},
{type:"verb",german:"kaufen",arabic:"يشتري"},
{type:"verb",german:"verkaufen",arabic:"يبيع"},
{type:"verb",german:"bringen",arabic:"يجلب"},
{type:"verb",german:"nehmen",arabic:"يأخذ"},
{type:"verb",german:"geben",arabic:"يعطي"},
{type:"verb",german:"finden",arabic:"يجد"},
{type:"verb",german:"verlieren",arabic:"يفقد"},
{type:"verb",german:"beginnen",arabic:"يبدأ"},
{type:"verb",german:"enden",arabic:"ينتهي"},
{type:"verb",german:"bleiben",arabic:"يبقى"},
{type:"verb",german:"helfen",arabic:"يساعد"},
{type:"verb",german:"fragen",arabic:"يسأل"},
{type:"verb",german:"antworten",arabic:"يجيب"},
{type:"verb",german:"reisen",arabic:"يسافر"},
{type:"verb",german:"wohnen",arabic:"يسكن"},
{type:"verb",german:"öffnen",arabic:"يفتح"},
{type:"verb",german:"schließen",arabic:"يغلق"},
{type:"verb",german:"kochen",arabic:"يطبخ"},
{type:"verb",german:"tanzen",arabic:"يرقص"},
{type:"verb",german:"singen",arabic:"يغني"},
{type:"verb",german:"denken",arabic:"يفكر"},
{type:"verb",german:"verstehen",arabic:"يفهم"},
{type:"verb",german:"vergessen",arabic:"ينسى"},
{type:"verb",german:"erklären",arabic:"يشرح"},
{type:"verb",german:"zeigen",arabic:"يعرض"},
{type:"verb",german:"suchen",arabic:"يبحث"},
{type:"verb",german:"finden",arabic:"يجد"}
];

function show(words){
    list.innerHTML = "";

    words.forEach(w=>{
        const div = document.createElement("div");
        div.classList.add("item");

        if(w.type === "noun"){
            div.innerHTML = `
            <div class="left ${w.artikel}">
                ${w.artikel} ${w.german}
            </div>
            <div class="right">
                ${w.arabic}<br>
                Plural: ${w.plural}
            </div>
            `;
        } else {
            div.innerHTML = `
            <div class="left">
                ${w.german}
            </div>
            <div class="right">
                ${w.arabic}
            </div>
            `;
        }

        list.appendChild(div);
    });
}

search.addEventListener("input", ()=>{
    const value = search.value.toLowerCase();

    const filtered = dictionary.filter(w =>
        w.german.toLowerCase().includes(value) ||
        w.arabic.includes(value)
    );

    show(filtered);
});

show(dictionary);
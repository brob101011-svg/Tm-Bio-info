document.addEventListener("DOMContentLoaded", () => {
  let currentLang = "tk";

  const uiText = {
    tk: {
      pageTitle: "Türkmenistanyň Tebigaty, Goraghanalary we Gyzyl Kitaby",
      logo: "🌿 TM Bio maglumatlar",
      navHome: "Baş sahypa",
      navReserves: "Goraghanalar",
      navFauna: "Haýwanlar",
      navFlora: "Ösümlikler",
      navInsects: "Mör-möjekler",
      navRedFauna: "Gyzyl kitap: Haýwanlar",
      navRedFlora: "Gyzyl kitap: Ösümlikler",
      navEcology: "Ekologiýa",
      heroTitle: "Türkmenistanyň Tebigaty we Goraghanalary",
      heroDesc: "9 döwlet tebigy goraghanasy, 16 çäkli goraghana, 15-den gowrak tebigy ýadygärlik, haýwanat we ösümlik dünýäsi, 10 000-den gowrak mör-möjek görnüşi hem-de Türkmenistanyň Gyzyl kitabynyň maglumatlary we neşirleri.",
      secReserves: "1. Goraghanalar we Tebigy Ýadygärlikler",
      noteReserves: "9 döwlet tebigy goraghanasy (820 müň ga-dan gowrak), 16 döwlet tebigy çäkli goraghanasy (1,1 mln ga-dan gowrak) we 15-den gowrak döwlet ähmiýetli tebigy ýadygärlik hereket edýär.",
      secFauna: "2. Haýwanlar Dünýäsi (13 000-den gowrak görnüş)",
      secFlora: "3. Ösümlikler Dünýäsi (3 140-dan gowrak görnüş)",
      secInsects: "4. Mör-möjekler (10 000-den gowrak görnüş)",
      secRedFauna: "📕 5. Gyzyl Kitap: Haýwanlar (4-nji neşir · 2024)",
      noteRedFauna: "Jemi 145 görnüş (2011-nji ýylda 149 görnüşdi): 15 görnüş çykarylyp, 11 täze görnüş goşuldy. Toparlar boýunça: oňurgasyzlar 45 (43 mör-möjek), balyklar 15, ýerde-suwda ýaşaýanlar 1, süýrenijiler 20, guşlar 40, süýdemdirijiler 24–29. I–V goralyş kategoriýalary hereket edýär.",
      secRedFlora: "📕 6. Gyzyl Kitap: Ösümlikler (4-nji neşir · 2024)",
      noteRedFlora: "Jemi 121 görnüş (2011-nji ýylda 115 görnüşdi): 18 görnüş çykarylyp, 24 täze görnüş goşuldy; 71-si dermanlykdyr. Toparlar: gülli ösümlikler 100+, paparotnikler 8, lişaýnikler 5, kömelekler 3, mohlar 2.",
      secEcology: "7. Tebigaty Goramak we Ekologiýa Taslamalary",
      pdfLink: "📄 PDF kitaby açmak",
      pdfShort: "📄 PDF",
      sidebarTitle: "Aýratyn şahalar",
      sidebarSub: "Bölüm ýa-da görnüş saýlaň",
      searchPlaceholder: "Gözleg (mysal: gaplaň, arça, Repetek)...",
      noResults: "Gözleg boýunça netije tapylmady.",
      goCard: "Sahypada görkez",
      moreInfo: "Giňişleýin",
      scrollTop: "↑ Ýokary",
      footer: "&copy; 2026 Türkmenistanyň Tebigaty"
    },
    en: {
      pageTitle: "Nature, Reserves and Red Book of Turkmenistan",
      logo: "🌿 TM Bio data",
      navHome: "Home",
      navReserves: "Reserves",
      navFauna: "Fauna",
      navFlora: "Flora",
      navInsects: "Insects",
      navRedFauna: "Red Book: Fauna",
      navRedFlora: "Red Book: Flora",
      navEcology: "Ecology",
      heroTitle: "Nature and Reserves of Turkmenistan",
      heroDesc: "9 state nature reserves, 16 wildlife sanctuaries, over 15 natural monuments, rich fauna and flora, more than 10,000 insect species, along with data and editions of the Red Book of Turkmenistan.",
      secReserves: "1. Reserves and Natural Monuments",
      noteReserves: "There are 9 state nature reserves (over 820,000 ha), 16 state wildlife sanctuaries (over 1.1 million ha), and more than 15 natural monuments of state significance.",
      secFauna: "2. Fauna (Over 13,000 Species)",
      secFlora: "3. Flora (Over 3,140 Species)",
      secInsects: "4. Insects (Over 10,000 Species)",
      secRedFauna: "📕 5. Red Book: Fauna (4th Edition · 2024)",
      noteRedFauna: "Total 145 species (149 in 2011): 15 species removed and 11 new species added. By group: invertebrates 45 (43 insects), fish 15, amphibians 1, reptiles 20, birds 40, mammals 24–29. Protection categories I–V apply.",
      secRedFlora: "📕 6. Red Book: Flora (4th Edition · 2024)",
      noteRedFlora: "Total 121 species (115 in 2011): 18 species removed and 24 new species added; 71 are medicinal. Groups: flowering plants 100+, ferns 8, lichens 5, fungi 3, mosses 2.",
      secEcology: "7. Nature Conservation and Ecological Projects",
      pdfLink: "📄 Open PDF Book",
      pdfShort: "📄 PDF",
      sidebarTitle: "Branches & Topics",
      sidebarSub: "Select a section or species group",
      searchPlaceholder: "Search (e.g. leopard, juniper, Repetek)...",
      noResults: "No matching results found.",
      goCard: "Show on page",
      moreInfo: "Details",
      scrollTop: "↑ Top",
      footer: "&copy; 2026 Nature of Turkmenistan"
    },
    ru: {
      pageTitle: "Природа, заповедники и Красная книга Туркменистана",
      logo: "🌿 ТМ Био данные",
      navHome: "Главная",
      navReserves: "Заповедники",
      navFauna: "Фауна",
      navFlora: "Флора",
      navInsects: "Насекомые",
      navRedFauna: "Красная книга: Фауна",
      navRedFlora: "Красная книга: Флора",
      navEcology: "Экология",
      heroTitle: "Природа и заповедники Туркменистана",
      heroDesc: "9 государственных природных заповедников, 16 заказников, более 15 памятников природы, животный и растительный мир, свыше 10 000 видов насекомых, а также сведения и издания Красной книги Туркменистана.",
      secReserves: "1. Заповедники и памятники природы",
      noteReserves: "Действуют 9 государственных природных заповедников (свыше 820 тыс. га), 16 государственных заказников (свыше 1,1 млн га) и более 15 памятников природы государственного значения.",
      secFauna: "2. Животный мир (свыше 13 000 видов)",
      secFlora: "3. Растительный мир (свыше 3 140 видов)",
      secInsects: "4. Насекомые (свыше 10 000 видов)",
      secRedFauna: "📕 5. Красная книга: Фауна (4-е издание · 2024)",
      noteRedFauna: "Всего 145 видов (в 2011 году было 149): исключено 15 видов, добавлено 11 новых. По группам: беспозвоночные 45 (43 насекомых), рыбы 15, земноводные 1, пресмыкающиеся 20, птицы 40, млекопитающие 24–29. Действуют категории охраны I–V.",
      secRedFlora: "📕 6. Красная книга: Флора (4-е издание · 2024)",
      noteRedFlora: "Всего 121 вид (в 2011 году было 115): исключено 18 видов, добавлено 24 новых; 71 вид лекарственный. Группы: цветковые растения 100+, папоротники 8, лишайники 5, грибы 3, мхи 2.",
      secEcology: "7. Охрана природы и экологические проекты",
      pdfLink: "📄 Открыть PDF книгу",
      pdfShort: "📄 PDF",
      sidebarTitle: "Разделы и ветви",
      sidebarSub: "Выберите раздел или группу видов",
      searchPlaceholder: "Поиск (например: леопард, арча, Репетек)...",
      noResults: "По запросу ничего не найдено.",
      goCard: "Показать на странице",
      moreInfo: "Подробнее",
      scrollTop: "↑ Наверх",
      footer: "&copy; 2026 Природа Туркменистана"
    }
  };

  const branchData = [
    {
      id: "dowlet-goraghanalary",
      isRed: false,
      tk: {
        group: "1. Goraghanalar we tebigy ýadygärlikler",
        title: "Döwlet tebigy goraghanalary (9 sany)",
        meta: "Sany: 9 sany döwlet goraghanasy · Umumy meýdany: 820 müň gektardan gowrak",
        desc: "820 müň gektardan gowrak meýdan: Repetek (1927), Hazar (1932), Bathyz (1941), Köpetdag (1976), Sünt-Hasardag (1978), Gaplaňgyr (1979), Amyderýa (1982), Köýtendag (1986), «Bereketli Garagum» (2013)."
      },
      en: {
        group: "1. Reserves and Natural Monuments",
        title: "State Nature Reserves (9)",
        meta: "Count: 9 state reserves · Total area: over 820,000 hectares",
        desc: "Over 820,000 hectares: Repetek (1927), Khazar (1932), Badhyz (1941), Kopetdag (1976), Syunt-Khasardag (1978), Kaplankyr (1979), Amudarya (1982), Koytendag (1986), Bereketli Garagum (2013)."
      },
      ru: {
        group: "1. Заповедники и памятники природы",
        title: "Государственные природные заповедники (9)",
        meta: "Количество: 9 заповедников · Общая площадь: свыше 820 тыс. га",
        desc: "Площадь свыше 820 тыс. га: Репетек (1927), Хазарский (1932), Бадхызский (1941), Копетдагский (1976), Сюнт-Хасардагский (1978), Капланкырский (1979), Амударьинский (1982), Койтендагский (1986), «Берекетли Гарагум» (2013)."
      }
    },
    {
      id: "cakli-goraghanalar",
      isRed: false,
      tk: {
        group: "1. Goraghanalar we tebigy ýadygärlikler",
        title: "Döwlet tebigy çäkli goraghanalary (16 sany)",
        meta: "Sany: 16 sany çäkli goraghana · Umumy meýdany: 1,1 million gektardan gowrak",
        desc: "1,1 million gektardan gowrak meýdan: Ogurjaly, Kelif, Meana-Çäçe, Pulhatyn, Gyzyljar, Çemenibit, Guşgy, Süleýmanguly, Mäne-Çäçe, Sarygamyş, Şasenem, Garabogaz, Hojapil, Garlyk, Hojaburjybelent we Hojagarawul."
      },
      en: {
        group: "1. Reserves and Natural Monuments",
        title: "State Wildlife Sanctuaries (16)",
        meta: "Count: 16 sanctuaries · Total area: over 1.1 million hectares",
        desc: "Over 1.1 million hectares: Ogurjaly, Kelif, Meana-Chache, Pulkhatyn, Gyzyljar, Chemenibit, Gushgy, Suleymanguly, Mane-Chache, Sarygamysh, Shasenem, Garabogaz, Khojapil, Garlyk, Khojaburjybelent, and Khojagarawul."
      },
      ru: {
        group: "1. Заповедники и памятники природы",
        title: "Государственные природные заказники (16)",
        meta: "Количество: 16 заказников · Общая площадь: свыше 1,1 млн га",
        desc: "Площадь свыше 1,1 млн га: Огурджалинский, Келифский, Меана-Чаачинский, Пулхатынский, Гызылджарский, Чеменибитский, Гушгинский, Сулеймангулинский, Мяне-Чаачинский, Сарыкамышский, Шасенемский, Гарабогазский, Ходжапильский, Гарлыкский, Ходжабурджыбелентский и Ходжагаравульский."
      }
    },
    {
      id: "tebigy-yadygarlikler",
      isRed: false,
      tk: {
        group: "1. Goraghanalar we tebigy ýadygärlikler",
        title: "Tebigy ýadygärlikler (15-den gowrak)",
        meta: "Sany: 15-den gowrak döwlet ähmiýetli tebigy ýadygärlik",
        desc: "Ýeroýlanduz çöketligi (Bathyz), Garlyk karst gowaklary (Köýtendag), Dinozawrlaryň aýak yzlary tekizligi (Hojapil), Kyrkgyz gowagy, Kyrkçinar we Baharly ýerasty köli (Kow-Ata)."
      },
      en: {
        group: "1. Reserves and Natural Monuments",
        title: "Natural Monuments (15+)",
        meta: "Count: over 15 natural monuments of state significance",
        desc: "Yeroylanduz depression (Badhyz), Garlyk karst caves (Koytendag), Dinosaur footprints plateau (Khojapil), Kyrkgyz cave, Kyrkchynar, and Baharly underground lake (Kow-Ata)."
      },
      ru: {
        group: "1. Заповедники и памятники природы",
        title: "Памятники природы (свыше 15)",
        meta: "Количество: более 15 памятников природы государственного значения",
        desc: "Впадина Еройландуз (Бадхыз), карстовые пещеры Гарлык (Койтендаг), плато следов динозавров (Ходжапиль), пещера Кыркгыз, Кыркчинар и подземное озеро Бахарлы (Ков-Ата)."
      }
    },
    {
      id: "guslar",
      isRed: false,
      tk: {
        group: "2. Haýwanlar dünýäsi (13 000+ görnüş)",
        title: "Guşlar",
        meta: "Görnüş sany: 400-e golaý görnüş (370–400) · Gyzyl kitapda: 40 görnüş",
        desc: "400-e golaý görnüş (370–400), Gyzyl kitapda 40 görnüş: gülgüne flamingo, gorçy, toklutaý, bürgüt, laçyn, ütelgi, gajar, sähra gök garagasy, çöl serçesi we sakawguş."
      },
      en: {
        group: "2. Fauna (Over 13,000 Species)",
        title: "Birds",
        meta: "Species count: ~400 species (370–400) · In Red Book: 40 species",
        desc: "Around 400 species (370–400), 40 in Red Book: greater flamingo, white-headed duck, bustard, golden eagle, falcon, saker falcon, sandgrouse, roller, desert sparrow, and pelican."
      },
      ru: {
        group: "2. Животный мир (свыше 13 000 видов)",
        title: "Птицы",
        meta: "Число видов: около 400 (370–400) · В Красной книге: 40 видов",
        desc: "Около 400 видов (370–400), в Красной книге 40 видов: розовый фламинго, савка, дрофа, беркут, сокол, балобан, рябок, сизоворонка, пустынный воробей и пеликан."
      }
    },
    {
      id: "balyklar",
      isRed: false,
      tk: {
        group: "2. Haýwanlar dünýäsi (13 000+ görnüş)",
        title: "Balyklar",
        meta: "Görnüş sany: 115–124 görnüş · Gyzyl kitapda: 15 görnüş",
        desc: "115–124 görnüş, Gyzyl kitapda 15 görnüş: Amyderýa uly we kiçi pilburunlary, Aral bekresi, tirana, Hazar lososy, kepir, ak amur, zagara balyk we lakga."
      },
      en: {
        group: "2. Fauna (Over 13,000 Species)",
        title: "Fish",
        meta: "Species count: 115–124 species · In Red Book: 15 species",
        desc: "115–124 species, 15 in Red Book: Amudarya large and small shovelnose sturgeons, Aral ship sturgeon, asp, Caspian trout, sabrefish, grass carp, carp, and catfish."
      },
      ru: {
        group: "2. Животный мир (свыше 13 000 видов)",
        title: "Рыбы",
        meta: "Число видов: 115–124 · В Красной книге: 15 видов",
        desc: "115–124 вида, в Красной книге 15 видов: большой и малый амударьинские лжелопатоносы, аральский шип, жерех, каспийский лосось, чехонь, белый амур, сазан и сом."
      }
    },
    {
      id: "suydemdirijiler",
      isRed: false,
      tk: {
        group: "2. Haýwanlar dünýäsi (13 000+ görnüş)",
        title: "Süýdemdirijiler",
        meta: "Görnüş sany: 100-e golaý görnüş (90–104) · Gyzyl kitapda: 29 görnüş",
        desc: "100-e golaý görnüş (90–104), Gyzyl kitapda 29 görnüş: alaja gaplaň, türkmen gulany, keýik, dag goçy, burma şahly teke, garagulak, manul, itaýy, Buhara suguny we Hazar düwleni."
      },
      en: {
        group: "2. Fauna (Over 13,000 Species)",
        title: "Mammals",
        meta: "Species count: ~100 species (90–104) · In Red Book: 29 species",
        desc: "Around 100 species (90–104), 29 in Red Book: Persian leopard, Turkmen kulan, goitered gazelle, urial, markhor, caracal, Pallas's cat, bear, Bukhara deer, and Caspian seal."
      },
      ru: {
        group: "2. Животный мир (свыше 13 000 видов)",
        title: "Млекопитающие",
        meta: "Число видов: около 100 (90–104) · В Красной книге: 29 видов",
        desc: "Около 100 видов (90–104), в Красной книге 29 видов: переднеазиатский леопард, туркменский кулан, джейран, горный баран (архар), винторогий козёл (мархур), каракал, манул, бурый медведь, бухарский олень и каспийский тюлень."
      }
    },
    {
      id: "suyrenijiler",
      isRed: false,
      tk: {
        group: "2. Haýwanlar dünýäsi (13 000+ görnüş)",
        title: "Süýrenijiler",
        meta: "Görnüş sany: 82 görnüş · Gyzyl kitapda: 20 görnüş",
        desc: "82 görnüş, Gyzyl kitapda 20 görnüş: çöl zemzeni, Orta Aziýa pyşbagasy, Orta Aziýa kepjebaşy, galkanburun ýylan, okýylan, Köýtendag gyrgyýy we takyr tegelekbaşy."
      },
      en: {
        group: "2. Fauna (Over 13,000 Species)",
        title: "Reptiles",
        meta: "Species count: 82 species · In Red Book: 20 species",
        desc: "82 species, 20 in Red Book: desert monitor, Central Asian tortoise, agama, shield-nose snake, arrow snake, Koytendag gecko, and toadhead agama."
      },
      ru: {
        group: "2. Животный мир (свыше 13 000 видов)",
        title: "Пресмыкающиеся",
        meta: "Число видов: 82 · В Красной книге: 20 видов",
        desc: "82 вида, в Красной книге 20 видов: серый варан, среднеазиатская черепаха, агама, щитомордник, стрела-змея, койтендагский геккон и такырная круглоголовка."
      }
    },
    {
      id: "yerde-suwda",
      isRed: false,
      tk: {
        group: "2. Haýwanlar dünýäsi (13 000+ görnüş)",
        title: "Ýerde-suwda ýaşaýanlar",
        meta: "Görnüş sany: 5 görnüş · Gyzyl kitapda: 1 görnüş",
        desc: "5 görnüş, Gyzyl kitapda 1 görnüş: köl gurbagasy, ýaşyl gurlawuk gurbaga, Danatiniň gurlawuk gurbagasy, Orta Aziýa gurbagasy we garmyş gurbagasy."
      },
      en: {
        group: "2. Fauna (Over 13,000 Species)",
        title: "Amphibians",
        meta: "Species count: 5 species · In Red Book: 1 species",
        desc: "5 species, 1 in Red Book: marsh frog, green toad, Danatin's toad, Central Asian toad, and tree frog."
      },
      ru: {
        group: "2. Животный мир (свыше 13 000 видов)",
        title: "Земноводные",
        meta: "Число видов: 5 · В Красной книге: 1 вид",
        desc: "5 видов, в Красной книге 1 вид: озёрная лягушка, зелёная жаба, жаба Данатина, среднеазиатская жаба и квакша."
      }
    },
    {
      id: "onurgasyz-haywanlar",
      isRed: false,
      tk: {
        group: "2. Haýwanlar dünýäsi (13 000+ görnüş)",
        title: "Oňurgasyz haýwanlar (mör-möjeklerden başga)",
        meta: "Görnüş sany: 2 000-den gowrak görnüş (mör-möjeklerden başga)",
        desc: "2 000-den gowrak görnüş: garagurt möýi, sary içýan, böwürslen möýi, Hazar we derýa leňňeçleri hem-de süýji suw balykgulaklary."
      },
      en: {
        group: "2. Fauna (Over 13,000 Species)",
        title: "Invertebrates (Excluding Insects)",
        meta: "Species count: over 2,000 species (excluding insects)",
        desc: "Over 2,000 species: black widow spider, yellow scorpion, solpugid, Caspian and river crabs, and freshwater mollusks."
      },
      ru: {
        group: "2. Животный мир (свыше 13 000 видов)",
        title: "Беспозвоночные (кроме насекомых)",
        meta: "Число видов: свыше 2 000 (кроме насекомых)",
        desc: "Свыше 2 000 видов: каракурт, жёлтый скорпион, сольпуга (фаланга), каспийские и речные крабы, а также пресноводные моллюски."
      }
    },
    {
      id: "agaclar-gyrymsylar",
      isRed: false,
      tk: {
        group: "3. Ösümlikler dünýäsi (3 140+ görnüş)",
        title: "Agaçlar we gyrymsy ösümlikler",
        meta: "Görnüş sany: 300-e golaý görnüş",
        desc: "300-e golaý görnüş: ak we gara sazak, türkmen arçasy, Bathyz pissesi, çerkez, gandym, toraňňy, ýylgyn, ýabany badam, nar, hoz we Regeliň armydy."
      },
      en: {
        group: "3. Flora (Over 3,140 Species)",
        title: "Trees and Shrubs",
        meta: "Species count: ~300 species",
        desc: "Around 300 species: white and black saxaul, Turkmen juniper, Badhyz pistachio, saltwort, calligonum, turanga poplar, tamarisk, wild almond, pomegranate, walnut, and Regel's pear."
      },
      ru: {
        group: "3. Растительный мир (свыше 3 140 видов)",
        title: "Деревья и кустарники",
        meta: "Число видов: около 300",
        desc: "Около 300 видов: белый и чёрный саксаул, туркменский можжевельник (арча), бадхызская фисташка, черкез, кандым, туранга, гребенщик, дикий миндаль, гранат, грецкий орех и груша Регеля."
      }
    },
    {
      id: "dermanlyk-osumlikler",
      isRed: false,
      tk: {
        group: "3. Ösümlikler dünýäsi (3 140+ görnüş)",
        title: "Dermanlyk ösümlikler",
        meta: "Görnüş sany: 800-den gowrak görnüş · Gyzyl kitapda: 71 görnüş",
        desc: "800-den gowrak görnüş (71-si Gyzyl kitapda): türkmen mandragorasy, süýji buýan, porsy çomuç, Garagum çomujy, üzärlik, çopantelpek, itburun, kekilik oty we yşgyn."
      },
      en: {
        group: "3. Flora (Over 3,140 Species)",
        title: "Medicinal Plants",
        meta: "Species count: over 800 species · In Red Book: 71 species",
        desc: "Over 800 species (71 in Red Book): Turkmen mandrake, licorice, ferula, Garagum ferula, harmala, plantain, rosehip, thyme, and rhubarb."
      },
      ru: {
        group: "3. Растительный мир (свыше 3 140 видов)",
        title: "Лекарственные растения",
        meta: "Число видов: свыше 800 · В Красной книге: 71 вид",
        desc: "Свыше 800 видов (71 в Красной книге): туркменская мандрагора, солодка, ферула вонючая, каракумская ферула, гармала, подорожник, шиповник, чабрец и ревень."
      }
    },
    {
      id: "soganly-gulleyan",
      isRed: false,
      tk: {
        group: "3. Ösümlikler dünýäsi (3 140+ görnüş)",
        title: "Soganly we gülleýän ösümlikler",
        meta: "Görnüş sany: 1 500-den gowrak görnüş",
        desc: "1 500-den gowrak görnüş: çigildemler (16 görnüş), ýabany soganlar (30-dan gowrak görnüş), Narbutyň ýunonasy, Korolkowyň zagprany we gülälekler."
      },
      en: {
        group: "3. Flora (Over 3,140 Species)",
        title: "Bulbous and Flowering Plants",
        meta: "Species count: over 1,500 species",
        desc: "Over 1,500 species: tulips (16 species), wild onions (30+ species), Juno iris, Korolkow's crocus, and poppies."
      },
      ru: {
        group: "3. Растительный мир (свыше 3 140 видов)",
        title: "Луковичные и цветущие растения",
        meta: "Число видов: свыше 1 500",
        desc: "Свыше 1 500 видов: тюльпаны (16 видов), дикие луки (более 30 видов), юнона Нарбута, шафран Королькова и маки."
      }
    },
    {
      id: "endemik-osumlikler",
      isRed: false,
      tk: {
        group: "3. Ösümlikler dünýäsi (3 140+ görnüş)",
        title: "Endemik ösümlikler",
        meta: "Görnüş sany: 330-dan gowrak görnüş (Köpetdagda we Köýtendagda)",
        desc: "330-dan gowrak görnüş (Köpetdagda we Köýtendagda): Köpetdag astragaly, Köpetdag şalfeýi, Sünt-Hasardag çigildemi we Köýtendag soganly güli."
      },
      en: {
        group: "3. Flora (Over 3,140 Species)",
        title: "Endemic Plants",
        meta: "Species count: over 330 species (Kopetdag and Koytendag)",
        desc: "Over 330 species (in Kopetdag and Koytendag): Kopetdag milkvetch, Kopetdag sage, Syunt-Khasardag tulip, and Koytendag allium."
      },
      ru: {
        group: "3. Растительный мир (свыше 3 140 видов)",
        title: "Эндемичные растения",
        meta: "Число видов: свыше 330 (Копетдаг и Койтендаг)",
        desc: "Свыше 330 видов (в Копетдаге и Койтендаге): копетдагский астрагал, копетдагский шалфей, сюнт-хасардагский тюльпан и койтендагский лук."
      }
    },
    {
      id: "tomzaklar",
      isRed: false,
      tk: {
        group: "4. Mör-möjekler (10 000+ görnüş)",
        title: "Tomzaklar (Gatyganatlylar)",
        meta: "Görnüş sany: 3 500-den gowrak görnüş · Gyzyl kitapda: 12 görnüş",
        desc: "3 500-den gowrak görnüş (Gyzyl kitapda 12): kerwenbaşy, ýyrtyjy wyžžyldawuk tomzak, gyzyl agaç deşiji, sähra güýzügi we göwher tomzak."
      },
      en: {
        group: "4. Insects (Over 10,000 Species)",
        title: "Beetles (Coleoptera)",
        meta: "Species count: over 3,500 species · In Red Book: 12 species",
        desc: "Over 3,500 species (12 in Red Book): darkling beetle, predaceous beetle, woodborer, scarab, and jewel beetle."
      },
      ru: {
        group: "4. Насекомые (свыше 10 000 видов)",
        title: "Жуки (Жесткокрылые)",
        meta: "Число видов: свыше 3 500 · В Красной книге: 12 видов",
        desc: "Свыше 3 500 видов (12 в Красной книге): чернотелка, жужелица, дровосек, хрущ и златка."
      }
    },
    {
      id: "kebelekler",
      isRed: false,
      tk: {
        group: "4. Mör-möjekler (10 000+ görnüş)",
        title: "Kebelekler (Teňňeganatlylar)",
        meta: "Görnüş sany: 1 800-den gowrak görnüş · Gyzyl kitapda: 14 görnüş",
        desc: "1 800-den gowrak görnüş (Gyzyl kitapda 14): Aleksanor we Kristof mahaonlary, apollon, saryja, Köpetdag brashmeýasy, tut ýüpek gurçugy we gijeki tawusgöz kebelek."
      },
      en: {
        group: "4. Insects (Over 10,000 Species)",
        title: "Butterflies and Moths (Lepidoptera)",
        meta: "Species count: over 1,800 species · In Red Book: 14 species",
        desc: "Over 1,800 species (14 in Red Book): Alexander's and Christof's swallowtails, Apollo, clouded yellow, Kopetdag moth, silkworm, and emperor moth."
      },
      ru: {
        group: "4. Насекомые (свыше 10 000 видов)",
        title: "Бабочки (Чешуекрылые)",
        meta: "Число видов: свыше 1 800 · В Красной книге: 14 видов",
        desc: "Свыше 1 800 видов (14 в Красной книге): парусники Алексанор и Кристофа, аполлон, желтушка, копетдагская бражмея, тутовый шелкопряд и ночной павлиний глаз."
      }
    },
    {
      id: "perdeganatlylar",
      isRed: false,
      tk: {
        group: "4. Mör-möjekler (10 000+ görnüş)",
        title: "Perdeganatlylar",
        meta: "Görnüş sany: 2 000-den gowrak görnüş · Gyzyl kitapda: 6 görnüş",
        desc: "2 000-den gowrak görnüş (Gyzyl kitapda 6): Türkmenistan agaç arysy, bal arysy, çöl garynjasy, sary eşekarysy we ýabany tüýli ary."
      },
      en: {
        group: "4. Insects (Over 10,000 Species)",
        title: "Hymenoptera (Bees, Wasps, Ants)",
        meta: "Species count: over 2,000 species · In Red Book: 6 species",
        desc: "Over 2,000 species (6 in Red Book): carpenter bee, honeybee, desert ant, hornet, and wild solitary bee."
      },
      ru: {
        group: "4. Насекомые (свыше 10 000 видов)",
        title: "Перепончатокрылые",
        meta: "Число видов: свыше 2 000 · В Красной книге: 6 видов",
        desc: "Свыше 2 000 видов (6 в Красной книге): пчела-плотник, медоносная пчела, пустынный муравей, шершень и дикая одиночная пчела."
      }
    },
    {
      id: "goniganatlylar",
      isRed: false,
      tk: {
        group: "4. Mör-möjekler (10 000+ görnüş)",
        title: "Göniganatlylar",
        meta: "Görnüş sany: 250-den gowrak görnüş · Gyzyl kitapda: 5 görnüş",
        desc: "250-den gowrak görnüş (Gyzyl kitapda 5): sähra süýri çekirtgesi, agaç hudaýatysy, uly çöl çyrlagy, Marokko çekirtgesi we ýaşyl çekirtge."
      },
      en: {
        group: "4. Insects (Over 10,000 Species)",
        title: "Orthoptera (Grasshoppers and Locusts)",
        meta: "Species count: over 250 species · In Red Book: 5 species",
        desc: "Over 250 species (5 in Red Book): steppe grasshopper, mantis, desert cricket, Moroccan locust, and bush-cricket."
      },
      ru: {
        group: "4. Насекомые (свыше 10 000 видов)",
        title: "Прямокрылые",
        meta: "Число видов: свыше 250 · В Красной книге: 5 видов",
        desc: "Свыше 250 видов (5 в Красной книге): степная кобылка, древесный богомол, пустынный сверчок, марокканская саранча и зелёный кузнечик."
      }
    },
    {
      id: "tenecirler",
      isRed: false,
      tk: {
        group: "4. Mör-möjekler (10 000+ görnüş)",
        title: "Teneçirler",
        meta: "Görnüş sany: 60-a golaý görnüş · Gyzyl kitapda: 4 görnüş",
        desc: "60-a golaý görnüş (Gyzyl kitapda 4): imperator teneçiri, gara teneçir, gök teneçir we derýa teneçiri."
      },
      en: {
        group: "4. Insects (Over 10,000 Species)",
        title: "Dragonflies (Odonata)",
        meta: "Species count: ~60 species · In Red Book: 4 species",
        desc: "Around 60 species (4 in Red Book): emperor dragonfly, black dragonfly, blue dragonfly, and river dragonfly."
      },
      ru: {
        group: "4. Насекомые (свыше 10 000 видов)",
        title: "Стрекозы",
        meta: "Число видов: около 60 · В Красной книге: 4 вида",
        desc: "Около 60 видов (4 в Красной книге): стрекоза-император, чёрная стрекоза, синяя стрекоза и речная стрекоза."
      }
    },
    {
      id: "iki-ganatlylar-beýlekiler",
      isRed: false,
      tk: {
        group: "4. Mör-möjekler (10 000+ görnüş)",
        title: "Iki ganatlylar, ýarym gatyganatlylar we deňganatlylar",
        meta: "Görnüş sany: 2 400-den gowrak görnüş · Gyzyl kitapda: 2 görnüş",
        desc: "2 400-den gowrak görnüş (Gyzyl kitapda 2): çöl jyrjyry, suw tagtabitisi, ýyrtyjy çybyn we sähra gögeýini."
      },
      en: {
        group: "4. Insects (Over 10,000 Species)",
        title: "Diptera, Hemiptera and Other Orders",
        meta: "Species count: over 2,400 species · In Red Book: 2 species",
        desc: "Over 2,400 species (2 in Red Book): desert cicada, water bug, robber fly, and antlion."
      },
      ru: {
        group: "4. Насекомые (свыше 10 000 видов)",
        title: "Двукрылые, полужесткокрылые и другие отряды",
        meta: "Число видов: свыше 2 400 · В Красной книге: 2 вида",
        desc: "Свыше 2 400 видов (2 в Красной книге): пустынная цикада, водяной клоп, ктырь и муравьиный лев."
      }
    },
    {
      id: "red-kitap-ii-2011",
      pdf: "Türkmenistanyň gyzyl kitaby II-2011`Türkmenistan.pdf",
      isRed: true,
      tk: {
        group: "5. Gyzyl kitap: Haýwanlar",
        title: "Kitap: Türkmenistanyň gyzyl kitaby II-2011",
        meta: "2011-nji ýyl neşiri · II tom (Haýwanlar dünýäsi)",
        desc: "2011-nji ýyldaky neşiriň II tomy (Haýwanlar dünýäsi)."
      },
      en: {
        group: "5. Red Book: Fauna",
        title: "Book: Red Book of Turkmenistan II-2011",
        meta: "2011 Edition · Vol. II (Fauna)",
        desc: "Volume II of the 2011 edition dedicated to the fauna of Turkmenistan."
      },
      ru: {
        group: "5. Красная книга: Фауна",
        title: "Книга: Красная книга Туркменистана II-2011",
        meta: "Издание 2011 года · Том II (Животный мир)",
        desc: "Том II издания 2011 года, посвящённый животному миру Туркменистана."
      }
    },
    {
      id: "red-haywan-toparlar",
      isRed: true,
      tk: {
        group: "5. Gyzyl kitap: Haýwanlar",
        title: "San bölünişigi we kategoriýalar",
        meta: "Jemi: 145 görnüş · I–V goralyş kategoriýalary",
        desc: "Oňurgasyzlar 45 (43 mör-möjek), Balyklar 15, Ýerde-suwda 1, Süýrenijiler 20, Guşlar 40, Süýdemdirijiler 24–29; I–V goralyş kategoriýalary."
      },
      en: {
        group: "5. Red Book: Fauna",
        title: "Numerical Breakdown and Categories",
        meta: "Total: 145 species · Protection categories I–V",
        desc: "Invertebrates 45 (43 insects), Fish 15, Amphibians 1, Reptiles 20, Birds 40, Mammals 24–29; protection categories I–V."
      },
      ru: {
        group: "5. Красная книга: Фауна",
        title: "Числовое распределение и категории",
        meta: "Всего: 145 видов · Категории охраны I–V",
        desc: "Беспозвоночные 45 (43 насекомых), Рыбы 15, Земноводные 1, Пресмыкающиеся 20, Птицы 40, Млекопитающие 24–29; категории охраны I–V."
      }
    },
    {
      id: "red-kitap-i-2011",
      pdf: "Türkmenistanyň gyzyl kitaby I-2011`Türkmenistan.pdf",
      isRed: true,
      tk: {
        group: "6. Gyzyl kitap: Ösümlikler",
        title: "Kitap: Türkmenistanyň gyzyl kitaby I-2011",
        meta: "2011-nji ýyl neşiri · I tom (Ösümlikler dünýäsi)",
        desc: "2011-nji ýyldaky neşiriň I tomy (Ösümlikler dünýäsi)."
      },
      en: {
        group: "6. Red Book: Flora",
        title: "Book: Red Book of Turkmenistan I-2011",
        meta: "2011 Edition · Vol. I (Flora)",
        desc: "Volume I of the 2011 edition dedicated to the flora of Turkmenistan."
      },
      ru: {
        group: "6. Красная книга: Флора",
        title: "Книга: Красная книга Туркменистана I-2011",
        meta: "Издание 2011 года · Том I (Растительный мир)",
        desc: "Том I издания 2011 года, посвящённый растительному миру Туркменистана."
      }
    },
    {
      id: "red-osumlik-toparlar",
      isRed: true,
      tk: {
        group: "6. Gyzyl kitap: Ösümlikler",
        title: "San bölünişigi",
        meta: "Jemi: 121 görnüş · 71-si dermanlyk",
        desc: "Gülli ösümlikler 100-den gowrak, paparotnikler 8, lişaýnikler 5, kömelekler 3, mohlar 2 görnüş."
      },
      en: {
        group: "6. Red Book: Flora",
        title: "Numerical Breakdown",
        meta: "Total: 121 species · 71 medicinal",
        desc: "Flowering plants 100+, ferns 8, lichens 5, fungi 3, mosses 2 species."
      },
      ru: {
        group: "6. Красная книга: Флора",
        title: "Числовое распределение",
        meta: "Всего: 121 вид · 71 лекарственный",
        desc: "Цветковые растения 100+, папоротники 8, лишайники 5, грибы 3, мхи 2 вида."
      }
    },
    {
      id: "yasyl-gusak",
      isRed: false,
      tk: {
        group: "7. Tebigaty goramak we ekologiýa",
        title: "«Ýaşyl guşak» milli tokaý maksatnamasy",
        meta: "Her ýyl 3 million düýpden gowrak agaç nahaly",
        desc: "Her ýylda 3 million düýpden gowrak agaç nahaly ekilýär: Eldar sosnasy, arça, tut, akasiýa, kerkaw, çynar, pisse, badam we miweli agaçlar."
      },
      en: {
        group: "7. Nature Conservation and Ecology",
        title: "Green Belt National Forestry Program",
        meta: "Over 3 million tree seedlings planted annually",
        desc: "Over 3 million seedlings planted every year: Eldar pine, juniper, mulberry, acacia, ash, plane tree, pistachio, almond, and fruit trees."
      },
      ru: {
        group: "7. Охрана природы и экология",
        title: "Национальная лесная программа «Зелёный пояс»",
        meta: "Ежегодно высаживается свыше 3 млн саженцев деревьев",
        desc: "Ежегодно высаживается более 3 млн саженцев: эльдарская сосна, арча, шелковица, акация, ясень, чинар, фисташка, миндаль и плодовые деревья."
      }
    },
    {
      id: "halkara-konwensiyalar",
      isRed: false,
      tk: {
        group: "7. Tebigaty goramak we ekologiýa",
        title: "Halkara ekologiýa konwensiýalary",
        meta: "10-dan gowrak halkara ylalaşyk",
        desc: "10-dan gowrak ylalaşyk: biodürlüligi goramak, çölleşmä garşy göreşmek, Ramsar konwensiýasy (Hazar goraghanasy) we howanyň üýtgemegi taslamalary."
      },
      en: {
        group: "7. Nature Conservation and Ecology",
        title: "International Environmental Conventions",
        meta: "Over 10 international agreements",
        desc: "Over 10 agreements: biodiversity conservation, combating desertification, Ramsar Convention (Khazar Reserve), and climate change initiatives."
      },
      ru: {
        group: "7. Охрана природы и экология",
        title: "Международные экологические конвенции",
        meta: "Более 10 международных соглашений",
        desc: "Более 10 соглашений: сохранение биоразнообразия, борьба с опустыниванием, Рамсарская конвенция (Хазарский заповедник) и проекты по изменению климата."
      }
    }
  ];

  // ---------- DOM elements ----------
  const rightNav = document.querySelector(".right-nav");
  const infoModal = document.getElementById("infoModal");
  const modalClose = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalPdfWrap = document.getElementById("modalPdfWrap");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const langButtons = document.querySelectorAll(".lang-btn");

  // Take the real image of each item from its card in the HTML
  branchData.forEach((item) => {
    const card = document.querySelector('.card[data-branch-id="' + item.id + '"]');
    const img = card ? card.querySelector("img") : null;
    item.img = img ? img.getAttribute("src") : "";
  });

  // Search helper: ignores capital letters and special letters (gaplaň = gaplan)
  function norm(s) {
    return String(s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  let selectedId = branchData[0].id;
  let searchQuery = "";

  function getLocalizedBranch(item) {
    return {
      id: item.id,
      img: item.img,
      pdf: item.pdf,
      isRed: item.isRed,
      ...item[currentLang]
    };
  }

  // ---------- Language ----------
  function applyLanguage() {
    const t = uiText[currentLang];
    document.documentElement.lang = currentLang;
    document.getElementById("pageTitle").textContent = t.pageTitle;
    document.getElementById("logoText").textContent = t.logo;
    document.getElementById("heroTitle").textContent = t.heroTitle;
    document.getElementById("heroDesc").textContent = t.heroDesc;
    document.getElementById("footerText").innerHTML = t.footer;
    scrollTopBtn.textContent = t.scrollTop;

    langButtons.forEach((btn) => {
      btn.classList.toggle("active-lang", btn.getAttribute("data-lang") === currentLang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    document.querySelectorAll(".card[data-branch-id]").forEach((card) => {
      const id = card.getAttribute("data-branch-id");
      const rawItem = branchData.find((b) => b.id === id);
      if (!rawItem) return;
      const data = rawItem[currentLang];
      const h3 = card.querySelector(".card-body h3");
      const paragraphs = card.querySelectorAll(".card-body p");
      if (h3) h3.textContent = data.title;
      if (paragraphs[0]) paragraphs[0].textContent = data.desc;
      const pdfLink = card.querySelector(".card-pdf-link");
      if (pdfLink) pdfLink.textContent = t.pdfLink;
    });

    renderSidebar();
  }

  // ---------- Modal ----------
  function openModal(item) {
    const t = uiText[currentLang];
    modalImg.style.display = "block";
    modalImg.onerror = function () {
      modalImg.style.display = "none";
    };
    modalImg.src = item.img;
    modalImg.alt = item.title;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.meta + ". " + item.desc;
    modalPdfWrap.innerHTML = item.pdf
      ? '<a class="branch-action-btn red-btn" href="' + item.pdf + '" target="_blank" rel="noopener noreferrer">' + t.pdfLink + "</a>"
      : "";
    infoModal.classList.add("open");
    infoModal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    infoModal.classList.remove("open");
    infoModal.setAttribute("aria-hidden", "true");
  }

  modalClose.addEventListener("click", closeModal);
  infoModal.addEventListener("click", (e) => {
    if (e.target === infoModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function focusCard(id) {
    document.querySelectorAll(".card").forEach((c) => c.classList.remove("highlight-card"));
    const targetCard = document.querySelector('.card[data-branch-id="' + id + '"]');
    if (targetCard) {
      targetCard.classList.add("highlight-card");
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  document.querySelectorAll(".card[data-branch-id]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const id = card.getAttribute("data-branch-id");
      const rawFound = branchData.find((b) => b.id === id);
      if (rawFound) {
        selectedId = rawFound.id;
        renderSidebar();
        openModal(getLocalizedBranch(rawFound));
      }
    });
  });

  // ---------- Sidebar: list of groups (redrawn while typing) ----------
  function renderGroups() {
    const t = uiText[currentLang];
    const container = document.getElementById("branchGroups");
    if (!container) return;

    const q = norm(searchQuery.trim());
    const filtered = branchData.map(getLocalizedBranch).filter((item) => {
      if (!q) return true;
      return norm(item.title + " " + item.desc + " " + item.group + " " + item.meta).includes(q);
    });

    const groups = {};
    filtered.forEach((item) => {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    });

    const keys = Object.keys(groups);
    if (keys.length === 0) {
      container.innerHTML = '<div class="branch-empty">' + t.noResults + "</div>";
      return;
    }

    let html = "";
    keys.forEach((groupName) => {
      const isRedGroup =
        groupName.includes("Gyzyl kitap") ||
        groupName.includes("Red Book") ||
        groupName.includes("Красная книга");

      let buttons = "";
      groups[groupName].forEach((item) => {
        const active = item.id === selectedId ? "active" : "";
        const red = item.isRed ? "red-branch" : "";
        buttons += '<button type="button" class="branch-btn ' + red + " " + active + '" data-id="' + item.id + '">' + item.title + "</button>";
      });

      html +=
        '<div class="branch-group">' +
        '<div class="branch-group-title ' + (isRedGroup ? "red-title" : "") + '">' + groupName + "</div>" +
        '<div class="branch-list">' + buttons + "</div>" +
        "</div>";
    });

    container.innerHTML = html;

    container.querySelectorAll(".branch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedId = btn.getAttribute("data-id");
        renderSidebar();
      });
    });
  }

  // ---------- Sidebar: whole panel ----------
  function renderSidebar() {
    const t = uiText[currentLang];
    const selectedRaw = branchData.find((b) => b.id === selectedId) || branchData[0];
    const selectedItem = getLocalizedBranch(selectedRaw);
    const redCls = selectedItem.isRed ? "red-btn" : "";

    const pdfBtn = selectedItem.pdf
      ? '<a class="branch-action-btn red-btn" href="' + selectedItem.pdf + '" target="_blank" rel="noopener noreferrer">' + t.pdfShort + "</a>"
      : "";

    rightNav.innerHTML =
      '<div class="sidebar-header">' +
      "<h3>" + t.sidebarTitle + "</h3>" +
      '<p class="sidebar-subtitle">' + t.sidebarSub + "</p>" +
      "</div>" +
      '<input type="search" class="branch-search" id="branchSearchInput" placeholder="' + t.searchPlaceholder + '" value="' + searchQuery.replace(/"/g, "&quot;") + '">' +
      '<div class="branch-detail-box ' + (selectedItem.isRed ? "red-detail" : "") + '">' +
      '<span class="branch-detail-badge">' + selectedItem.group + "</span>" +
      "<h4>" + selectedItem.title + "</h4>" +
      '<div class="branch-detail-meta">' + selectedItem.meta + "</div>" +
      '<p class="branch-detail-desc">' + selectedItem.desc + "</p>" +
      '<div class="branch-detail-actions">' +
      '<button type="button" class="branch-action-btn ' + redCls + '" id="detailGoCard">' + t.goCard + "</button>" +
      '<button type="button" class="branch-action-btn ' + redCls + '" id="detailOpenModal">' + t.moreInfo + "</button>" +
      pdfBtn +
      "</div>" +
      "</div>" +
      '<div id="branchGroups" style="display:flex;flex-direction:column;gap:12px;"></div>';

    document.getElementById("branchSearchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderGroups();
    });
    document.getElementById("detailGoCard").addEventListener("click", () => {
      focusCard(selectedItem.id);
    });
    document.getElementById("detailOpenModal").addEventListener("click", () => {
      openModal(selectedItem);
    });

    renderGroups();
  }

  // ---------- Language buttons ----------
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.getAttribute("data-lang");
      if (nextLang && nextLang !== currentLang) {
        currentLang = nextLang;
        applyLanguage();
      }
    });
  });

  applyLanguage();

  // ---------- Scroll: top button + active menu link ----------
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".top-nav a");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 320) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }

    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 110;
      if (window.scrollY >= top) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active-link");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active-link");
      }
    });
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
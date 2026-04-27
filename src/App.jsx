import { useState, useMemo } from "react";

const words = [
  { id:1,  cat:"挨拶 Greetings", hiragana:"おはようございます", katakana:"オハヨウゴザイマス", kanji:"お早うございます", romaji:"Ohayou gozaimasu", en:"Good morning", es:"Buenos días" },
  { id:2,  cat:"挨拶 Greetings", hiragana:"こんにちは", katakana:"コンニチハ", kanji:"今日は", romaji:"Konnichiwa", en:"Hello / Good afternoon", es:"Hola / Buenas tardes" },
  { id:3,  cat:"挨拶 Greetings", hiragana:"こんばんは", katakana:"コンバンハ", kanji:"今晩は", romaji:"Konbanwa", en:"Good evening", es:"Buenas noches" },
  { id:4,  cat:"挨拶 Greetings", hiragana:"さようなら", katakana:"サヨウナラ", kanji:"—", romaji:"Sayounara", en:"Goodbye", es:"Adiós" },
  { id:5,  cat:"挨拶 Greetings", hiragana:"じゃあね", katakana:"ジャアネ", kanji:"—", romaji:"Jaa ne", en:"See you (casual)", es:"Hasta luego" },
  { id:6,  cat:"挨拶 Greetings", hiragana:"ありがとうございます", katakana:"アリガトウゴザイマス", kanji:"有難うございます", romaji:"Arigatou gozaimasu", en:"Thank you", es:"Gracias" },
  { id:7,  cat:"挨拶 Greetings", hiragana:"どういたしまして", katakana:"ドウイタシマシテ", kanji:"どう致しまして", romaji:"Dou itashimashite", en:"You're welcome", es:"De nada" },
  { id:8,  cat:"挨拶 Greetings", hiragana:"すみません", katakana:"スミマセン", kanji:"済みません", romaji:"Sumimasen", en:"Excuse me / Sorry", es:"Disculpe / Lo siento" },
  { id:9,  cat:"挨拶 Greetings", hiragana:"ごめんなさい", katakana:"ゴメンナサイ", kanji:"御免なさい", romaji:"Gomen nasai", en:"I'm sorry", es:"Lo siento / Perdón" },
  { id:10, cat:"挨拶 Greetings", hiragana:"はい", katakana:"ハイ", kanji:"—", romaji:"Hai", en:"Yes", es:"Sí" },
  { id:11, cat:"挨拶 Greetings", hiragana:"いいえ", katakana:"イイエ", kanji:"—", romaji:"Iie", en:"No", es:"No" },
  { id:12, cat:"挨拶 Greetings", hiragana:"おねがいします", katakana:"オネガイシマス", kanji:"お願いします", romaji:"Onegaishimasu", en:"Please", es:"Por favor" },
  { id:13, cat:"挨拶 Greetings", hiragana:"わかりました", katakana:"ワカリマシタ", kanji:"分かりました", romaji:"Wakarimashita", en:"I understood", es:"Entendí" },
  { id:14, cat:"挨拶 Greetings", hiragana:"わかりません", katakana:"ワカリマセン", kanji:"分かりません", romaji:"Wakarimasen", en:"I don't understand", es:"No entiendo" },
  { id:15, cat:"挨拶 Greetings", hiragana:"もういちどおねがいします", katakana:"モウイチドオネガイシマス", kanji:"もう一度お願いします", romaji:"Mou ichido onegaishimasu", en:"Please say it again", es:"Por favor repita" },
  { id:16, cat:"挨拶 Greetings", hiragana:"はじめまして", katakana:"ハジメマシテ", kanji:"初めまして", romaji:"Hajimemashite", en:"Nice to meet you", es:"Mucho gusto" },
  { id:17, cat:"挨拶 Greetings", hiragana:"よろしくおねがいします", katakana:"ヨロシクオネガイシマス", kanji:"宜しくお願いします", romaji:"Yoroshiku onegaishimasu", en:"Please treat me well", es:"Espero su apoyo" },
  { id:18, cat:"挨拶 Greetings", hiragana:"おげんきですか", katakana:"オゲンキデスカ", kanji:"お元気ですか", romaji:"Ogenki desu ka", en:"How are you?", es:"¿Cómo está?" },
  { id:19, cat:"挨拶 Greetings", hiragana:"げんきです", katakana:"ゲンキデス", kanji:"元気です", romaji:"Genki desu", en:"I'm fine", es:"Estoy bien" },
  { id:20, cat:"挨拶 Greetings", hiragana:"いただきます", katakana:"イタダキマス", kanji:"頂きます", romaji:"Itadakimasu", en:"Said before eating", es:"Dicho antes de comer" },
  { id:21, cat:"人 People", hiragana:"わたし", katakana:"ワタシ", kanji:"私", romaji:"Watashi", en:"I / me", es:"Yo / me" },
  { id:22, cat:"人 People", hiragana:"あなた", katakana:"アナタ", kanji:"貴方", romaji:"Anata", en:"You", es:"Tú" },
  { id:23, cat:"人 People", hiragana:"かれ", katakana:"カレ", kanji:"彼", romaji:"Kare", en:"He / him", es:"Él" },
  { id:24, cat:"人 People", hiragana:"かのじょ", katakana:"カノジョ", kanji:"彼女", romaji:"Kanojo", en:"She / her", es:"Ella" },
  { id:25, cat:"人 People", hiragana:"わたしたち", katakana:"ワタシタチ", kanji:"私たち", romaji:"Watashitachi", en:"We / us", es:"Nosotros" },
  { id:26, cat:"人 People", hiragana:"かれら", katakana:"カレラ", kanji:"彼ら", romaji:"Karera", en:"They / them", es:"Ellos" },
  { id:27, cat:"人 People", hiragana:"ひと", katakana:"ヒト", kanji:"人", romaji:"Hito", en:"Person", es:"Persona" },
  { id:28, cat:"人 People", hiragana:"おとこ", katakana:"オトコ", kanji:"男", romaji:"Otoko", en:"Man", es:"Hombre" },
  { id:29, cat:"人 People", hiragana:"おんな", katakana:"オンナ", kanji:"女", romaji:"Onna", en:"Woman", es:"Mujer" },
  { id:30, cat:"人 People", hiragana:"こども", katakana:"コドモ", kanji:"子供", romaji:"Kodomo", en:"Child", es:"Niño" },
  { id:31, cat:"人 People", hiragana:"ともだち", katakana:"トモダチ", kanji:"友達", romaji:"Tomodachi", en:"Friend", es:"Amigo" },
  { id:32, cat:"人 People", hiragana:"かぞく", katakana:"カゾク", kanji:"家族", romaji:"Kazoku", en:"Family", es:"Familia" },
  { id:33, cat:"人 People", hiragana:"せんせい", katakana:"センセイ", kanji:"先生", romaji:"Sensei", en:"Teacher", es:"Maestro/a" },
  { id:34, cat:"人 People", hiragana:"がくせい", katakana:"ガクセイ", kanji:"学生", romaji:"Gakusei", en:"Student", es:"Estudiante" },
  { id:35, cat:"人 People", hiragana:"みなさん", katakana:"ミナサン", kanji:"皆さん", romaji:"Minasan", en:"Everyone", es:"Todos" },
  { id:36, cat:"数 Numbers", hiragana:"ぜろ", katakana:"ゼロ", kanji:"零", romaji:"Zero", en:"Zero / 0", es:"Cero" },
  { id:37, cat:"数 Numbers", hiragana:"いち", katakana:"イチ", kanji:"一", romaji:"Ichi", en:"One / 1", es:"Uno" },
  { id:38, cat:"数 Numbers", hiragana:"に", katakana:"ニ", kanji:"二", romaji:"Ni", en:"Two / 2", es:"Dos" },
  { id:39, cat:"数 Numbers", hiragana:"さん", katakana:"サン", kanji:"三", romaji:"San", en:"Three / 3", es:"Tres" },
  { id:40, cat:"数 Numbers", hiragana:"し／よん", katakana:"シ／ヨン", kanji:"四", romaji:"Shi / Yon", en:"Four / 4", es:"Cuatro" },
  { id:41, cat:"数 Numbers", hiragana:"ご", katakana:"ゴ", kanji:"五", romaji:"Go", en:"Five / 5", es:"Cinco" },
  { id:42, cat:"数 Numbers", hiragana:"ろく", katakana:"ロク", kanji:"六", romaji:"Roku", en:"Six / 6", es:"Seis" },
  { id:43, cat:"数 Numbers", hiragana:"しち／なな", katakana:"シチ／ナナ", kanji:"七", romaji:"Shichi / Nana", en:"Seven / 7", es:"Siete" },
  { id:44, cat:"数 Numbers", hiragana:"はち", katakana:"ハチ", kanji:"八", romaji:"Hachi", en:"Eight / 8", es:"Ocho" },
  { id:45, cat:"数 Numbers", hiragana:"く／きゅう", katakana:"ク／キュウ", kanji:"九", romaji:"Ku / Kyuu", en:"Nine / 9", es:"Nueve" },
  { id:46, cat:"数 Numbers", hiragana:"じゅう", katakana:"ジュウ", kanji:"十", romaji:"Juu", en:"Ten / 10", es:"Diez" },
  { id:47, cat:"数 Numbers", hiragana:"ひゃく", katakana:"ヒャク", kanji:"百", romaji:"Hyaku", en:"Hundred / 100", es:"Cien" },
  { id:48, cat:"数 Numbers", hiragana:"せん", katakana:"セン", kanji:"千", romaji:"Sen", en:"Thousand / 1,000", es:"Mil" },
  { id:49, cat:"数 Numbers", hiragana:"まん", katakana:"マン", kanji:"万", romaji:"Man", en:"Ten thousand", es:"Diez mil" },
  { id:50, cat:"数 Numbers", hiragana:"なんばん", katakana:"ナンバン", kanji:"何番", romaji:"Nanban", en:"What number?", es:"¿Qué número?" },
  { id:51, cat:"時 Time", hiragana:"いま", katakana:"イマ", kanji:"今", romaji:"Ima", en:"Now", es:"Ahora" },
  { id:52, cat:"時 Time", hiragana:"きょう", katakana:"キョウ", kanji:"今日", romaji:"Kyou", en:"Today", es:"Hoy" },
  { id:53, cat:"時 Time", hiragana:"あした", katakana:"アシタ", kanji:"明日", romaji:"Ashita", en:"Tomorrow", es:"Mañana" },
  { id:54, cat:"時 Time", hiragana:"きのう", katakana:"キノウ", kanji:"昨日", romaji:"Kinou", en:"Yesterday", es:"Ayer" },
  { id:55, cat:"時 Time", hiragana:"まいにち", katakana:"マイニチ", kanji:"毎日", romaji:"Mainichi", en:"Every day", es:"Cada día" },
  { id:56, cat:"時 Time", hiragana:"あさ", katakana:"アサ", kanji:"朝", romaji:"Asa", en:"Morning", es:"Mañana (hora)" },
  { id:57, cat:"時 Time", hiragana:"ひる", katakana:"ヒル", kanji:"昼", romaji:"Hiru", en:"Noon / afternoon", es:"Mediodía / tarde" },
  { id:58, cat:"時 Time", hiragana:"よる", katakana:"ヨル", kanji:"夜", romaji:"Yoru", en:"Night", es:"Noche" },
  { id:59, cat:"時 Time", hiragana:"なんじ", katakana:"ナンジ", kanji:"何時", romaji:"Nanji", en:"What time?", es:"¿Qué hora?" },
  { id:60, cat:"時 Time", hiragana:"〜じ", katakana:"〜ジ", kanji:"〜時", romaji:"~ji", en:"o'clock", es:"en punto" },
  { id:61, cat:"時 Time", hiragana:"げつようび", katakana:"ゲツヨウビ", kanji:"月曜日", romaji:"Getsuyoubi", en:"Monday", es:"Lunes" },
  { id:62, cat:"時 Time", hiragana:"かようび", katakana:"カヨウビ", kanji:"火曜日", romaji:"Kayoubi", en:"Tuesday", es:"Martes" },
  { id:63, cat:"時 Time", hiragana:"すいようび", katakana:"スイヨウビ", kanji:"水曜日", romaji:"Suiyoubi", en:"Wednesday", es:"Miércoles" },
  { id:64, cat:"時 Time", hiragana:"もくようび", katakana:"モクヨウビ", kanji:"木曜日", romaji:"Mokuyoubi", en:"Thursday", es:"Jueves" },
  { id:65, cat:"時 Time", hiragana:"きんようび", katakana:"キンヨウビ", kanji:"金曜日", romaji:"Kin'youbi", en:"Friday", es:"Viernes" },
  { id:66, cat:"時 Time", hiragana:"どようび", katakana:"ドヨウビ", kanji:"土曜日", romaji:"Doyoubi", en:"Saturday", es:"Sábado" },
  { id:67, cat:"時 Time", hiragana:"にちようび", katakana:"ニチヨウビ", kanji:"日曜日", romaji:"Nichiyoubi", en:"Sunday", es:"Domingo" },
  { id:68, cat:"時 Time", hiragana:"らいしゅう", katakana:"ライシュウ", kanji:"来週", romaji:"Raishuu", en:"Next week", es:"Próxima semana" },
  { id:69, cat:"時 Time", hiragana:"せんしゅう", katakana:"センシュウ", kanji:"先週", romaji:"Senshuu", en:"Last week", es:"Semana pasada" },
  { id:70, cat:"時 Time", hiragana:"なんようび", katakana:"ナンヨウビ", kanji:"何曜日", romaji:"Nan'youbi", en:"What day?", es:"¿Qué día?" },
  { id:71, cat:"場所 Places", hiragana:"どこ", katakana:"ドコ", kanji:"何処", romaji:"Doko", en:"Where", es:"Dónde" },
  { id:72, cat:"場所 Places", hiragana:"ここ", katakana:"ココ", kanji:"此処", romaji:"Koko", en:"Here", es:"Aquí" },
  { id:73, cat:"場所 Places", hiragana:"そこ", katakana:"ソコ", kanji:"其処", romaji:"Soko", en:"There", es:"Allí" },
  { id:74, cat:"場所 Places", hiragana:"あそこ", katakana:"アソコ", kanji:"彼処", romaji:"Asoko", en:"Over there", es:"Allá" },
  { id:75, cat:"場所 Places", hiragana:"えき", katakana:"エキ", kanji:"駅", romaji:"Eki", en:"Train station", es:"Estación de tren" },
  { id:76, cat:"場所 Places", hiragana:"ほてる", katakana:"ホテル", kanji:"—", romaji:"Hoteru", en:"Hotel", es:"Hotel" },
  { id:77, cat:"場所 Places", hiragana:"といれ", katakana:"トイレ", kanji:"—", romaji:"Toire", en:"Bathroom / toilet", es:"Baño" },
  { id:78, cat:"場所 Places", hiragana:"びょういん", katakana:"ビョウイン", kanji:"病院", romaji:"Byouin", en:"Hospital", es:"Hospital" },
  { id:79, cat:"場所 Places", hiragana:"くうこう", katakana:"クウコウ", kanji:"空港", romaji:"Kuukou", en:"Airport", es:"Aeropuerto" },
  { id:80, cat:"場所 Places", hiragana:"れすとらん", katakana:"レストラン", kanji:"—", romaji:"Resutoran", en:"Restaurant", es:"Restaurante" },
  { id:81, cat:"場所 Places", hiragana:"こんびに", katakana:"コンビニ", kanji:"—", romaji:"Konbini", en:"Convenience store", es:"Tienda de conveniencia" },
  { id:82, cat:"場所 Places", hiragana:"ぎんこう", katakana:"ギンコウ", kanji:"銀行", romaji:"Ginkou", en:"Bank", es:"Banco" },
  { id:83, cat:"場所 Places", hiragana:"ゆうびんきょく", katakana:"ユウビンキョク", kanji:"郵便局", romaji:"Yuubinkyoku", en:"Post office", es:"Correos" },
  { id:84, cat:"場所 Places", hiragana:"みち", katakana:"ミチ", kanji:"道", romaji:"Michi", en:"Road / street", es:"Camino / calle" },
  { id:85, cat:"場所 Places", hiragana:"みぎ", katakana:"ミギ", kanji:"右", romaji:"Migi", en:"Right", es:"Derecha" },
  { id:86, cat:"場所 Places", hiragana:"ひだり", katakana:"ヒダリ", kanji:"左", romaji:"Hidari", en:"Left", es:"Izquierda" },
  { id:87, cat:"場所 Places", hiragana:"まっすぐ", katakana:"マッスグ", kanji:"真っ直ぐ", romaji:"Massugu", en:"Straight ahead", es:"Recto / derecho" },
  { id:88, cat:"場所 Places", hiragana:"ちかく", katakana:"チカク", kanji:"近く", romaji:"Chikaku", en:"Near / nearby", es:"Cerca" },
  { id:89, cat:"場所 Places", hiragana:"とおい", katakana:"トオイ", kanji:"遠い", romaji:"Tooi", en:"Far", es:"Lejos" },
  { id:90, cat:"場所 Places", hiragana:"いりぐち", katakana:"イリグチ", kanji:"入口", romaji:"Iriguchi", en:"Entrance", es:"Entrada" },
  { id:91, cat:"交通 Transport", hiragana:"でんしゃ", katakana:"デンシャ", kanji:"電車", romaji:"Densha", en:"Train", es:"Tren" },
  { id:92, cat:"交通 Transport", hiragana:"ばす", katakana:"バス", kanji:"—", romaji:"Basu", en:"Bus", es:"Autobús" },
  { id:93, cat:"交通 Transport", hiragana:"たくしー", katakana:"タクシー", kanji:"—", romaji:"Takushii", en:"Taxi", es:"Taxi" },
  { id:94, cat:"交通 Transport", hiragana:"ひこうき", katakana:"ヒコウキ", kanji:"飛行機", romaji:"Hikouki", en:"Airplane", es:"Avión" },
  { id:95, cat:"交通 Transport", hiragana:"きっぷ", katakana:"キップ", kanji:"切符", romaji:"Kippu", en:"Ticket", es:"Boleto" },
  { id:96, cat:"交通 Transport", hiragana:"のる", katakana:"ノル", kanji:"乗る", romaji:"Noru", en:"To ride / board", es:"Subir / abordar" },
  { id:97, cat:"交通 Transport", hiragana:"おりる", katakana:"オリル", kanji:"降りる", romaji:"Oriru", en:"To get off", es:"Bajar" },
  { id:98, cat:"交通 Transport", hiragana:"のりかえ", katakana:"ノリカエ", kanji:"乗り換え", romaji:"Norikae", en:"Transfer", es:"Transbordo" },
  { id:99, cat:"交通 Transport", hiragana:"つぎ", katakana:"ツギ", kanji:"次", romaji:"Tsugi", en:"Next", es:"Siguiente" },
  { id:100,cat:"交通 Transport", hiragana:"しゅうてん", katakana:"シュウテン", kanji:"終点", romaji:"Shuuten", en:"Last stop", es:"Última parada" },
  { id:101,cat:"買物 Shopping", hiragana:"いくら", katakana:"イクラ", kanji:"幾ら", romaji:"Ikura", en:"How much?", es:"¿Cuánto cuesta?" },
  { id:102,cat:"買物 Shopping", hiragana:"えん", katakana:"エン", kanji:"円", romaji:"En", en:"Yen", es:"Yen" },
  { id:103,cat:"買物 Shopping", hiragana:"たかい", katakana:"タカイ", kanji:"高い", romaji:"Takai", en:"Expensive", es:"Caro" },
  { id:104,cat:"買物 Shopping", hiragana:"やすい", katakana:"ヤスイ", kanji:"安い", romaji:"Yasui", en:"Cheap", es:"Barato" },
  { id:105,cat:"買物 Shopping", hiragana:"ください", katakana:"クダサイ", kanji:"下さい", romaji:"Kudasai", en:"Please give me", es:"Por favor deme" },
  { id:106,cat:"買物 Shopping", hiragana:"かいます", katakana:"カイマス", kanji:"買います", romaji:"Kaimasu", en:"I'll buy", es:"Voy a comprar" },
  { id:107,cat:"買物 Shopping", hiragana:"みせ", katakana:"ミセ", kanji:"店", romaji:"Mise", en:"Shop / store", es:"Tienda" },
  { id:108,cat:"買物 Shopping", hiragana:"しょうひん", katakana:"ショウヒン", kanji:"商品", romaji:"Shouhin", en:"Product", es:"Producto" },
  { id:109,cat:"買物 Shopping", hiragana:"れしーと", katakana:"レシート", kanji:"—", romaji:"Reshiito", en:"Receipt", es:"Recibo" },
  { id:110,cat:"買物 Shopping", hiragana:"くれじっとかーど", katakana:"クレジットカード", kanji:"—", romaji:"Kurejitto kaado", en:"Credit card", es:"Tarjeta de crédito" },
  { id:111,cat:"買物 Shopping", hiragana:"げんきん", katakana:"ゲンキン", kanji:"現金", romaji:"Genkin", en:"Cash", es:"Efectivo" },
  { id:112,cat:"買物 Shopping", hiragana:"おつり", katakana:"オツリ", kanji:"お釣り", romaji:"Otsuri", en:"Change (money)", es:"Vuelto / cambio" },
  { id:113,cat:"買物 Shopping", hiragana:"せーる", katakana:"セール", kanji:"—", romaji:"Seeru", en:"Sale", es:"Oferta" },
  { id:114,cat:"買物 Shopping", hiragana:"さいず", katakana:"サイズ", kanji:"—", romaji:"Saizu", en:"Size", es:"Talla / tamaño" },
  { id:115,cat:"買物 Shopping", hiragana:"いろ", katakana:"イロ", kanji:"色", romaji:"Iro", en:"Color", es:"Color" },
  { id:116,cat:"食 Food", hiragana:"たべる", katakana:"タベル", kanji:"食べる", romaji:"Taberu", en:"To eat", es:"Comer" },
  { id:117,cat:"食 Food", hiragana:"のむ", katakana:"ノム", kanji:"飲む", romaji:"Nomu", en:"To drink", es:"Beber" },
  { id:118,cat:"食 Food", hiragana:"みず", katakana:"ミズ", kanji:"水", romaji:"Mizu", en:"Water", es:"Agua" },
  { id:119,cat:"食 Food", hiragana:"おちゃ", katakana:"オチャ", kanji:"お茶", romaji:"Ocha", en:"Green tea", es:"Té verde" },
  { id:120,cat:"食 Food", hiragana:"こーひー", katakana:"コーヒー", kanji:"—", romaji:"Koohii", en:"Coffee", es:"Café" },
  { id:121,cat:"食 Food", hiragana:"ごはん", katakana:"ゴハン", kanji:"ご飯", romaji:"Gohan", en:"Rice / meal", es:"Arroz / comida" },
  { id:122,cat:"食 Food", hiragana:"ぱん", katakana:"パン", kanji:"—", romaji:"Pan", en:"Bread", es:"Pan" },
  { id:123,cat:"食 Food", hiragana:"にく", katakana:"ニク", kanji:"肉", romaji:"Niku", en:"Meat", es:"Carne" },
  { id:124,cat:"食 Food", hiragana:"さかな", katakana:"サカナ", kanji:"魚", romaji:"Sakana", en:"Fish", es:"Pescado" },
  { id:125,cat:"食 Food", hiragana:"やさい", katakana:"ヤサイ", kanji:"野菜", romaji:"Yasai", en:"Vegetables", es:"Verduras" },
  { id:126,cat:"食 Food", hiragana:"たまご", katakana:"タマゴ", kanji:"卵", romaji:"Tamago", en:"Egg", es:"Huevo" },
  { id:127,cat:"食 Food", hiragana:"からい", katakana:"カライ", kanji:"辛い", romaji:"Karai", en:"Spicy", es:"Picante" },
  { id:128,cat:"食 Food", hiragana:"あまい", katakana:"アマイ", kanji:"甘い", romaji:"Amai", en:"Sweet", es:"Dulce" },
  { id:129,cat:"食 Food", hiragana:"おいしい", katakana:"オイシイ", kanji:"美味しい", romaji:"Oishii", en:"Delicious", es:"Delicioso" },
  { id:130,cat:"食 Food", hiragana:"まずい", katakana:"マズイ", kanji:"不味い", romaji:"Mazui", en:"Tastes bad", es:"Desabrido" },
  { id:131,cat:"食 Food", hiragana:"あれるぎー", katakana:"アレルギー", kanji:"—", romaji:"Arerugii", en:"Allergy", es:"Alergia" },
  { id:132,cat:"食 Food", hiragana:"めにゅー", katakana:"メニュー", kanji:"—", romaji:"Menyuu", en:"Menu", es:"Menú" },
  { id:133,cat:"食 Food", hiragana:"おすすめ", katakana:"オススメ", kanji:"お薦め", romaji:"Osusume", en:"Recommendation", es:"Recomendación" },
  { id:134,cat:"食 Food", hiragana:"おかわり", katakana:"オカワリ", kanji:"お代わり", romaji:"Okawari", en:"Another serving", es:"Otra porción" },
  { id:135,cat:"食 Food", hiragana:"かんぱい", katakana:"カンパイ", kanji:"乾杯", romaji:"Kanpai", en:"Cheers!", es:"¡Salud!" },
  { id:136,cat:"健康 Health", hiragana:"たすけて", katakana:"タスケテ", kanji:"助けて", romaji:"Tasukete", en:"Help!", es:"¡Ayuda!" },
  { id:137,cat:"健康 Health", hiragana:"きけん", katakana:"キケン", kanji:"危険", romaji:"Kiken", en:"Danger", es:"Peligro" },
  { id:138,cat:"健康 Health", hiragana:"いたい", katakana:"イタイ", kanji:"痛い", romaji:"Itai", en:"It hurts / ouch", es:"Duele / ay" },
  { id:139,cat:"健康 Health", hiragana:"びょうき", katakana:"ビョウキ", kanji:"病気", romaji:"Byouki", en:"Sick / illness", es:"Enfermo / enfermedad" },
  { id:140,cat:"健康 Health", hiragana:"くすり", katakana:"クスリ", kanji:"薬", romaji:"Kusuri", en:"Medicine", es:"Medicina" },
  { id:141,cat:"健康 Health", hiragana:"けいさつ", katakana:"ケイサツ", kanji:"警察", romaji:"Keisatsu", en:"Police", es:"Policía" },
  { id:142,cat:"健康 Health", hiragana:"きゅうきゅうしゃ", katakana:"キュウキュウシャ", kanji:"救急車", romaji:"Kyuukyuusha", en:"Ambulance", es:"Ambulancia" },
  { id:143,cat:"健康 Health", hiragana:"ぱすぽーと", katakana:"パスポート", kanji:"—", romaji:"Pasupooto", en:"Passport", es:"Pasaporte" },
  { id:144,cat:"健康 Health", hiragana:"なくした", katakana:"ナクシタ", kanji:"無くした", romaji:"Nakushita", en:"I lost (something)", es:"Perdí (algo)" },
  { id:145,cat:"健康 Health", hiragana:"どろぼう", katakana:"ドロボウ", kanji:"泥棒", romaji:"Dorobou", en:"Thief", es:"Ladrón" },
  { id:146,cat:"健康 Health", hiragana:"かじ", katakana:"カジ", kanji:"火事", romaji:"Kaji", en:"Fire", es:"Incendio" },
  { id:147,cat:"健康 Health", hiragana:"ねつ", katakana:"ネツ", kanji:"熱", romaji:"Netsu", en:"Fever", es:"Fiebre" },
  { id:148,cat:"健康 Health", hiragana:"あたま", katakana:"アタマ", kanji:"頭", romaji:"Atama", en:"Head", es:"Cabeza" },
  { id:149,cat:"健康 Health", hiragana:"おなか", katakana:"オナカ", kanji:"お腹", romaji:"Onaka", en:"Stomach / belly", es:"Estómago / barriga" },
  { id:150,cat:"健康 Health", hiragana:"からだ", katakana:"カラダ", kanji:"体", romaji:"Karada", en:"Body", es:"Cuerpo" },
  { id:151,cat:"疑問 Questions", hiragana:"なに／なん", katakana:"ナニ／ナン", kanji:"何", romaji:"Nani / Nan", en:"What", es:"Qué" },
  { id:152,cat:"疑問 Questions", hiragana:"だれ", katakana:"ダレ", kanji:"誰", romaji:"Dare", en:"Who", es:"Quién" },
  { id:153,cat:"疑問 Questions", hiragana:"どこ", katakana:"ドコ", kanji:"何処", romaji:"Doko", en:"Where", es:"Dónde" },
  { id:154,cat:"疑問 Questions", hiragana:"いつ", katakana:"イツ", kanji:"何時", romaji:"Itsu", en:"When", es:"Cuándo" },
  { id:155,cat:"疑問 Questions", hiragana:"なぜ／どうして", katakana:"ナゼ／ドウシテ", kanji:"何故", romaji:"Naze / Doushite", en:"Why", es:"Por qué" },
  { id:156,cat:"疑問 Questions", hiragana:"どう", katakana:"ドウ", kanji:"如何", romaji:"Dou", en:"How", es:"Cómo" },
  { id:157,cat:"疑問 Questions", hiragana:"どれ", katakana:"ドレ", kanji:"—", romaji:"Dore", en:"Which one", es:"Cuál" },
  { id:158,cat:"疑問 Questions", hiragana:"いくつ", katakana:"イクツ", kanji:"幾つ", romaji:"Ikutsu", en:"How many", es:"Cuántos" },
  { id:159,cat:"疑問 Questions", hiragana:"いくら", katakana:"イクラ", kanji:"幾ら", romaji:"Ikura", en:"How much", es:"Cuánto" },
  { id:160,cat:"疑問 Questions", hiragana:"どんな", katakana:"ドンナ", kanji:"—", romaji:"Donna", en:"What kind of", es:"Qué tipo de" },
  { id:161,cat:"動詞 Verbs", hiragana:"います", katakana:"イマス", kanji:"居ます", romaji:"Imasu", en:"To be (animate)", es:"Estar (seres vivos)" },
  { id:162,cat:"動詞 Verbs", hiragana:"あります", katakana:"アリマス", kanji:"有ります", romaji:"Arimasu", en:"To exist (inanimate)", es:"Haber / existir" },
  { id:163,cat:"動詞 Verbs", hiragana:"いきます", katakana:"イキマス", kanji:"行きます", romaji:"Ikimasu", en:"To go", es:"Ir" },
  { id:164,cat:"動詞 Verbs", hiragana:"きます", katakana:"キマス", kanji:"来ます", romaji:"Kimasu", en:"To come", es:"Venir" },
  { id:165,cat:"動詞 Verbs", hiragana:"かえります", katakana:"カエリマス", kanji:"帰ります", romaji:"Kaerimasu", en:"To return", es:"Regresar" },
  { id:166,cat:"動詞 Verbs", hiragana:"みます", katakana:"ミマス", kanji:"見ます", romaji:"Mimasu", en:"To see / watch", es:"Ver / mirar" },
  { id:167,cat:"動詞 Verbs", hiragana:"ききます", katakana:"キキマス", kanji:"聞きます", romaji:"Kikimasu", en:"To listen / hear", es:"Escuchar / oír" },
  { id:168,cat:"動詞 Verbs", hiragana:"はなします", katakana:"ハナシマス", kanji:"話します", romaji:"Hanashimasu", en:"To speak", es:"Hablar" },
  { id:169,cat:"動詞 Verbs", hiragana:"よみます", katakana:"ヨミマス", kanji:"読みます", romaji:"Yomimasu", en:"To read", es:"Leer" },
  { id:170,cat:"動詞 Verbs", hiragana:"かきます", katakana:"カキマス", kanji:"書きます", romaji:"Kakimasu", en:"To write", es:"Escribir" },
  { id:171,cat:"動詞 Verbs", hiragana:"します", katakana:"シマス", kanji:"—", romaji:"Shimasu", en:"To do", es:"Hacer" },
  { id:172,cat:"動詞 Verbs", hiragana:"もちます", katakana:"モチマス", kanji:"持ちます", romaji:"Mochimasu", en:"To hold / have", es:"Tener / sostener" },
  { id:173,cat:"動詞 Verbs", hiragana:"つかいます", katakana:"ツカイマス", kanji:"使います", romaji:"Tsukaimasu", en:"To use", es:"Usar" },
  { id:174,cat:"動詞 Verbs", hiragana:"おしえます", katakana:"オシエマス", kanji:"教えます", romaji:"Oshiemasu", en:"To teach / tell", es:"Enseñar / decir" },
  { id:175,cat:"動詞 Verbs", hiragana:"わかります", katakana:"ワカリマス", kanji:"分かります", romaji:"Wakarimasu", en:"To understand", es:"Entender" },
  { id:176,cat:"動詞 Verbs", hiragana:"しります", katakana:"シリマス", kanji:"知ります", romaji:"Shirimasu", en:"To know", es:"Saber / conocer" },
  { id:177,cat:"動詞 Verbs", hiragana:"おきます", katakana:"オキマス", kanji:"起きます", romaji:"Okimasu", en:"To wake up", es:"Despertar" },
  { id:178,cat:"動詞 Verbs", hiragana:"ねます", katakana:"ネマス", kanji:"寝ます", romaji:"Nemasu", en:"To sleep", es:"Dormir" },
  { id:179,cat:"動詞 Verbs", hiragana:"まちます", katakana:"マチマス", kanji:"待ちます", romaji:"Machimasu", en:"To wait", es:"Esperar" },
  { id:180,cat:"動詞 Verbs", hiragana:"てつだいます", katakana:"テツダイマス", kanji:"手伝います", romaji:"Tetsudaimasu", en:"To help", es:"Ayudar" },
  { id:181,cat:"動詞 Verbs", hiragana:"さがします", katakana:"サガシマス", kanji:"探します", romaji:"Sagashimasu", en:"To look for", es:"Buscar" },
  { id:182,cat:"動詞 Verbs", hiragana:"かけます", katakana:"カケマス", kanji:"掛けます", romaji:"Kakemasu", en:"To call (phone)", es:"Llamar" },
  { id:183,cat:"動詞 Verbs", hiragana:"あけます", katakana:"アケマス", kanji:"開けます", romaji:"Akemasu", en:"To open", es:"Abrir" },
  { id:184,cat:"動詞 Verbs", hiragana:"しめます", katakana:"シメマス", kanji:"閉めます", romaji:"Shimemasu", en:"To close", es:"Cerrar" },
  { id:185,cat:"動詞 Verbs", hiragana:"はいります", katakana:"ハイリマス", kanji:"入ります", romaji:"Hairimasu", en:"To enter", es:"Entrar" },
  { id:186,cat:"形容詞 Adjectives", hiragana:"おおきい", katakana:"オオキイ", kanji:"大きい", romaji:"Ookii", en:"Big", es:"Grande" },
  { id:187,cat:"形容詞 Adjectives", hiragana:"ちいさい", katakana:"チイサイ", kanji:"小さい", romaji:"Chiisai", en:"Small", es:"Pequeño" },
  { id:188,cat:"形容詞 Adjectives", hiragana:"あたらしい", katakana:"アタラシイ", kanji:"新しい", romaji:"Atarashii", en:"New", es:"Nuevo" },
  { id:189,cat:"形容詞 Adjectives", hiragana:"ふるい", katakana:"フルイ", kanji:"古い", romaji:"Furui", en:"Old", es:"Viejo / antiguo" },
  { id:190,cat:"形容詞 Adjectives", hiragana:"いい", katakana:"イイ", kanji:"良い", romaji:"Ii / Yoi", en:"Good", es:"Bueno" },
  { id:191,cat:"形容詞 Adjectives", hiragana:"わるい", katakana:"ワルイ", kanji:"悪い", romaji:"Warui", en:"Bad", es:"Malo" },
  { id:192,cat:"形容詞 Adjectives", hiragana:"はやい", katakana:"ハヤイ", kanji:"早い／速い", romaji:"Hayai", en:"Fast / early", es:"Rápido / temprano" },
  { id:193,cat:"形容詞 Adjectives", hiragana:"おそい", katakana:"オソイ", kanji:"遅い", romaji:"Osoi", en:"Slow / late", es:"Lento / tarde" },
  { id:194,cat:"形容詞 Adjectives", hiragana:"あつい", katakana:"アツイ", kanji:"熱い／暑い", romaji:"Atsui", en:"Hot", es:"Caliente / caluroso" },
  { id:195,cat:"形容詞 Adjectives", hiragana:"さむい", katakana:"サムイ", kanji:"寒い", romaji:"Samui", en:"Cold", es:"Frío" },
  { id:196,cat:"形容詞 Adjectives", hiragana:"むずかしい", katakana:"ムズカシイ", kanji:"難しい", romaji:"Muzukashii", en:"Difficult", es:"Difícil" },
  { id:197,cat:"形容詞 Adjectives", hiragana:"やさしい", katakana:"ヤサシイ", kanji:"易しい／優しい", romaji:"Yasashii", en:"Easy / kind", es:"Fácil / amable" },
  { id:198,cat:"形容詞 Adjectives", hiragana:"たのしい", katakana:"タノシイ", kanji:"楽しい", romaji:"Tanoshii", en:"Fun", es:"Divertido" },
  { id:199,cat:"形容詞 Adjectives", hiragana:"きれい", katakana:"キレイ", kanji:"綺麗", romaji:"Kirei", en:"Beautiful / clean", es:"Bonito / limpio" },
  { id:200,cat:"形容詞 Adjectives", hiragana:"きたない", katakana:"キタナイ", kanji:"汚い", romaji:"Kitanai", en:"Dirty", es:"Sucio" },
  { id:201,cat:"形容詞 Adjectives", hiragana:"いそがしい", katakana:"イソガシイ", kanji:"忙しい", romaji:"Isogashii", en:"Busy", es:"Ocupado" },
  { id:202,cat:"形容詞 Adjectives", hiragana:"すき", katakana:"スキ", kanji:"好き", romaji:"Suki", en:"Like", es:"Me gusta" },
  { id:203,cat:"形容詞 Adjectives", hiragana:"きらい", katakana:"キライ", kanji:"嫌い", romaji:"Kirai", en:"Dislike", es:"No me gusta" },
  { id:204,cat:"形容詞 Adjectives", hiragana:"だいじょうぶ", katakana:"ダイジョウブ", kanji:"大丈夫", romaji:"Daijoubu", en:"OK / no problem", es:"Está bien" },
  { id:205,cat:"形容詞 Adjectives", hiragana:"たいへん", katakana:"タイヘン", kanji:"大変", romaji:"Taihen", en:"Tough / serious", es:"Difícil / grave" },
  { id:206,cat:"フレーズ Phrases", hiragana:"〜はどこですか", katakana:"〜ハドコデスカ", kanji:"〜は何処ですか", romaji:"~wa doko desu ka", en:"Where is ~?", es:"¿Dónde está ~?" },
  { id:207,cat:"フレーズ Phrases", hiragana:"〜をください", katakana:"〜ヲクダサイ", kanji:"〜を下さい", romaji:"~o kudasai", en:"Please give me ~", es:"Por favor déme ~" },
  { id:208,cat:"フレーズ Phrases", hiragana:"〜がほしいです", katakana:"〜ガホシイデス", kanji:"〜が欲しいです", romaji:"~ga hoshii desu", en:"I want ~", es:"Quiero ~" },
  { id:209,cat:"フレーズ Phrases", hiragana:"〜がすきです", katakana:"〜ガスキデス", kanji:"〜が好きです", romaji:"~ga suki desu", en:"I like ~", es:"Me gusta ~" },
  { id:210,cat:"フレーズ Phrases", hiragana:"〜ができます", katakana:"〜ガデキマス", kanji:"〜が出来ます", romaji:"~ga dekimasu", en:"I can do ~", es:"Puedo ~" },
  { id:211,cat:"フレーズ Phrases", hiragana:"〜はいくらですか", katakana:"〜ハイクラデスカ", kanji:"〜は幾らですか", romaji:"~wa ikura desu ka", en:"How much is ~?", es:"¿Cuánto cuesta ~?" },
  { id:212,cat:"フレーズ Phrases", hiragana:"〜はなんですか", katakana:"〜ハナンデスカ", kanji:"〜は何ですか", romaji:"~wa nan desu ka", en:"What is ~?", es:"¿Qué es ~?" },
  { id:213,cat:"フレーズ Phrases", hiragana:"〜がわかりません", katakana:"〜ガワカリマセン", kanji:"〜が分かりません", romaji:"~ga wakarimasen", en:"I don't understand ~", es:"No entiendo ~" },
  { id:214,cat:"フレーズ Phrases", hiragana:"えいごがはなせますか", katakana:"エイゴガハナセマスカ", kanji:"英語が話せますか", romaji:"Eigo ga hanasemasu ka", en:"Can you speak English?", es:"¿Habla inglés?" },
  { id:215,cat:"フレーズ Phrases", hiragana:"にほんごがすこしはなせます", katakana:"ニホンゴガスコシハナセマス", kanji:"日本語が少し話せます", romaji:"Nihongo ga sukoshi hanasemasu", en:"I speak a little Japanese", es:"Hablo un poco de japonés" },
  { id:216,cat:"フレーズ Phrases", hiragana:"ゆっくりはなしてください", katakana:"ユックリハナシテクダサイ", kanji:"ゆっくり話して下さい", romaji:"Yukkuri hanashite kudasai", en:"Please speak slowly", es:"Por favor hable despacio" },
  { id:217,cat:"フレーズ Phrases", hiragana:"かいてください", katakana:"カイテクダサイ", kanji:"書いて下さい", romaji:"Kaite kudasai", en:"Please write it", es:"Por favor escríbalo" },
  { id:218,cat:"フレーズ Phrases", hiragana:"これはなんですか", katakana:"コレハナンデスカ", kanji:"これは何ですか", romaji:"Kore wa nan desu ka", en:"What is this?", es:"¿Qué es esto?" },
  { id:219,cat:"フレーズ Phrases", hiragana:"あれをみせてください", katakana:"アレヲミセテクダサイ", kanji:"あれを見せて下さい", romaji:"Are o misete kudasai", en:"Please show me that", es:"Muéstreme eso" },
  { id:220,cat:"フレーズ Phrases", hiragana:"ちょっとまってください", katakana:"チョットマッテクダサイ", kanji:"ちょっと待って下さい", romaji:"Chotto matte kudasai", en:"Please wait a moment", es:"Espere un momento" },
  { id:221,cat:"フレーズ Phrases", hiragana:"だいじょうぶですか", katakana:"ダイジョウブデスカ", kanji:"大丈夫ですか", romaji:"Daijoubu desu ka", en:"Are you OK?", es:"¿Estás bien?" },
  { id:222,cat:"フレーズ Phrases", hiragana:"いってきます", katakana:"イッテキマス", kanji:"行ってきます", romaji:"Ittekimasu", en:"I'm heading out", es:"Me voy (y regreso)" },
  { id:223,cat:"フレーズ Phrases", hiragana:"いってらっしゃい", katakana:"イッテラッシャイ", kanji:"行ってらっしゃい", romaji:"Itterasshai", en:"Take care (response)", es:"Que te vaya bien" },
  { id:224,cat:"フレーズ Phrases", hiragana:"ただいま", katakana:"タダイマ", kanji:"只今", romaji:"Tadaima", en:"I'm home", es:"Ya llegué" },
  { id:225,cat:"フレーズ Phrases", hiragana:"おかえり", katakana:"オカエリ", kanji:"お帰り", romaji:"Okaeri", en:"Welcome back", es:"Bienvenido/a" },
  { id:226,cat:"フレーズ Phrases", hiragana:"もちろん", katakana:"モチロン", kanji:"勿論", romaji:"Mochiron", en:"Of course", es:"Por supuesto" },
  { id:227,cat:"フレーズ Phrases", hiragana:"たぶん", katakana:"タブン", kanji:"多分", romaji:"Tabun", en:"Maybe / probably", es:"Quizás / probablemente" },
  { id:228,cat:"フレーズ Phrases", hiragana:"ぜんぜん", katakana:"ゼンゼン", kanji:"全然", romaji:"Zenzen", en:"Not at all", es:"Para nada" },
  { id:229,cat:"フレーズ Phrases", hiragana:"もう", katakana:"モウ", kanji:"もう", romaji:"Mou", en:"Already / anymore", es:"Ya / más" },
  { id:230,cat:"フレーズ Phrases", hiragana:"まだ", katakana:"マダ", kanji:"まだ", romaji:"Mada", en:"Still / not yet", es:"Todavía / aún no" },
  { id:231,cat:"数量 Quantity", hiragana:"ひとつ", katakana:"ヒトツ", kanji:"一つ", romaji:"Hitotsu", en:"One (general)", es:"Uno (general)" },
  { id:232,cat:"数量 Quantity", hiragana:"ふたつ", katakana:"フタツ", kanji:"二つ", romaji:"Futatsu", en:"Two", es:"Dos" },
  { id:233,cat:"数量 Quantity", hiragana:"みっつ", katakana:"ミッツ", kanji:"三つ", romaji:"Mittsu", en:"Three", es:"Tres" },
  { id:234,cat:"数量 Quantity", hiragana:"すこし", katakana:"スコシ", kanji:"少し", romaji:"Sukoshi", en:"A little", es:"Un poco" },
  { id:235,cat:"数量 Quantity", hiragana:"たくさん", katakana:"タクサン", kanji:"沢山", romaji:"Takusan", en:"A lot", es:"Mucho" },
  { id:236,cat:"数量 Quantity", hiragana:"ぜんぶ", katakana:"ゼンブ", kanji:"全部", romaji:"Zenbu", en:"All / everything", es:"Todo" },
  { id:237,cat:"数量 Quantity", hiragana:"なにも", katakana:"ナニモ", kanji:"何も", romaji:"Nanimo", en:"Nothing", es:"Nada" },
  { id:238,cat:"数量 Quantity", hiragana:"だれも", katakana:"ダレモ", kanji:"誰も", romaji:"Daremo", en:"Nobody", es:"Nadie" },
  { id:239,cat:"数量 Quantity", hiragana:"まい", katakana:"マイ", kanji:"枚", romaji:"Mai", en:"Counter (flat things)", es:"Contador (plano)" },
  { id:240,cat:"数量 Quantity", hiragana:"ほん", katakana:"ホン", kanji:"本", romaji:"Hon", en:"Counter (long things)", es:"Contador (largo)" },
  { id:241,cat:"生活 Daily Life", hiragana:"でんわ", katakana:"デンワ", kanji:"電話", romaji:"Denwa", en:"Phone", es:"Teléfono" },
  { id:242,cat:"生活 Daily Life", hiragana:"いんたーねっと", katakana:"インターネット", kanji:"—", romaji:"Intaanetto", en:"Internet", es:"Internet" },
  { id:243,cat:"生活 Daily Life", hiragana:"じゅうしょ", katakana:"ジュウショ", kanji:"住所", romaji:"Juusho", en:"Address", es:"Dirección" },
  { id:244,cat:"生活 Daily Life", hiragana:"なまえ", katakana:"ナマエ", kanji:"名前", romaji:"Namae", en:"Name", es:"Nombre" },
  { id:245,cat:"生活 Daily Life", hiragana:"めーる", katakana:"メール", kanji:"—", romaji:"Meeru", en:"Email", es:"Correo electrónico" },
  { id:246,cat:"生活 Daily Life", hiragana:"ぱすわーど", katakana:"パスワード", kanji:"—", romaji:"Pasuwaado", en:"Password", es:"Contraseña" },
  { id:247,cat:"生活 Daily Life", hiragana:"しゃしん", katakana:"シャシン", kanji:"写真", romaji:"Shashin", en:"Photo", es:"Foto" },
  { id:248,cat:"生活 Daily Life", hiragana:"でんき", katakana:"デンキ", kanji:"電気", romaji:"Denki", en:"Electricity / light", es:"Electricidad / luz" },
  { id:249,cat:"生活 Daily Life", hiragana:"おふろ", katakana:"オフロ", kanji:"お風呂", romaji:"Ofuro", en:"Bath", es:"Baño (tina)" },
  { id:250,cat:"生活 Daily Life", hiragana:"かぎ", katakana:"カギ", kanji:"鍵", romaji:"Kagi", en:"Key / lock", es:"Llave / cerradura" },
];

const catEmojis={"挨拶 Greetings":"👋","人 People":"👤","数 Numbers":"🔢","時 Time":"🕐","場所 Places":"📍","交通 Transport":"🚃","買物 Shopping":"🛒","食 Food":"🍜","健康 Health":"🏥","疑問 Questions":"❓","動詞 Verbs":"⚡","形容詞 Adjectives":"✨","フレーズ Phrases":"💬","数量 Quantity":"📊","生活 Daily Life":"📱"};
const SCRIPT_LABELS={hiragana:"🔤 Hiragana",katakana:"🔡 Katakana",kanji:"漢 Kanji",romaji:"Aa Romaji",en:"🇬🇧 English",es:"🇲🇽 Spanish"};
const SCRIPT_COLORS={hiragana:"#CC0000",katakana:"#1565C0",kanji:"#2E7D32",romaji:"#6A1B9A",en:"#00695C",es:"#E65100"};
const shuffle=arr=>[...arr].sort(()=>Math.random()-0.5);

// ── QUIZ COMPONENT ───────────────────────────────────────────────────────────
function QuizMode(){
  const allCats=["All",...Array.from(new Set(words.map(w=>w.cat)))];
  const[phase,setPhase]=useState("setup");
  const[mode,setMode]=useState("flashcard");
  const[qCat,setQCat]=useState("All");
  const[qCount,setQCount]=useState(10);
  const[showScript,setShowScript]=useState("hiragana");
  const[ansScript,setAnsScript]=useState("en");
  const[deck,setDeck]=useState([]);
  const[idx,setIdx]=useState(0);
  const[flipped,setFlipped]=useState(false);
  const[knew,setKnew]=useState([]);
  const[missed,setMissed]=useState([]);
  const[streak,setStreak]=useState(0);
  const[best,setBest]=useState(0);
  const[choices,setChoices]=useState([]);
  const[chosen,setChosen]=useState(null);
  const[fading,setFading]=useState(false);

  const buildChoices=(d,i)=>{
    if(!d[i])return;
    const correct=d[i];
    const others=shuffle(words.filter(w=>w.id!==correct.id)).slice(0,3);
    setChoices(shuffle([correct,...others]));
  };

  const startQuiz=()=>{
    // Guard: answer script must differ from show script
    const allScripts=Object.keys(SCRIPT_LABELS);
    const safeAns=(ansScript===showScript)
      ? allScripts.find(k=>k!==showScript)
      : ansScript;
    if(safeAns!==ansScript)setAnsScript(safeAns);

    const pool=qCat==="All"?words:words.filter(w=>w.cat===qCat);
    const picked=shuffle(pool).slice(0,Math.min(qCount,pool.length));
    setDeck(picked);setIdx(0);setFlipped(false);setKnew([]);setMissed([]);setStreak(0);setChosen(null);
    if(mode==="mcq")buildChoices(picked,0);
    setPhase(mode);
  };

  const advance=(good)=>{
    if(good){setKnew(k=>[...k,deck[idx]]);setStreak(s=>{const n=s+1;setBest(b=>Math.max(b,n));return n;});}
    else{setMissed(m=>[...m,deck[idx]]);setStreak(0);}
    setFading(true);
    // 650ms for MCQ so user can read ✅/❌ feedback; 300ms for flashcard fade
    const delay=mode==="mcq"?650:300;
    setTimeout(()=>{
      const ni=idx+1;
      if(ni>=deck.length){setPhase("result");}
      else{setIdx(ni);setFlipped(false);setChosen(null);if(mode==="mcq")buildChoices(deck,ni);}
      setFading(false);
    },delay);
  };

  const pct=deck.length>0?Math.round((knew.length/deck.length)*100):0;
  const cur=deck[idx];

  if(phase==="setup")return(
    <div style={{maxWidth:560,margin:"0 auto"}}>
      <div style={{background:"#fff",borderRadius:20,padding:28,border:"2px solid #f0f0f0",boxShadow:"0 4px 24px rgba(0,0,0,0.07)"}}>
        <h2 style={{fontWeight:900,fontSize:"1.3rem",color:"#CC0000",marginBottom:4}}>🃏 Quiz Setup</h2>
        <p style={{color:"#888",fontSize:"0.8rem",marginBottom:22}}>Configure your challenge, then hit START!</p>

        <Lbl>Game Mode</Lbl>
        <div style={{display:"flex",gap:10,marginBottom:20}}>
          {[["flashcard","🃏 Flashcards","Flip to reveal — self-grade"],["mcq","🎯 Multiple Choice","Pick the right answer"]].map(([v,t,s])=>(
            <div key={v} onClick={()=>setMode(v)} style={{flex:1,border:`2px solid ${mode===v?"#CC0000":"#e0e0e0"}`,borderRadius:14,padding:"14px 10px",cursor:"pointer",background:mode===v?"#FFF5F5":"#fff",textAlign:"center",transition:"all 0.15s"}}>
              <div style={{fontSize:"1.5rem",marginBottom:4}}>{t.split(" ")[0]}</div>
              <div style={{fontWeight:800,fontSize:"0.82rem",color:mode===v?"#CC0000":"#333"}}>{t.split(" ").slice(1).join(" ")}</div>
              <div style={{fontSize:"0.68rem",color:"#999",marginTop:2}}>{s}</div>
            </div>
          ))}
        </div>

        <Lbl>Category</Lbl>
        <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:20}}>
          {allCats.map(c=>(
            <button key={c} onClick={()=>setQCat(c)} style={{border:`2px solid ${qCat===c?"#CC0000":"#e0e0e0"}`,borderRadius:20,padding:"4px 10px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer",background:qCat===c?"#CC0000":"#fff",color:qCat===c?"#fff":"#555",transition:"all 0.15s"}}>
              {catEmojis[c]||"🌐"} {c.split(" ").slice(-1)[0]}
            </button>
          ))}
        </div>

        <Lbl>Show me (question)</Lbl>
        <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:18}}>
          {Object.entries(SCRIPT_LABELS).map(([k,v])=>(
            <button key={k} onClick={()=>setShowScript(k)} style={{border:`2px solid ${showScript===k?SCRIPT_COLORS[k]:"#e0e0e0"}`,borderRadius:20,padding:"4px 10px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer",background:showScript===k?SCRIPT_COLORS[k]:"#fff",color:showScript===k?"#fff":"#555",transition:"all 0.15s"}}>{v}</button>
          ))}
        </div>

        <Lbl>Answer in <span style={{color:"#aaa",fontWeight:500,fontSize:"0.62rem"}}>(must differ from question)</span></Lbl>
        <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:18}}>
          {Object.entries(SCRIPT_LABELS).filter(([k])=>k!==showScript).map(([k,v])=>(
            <button key={k} onClick={()=>setAnsScript(k)} style={{border:`2px solid ${ansScript===k&&ansScript!==showScript?SCRIPT_COLORS[k]:"#e0e0e0"}`,borderRadius:20,padding:"4px 10px",fontSize:"0.7rem",fontWeight:700,cursor:"pointer",background:ansScript===k&&ansScript!==showScript?SCRIPT_COLORS[k]:"#fff",color:ansScript===k&&ansScript!==showScript?"#fff":"#555",transition:"all 0.15s"}}>{v}</button>
          ))}
        </div>
        {ansScript===showScript&&(
          <div style={{background:"#FFF3E0",border:"1px solid #FFB300",borderRadius:8,padding:"7px 12px",fontSize:"0.72rem",color:"#E65100",marginBottom:14,fontWeight:700}}>
            ⚠️ "Answer in" will auto-switch since it matches "Show me"
          </div>
        )}

        <Lbl>Number of cards</Lbl>
        <div style={{display:"flex",gap:7,marginBottom:24}}>
          {[5,10,20,50,250].map(n=>(
            <button key={n} onClick={()=>setQCount(n)} style={{border:`2px solid ${qCount===n?"#CC0000":"#e0e0e0"}`,borderRadius:12,padding:"6px 12px",fontSize:"0.8rem",fontWeight:800,cursor:"pointer",background:qCount===n?"#CC0000":"#fff",color:qCount===n?"#fff":"#555",transition:"all 0.15s"}}>{n===250?"All":n}</button>
          ))}
        </div>

        <button onClick={startQuiz} style={{width:"100%",background:"#CC0000",color:"#fff",border:"none",borderRadius:16,padding:"16px",fontSize:"1.05rem",fontWeight:900,cursor:"pointer",boxShadow:"0 6px 20px rgba(204,0,0,0.3)",letterSpacing:"0.04em"}}>
          🚀 START CHALLENGE
        </button>
      </div>
    </div>
  );

  if(phase==="result"){
    const grade=pct>=90?"🏆 Perfect!":pct>=70?"⭐ Great job!":pct>=50?"💪 Keep going!":"🔄 Practice more!";
    return(
      <div style={{maxWidth:480,margin:"0 auto"}}>
        <div style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",borderRadius:20,padding:32,textAlign:"center",color:"#fff"}}>
          <div style={{fontSize:"3.5rem",marginBottom:10}}>{grade.split(" ")[0]}</div>
          <h2 style={{fontSize:"1.7rem",fontWeight:900,marginBottom:4}}>{grade.split(" ").slice(1).join(" ")}</h2>
          <div style={{fontSize:"4rem",fontWeight:900,color:pct>=70?"#00E5A0":"#FF6B6B",margin:"10px 0"}}>{pct}%</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:22}}>
            {[["✅ Knew",knew.length,"#00E5A0"],["❌ Missed",missed.length,"#FF6B6B"],["🔥 Streak",best,"#FFB300"]].map(([l,v,c])=>(
              <div key={l} style={{background:"rgba(255,255,255,0.08)",borderRadius:12,padding:"12px 6px"}}>
                <div style={{fontSize:"1.6rem",fontWeight:900,color:c}}>{v}</div>
                <div style={{fontSize:"0.66rem",opacity:0.7,marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
          {missed.length>0&&(
            <div style={{background:"rgba(255,107,107,0.15)",borderRadius:14,padding:14,marginBottom:18,textAlign:"left",maxHeight:200,overflowY:"auto"}}>
              <div style={{fontWeight:800,color:"#FF6B6B",marginBottom:8,fontSize:"0.8rem"}}>❌ Review These Again:</div>
              {missed.map(w=>(
                <div key={w.id} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:"1px solid rgba(255,255,255,0.08)",fontSize:"0.76rem"}}>
                  <span style={{color:"#FF8A80"}}>{w[showScript]}</span>
                  <span style={{color:"#aaa"}}>{w[ansScript]||w.en}</span>
                </div>
              ))}
            </div>
          )}
          <div style={{display:"flex",gap:10}}>
            <button onClick={startQuiz} style={{flex:1,background:"#00E5A0",color:"#0A0E1A",border:"none",borderRadius:12,padding:"12px",fontWeight:900,fontSize:"0.88rem",cursor:"pointer"}}>🔁 Play Again</button>
            <button onClick={()=>setPhase("setup")} style={{flex:1,background:"rgba(255,255,255,0.1)",color:"#fff",border:"1px solid rgba(255,255,255,0.2)",borderRadius:12,padding:"12px",fontWeight:700,fontSize:"0.88rem",cursor:"pointer"}}>⚙️ New Setup</button>
          </div>
        </div>
      </div>
    );
  }

  return(
    <div style={{maxWidth:520,margin:"0 auto"}}>
      {/* Progress */}
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
        <button onClick={()=>setPhase("setup")} style={{background:"#f0f0f0",border:"none",borderRadius:8,padding:"5px 11px",fontSize:"0.73rem",fontWeight:700,cursor:"pointer",color:"#555"}}>← Back</button>
        <div style={{flex:1,height:8,background:"#f0f0f0",borderRadius:8,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${(idx/deck.length)*100}%`,background:"linear-gradient(90deg,#CC0000,#FF5722)",borderRadius:8,transition:"width 0.3s"}}/>
        </div>
        <div style={{fontSize:"0.75rem",fontWeight:800,color:"#CC0000",whiteSpace:"nowrap"}}>{idx+1}/{deck.length}</div>
      </div>

      {/* Stats */}
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        {[["✅",knew.length,"#2E7D32","#E8F5E9"],["❌",missed.length,"#B71C1C","#FFEBEE"],["🔥",streak,"#E65100","#FFF3E0"]].map(([i,v,c,bg])=>(
          <div key={i} style={{background:bg,border:`1px solid ${c}33`,borderRadius:10,padding:"6px 10px",flex:1,textAlign:"center"}}>
            <span style={{fontSize:"0.9rem"}}>{i}</span><span style={{fontWeight:900,color:c,marginLeft:4,fontSize:"0.9rem"}}>{v}</span>
          </div>
        ))}
      </div>

      {/* FLASHCARD */}
      {cur&&phase==="flashcard"&&(
        <div style={{opacity:fading?0:1,transform:fading?"scale(0.96)":"scale(1)",transition:"all 0.25s"}}>
          <div onClick={()=>setFlipped(f=>!f)} style={{background:"#fff",borderRadius:20,padding:"36px 24px",textAlign:"center",cursor:"pointer",border:"2px solid #f0f0f0",boxShadow:"0 8px 32px rgba(0,0,0,0.08)",minHeight:220,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",userSelect:"none",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:4,background:`linear-gradient(90deg,${SCRIPT_COLORS[showScript]},${SCRIPT_COLORS[ansScript]})`}}/>
            <div style={{fontSize:"0.63rem",fontWeight:800,letterSpacing:"0.12em",color:"#aaa",marginBottom:12}}>
              {flipped?SCRIPT_LABELS[ansScript]:SCRIPT_LABELS[showScript]} · {cur.cat.split(" ").slice(-1)[0]}
            </div>
            {!flipped?(
              <div style={{fontSize:"clamp(1.8rem,5vw,2.8rem)",fontWeight:900,color:SCRIPT_COLORS[showScript],lineHeight:1.2}}>{cur[showScript]}</div>
            ):(
              <div style={{display:"flex",flexDirection:"column",gap:8,alignItems:"center",width:"100%"}}>
                {Object.entries(SCRIPT_LABELS).map(([k,label])=>(
                  <div key={k} style={{textAlign:"center"}}>
                    <div style={{fontSize:"0.6rem",color:"#bbb",fontWeight:700,marginBottom:1}}>{label}</div>
                    <div style={{fontSize:k==="romaji"?"1rem":"1.25rem",fontWeight:800,color:SCRIPT_COLORS[k],fontStyle:k==="romaji"?"italic":"normal"}}>{cur[k]}</div>
                  </div>
                ))}
              </div>
            )}
            {!flipped&&<div style={{position:"absolute",bottom:14,fontSize:"0.68rem",color:"#ccc",fontWeight:700}}>👆 Tap to flip</div>}
          </div>
          {flipped&&(
            <div style={{display:"flex",gap:12,marginTop:12}}>
              <button onClick={()=>advance(false)} style={{flex:1,background:"#FFEBEE",border:"2px solid #EF9A9A",borderRadius:14,padding:"14px",fontWeight:900,fontSize:"0.95rem",cursor:"pointer",color:"#C62828"}}>❌ Didn't Know</button>
              <button onClick={()=>advance(true)} style={{flex:1,background:"#E8F5E9",border:"2px solid #A5D6A7",borderRadius:14,padding:"14px",fontWeight:900,fontSize:"0.95rem",cursor:"pointer",color:"#2E7D32"}}>✅ Knew It!</button>
            </div>
          )}
        </div>
      )}

      {/* MULTIPLE CHOICE */}
      {cur&&phase==="mcq"&&(
        <div style={{opacity:fading?0:1,transform:fading?"scale(0.96)":"scale(1)",transition:"all 0.25s"}}>
          <div style={{background:"#fff",borderRadius:20,padding:"28px 22px",textAlign:"center",border:"2px solid #f0f0f0",boxShadow:"0 8px 32px rgba(0,0,0,0.08)",marginBottom:12,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:4,background:SCRIPT_COLORS[showScript]}}/>
            <div style={{fontSize:"0.63rem",fontWeight:800,letterSpacing:"0.12em",color:"#aaa",marginBottom:12}}>
              {SCRIPT_LABELS[showScript]} → {SCRIPT_LABELS[ansScript]}
            </div>
            <div style={{fontSize:"clamp(1.8rem,5vw,2.8rem)",fontWeight:900,color:SCRIPT_COLORS[showScript]}}>{cur[showScript]}</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {choices.map((c,i)=>{
              const val=c[ansScript]||c.en;
              const correctVal=cur[ansScript]||cur.en;
              const isCorrect=val===correctVal;
              const isChosen=chosen&&(chosen[ansScript]||chosen.en)===val;
              const bg=!chosen?"#fff":isCorrect?"#E8F5E9":isChosen?"#FFEBEE":"#fff";
              const border=!chosen?"#e0e0e0":isCorrect?"#4CAF50":isChosen?"#F44336":"#e0e0e0";
              return(
                <button key={i} onClick={()=>{if(!chosen){setChosen(c);advance(isCorrect);}}} style={{background:bg,border:`2px solid ${border}`,borderRadius:14,padding:"16px 10px",fontWeight:800,fontSize:"0.84rem",cursor:chosen?"default":"pointer",color:"#222",textAlign:"center",transition:"all 0.15s",lineHeight:1.3}}>
                  {isCorrect&&chosen?"✅ ":isChosen&&!isCorrect?"❌ ":""}{val}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Lbl({children}){return <div style={{fontSize:"0.68rem",fontWeight:800,color:"#888",letterSpacing:"0.1em",marginBottom:7}}>{children}</div>;}

// ── ROADMAP DATA ─────────────────────────────────────────────────────────────
const phases=[
  {num:1,weeks:"Week 1–2",emoji:"🔤",color:"#E53935",bg:"#FFEBEE",title:"Master Hiragana (46 chars)",goal:"Read and write all 46 Hiragana characters fluently",
   methods:["Pre-Studying (watch songs first)","Dual Coding (shape→sound)","Mnemonics (picture stories)","Spaced Repetition (daily 5-min)"],
   videos:[{label:"Cyber Bunny – Hiragana Song (3 min)",url:"https://www.youtube.com/watch?v=2qk4gCZuSjk"},{label:"Dr. Moku – Hiragana in 90 Seconds",url:"https://www.youtube.com/watch?v=EdJdRwjPVkM"},{label:"Stroke Order – All Hiragana",url:"https://www.youtube.com/watch?v=z4qh8BVrb3w"}],
   tip:"Learn 5–7 characters per day using shape stories. 'あ' looks like an acrobat!"},
  {num:2,weeks:"Week 3–4",emoji:"🔡",color:"#1565C0",bg:"#E3F2FD",title:"Master Katakana (46 chars)",goal:"Read all Katakana — your key to understanding loanwords",
   methods:["Interleaving (mix with Hiragana)","Active Recall (flashcards)","Leitner System (card boxes)","Pomodoro (25 min blocks)"],
   videos:[{label:"Learn Hiragana in 10 Minutes – Mnemonic",url:"https://www.youtube.com/watch?v=ggi3ClAbVgY"},{label:"Shoko's Hiragana Song 1",url:"https://www.youtube.com/watch?v=tvUmVk4Qe8Y"}],
   tip:"Katakana is used for foreign words: コーヒー (coffee), テレビ (TV). You already know them!"},
  {num:3,weeks:"Week 5–10",emoji:"📚",color:"#2E7D32",bg:"#E8F5E9",title:"Core Vocabulary (250 words)",goal:"Learn all 250 words in all 4 scripts + translate to EN/ES",
   methods:["SQ3R (preview categories first)","Brain Dumping","Practice Retrieval (cover & recall)","Teaching Others"],
   videos:[{label:"Satou's Nihongo Playground",url:"https://www.youtube.com/watch?v=sDOQpnOa810"},{label:"FunNihongo – Numbers Song Kanji",url:"https://www.youtube.com/watch?v=Jqglm3rZEnc"}],
   tip:"Study 1 category per day. Use the 🃏 Quiz tab to test yourself after each category!"},
  {num:4,weeks:"Week 11–12",emoji:"漢",color:"#6A1B9A",bg:"#F3E5F5",title:"First Kanji (Grade 1: 80 chars)",goal:"Recognize the 80 most basic Kanji by their pictograph origin",
   methods:["Feynman Technique (teach the story)","Mock Exams (timed quizzes)","Mnemonics (tree→木, mountain→山)"],
   videos:[{label:"Reina Scully – Your Very First Kanji Lesson",url:"https://www.youtube.com/watch?v=WMmg1iY50Hs"},{label:"Bear's School – 80 Grade 1 Kanji",url:"https://www.youtube.com/watch?v=u68X652_Bek"},{label:"StudyIn – 5 Kanji in 20 Seconds",url:"https://www.youtube.com/watch?v=RGc-nKzzgxo"}],
   tip:"木=tree, 山=mountain, 日=sun, 人=person. See the PICTURE inside each character!"},
];

const methods16=[
  {id:1,name:"Active Recall",icon:"🧠",color:"#E53935",bg:"#FFEBEE",type:"Active",what:"Test yourself WITHOUT looking at notes",how:"Use the Quiz tab: Cover → try to recall → check. Never re-read without testing first."},
  {id:2,name:"Spaced Repetition",icon:"🔁",color:"#F57C00",bg:"#FFF3E0",type:"Active",what:"Review at growing intervals: 1→3→7→21 days",how:"Play Quiz Mode daily. Words you miss, review again next day. Words you know, skip a day."},
  {id:3,name:"Feynman Technique",icon:"🎤",color:"#1565C0",bg:"#E3F2FD",type:"Active",what:"Explain what you learned as if teaching a 5-year-old",how:"Pick 5 words. Close everything. Explain each word's sounds and meaning to a parent or toy."},
  {id:4,name:"SQ3R Method",icon:"📋",color:"#2E7D32",bg:"#E8F5E9",type:"Active",what:"Survey → Question → Read → Recall → Review",how:"Before studying a category, LOOK at all words. ASK what patterns you see. READ. RECALL. REVIEW."},
  {id:5,name:"Bloom's Taxonomy",icon:"🌸",color:"#6A1B9A",bg:"#F3E5F5",type:"Active",what:"6 levels: Remember → Understand → Apply → Create",how:"Level 1: memorize 友達. Level 3: use it in a sentence. Level 6: write a short story using 10 words!"},
  {id:6,name:"Mock Exams",icon:"📝",color:"#00695C",bg:"#E0F2F1",type:"Active",what:"Full timed tests simulating a real exam",how:"Quiz Mode → All categories → 20 words → time yourself. Track your score each Sunday."},
  {id:7,name:"Pomodoro Method",icon:"🍅",color:"#C62828",bg:"#FFEBEE",type:"Time",what:"25 min study + 5 min break = 1 Pomodoro",how:"Do 2 Pomodoros per day: 1 for new words in table, 1 for quiz review. Never skip the break!"},
  {id:8,name:"Pre-Studying",icon:"👀",color:"#AD1457",bg:"#FCE4EC",type:"Time",what:"Preview tomorrow's material tonight",how:"Before bed, spend 5 min just LOOKING at the next category in the 250 Words tab. Don't memorize yet."},
  {id:9,name:"Brain Dumping",icon:"💭",color:"#4527A0",bg:"#EDE7F6",type:"Active",what:"Write everything you remember without help",how:"Start of each session: blank paper, write all Japanese words you know. No peeking. Great progress tracker!"},
  {id:10,name:"Interleaving",icon:"🔀",color:"#00838F",bg:"#E0F7FA",type:"Active",what:"Mix categories instead of studying one block at a time",how:"Quiz Mode: select 'All' categories. Mixing Food + Verbs + Numbers strengthens memory more than blocks."},
  {id:11,name:"Elaborate Interrogation",icon:"🔍",color:"#558B2F",bg:"#F1F8E9",type:"Deep",what:"Ask WHY and HOW to go deeper",how:"Why does 水 (mizu) look like flowing lines? How does 食 (food) connect to 食べる (to eat)?"},
  {id:12,name:"Mnemonics",icon:"🖼️",color:"#E65100",bg:"#FFF8E1",type:"Visual",what:"Create a funny story or picture to remember",how:"く (ku) = beak of a CUCKOO. 木 (ki/tree) = stick figure with branch arms. Make it silly!"},
  {id:13,name:"Dual Coding",icon:"🎨",color:"#283593",bg:"#E8EAF6",type:"Visual",what:"Learn with BOTH words AND pictures simultaneously",how:"Draw a tiny sketch next to each word. Sketch a fish next to 魚 (sakana). Use both brain systems."},
  {id:14,name:"Leitner System",icon:"🗃️",color:"#37474F",bg:"#ECEFF1",type:"Active",what:"5-box flashcard system: correct=move forward, wrong=Box 1",how:"'Knew It' in Quiz = advance box (review less often). 'Didn't Know' = back to daily review."},
  {id:15,name:"Practice Retrieval",icon:"⚡",color:"#0277BD",bg:"#E1F5FE",type:"Active",what:"Retrieve from memory repeatedly without re-reading",how:"Read a word once. Close. Wait 2 minutes. Write it. The struggle to recall IS the learning."},
  {id:16,name:"Teaching Others",icon:"👨‍🏫",color:"#6D4C41",bg:"#EFEBE9",type:"Social",what:"The best way to learn is to teach",how:"Teach a parent or sibling 5 new words each day. Explain the mnemonic story. Quiz them using this app!"},
];

// ── MAIN APP ─────────────────────────────────────────────────────────────────
const TABS=["🗺️ Roadmap","📚 250 Words","🃏 Quiz Mode","🎯 16 Methods"];

export default function JapaneseChallenge(){
  const[tab,setTab]=useState(0);
  const[catFilter,setCatFilter]=useState("All");
  const[search,setSearch]=useState("");
  const[cols,setCols]=useState({hiragana:true,katakana:true,kanji:true,romaji:true,en:true,es:true});
  const allCats=["All",...Array.from(new Set(words.map(w=>w.cat)))];
  const filtered=useMemo(()=>words.filter(w=>{
    const mc=catFilter==="All"||w.cat===catFilter;
    const ms=!search||[w.hiragana,w.katakana,w.kanji,w.romaji,w.en,w.es].some(v=>v.toLowerCase().includes(search.toLowerCase()));
    return mc&&ms;
  }),[catFilter,search]);
  const toggleCol=k=>setCols(c=>({...c,[k]:!c[k]}));

  return(
    <div style={{fontFamily:"'Noto Sans JP','Segoe UI',sans-serif",background:"#FAFAF8",minHeight:"100vh",color:"#1a1a1a"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&family=Dela+Gothic+One&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#cc0000;border-radius:3px}
        .tb{cursor:pointer;border:none;font-family:inherit;font-size:0.78rem;font-weight:700;padding:8px 14px;border-radius:30px;transition:all 0.2s;white-space:nowrap}
        .ta{background:#CC0000;color:#fff;box-shadow:0 3px 10px rgba(204,0,0,0.3)}
        .ti{background:#fff;color:#555;border:2px solid #e0e0e0}.ti:hover{border-color:#CC0000;color:#CC0000}
        .pc{border-radius:16px;padding:20px;margin-bottom:16px;border-left:6px solid}
        .mc{border-radius:14px;padding:16px;border-top:4px solid;transition:transform 0.15s}.mc:hover{transform:translateY(-2px)}
        .ct{cursor:pointer;border:none;font-size:0.68rem;font-weight:700;padding:3px 9px;border-radius:12px;transition:all 0.2s;font-family:inherit}
        .con{background:#CC0000;color:#fff}.cof{background:#e8e8e8;color:#888}
        .wt{width:100%;border-collapse:collapse;font-size:0.76rem}
        .wt th{background:#1a1a1a;color:#fff;padding:9px 7px;text-align:left;font-size:0.68rem;letter-spacing:0.05em;position:sticky;top:0;z-index:2}
        .wt td{padding:7px;border-bottom:1px solid #f0f0f0;vertical-align:middle}
        .wt tr:hover td{background:#FFF5F5}.wt tr:nth-child(even) td{background:#FAFAFA}.wt tr:nth-child(even):hover td{background:#FFF5F5}
        .hi{font-size:1rem;color:#CC0000;font-weight:700}.ka{font-size:0.95rem;color:#1565C0;font-weight:600}
        .kj{font-size:1.05rem;color:#2E7D32;font-weight:700}.ro{font-style:italic;color:#555;font-size:0.72rem}
        .bg{font-size:0.6rem;font-weight:700;padding:2px 7px;border-radius:10px;margin-right:4px;display:inline-block}
        .vl{display:flex;align-items:center;gap:7px;padding:9px 12px;background:#fff;border-radius:10px;margin-bottom:7px;border-left:4px solid;text-decoration:none;color:#1a1a1a;font-size:0.78rem;font-weight:600;transition:background 0.15s}.vl:hover{background:#FFF5F5}
        .sb{width:100%;padding:9px 14px;border:2px solid #e0e0e0;border-radius:30px;font-family:inherit;font-size:0.83rem;outline:none;transition:border 0.2s}.sb:focus{border-color:#CC0000}
        .cp{cursor:pointer;border:none;font-family:inherit;font-size:0.7rem;font-weight:700;padding:4px 10px;border-radius:20px;transition:all 0.2s}
        .tb-wrap{display:flex;gap:6px;padding:11px 14px 0;flex-wrap:wrap;justify-content:center;background:#fff;border-bottom:2px solid #f0f0f0}
      `}</style>

      {/* HEADER */}
      <div style={{background:"linear-gradient(135deg,#CC0000 0%,#8B0000 100%)",color:"#fff",padding:"22px 18px 18px",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:"-15px",right:"8px",fontSize:"90px",opacity:0.06,fontFamily:"serif"}}>日</div>
        <div style={{position:"absolute",bottom:"-18px",left:"-5px",fontSize:"110px",opacity:0.05,fontFamily:"serif"}}>本</div>
        <div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.2em",color:"#FFB3B3",marginBottom:3}}>12-YEAR-OLD CHALLENGE</div>
        <h1 style={{fontFamily:"'Dela Gothic One',sans-serif",fontSize:"clamp(1.4rem,4vw,2rem)",letterSpacing:"0.02em",lineHeight:1.1,marginBottom:5}}>日本語チャレンジ</h1>
        <p style={{fontSize:"0.78rem",opacity:0.85,marginBottom:12}}>250 Core Words · 4 Scripts · Quiz Mode · 16 Study Methods</p>
        <div style={{display:"flex",justifyContent:"center",gap:5,flexWrap:"wrap"}}>
          {["🔤 Hiragana","🔡 Katakana","漢 Kanji","Aa Romaji","🇬🇧 English","🇲🇽 Spanish"].map(s=>(
            <span key={s} style={{background:"rgba(255,255,255,0.18)",borderRadius:20,padding:"2px 9px",fontSize:"0.65rem",fontWeight:700}}>{s}</span>
          ))}
        </div>
      </div>

      {/* TABS */}
      <div className="tb-wrap">
        {TABS.map((t,i)=>(
          <button key={i} className={`tb ${tab===i?"ta":"ti"}`} onClick={()=>setTab(i)}>{t}</button>
        ))}
      </div>

      <div style={{padding:"18px 13px",maxWidth:1100,margin:"0 auto"}}>

        {/* ── ROADMAP ── */}
        {tab===0&&(
          <div>
            <div style={{background:"#fff",borderRadius:16,padding:18,marginBottom:16,border:"2px solid #f0f0f0",boxShadow:"0 2px 10px rgba(0,0,0,0.05)"}}>
              <h2 style={{fontSize:"0.95rem",fontWeight:900,marginBottom:10,color:"#CC0000"}}>🗺️ Where To Start</h2>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
                {[{icon:"🎵",t:"Native Japanese Kids",b:"Start with SONGS & animated videos (AIUEO order). Learn stroke order daily. Songs turn abstract characters into rhythmic patterns stored in musical memory."},
                  {icon:"🖼️",t:"International Students",b:"Use MNEMONICS — turn characters into stories. く looks like a cuckoo's beak. 木 (tree) = stick person with branch arms. Bridge your language visually."},
                  {icon:"⏱️",t:"Daily Routine (30 min)",b:"5 min: Brain dump all you know. 10 min: New words in table. 10 min: Quiz Mode practice. 5 min: Teach someone what you just learned."},
                  {icon:"🃏",t:"Use the Quiz Tab!",b:"Flashcard mode for self-paced review. Multiple Choice to test under pressure. Pick a category, pick your scripts, and play daily for best results!"},
                ].map(c=>(
                  <div key={c.t} style={{background:"#FAFAFA",borderRadius:12,padding:13,borderTop:"3px solid #CC0000"}}>
                    <div style={{fontSize:"1.3rem",marginBottom:4}}>{c.icon}</div>
                    <div style={{fontWeight:800,fontSize:"0.8rem",marginBottom:4,color:"#CC0000"}}>{c.t}</div>
                    <div style={{fontSize:"0.73rem",color:"#444",lineHeight:1.5}}>{c.b}</div>
                  </div>
                ))}
              </div>
            </div>
            <h2 style={{fontWeight:900,fontSize:"0.9rem",marginBottom:10,color:"#333"}}>📅 12-Week Learning Phases</h2>
            {phases.map(p=>(
              <div key={p.num} className="pc" style={{background:p.bg,borderLeftColor:p.color}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:7,flexWrap:"wrap"}}>
                  <div style={{background:p.color,color:"#fff",borderRadius:30,padding:"2px 9px",fontSize:"0.65rem",fontWeight:800}}>PHASE {p.num}</div>
                  <div style={{background:"rgba(0,0,0,0.07)",borderRadius:20,padding:"2px 8px",fontSize:"0.65rem",fontWeight:700}}>⏱ {p.weeks}</div>
                  <span style={{fontSize:"1.2rem"}}>{p.emoji}</span>
                  <h3 style={{fontWeight:900,fontSize:"0.9rem",color:p.color}}>{p.title}</h3>
                </div>
                <p style={{fontSize:"0.78rem",color:"#333",marginBottom:8}}>🎯 <strong>Goal:</strong> {p.goal}</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
                  <div>
                    <div style={{fontWeight:800,fontSize:"0.65rem",color:p.color,marginBottom:4,letterSpacing:"0.08em"}}>METHODS</div>
                    {p.methods.map(m=><div key={m} style={{fontSize:"0.71rem",padding:"2px 0",color:"#333"}}>✓ {m}</div>)}
                  </div>
                  <div>
                    <div style={{fontWeight:800,fontSize:"0.65rem",color:p.color,marginBottom:4,letterSpacing:"0.08em"}}>📹 VIDEOS</div>
                    {p.videos.map(v=><a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="vl" style={{borderLeftColor:p.color}}>▶ {v.label}</a>)}
                  </div>
                </div>
                <div style={{background:"linear-gradient(135deg,#FFF9C4,#FFFDE7)",borderLeft:"4px solid #F9A825",borderRadius:10,padding:"10px 12px",fontSize:"0.78rem"}}>💡 {p.tip}</div>
              </div>
            ))}
            <div style={{background:"#1a1a1a",color:"#fff",borderRadius:16,padding:18}}>
              <h3 style={{fontWeight:900,marginBottom:10,color:"#FF6B6B",fontSize:"0.9rem"}}>📆 Weekly Schedule</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,fontSize:"0.65rem",textAlign:"center"}}>
                {[["MON","New words","5–10","#E53935"],["TUE","Flashcards","Quiz tab","#F57C00"],["WED","Writing","Strokes","#2E7D32"],["THU","New words","5–10","#1565C0"],["FRI","Brain Dump","Write all","#6A1B9A"],["SAT","Teach","Feynman","#00695C"],["SUN","Mock Test","Quiz ALL","#AD1457"]].map(([d,a,s,c])=>(
                  <div key={d} style={{background:c,borderRadius:9,padding:"7px 2px"}}>
                    <div style={{fontWeight:900,fontSize:"0.68rem"}}>{d}</div>
                    <div style={{fontWeight:700,fontSize:"0.62rem",margin:"2px 0"}}>{a}</div>
                    <div style={{opacity:0.8,fontSize:"0.57rem"}}>{s}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── 250 WORDS ── */}
        {tab===1&&(
          <div>
            <div style={{background:"#fff",borderRadius:14,padding:13,marginBottom:11,border:"2px solid #f0f0f0",display:"flex",flexDirection:"column",gap:9}}>
              <div style={{display:"flex",gap:7,alignItems:"center",flexWrap:"wrap"}}>
                <input className="sb" placeholder="🔍 Search in any language or script..." value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1,minWidth:150}}/>
                <div style={{fontSize:"0.72rem",fontWeight:700,color:"#888",whiteSpace:"nowrap"}}>{filtered.length}/250</div>
              </div>
              <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                <span style={{fontSize:"0.65rem",fontWeight:700,color:"#888",alignSelf:"center"}}>SHOW:</span>
                {Object.entries({hiragana:"🔤 Hiragana",katakana:"🔡 Katakana",kanji:"漢 Kanji",romaji:"Aa Romaji",en:"🇬🇧 English",es:"🇲🇽 Spanish"}).map(([k,label])=>(
                  <button key={k} className={`ct ${cols[k]?"con":"cof"}`} onClick={()=>toggleCol(k)}>{label}</button>
                ))}
              </div>
              <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                {allCats.map(c=>(
                  <button key={c} className="cp" onClick={()=>setCatFilter(c)} style={{background:catFilter===c?"#CC0000":"#f0f0f0",color:catFilter===c?"#fff":"#555",border:"none"}}>
                    {catEmojis[c]||"🌐"} {c.split(" ").slice(-1)[0]}
                  </button>
                ))}
              </div>
            </div>
            <div style={{overflowX:"auto",borderRadius:14,border:"2px solid #f0f0f0",background:"#fff"}}>
              <table className="wt">
                <thead>
                  <tr>
                    <th style={{width:28}}>#</th>
                    <th>Cat</th>
                    {cols.hiragana&&<th style={{color:"#FF8A80"}}>🔤 Hiragana</th>}
                    {cols.katakana&&<th style={{color:"#82B1FF"}}>🔡 Katakana</th>}
                    {cols.kanji&&<th style={{color:"#B9F6CA"}}>漢 Kanji</th>}
                    {cols.romaji&&<th style={{color:"#FFD180"}}>Romaji</th>}
                    {cols.en&&<th style={{color:"#E8F5E9"}}>🇬🇧 EN</th>}
                    {cols.es&&<th style={{color:"#FCE4EC"}}>🇲🇽 ES</th>}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(w=>(
                    <tr key={w.id}>
                      <td style={{color:"#bbb",fontSize:"0.62rem",fontWeight:700}}>{w.id}</td>
                      <td><span style={{fontSize:"0.62rem",fontWeight:700,color:"#666"}}>{catEmojis[w.cat]||"🌐"}</span></td>
                      {cols.hiragana&&<td><span className="hi">{w.hiragana}</span></td>}
                      {cols.katakana&&<td><span className="ka">{w.katakana}</span></td>}
                      {cols.kanji&&<td><span className="kj">{w.kanji}</span></td>}
                      {cols.romaji&&<td><span className="ro">{w.romaji}</span></td>}
                      {cols.en&&<td style={{fontSize:"0.74rem"}}>{w.en}</td>}
                      {cols.es&&<td style={{fontSize:"0.74rem",color:"#555"}}>{w.es}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{textAlign:"center",padding:"9px 0",fontSize:"0.68rem",color:"#aaa"}}>
              💡 Toggle columns off, then go to the <strong>🃏 Quiz tab</strong> to test yourself!
            </div>
          </div>
        )}

        {/* ── QUIZ MODE ── */}
        {tab===2&&<QuizMode/>}

        {/* ── 16 METHODS ── */}
        {tab===3&&(
          <div>
            <div style={{background:"#fff",borderRadius:14,padding:14,marginBottom:14,border:"2px solid #f0f0f0"}}>
              <h2 style={{fontWeight:900,fontSize:"0.95rem",color:"#CC0000",marginBottom:7}}>🎯 16 Scientifically-Proven Study Methods</h2>
              <p style={{fontSize:"0.78rem",color:"#555",lineHeight:1.6}}>Applied to Japanese for a 12-year-old. Use <strong>Active Recall + Spaced Repetition + Mnemonics</strong> every day. The <strong>🃏 Quiz tab</strong> covers Active Recall, Spaced Repetition, Leitner, and Mock Exams all at once.</p>
              <div style={{marginTop:9,display:"flex",gap:5,flexWrap:"wrap"}}>
                {[["Active","#E53935"],["Visual","#1565C0"],["Time","#C62828"],["Deep","#558B2F"],["Social","#6D4C41"]].map(([t,c])=>(
                  <span key={t} className="bg" style={{background:c+"22",color:c,border:`1px solid ${c}44`}}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(265px,1fr))",gap:11}}>
              {methods16.map(m=>(
                <div key={m.id} className="mc" style={{background:m.bg,borderTopColor:m.color}}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:9,marginBottom:7}}>
                    <span style={{fontSize:"1.4rem",lineHeight:1}}>{m.icon}</span>
                    <div>
                      <span style={{fontWeight:900,fontSize:"0.85rem",color:m.color}}>#{m.id} {m.name}</span>
                      <span className="bg" style={{background:m.color+"22",color:m.color,border:`1px solid ${m.color}44`,marginLeft:5}}>{m.type}</span>
                    </div>
                  </div>
                  <div style={{fontSize:"0.74rem",color:"#333",marginBottom:6,lineHeight:1.5}}><strong style={{color:m.color}}>WHAT: </strong>{m.what}</div>
                  <div style={{fontSize:"0.74rem",color:"#333",lineHeight:1.5}}><strong style={{color:m.color}}>HOW: </strong>{m.how}</div>
                </div>
              ))}
            </div>
            <div style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",color:"#fff",borderRadius:16,padding:18,marginTop:16}}>
              <h3 style={{fontWeight:900,marginBottom:10,color:"#FF6B6B",fontSize:"0.9rem"}}>⭐ The Power Combo</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:9}}>
                {[{p:"DAILY",m:"Active Recall + Spaced Repetition + Pomodoro",d:"Non-negotiable foundation"},
                  {p:"WEEKLY",m:"Brain Dump + Mock Exam + Teaching Others",d:"Measure real progress"},
                  {p:"NEW WORDS",m:"Pre-Studying + Mnemonics + Dual Coding",d:"Lock in new vocabulary"},
                  {p:"MASTERY",m:"Feynman + Bloom's Taxonomy + Interrogation",d:"Go deeper than memorizing"},
                ].map(c=>(
                  <div key={c.p} style={{background:"rgba(255,255,255,0.06)",borderRadius:12,padding:11,border:"1px solid rgba(255,255,255,0.1)"}}>
                    <div style={{fontWeight:800,fontSize:"0.66rem",color:"#FF6B6B",letterSpacing:"0.1em",marginBottom:4}}>{c.p}</div>
                    <div style={{fontWeight:700,fontSize:"0.76rem",marginBottom:3}}>{c.m}</div>
                    <div style={{fontSize:"0.68rem",opacity:0.6}}>{c.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{textAlign:"center",padding:"14px",fontSize:"0.65rem",color:"#bbb",borderTop:"1px solid #f0f0f0"}}>
        日本語チャレンジ · 250 Core Words · A1 Level · Quiz Mode + Flashcards · 🎌
      </div>
    </div>
  );
}
// Дрехите, текстовете и отзивите. Всичко тук е измислено за демото.
const S5=['XS','S','M','L','XL'],SHOE=['37','38','39','40','41','42','43','44','45'],ONE=['one'];
const ITEMS={
  led:{bg:'Лед',en:'Ice',d:['Лъскаво пухено яке','Glossy down jacket'],p:289,s:S5,img:'fit-a1',dot:'#9fc0d8'},
  zhivak:{bg:'Живак',en:'Mercury',d:['Метално пухено яке','Metallic down jacket'],p:349,s:S5,img:'fit-b2',dot:'#c3c8ce'},
  nosht:{bg:'Нощ',en:'Night',d:['Матово пухено яке','Matte down jacket'],p:299,s:S5,img:'fit-a2',dot:'#23252a'},
  burya:{bg:'Буря',en:'Storm',d:['Тъмносиньо пухено яке','Navy down jacket'],p:299,s:S5,img:'fit-a4',dot:'#26395f'},
  iney:{bg:'Иней',en:'Frost',d:['Късо кремаво яке','Cropped cream jacket'],p:259,s:S5,img:'fit-a3',dot:'#ece7d8'},
  magla:{bg:'Мъгла',en:'Fog',d:['Дълга пухена парка','Long down parka'],p:379,s:S5,img:'fit-b1',dot:'#5f7b96'},
  skok:{bg:'Скок',en:'Leap',d:['Ски гащеризон','Ski bib'],p:219,s:S5,img:'fit-b3',dot:'#f0ebdf'},
  vyatar:{bg:'Вятър',en:'Wind',d:['Леко яке срещу вятър','Light wind shell'],p:239,s:S5,img:'fit-b4',dot:'#aeb4bb'},
  zenit:{bg:'Очила „Зенит“',en:'Zenith goggles',d:['Огледално стъкло','Mirrored lens'],p:129,s:ONE,img:'gear-1',g:1},
  maska:{bg:'Маска „Воал“',en:'Veil balaclava',d:['Плетена мерино вълна','Knitted merino wool'],p:39,s:ONE,img:'gear-2',g:1},
  boti:{bg:'Боти „Преход“',en:'Traverse boots',d:['Подплатени, за дълбок сняг','Lined, for deep snow'],p:189,s:SHOE,img:'gear-3',g:1},
  rakavici:{bg:'Ръкавици „Заслон“',en:'Shelter mitts',d:['Пух и ластичен маншет','Down with a snug cuff'],p:79,s:['S','M','L'],img:'gear-4',g:1},
  shapka:{bg:'Шапка „Било“',en:'Ridge beanie',d:['Едро рипсено плетиво','Chunky rib knit'],p:35,s:ONE,img:'gear-5',g:1},
  shal:{bg:'Шал „Навей“',en:'Drift gaiter',d:['Поларен, без шевове','Seamless fleece'],p:29,s:ONE,img:'gear-6',g:1},
};
const HERO=[
  {id:'led',img:'blue',a:'#64809f',b:'#3f5673',g:['Пух 850','1,1 кг']},
  {id:'zhivak',img:'silver',a:'#6b7a8b',b:'#424f5f',g:['Пух 850','1,2 кг']},
  {id:'nosht',img:'black',a:'#4a5a6e',b:'#232e3c',g:['Пух 800','1,3 кг']},
  {id:'burya',img:'navy',a:'#456294',b:'#21355a',g:['Пух 800','1,2 кг']},
];
const GRID=['led','nosht','iney','burya','magla','skok','vyatar'],GEAR=['zenit','maska','boti','rakavici','shapka','shal'];
const FREE=150;                                    // безплатна доставка от
const DROP=new Date('2027-02-06T10:00:00+02:00');  // новата серия
const CAMPS=[[1350,'Боровец','Borovets'],[2389,'Хижа Мусала','Musala hut'],[2709,'Заслон Еверест','Everest shelter'],[2925,'Връх Мусала','Musala peak']];
const LOG=[
  {m:1350,x:.055,y:.745,r:5,bg:['Излязох с „Лед“ само по тениска отдолу. На лифта ми беше топло.','Рая'],en:['Wore Ice over just a T-shirt. I was warm on the lift.','Raya']},
  {m:1820,x:.135,y:.66,r:5,bg:['Паднах два пъти в мокър сняг. Отвътре остана сухо.','Мартин'],en:['Fell twice in wet snow. It stayed dry inside.','Martin']},
  {m:2389,x:.215,y:.6,r:4,bg:['Ръкавът ми е малко дълъг, но с ръкавиците се оправя.','Ивайла'],en:['The sleeve is a bit long on me, but fine with gloves.','Ivayla']},
  {m:2540,x:.29,y:.535,r:5,bg:['Сгъва се в собствения си джоб. Нося го и през април.','Калоян'],en:['It packs into its own pocket. I still carry it in April.','Kaloyan']},
  {m:2709,x:.355,y:.42,r:5,bg:['На заслона духаше страшно. Качулката не мръдна.','Диана'],en:['It was howling at the shelter. The hood did not move.','Diana']},
  {m:2925,x:.468,y:.27,r:5,bg:['На върха всички питаха за сребристото. Прибира топлината като спален чувал.','Стоян'],en:['Everyone at the top asked about the silver one. It holds heat like a sleeping bag.','Stoyan']},
];
const TXT={bg:{
  title:'Преспа | Зимни якета',skip:'Към съдържанието',nav:['Якета','Екипировка','Снимки','Дневник'],menu:'Меню',search:'Търсене',fav:'Любими',bag:'Торба',close:'Затвори',other:'EN',
  size:'Размер',add:'Добави',one:'Един размер',pick:'Първо избери размер',added:'е в торбата',rate:'4,9 от 214 души',season:'Пухено яке, зима 2026',warm:'Усещане до −30°',
  newT:'Нова колекция',all:'Към екипировката',feat:'Живак',shop:'Купи',isnew:'Ново',chooseS:'Добави с размер',colour:'цвят',
  techT:'Топлото се мери',tech:[[-30,'°','Усещане за студ, при което „Лед“ още топли'],[850,'','Сила на пуха: колко въздух задържа'],[5,' г.','Безплатни поправки на шевове и ципове'],[48,' ч.','От поръчката до вратата ти']],
  peak:['За студено.','За високо.','За дълго.'],peakA:'Всяко яке минава нощ на открито над 2000 м, преди да влезе в магазина.',peakB:'Връх Мусала, 2925 м. Най‑високото място на Балканите.',
  not:['Не е за','всекиго'],
  flyT:['Когато студът удари,','отвън става шумно.','Отвътре е','тихо.'],flyEnd:['Студът е навън.','Ти си вътре.'],pins:['Твърда качулка','Пух 850','Скрит вътрешен джоб','Рециклиран плат'],
  gearT:'За ръцете, главата и краката',gearP:'Очила, ръкавици, шапки и боти в същия студен цвят като якетата.',drag:'влачи',prev:'Назад',next:'Напред',
  bookT:'Снимано над облаците',bookP:'Девет кадъра от една седмица в снега.',bookB:'Разгледай снимките',of:(a,b)=>`${a} от ${b}`,
  logT:'Дневник до върха',logP:'Докосни знаме, за да прочетеш какво казва човекът, стигнал дотам.',logAvg:'4,9',logN:'214 отзива',stars:n=>`${n} от 5 звезди`,
  dropT:'Серия 05: Връх',dropP:'Излиза на 6 февруари в 10:00.',units:['дни','часа','мин','сек'],dropE:'Имейл за ранен достъп',dropB:'Запиши ме',dropOut:'Серията вече е тук.',
  footT:'Бъди пръв горе',footP:'Едно писмо, когато излезе нова серия. Нищо друго.',mail:'Имейл',sub:'Абонирай ме',okMail:'Готово. Това е демо, адресът не е изпратен никъде.',badMail:'Напиши имейл като ime@primer.bg',
  footA:'Магазин',footB:'Помощ',help:['Доставка и връщане','Таблица с размери','Поправки'],top:'Нагоре',demo:'Демо сайт. Марката, цените, числата и отзивите са измислени. Снимките са направени с изкуствен интелект.',
  empty:'Торбата е празна.',emptyB:'Виж якетата',left:n=>`Още ${n} до безплатна доставка`,free:'Доставката е безплатна',pair:'Върви с',sub2:'Междинна сума',ship:'Доставка',freeS:'безплатно',total:'Общо',toPay:'Към поръчката',remove:'Махни',less:'По-малко',more:'Още',
  find:'Търси яке, шапка, боти…',none:'Няма такова нещо. Опитай с „яке“ или „шапка“.',noFav:'Още нямаш любими. Сърцето е върху всяка снимка.',
  coT:'Поръчка',back:'Назад към магазина',c1:'Контакт',c2:'Доставка',c3:'Плащане',name:'Име и фамилия',phone:'Телефон',city:'Град',addr:'Адрес или офис на куриер',pay:[['Наложен платеж','Плащаш на куриера'],['Карта при доставка','С терминал на вратата']],place:'Поръчай',demoPay:'Демо поръчка: нищо не се изпраща и не се плаща.',req:'Попълни това поле',badPhone:'Телефонът трябва да има поне 8 цифри',
  thanks:'Поръчката е приета',thanksP:'Това е демо, затова куриер няма да дойде. В истинския магазин тук идва номерът на поръчката.',again:'Обратно в магазина',yours:'В торбата',
  helpT:{0:['Доставка и връщане','До 48 часа с куриер. Над 150 € доставката е безплатна, под тази сума е 6 €. Връщаш до 30 дни, ако етикетът е на място.'],1:['Таблица с размери','XS: гърди 84–88 см. S: 88–94 см. M: 94–100 см. L: 100–108 см. XL: 108–116 см. Ако си между два размера, вземи по-големия: отдолу ще има пуловер.'],2:['Поправки','Пет години поправяме безплатно шевове, ципове и малки скъсвания. Изпращаш якето, връщаме го до две седмици.']},
},en:{
  title:'Prespa | Winter jackets',skip:'Skip to content',nav:['Jackets','Gear','Photos','Log'],menu:'Menu',search:'Search',fav:'Saved',bag:'Bag',close:'Close',other:'БГ',
  size:'Size',add:'Add',one:'One size',pick:'Pick a size first',added:'is in your bag',rate:'4.9 from 214 people',season:'Down jacket, winter 2026',warm:'Feels warm to −30°',
  newT:'New collection',all:'See the gear',feat:'Mercury',shop:'Shop',isnew:'New',chooseS:'Add in size',colour:'colour',
  techT:'Warmth, measured',tech:[[-30,'°','Feels-like cold where Ice still keeps you warm'],[850,'','Fill power: how much air the down holds'],[5,' yr','Free repairs on seams and zips'],[48,' h','From your order to your door']],
  peak:['For cold.','For height.','For years.'],peakA:'Every jacket spends a night outside above 2000 m before it reaches the shop.',peakB:'Musala peak, 2925 m. The highest point in the Balkans.',
  not:['Not for','everyone'],
  flyT:['When the cold hits,','it gets loud outside.','Inside it is','quiet.'],flyEnd:['The cold is outside.','You are not.'],pins:['Structured hood','850 fill down','Hidden inner pocket','Recycled shell'],
  gearT:'For hands, head and feet',gearP:'Goggles, mitts, hats and boots in the same cold colours as the jackets.',drag:'drag',prev:'Back',next:'Next',
  bookT:'Shot above the clouds',bookP:'Nine frames from one week in the snow.',bookB:'Browse the photos',of:(a,b)=>`${a} of ${b}`,
  logT:'Log to the summit',logP:'Tap a flag to read what the person who got there has to say.',logAvg:'4.9',logN:'214 reviews',stars:n=>`${n} out of 5 stars`,
  dropT:'Series 05: Summit',dropP:'Out on 6 February at 10:00.',units:['days','hours','min','sec'],dropE:'Email for early access',dropB:'Sign me up',dropOut:'The series is here.',
  footT:'Be first up there',footP:'One email when a new series is out. Nothing else.',mail:'Email',sub:'Subscribe',okMail:'Done. This is a demo, the address was not sent anywhere.',badMail:'Write an email like name@example.com',
  footA:'Shop',footB:'Help',help:['Delivery and returns','Size chart','Repairs'],top:'Back to top',demo:'Demo site. The brand, prices, figures and reviews are invented. The photos were made with AI.',
  empty:'Your bag is empty.',emptyB:'See the jackets',left:n=>`${n} away from free delivery`,free:'Delivery is free',pair:'Goes with',sub2:'Subtotal',ship:'Delivery',freeS:'free',total:'Total',toPay:'Go to checkout',remove:'Remove',less:'Less',more:'More',
  find:'Search jackets, hats, boots…',none:'Nothing like that here. Try “jacket” or “beanie”.',noFav:'Nothing saved yet. The heart is on every photo.',
  coT:'Checkout',back:'Back to the shop',c1:'Contact',c2:'Delivery',c3:'Payment',name:'Full name',phone:'Phone',city:'City',addr:'Address or courier office',pay:[['Cash on delivery','You pay the courier'],['Card on delivery','Card reader at the door']],place:'Place order',demoPay:'Demo order: nothing is sent and nothing is charged.',req:'Fill in this field',badPhone:'The phone needs at least 8 digits',
  thanks:'Order received',thanksP:'This is a demo, so no courier will come. In a real shop your order number would be here.',again:'Back to the shop',yours:'In your bag',
  helpT:{0:['Delivery and returns','Up to 48 hours by courier. Delivery is free over 150 € and costs 6 € below that. Return within 30 days with the tag on.'],1:['Size chart','XS: chest 84–88 cm. S: 88–94 cm. M: 94–100 cm. L: 100–108 cm. XL: 108–116 cm. Between two sizes, take the larger one: there will be a sweater underneath.'],2:['Repairs','For five years we repair seams, zips and small tears free of charge. Send the jacket, we return it within two weeks.']},
}};

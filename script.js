
const products = [
{ id:1, name:'Диван «Designer Deluxe»', category:'sofas', categoryLabel:'Диваны', price:180000, oldPrice:200000, image:'диван/диван1.png', description:'Современный прямой диван со строгим геометрическим принтом из треугольников в серо-коричневой гамме. Лаконичная форма делает его подходящим для стиля минимализм или лофт.', material:'fabric', style:'contemporary', rating:4.8, reviews:124, badge:'sale', specs:{'Материал':'Мебельная ткань','Каркас':'Массив бука','Размер':'240×95×85 см','Вес':'85 кг'} },
{ id:8, name:'Диван «Designer Exlusive»', category:'sofas', categoryLabel:'Диваны', price:215000, oldPrice:null, image:'диван/диван2.png', description:'Яркий двухместный диван с модным графическим рисунком. Выглядит свежо и станет цветовым акцентом в комнате.', material:'fabric', style:'contemporary', rating:4.9, reviews:156, badge:'hit', specs:{'Материал':'Натуральная кожа','Механизм':'Раскладной','Размер':'280×100×90 см','Вес':'120 кг'} },
{ id:2, name:'Кресло «Designer»', category:'chairs', categoryLabel:'Кресла', price:75000, oldPrice:null, image:'кресло/кресло1.png', description:'Уютное кресло с легкой «потертой» текстурой обивки и изящными перекрещивающимися ножками. Сочетает винтажный шарм с современным комфортом и станет мягким акцентом для гостиной в стиле скандинавского минимализма.', material:'fabric', style:'minimalism', rating:4.9, reviews:89, badge:'new', specs:{'Материал':'Велюр','Каркас':'Металл','Размер':'85×78×82 см','Вес':'18 кг'} },
{ id:11, name:'Диван «Designer Art»', category:'sofas', categoryLabel:'Диваны', price:275000, oldPrice:310000, image:'диван/диван4.png', description:'Эклектичный диван в стиле «пэчворк» (лоскутное шитье). Обивка состоит из ярких разноцветных блоков. Спинка декорирована каретной стяжкой.', material:'fabric', style:'boho', rating:4.9, reviews:67, badge:'sale', specs:{'Материал':'Велюр','Каркас':'Фанера + массив','Размер':'320×170×85 см','Вес':'130 кг'} },
{ id:7, name:'Кровать «Designer Comfort»', category:'beds', categoryLabel:'Кровати', price:120000, oldPrice:180000, image:'кровать/кровать1.png', description:'Строгая черная модель со сплошным мягким коробом и лаконичным прямоугольным изголовьем. Идеально вписывается в минималистичные и современные интерьеры, создавая четкий графичный акцент.', material:'fabric', style:'minimalism', rating:4.7, reviews:78, badge:'sale', specs:{'Материал':'Мебельная ткань','Размер':'210×175×110 см','Матрас':'King size','Вес':'55 кг'} },
{ id:12, name:'Диван «Designer Pro»', category:'sofas', categoryLabel:'Диваны', price:76000, oldPrice:null, image:'диван/диван5.png', description:'Светлый диван с широкими округлыми подлокотниками в бежевом цвете. Центральная часть украшена крупным этническим узором. Относится к стилю бохо.', material:'fabric', style:'boho', rating:4.3, reviews:201, badge:'hit', specs:{'Материал':'Гладкая ткань','Механизм':'Раскладной','Размер':'195×95×80 см','Вес':'52 кг'} },
{ id:14, name:'Диван «Designer»', category:'sofas', categoryLabel:'Диваны', price:96000, oldPrice:105000, image:'диван/диван7.png', description:'Диван с очень пестрым принтом, сочетающим тропические мотивы и яркие цветовые пятна. Имеет наклонные деревянные ножки и выглядит очень жизнерадостно.', material:'fabric', style:'boho', rating:4.4, reviews:112, badge:'sale', specs:{'Материал':'Ткань','Каркас':'Сосна','Размер':'190×90×82 см','Вес':'38 кг'} },
{ id:106, name:'Шкаф «Designer Min»', category:'wardrobes', categoryLabel:'Шкафы', price:115000, oldPrice:null, image:'шкаф/шкаф4.png', description:'Стильный шкаф с геометричным фасадом, ритмичное чередование светлых и тёмных панелей. Лаконичные формы, гладкое матовое покрытие и скрытая фурнитура. ', material:'wood', style:'modern', rating:4.7, reviews:9, badge:null, specs:{'Материал':'Берёза + ЛДСП','Размер':'180×55×210 см','Вес':'65 кг'} },
{ id:4, name:'Торшер «Designer Ball»', category:'lighting', categoryLabel:'Освещение', price:42000, oldPrice:55000, image:'торшер/торшер1.png', description:'Современный торшер с дугообразной стойкой и шарообразным абажуром в виде металлической решётки. Даёт рассеянный свет и создаёт интересные тени.', material:'wood', style:'modern', rating:4.6, reviews:45, badge:'sale', specs:{'Материал':'Металл, дерево','Высота':'160 см','Абажур':'Сферический'} },
{ id:18, name:'Кровать «Designer»', category:'beds', categoryLabel:'Кровати', price:165000, oldPrice:195000, image:'кровать/кровать3.png', description:'Светлая деревянная кровать с характерным изголовьем в форме перекрестия. Добавляет в спальню нотки деревенского уюта и отлично подходит для интерьеров в стиле современный кантри или прованс.', material:'wood', style:'contemporary', rating:4.7, reviews:78, badge:'sale', specs:{'Материал':'Дерево','Размер':'210×175×110 см','Матрас':'King size','Вес':'55 кг'} },
{ id:101, name:'Стул «Designer Classic»', category:'dining-chairs', categoryLabel:'Стулья', price:32000, oldPrice:38000, image:'стул/стул2.png', description:'Стул из натурального массива дерева с сохранением природного рисунка текстуры. Эта модель воплощает в себе традиционный американский стиль кантри и скандинавскую простоту. Благодаря нейтральному светлому оттенку, он легко комбинируется с любой обеденной группой, создавая теплую и домашнюю атмосферу.', material:'wood', style:'classic', rating:4.9, reviews:22, badge:'sale', specs:{'Материал':'Массив бука','Размер':'50×55×85 см','Вес':'6 кг'} },
{ id:9, name:'Кресло «Designer Relax»', category:'chairs', categoryLabel:'Кресла', price:52000, oldPrice:null, image:'кресло/кресло2.png', description:'Стильное кресло с высокой спинкой и комбинированной обивкой: насыщенный бирюзовый велюр снаружи и светлая ткань с пуговичной стяжкой внутри. Лаконичные деревянные ножки и ретро-силуэт делают его ярким, но сбалансированным элементом современного интерьера.', material:'fabric', style:'modern', rating:4.5, reviews:41, badge:'new', specs:{'Материал':'Ткань','Размер':'95×80×105 см','Нагрузка':'120 кг','Вес':'22 кг'} },
{ id:22, name:'Кресло «Designer Comport»', category:'chairs', categoryLabel:'Кресла', price:118000, oldPrice:135000, image:'кресло/кресло4.png', description:'Яркое акцентное кресло горчично-желтого цвета с высокой спинкой и элегантными темными ножками. Обивка из мягкого велюра и динамичный силуэт делают его смелым, но стильным дополнением для скандинавских или современных лаконичных пространств.', material:'fabric', style:'modern', rating:4.9, reviews:108, badge:'sale', specs:{'Материал':'Ткань','Размер':'75×80×85 см','Вес':'16 кг'} },
{ id:3, name:'Стол «Designer Comfort»', category:'tables', categoryLabel:'Столы', price:65000, oldPrice:null, image:'стол/стол1.png', description:'Лаконичный письменный стол с одной тумбой на три ящика и открытой опорой. Изготовлен из ЛДСП с текстурой светлого дерева и контрастными чёрными фасадами. Благодаря компактной конструкции и строгому дизайну отлично подходит для организации рабочего места в спальне или гостиной.', material:'wood', style:'minimalism', rating:4.7, reviews:67, badge:'hit', specs:{'Материал':'Дуб','Столешница':'ЛДСП','Размер':'120×60×45 см','Вес':'35 кг'} },
{ id:23, name:'Кресло «Designer Minimal»', category:'chairs', categoryLabel:'Кресла', price:67000, oldPrice:null, image:'кресло/кресло5.png', description:'Классическое кресло в английском стиле с резными изогнутыми ножками, декоративной окантовкой с гвоздиками и глубокой каретной стяжкой. Темно-синий велюр придает ему аристократичный вид, что делает его безупречным выбором для кабинета или традиционной гостиной.', material:'modern', style:'classic', rating:4.6, reviews:53, badge:null, specs:{'Материал':'Велюр','Размер':'65×70×78 см','Вес':'12 кг'} },
{ id:100, name:'Стул «Designer Green Classic»', category:'dining-chairs', categoryLabel:'Стулья', price:25000, oldPrice:null, image:'стул/стул1.png', description:'Классическое деревянное кресло, окрашенное в благородный зеленый оттенок. Модель отличается высокой спинкой с характерными вертикальными перекладинами и удобными подлокотниками.', material:'wood', style:'classic', rating:4.7, reviews:15, badge:'new', specs:{'Материал':'Массив бука','Размер':'45×45×80 см','Вес':'5 кг'} },
{ id:24, name:'Кресло «Designer Premium»', category:'chairs', categoryLabel:'Кресла', price:145000, oldPrice:null, image:'кресло/кресло6.png', description:'Солидное кресло из черной кожи с характерной ромбовидной стяжкой. Компактное, практичное и визуально весомое, оно станет отличным решением для лофт-пространств, рабочих зон или современных интерьеров с индустриальными нотками.', material:'leather', style:'classic', rating:5.0, reviews:87, badge:'hit', specs:{'Материал':'Кожа','Размер':'75×75×78 см','Вес':'28 кг'} },
{ id:37, name:'Торшер «Designer»', category:'lighting', categoryLabel:'Освещение', price:89000, oldPrice:null, image:'торшер/торшер2.png', description:'Торшер-тренога с текстильным абажуром-барабаном. Даёт мягкий равномерный свет, создавая уютную атмосферу.', material:'wood', style:'classic', rating:4.9, reviews:67, badge:null, specs:{'Материал':'Дерево, ткань','Высота':'160 см','Абажур':'Цилиндрический'} },
{ id:39, name:'Светильник «Designer Plus»', category:'lighting', categoryLabel:'Освещение', price:36000, oldPrice:null, image:'торшер/торшер4.png', description:'Классическая лампа с фигурной ножкой под латунь и тканевым абажуром-колоколом с окантовкой.', material:'wood', style:'modern', rating:4.6, reviews:74, badge:'new', specs:{'Материал':'Металл, керамика, дерево','Высота':'80 см', 'Абажур': 'Конический'} },
{ id:10, name:'Диван «Designer Premium»', category:'sofas', categoryLabel:'Диваны', price:135000, oldPrice:null, image:'диван/диван3.png', description:'Роскошный диван в классическом стиле. Отличается светлой тканью с витиеватым узором, резным деревянным каркасом с элементами позолоты и изогнутыми ножками.', material:'fabric', style:'classic', rating:4.6, reviews:93, badge:null, specs:{'Материал':'Ткань','Ножки':'Берёза','Размер':'200×88×78 см','Вес':'45 кг'} },
{ id:6, name:'Стол «Designer Table»', category:'tables', categoryLabel:'Столы', price:145000, oldPrice:null, image:'стол/стол2.png', description:'Просторный офисный стол с двумя боковыми тумбами, оснащёнными выдвижными ящиками и закрытыми секциями. Выполнен из ламинированного ЛДСП в комбинированном исполнении. Широкая столешница и вместительная система хранения делают его идеальным выбором для полноценного домашнего кабинета или офиса.', material:'wood', style:'contemporary', rating:4.8, reviews:56, badge:'hit', specs:{'Материал':'Берёза','Размер':'200×100×76 см','Столешница':'ЛДСП','Вес':'72 кг'} },
{ id:38, name:'Торшер «Designer Luxe»', category:'lighting', categoryLabel:'Освещение', price:27000, oldPrice:35000, image:'торшер/торшер3.png', description:'Лаконичный торшер с тонкой ножкой и конусным абажуром. Даёт направленный свет вниз, идеален для чтения.', material:'wood', style:'minimalism', rating:4.5, reviews:91, badge:'sale', specs:{'Материал':'Металл, дерево','Высота':'155 см','Абажур':'Конический'} },
{ id:32, name:'Стеллаж «Designer Cube»', category:'shelving', categoryLabel:'Стеллажи', price:82000, oldPrice:null, image:'стеллаж/стеллаж2.png', description:'Скульптурный стеллаж с плавными линиями. Элегантная модель, которая выглядит скорее как арт-объект, чем просто система хранения. Изогнутый фасад и волнообразные полки добавляют мягкости строгому черному цвету. Глянцевая поверхность играет на свету, превращая этот стеллаж в роскошную доминанту интерьера в стиле арт-деко или современный шик.', material:'wood', style:'contemporary', rating:4.5, reviews:87, badge:null, specs:{'Материал':'Массив дерева','Полки':'6 шт','Размер':'120×120×30 см','Вес':'32 кг'} },
{ id:13, name:'Диван «Designer Art 2.0»', category:'sofas', categoryLabel:'Диваны', price:300000, oldPrice:null, image:'диван/диван6.png', description:'Диван с художественным принтом, напоминающим акварельную живопись или абстракцию. Сочетание синих, зеленых и оранжевых пятен придает ему артистичный вид.', material:'fabric', style:'modern', rating:5.0, reviews:38, badge:'new', specs:{'Материал':'Ткань','Модули':'4 секции','Размер':'350×250×80 см','Вес':'180 кг'} },
{ id:5, name:'Стеллаж «Designer Minimum»', category:'shelving', categoryLabel:'Стеллажи', price:90000, oldPrice:null, image:'стеллаж/стеллаж1.png', description:'Минималистичный стеллаж с геометрическим акцентом. Этот предмет мебели выделяется асимметричным силуэтом и скошенным верхним краем, что придает интерьеру динамику. Лаконичный черный дизайн и вместительные полки делают его отличным решением для зонирования пространства или оформления угла комнаты в современном стиле.', material:'wood', style:'modern', rating:4.9, reviews:32, badge:'new', specs:{'Материал':'Массив ореха','Размер':'180×120×35 см','Полки':'4 шт','Вес':'48 кг'} },
{ id:17, name:'Кровать «Designer Family»', category:'beds', categoryLabel:'Кровати', price:160000, oldPrice:195000, image:'кровать/кровать2.png', description:'Лаконичная серая кровать на низких ножках с умеренно мягким изголовьем. Универсальный вариант для скандинавского стиля и небольших спален, ценящих простоту и функциональность.', material:'fabric', style:'contemporary', rating:4.7, reviews:78, badge:'sale', specs:{'Материал':'Ткань','Размер':'210×175×110 см','Матрас':'King size','Вес':'55 кг'} },
{ id:19, name:'Кровать «Designer Max»', category:'beds', categoryLabel:'Кровати', price:160000, oldPrice:195000, image:'кровать/кровать4.png', description:'Выразительная модель с высоким темно-синим велюровым изголовьем и декоративной каретной стяжкой. Станет роскошным центральным элементом для гламурных, арт-деко или неоклассических спален.', material:'fabric', style:'classic', rating:4.7, reviews:78, badge:'sale', specs:{'Материал':'Ткань','Размер':'210×175×110 см','Матрас':'King size','Вес':'55 кг'} },
{ id:102, name:'Шкаф «Designer Scandi»', category:'wardrobes', categoryLabel:'Шкафы', price:140000, oldPrice:null, image:'шкаф/шкаф1.png', description:'Просторная модель в тёмных древесных тонах с комбинированной структурой: распашные секции слева и открытая зона с полками и ящиками справа. Строгая геометрия и матовое покрытие создают солидный вид.', material:'wood', style:'modern', rating:4.8, reviews:10, badge:'hit', specs:{'Материал':'ЛДСП + массив','Размер':'200×60×220 см','Вес':'80 кг'} },
{ id:15, name:'Кровать «Designer Beach»', category:'beds', categoryLabel:'Кровати', price:97000, oldPrice:null, image:'кровать/кровать5.png', description:'Воздушная кровать со светлой обивкой и плетеными деревянными боковинами. Создает расслабленную атмосферу и органично дополняет интерьеры в стиле бохо, эко или прибрежном.', material:'wood', style:'boho', rating:4.7, reviews:84, badge:null, specs:{'Материал':'Массив дуба','Каркас':'Дерево','Размер':'180×90×76 см','Вес':'58 кг'} },
{ id:21, name:'Кресло «Designer Green»', category:'chairs', categoryLabel:'Кресла', price:90000, oldPrice:null, image:'кресло/кресло3.png', description:'Компактное кресло-ракушка из изумрудного велюра с вертикальной канальной прострочкой и тонкими золотистыми ножками. Округлая форма и благородная фактура создают атмосферу легкого гламура, идеально подходя для зон чтения или уютных библиотек.', material:'fabric', style:'contemporary', rating:4.8, reviews:62, badge:null, specs:{'Материал':'Велюр','Каркас':'Бук','Размер':'80×85×105 см','Вес':'24 кг'} },
{ id:103, name:'Шкаф «Designer Classic»', category:'wardrobes', categoryLabel:'Шкафы', price:180000, oldPrice:null, image:'шкаф/шкаф2.png', description:'Компактный шкаф-купе с раздвижными дверями. Фасад сочетает светлую древесную створку и зеркальную панель в тёмной рамке. Зеркало визуально расширяет комнату, а механизм экономит пространство. ', material:'wood', style:'classic', rating:5.0, reviews:8, badge:'new', specs:{'Материал':'Массив ореха','Размер':'220×65×240 см','Вес':'110 кг'} },
{ id:16, name:'Диван «Designer Comfort»', category:'sofas', categoryLabel:'Диваны', price:200000, oldPrice:225000, image:'диван/диван8.png', description:'Практичный угловой диван темно-серого цвета. Обивка имеет сдержанный геометрический узор. Компактная и функциональная модель для гостиной.', material:'fabric', style:'modern', rating:4.8, reviews:124, badge:'sale', specs:{'Материал':'Мебельная ткань','Каркас':'Массив бука','Размер':'240×95×85 см','Вес':'85 кг'} },
{ id:105, name:'Шкаф «Designer Premium»', category:'wardrobes', categoryLabel:'Шкафы', price:90000, oldPrice:null, image:'шкаф/шкаф3.png', description:'Вместительный шкаф-купе с выраженной текстурой тёмного дерева. Раздвижные двери дополнены широкими вставками из матового стекла, а справа предусмотрена открытая стеллажная секция. ', material:'wood', style:'contemporary', rating:4.5, reviews:12, badge:'new', specs:{'Материал':'ЛДСП, стекло','Размер':'150×45×190 см','Вес':'40 кг'} },
{ id:104, name:'Стул «Designer Luxe»', category:'dining-chairs', categoryLabel:'Стулья', price:28000, oldPrice:null, image:'стул/стул3.png', description:'Элегантный стул черного цвета с изящной дугообразной спинкой и мягким текстильным сиденьем. Эта модель представляет собой современную интерпретацию классической формы, став более легкой и графичной. Прекрасно впишется в стиль лофт, модерн или минимализм, выступая стильным акцентом в комнате.', material:'wood', style:'contemporary', rating:4.6, reviews:18, badge:null, specs:{'Материал':'Массив дуба','Размер':'48×52×82 см','Вес':'5.5 кг'} }
]; 

reviewsData = [
{ id:1, author:'Анна К.', rating:5, date:'15 апреля 2026', text:'Заказывала диван Milano — качество просто невероятное! Кожа мягкая, приятная на ощупь. Доставка была на следующий день, ребята очень аккуратно всё занесли. Сборка заняла буквально 30 минут. Очень довольна покупкой!', product:1, color:'#8B6F47' },
{ id:2, author:'Дмитрий П.', rating:5, date:'12 апреля 2026', text:'Покупал кресло Emerald для рабочего кабинета. Бархат выглядит роскошно, сидеть очень удобно даже после нескольких часов работы. Рекомендую всем!', product:2, color:'#5C3D2E' },
{ id:3, author:'Елена М.', rating:4, date:'8 апреля 2026', text:'Журнальный стол Marble — красивая вещь. Мраморная столешница выглядит потрясающе. Единственное — немного тяжеловат, но это ожидаемо для натурального мрамора.', product:3, color:'#6B5637' },
{ id:4, author:'Сергей В.', rating:5, date:'5 апреля 2026', text:'Торшер Aurora создаёт невероятно тёплую атмосферу в гостиной. Латунное основание — это просто шедевр. Жена в восторге!', product:4, color:'#8B6F47' },
{ id:5, author:'Ольга Н.', rating:5, date:'2 апреля 2026', text:'Стеллаж Zigzag стал главным украшением нашей гостиной. Геометрический дизайн привлекает внимание всех гостей. Качество дерева отменное.', product:5, color:'#5C3D2E' },
{ id:6, author:'Алексей Т.', rating:4, date:'28 марта 2026', text:'Обеденный стол Granite — прекрасное качество. Мраморная столешница выглядит шикарно. Собирали всей семьёй, но результат того стоил.', product:6, color:'#6B5637' },
{ id:7, author:'Мария Л.', rating:5, date:'25 марта 2026', text:'Кровать Serene — это мечта! Мягкое изголовье, на котором так приятно лежать и читать. Сплю как младенец уже второй месяц.', product:7, color:'#8B6F47' },
{ id:8, author:'Игорь С.', rating:5, date:'20 марта 2026', text:'Диван Comfort Pro — лучшее вложение в домашний комфорт. Кожа высшего качества, механизм раскладывания работает безупречно. Дети обожают на нём прыгать.', product:8, color:'#5C3D2E' },
{ id:9, author:'Наталья Р.', rating:4, date:'15 марта 2026', text:'Кресло-качалка Relax — идеальное место для чтения. Дерево приятное, ткань мягкая. Качается плавно и тихо.', product:9, color:'#6B5637' },
{ id:10, author:'Андрей К.', rating:5, date:'10 марта 2026', text:'Кровать Zen — минимализм в лучшем проявлении. Простая, но элегантная. Массив ясеня чувствуется в каждой детали.', product:27, color:'#8B6F47' },
{ id:11, author:'Екатерина Д.', rating:3, date:'5 марта 2026', text:'Диван Nordic неплохой, но ткань немного светлее, чем на фото. В целом доволен, но ожидал чуть лучшего качества.', product:10, color:'#6B5637' },
{ id:12, author:'Павел М.', rating:5, date:'1 марта 2026', text:'Стеллаж Display — потрясающая вещь для моей коллекции книг. Подсветка работает отлично, алюминиевый каркас очень прочный.', product:36, color:'#5C3D2E' }
];
let cart = [];
let currentFilter = 'all';
let activeFilters = { material: [], style: [] };
let wishlist = [];
let orders = [];
let checkoutStep = 1;
let currentReviewFilter = 'all';
let currentUser = null;
let _pendingCheckout = false;
let _needsCartRefresh = false;
function getUsers() {
try { return JSON.parse(localStorage.getItem('designer_users') || '{}'); } catch { return {}; }
}
function saveUsers(users) { localStorage.setItem('designer_users', JSON.stringify(users)); }
function getCurrentUserEmail() { return localStorage.getItem('designer_currentUser') || ''; }
function setCurrentUserEmail(email) {
if (email) localStorage.setItem('designer_currentUser', email);
else localStorage.removeItem('designer_currentUser');
}
function loadUserData() {
const email = getCurrentUserEmail();
if (!email) return;
const users = getUsers();
const user = users[email];
if (!user) return;
currentUser = { email, name: user.name, surname: user.surname };
cart = user.cart || [];
orders = user.orders || [];
wishlist = user.wishlist || [];
}
function saveUserData() {
if (!currentUser) return;
const users = getUsers();
if (!users[currentUser.email]) users[currentUser.email] = {};
users[currentUser.email].cart = cart;
users[currentUser.email].orders = orders;
users[currentUser.email].wishlist = wishlist;
users[currentUser.email].name = currentUser.name;
users[currentUser.email].surname = currentUser.surname;
saveUsers(users);
}
function requireAuth() {
if (!currentUser) {
_pendingCheckout = true;
_needsCartRefresh = (window.location.hash.replace('#', '') === 'cart');
switchAuthTab('login');
toggleAuth();
return false;
}
return true;
}
function handleRegister(e) {
e.preventDefault();
const name = document.getElementById('regName').value.trim();
const surname = document.getElementById('regSurname').value.trim();
const email = document.getElementById('regEmail').value.trim().toLowerCase();
const password = document.getElementById('regPassword').value;
const passwordConfirm = document.getElementById('regPasswordConfirm').value;
const errorEl = document.getElementById('authError');
if (password.length < 6) { errorEl.textContent = 'Пароль должен содержать минимум 6 символов'; errorEl.classList.add('visible'); return; }
if (password !== passwordConfirm) { errorEl.textContent = 'Пароли не совпадают'; errorEl.classList.add('visible'); return; }
const users = getUsers();
if (users[email]) { errorEl.textContent = 'Пользователь с таким email уже существует'; errorEl.classList.add('visible'); return; }
users[email] = { password, name, surname, cart: [...cart], orders: [...orders], wishlist: [...wishlist] };
saveUsers(users);
setCurrentUserEmail(email);
currentUser = { email, name, surname };
saveUserData();
if (_needsCartRefresh) {
renderCartPage();
_needsCartRefresh = false;
}
toggleAuth();
updateAuthUI();
updateCartUI();
if (_pendingCheckout) {
_pendingCheckout = false;
navigateTo('checkout');
}
}
function handleLogin(e) {
e.preventDefault();
const email = document.getElementById('loginEmail').value.trim().toLowerCase();
const password = document.getElementById('loginPassword').value;
const errorEl = document.getElementById('authError');
const users = getUsers();
const user = users[email];
if (!user || user.password !== password) { errorEl.textContent = 'Неверный email или пароль'; errorEl.classList.add('visible'); return; }
setCurrentUserEmail(email);
currentUser = { email, name: user.name, surname: user.surname };
cart = user.cart || [];
orders = user.orders || [];
wishlist = user.wishlist || [];
saveUserData();
if (_needsCartRefresh) {
renderCartPage();
_needsCartRefresh = false;
}
toggleAuth();
updateAuthUI();
updateCartUI();
if (_pendingCheckout) {
_pendingCheckout = false;
navigateTo('checkout');
}
}
function handleLogout() {
saveUserData();
currentUser = null;
setCurrentUserEmail('');
cart = []; orders = []; wishlist = [];
saveCart();
updateAuthUI();
updateCartUI();
closeUserDropdown();
navigateTo('home');
}
function toggleAuth() {
const overlay = document.getElementById('authOverlay');
overlay.classList.toggle('active');
document.getElementById('authError').classList.remove('visible');
if (!overlay.classList.contains('active')) {
document.getElementById('loginForm').reset();
document.getElementById('registerForm').reset();
_pendingCheckout = false;
_needsCartRefresh = false;
}
}
function closeAuthOutside(e) {
if (e.target === document.getElementById('authOverlay')) {
_pendingCheckout = false;
_needsCartRefresh = false;
toggleAuth();
}
}
function switchAuthTab(tab) {
document.getElementById('loginTab').classList.toggle('active', tab === 'login');
document.getElementById('registerTab').classList.toggle('active', tab === 'register');
document.getElementById('loginForm').classList.toggle('active', tab === 'login');
document.getElementById('registerForm').classList.toggle('active', tab === 'register');
document.getElementById('authTitle').textContent = tab === 'login' ? 'Вход' : 'Регистрация';
document.getElementById('authError').classList.remove('visible');
}
function updateAuthUI() {
const authArea = document.getElementById('authArea');
const mobileAuthArea = document.getElementById('mobileAuthArea');
if (currentUser) {
const initials = (currentUser.name[0] || '') + (currentUser.surname[0] || '');
authArea.innerHTML = `
<div style="position:relative;">
<button class="user-profile-btn" onclick="toggleUserDropdown()" id="userProfileBtn">
<div class="user-avatar">${initials.toUpperCase()}</div>
<span class="user-name-display">${currentUser.name}</span>
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" width="14" height="14" style="stroke:#F5F0E8;"><polyline points="6 9 12 15 18 9"/></svg>
</button>
<div class="user-dropdown" id="userDropdown">
<div class="user-dropdown-info">
<div class="name">${currentUser.name} ${currentUser.surname}</div>
<div class="email">${currentUser.email}</div>
</div>
<button class="user-dropdown-item" onclick="navigateTo('orders'); closeUserDropdown();">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
Мои заказы
</button>
<button class="user-dropdown-item" onclick="navigateTo('favorites'); closeUserDropdown();">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
Избранное
</button>
<div class="user-dropdown-divider"></div>
<button class="user-dropdown-item danger" onclick="handleLogout()">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
Выйти
</button>
</div>
</div>
`;
mobileAuthArea.innerHTML = `
<div style="display:flex;align-items:center;gap:12px;padding:16px 0;border-top:1px solid var(--border);">
<div class="user-avatar">${initials.toUpperCase()}</div>
<div>
<div style="font-weight:600;">${currentUser.name} ${currentUser.surname}</div>
<div style="font-size:12px;color:var(--text-secondary);">${currentUser.email}</div>
</div>
</div>
<button class="btn btn-ghost" style="width:100%;justify-content:center;margin-top:12px;" onclick="handleLogout(); toggleMobileNav();">Выйти</button>
`;
} else {
authArea.innerHTML = `<button class="login-btn" onclick="switchAuthTab('login'); toggleAuth();"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3"/></svg> Войти</button>`;
mobileAuthArea.innerHTML = `<button class="btn btn-primary" style="width:100%;justify-content:center;" onclick="switchAuthTab('login'); toggleAuth(); toggleMobileNav();">Войти в аккаунт</button>`;
}
}
function toggleUserDropdown() {
const dropdown = document.getElementById('userDropdown');
dropdown.classList.toggle('open');
}
function closeUserDropdown() {
const dropdown = document.getElementById('userDropdown');
if (dropdown) dropdown.classList.remove('open');
}
document.addEventListener('click', (e) => {
const btn = document.getElementById('userProfileBtn');
const dropdown = document.getElementById('userDropdown');
if (btn && dropdown && !btn.contains(e.target) && !dropdown.contains(e.target)) {
dropdown.classList.remove('open');
}
});
function navigateTo(page) {
if (page === 'checkout' && !requireAuth()) return;
window.location.hash = page === 'home' ? '' : page;
}
function handleRoute() {
const hash = window.location.hash.replace('#', '') || 'home';
if (hash === 'checkout' && !currentUser) {
requireAuth();
return;
}
document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
const pageEl = document.getElementById(`page-${hash}`);
if (pageEl) pageEl.classList.add('active');
else document.getElementById('page-home').classList.add('active');
document.querySelectorAll('.nav a').forEach(a => {
a.classList.remove('active');
const linkHash = a.getAttribute('href').replace('#', '');
if (linkHash === hash) a.classList.add('active');
});
if (hash === 'favorites') renderFavoritesPage();
if (hash === 'cart') renderCartPage();
if (hash === 'checkout') { checkoutStep = 1; renderCheckoutPage(); }
if (hash === 'orders') renderOrdersPage();
if (hash === 'reviews') renderReviewsPage();
if (hash === 'contacts') initContactPhoneMask();
updateCartUI();
window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', () => {
loadUserData();
handleRoute();
updateAuthUI();
renderProducts();
initHeaderScroll();
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const dateInput = document.getElementById('checkDate');
if (dateInput) {
dateInput.min = tomorrow.toISOString().split('T')[0];
dateInput.value = tomorrow.toISOString().split('T')[0];
}
});
function initHeaderScroll() {
window.addEventListener('scroll', () => {
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');
header.classList.toggle('scrolled', window.scrollY > 50);
backToTop.classList.toggle('visible', window.scrollY > 400);
});
}
function scrollToSection(id) {
const section = document.getElementById(id);
if (section) {
document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
document.getElementById('page-home').classList.add('active');
document.querySelectorAll('.nav a').forEach(a => {
a.classList.remove('active');
if (a.getAttribute('href') === '#' + id) a.classList.add('active');
});
setTimeout(() => section.scrollIntoView({ behavior: 'smooth' }), 100);
}
}
function toggleSearch() {
const overlay = document.getElementById('searchOverlay');
overlay.classList.toggle('active');
if (overlay.classList.contains('active')) {
setTimeout(() => document.getElementById('searchInput').focus(), 300);
} else {
document.getElementById('searchInput').value = '';
document.getElementById('searchResults').classList.remove('has-results');
document.getElementById('searchResults').innerHTML = '';
}
}
function closeSearchOutside(e) {
if (e.target === document.getElementById('searchOverlay')) toggleSearch();
}
function handleSearch(query) {
const results = document.getElementById('searchResults');
if (query.length < 2) { results.classList.remove('has-results'); results.innerHTML = ''; return; }
const filtered = products.filter(p =>
p.name.toLowerCase().includes(query.toLowerCase()) ||
p.categoryLabel.toLowerCase().includes(query.toLowerCase()) ||
p.description.toLowerCase().includes(query.toLowerCase())
);
if (filtered.length === 0) {
results.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-secondary);">Ничего не найдено</div>';
} else {
results.innerHTML = filtered.slice(0, 8).map(p => `
<div class="search-result-item" onclick="openProductModal(${p.id}); toggleSearch();">
<img src="${p.image}" alt="${p.name}">
<div class="search-result-info"><h4>${p.name}</h4><p>${formatPrice(p.price)} ₽</p></div>
</div>
`).join('');
}
results.classList.add('has-results');
}
function filterByCategory(cat) {
currentFilter = cat;
document.querySelectorAll('.filter-tab').forEach(tab => {
const label = getCategoryLabel(cat).toLowerCase();
const tabText = tab.textContent.trim().toLowerCase();
tab.classList.toggle('active', cat === 'all' ? tabText === 'все' : tabText === label);
});
renderProducts();
const catalog = document.getElementById('catalog');
if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function getCategoryLabel(cat) {
return { all:'Все', sofas:'Диваны', tables:'Столы', chairs:'Кресла', beds:'Кровати', shelving:'Стеллажи', lighting:'Свет', 'dining-chairs':'Стулья', wardrobes:'Шкафы' }[cat] || cat;
}
function toggleFilter(el, type, value) {
el.classList.toggle('checked');
const idx = activeFilters[type].indexOf(value);
if (idx > -1) activeFilters[type].splice(idx, 1);
else activeFilters[type].push(value);
}
function applyFilters() { renderProducts(); }
function resetFilters() {
    activeFilters = { material: [], style: [] };
    document.querySelectorAll('.filter-option').forEach(opt => opt.classList.remove('checked'));
    document.getElementById('priceMin').value = ''; 
    document.getElementById('priceMax').value = '';
    
    renderProducts();
}
function sortProducts(sortBy) { renderProducts(sortBy); }
function getFilteredProducts(sortBy = 'default') {
let filtered = [...products];
if (currentFilter !== 'all') filtered = filtered.filter(p => p.category === currentFilter);
if (activeFilters.material.length > 0) filtered = filtered.filter(p => activeFilters.material.includes(p.material));
if (activeFilters.style.length > 0) filtered = filtered.filter(p => activeFilters.style.includes(p.style));
const minPrice = parseInt(document.getElementById('priceMin')?.value) || 0;
const maxPrice = parseInt(document.getElementById('priceMax')?.value) || 500000;
filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);
switch (sortBy) {
case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
}
return filtered;
}
function renderProducts(sortBy = 'default') {
const grid = document.getElementById('productsGrid');
const counter = document.getElementById('productsCounter');
if (!grid) return;
const filtered = getFilteredProducts(sortBy);
if (counter) counter.innerHTML = `Показано <span>${filtered.length}</span> товаров из <span>${products.length}</span>`;
if (filtered.length === 0) {
grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;"><svg viewBox="0 0 24 24" fill="none" stroke="var(--border)" stroke-width="1.5" width="64" height="64" style="margin-bottom:16px;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><h3 style="font-size:18px;margin-bottom:8px;">Товары не найдены</h3><p style="color:var(--text-secondary);">Попробуйте изменить параметры фильтров</p></div>`;
return;
}
grid.innerHTML = filtered.map(product => {
const isWishlisted = wishlist.includes(product.id);
const starsHtml = generateStars(product.rating);
return `
<div class="product-card" data-id="${product.id}">
<div class="product-image" onclick="openProductModal(${product.id})">
<img src="${product.image}" alt="${product.name}" loading="lazy">
<div class="product-badges">
${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge === 'new' ? 'Новинка' : product.badge === 'sale' ? 'Скидка' : 'Хит'}</span>` : ''}
</div>
<div class="product-actions">
<button class="product-action-btn ${isWishlisted ? 'wishlisted' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
</button>
<button class="product-action-btn" onclick="event.stopPropagation(); openProductModal(${product.id})">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
</button>
</div>
</div>
<div class="product-info">
<div class="product-category">${product.categoryLabel}</div>
<div class="product-name" onclick="openProductModal(${product.id})">${product.name}</div>
<div class="product-desc">${product.description.substring(0, 80)}...</div>
<div class="product-rating"><div class="stars">${starsHtml}</div><span class="rating-text">${product.rating} (${product.reviews})</span></div>
<div class="product-footer">
<div class="product-price"><span class="price-current">${formatPrice(product.price)} ₽</span>${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)} ₽</span>` : ''}</div>
<button class="add-to-cart-btn" onclick="addToCart(${product.id})" id="addBtn${product.id}" title="В корзину">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
</button>
</div>
</div>
</div>
`;
}).join('');
}
function generateStars(rating) {
let html = '';
for (let i = 1; i <= 5; i++) {
html += `<svg class="star ${i > Math.round(rating) ? 'empty' : ''}" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
}
return html;
}
function formatPrice(price) { return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function initPhoneMask(input) {
input.addEventListener('input', function(e) {
let value = this.value.replace(/\D/g, '');
if (value.length > 11) value = value.substring(0, 11);
if (value.length > 0 && value[0] !== '7' && value[0] !== '8') value = '7' + value;
if (value.length > 11) value = value.substring(0, 11);
if (value.startsWith('8')) value = '7' + value.substring(1);
let formatted = '';
if (value.length > 0) formatted = '+7';
if (value.length > 1) formatted += ' (' + value.substring(1, 4);
if (value.length > 4) formatted += ') ' + value.substring(4, 7);
if (value.length > 7) formatted += '-' + value.substring(7, 9);
if (value.length > 9) formatted += '-' + value.substring(9, 11);
this.value = formatted;
});
input.addEventListener('keydown', function(e) {
if (e.key === 'Backspace' || e.key === 'Delete' || e.key === 'Tab' || e.key === 'Escape' || e.key === 'Enter' || (e.key === 'a' && e.ctrlKey) || (e.key === 'c' && e.ctrlKey) || (e.key === 'v' && e.ctrlKey) || (e.key === 'x' && e.ctrlKey)) return;
if (!/\d/.test(e.key) && !e.key.startsWith('Arrow')) e.preventDefault();
});
}
function initContactPhoneMask() {
const phoneInput = document.getElementById('contactPhone');
if (phoneInput && !phoneInput._maskInit) {
initPhoneMask(phoneInput);
phoneInput._maskInit = true;
}
}
function toggleWishlist(id) {
const idx = wishlist.indexOf(id);
if (idx > -1) { wishlist.splice(idx, 1); }
else { wishlist.push(id); }
saveUserData();
renderProducts(document.getElementById('sortSelect')?.value);
}
function addToCart(productId) {
const product = products.find(p => p.id === productId);
if (!product) return;
const existing = cart.find(item => item.id === productId);
if (existing) existing.qty += 1;
else cart.push({ id: productId, qty: 1 });
saveCart();
updateCartUI();
const btn = document.getElementById(`addBtn${productId}`);
if (btn) {
btn.classList.add('added');
btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>';
setTimeout(() => {
btn.classList.remove('added');
btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
}, 1000);
}
}
function removeFromCart(productId) {
const product = products.find(p => p.id === productId);
cart = cart.filter(item => item.id !== productId);
saveCart();
updateCartUI();
renderCartPage();
}
function updateQty(productId, delta) {
const item = cart.find(i => i.id === productId);
if (!item) return;
item.qty += delta;
if (item.qty <= 0) { removeFromCart(productId); return; }
saveCart();
updateCartUI();
renderCartPage();
}
function saveCart() {
localStorage.setItem('designer_cart', JSON.stringify(cart));
saveUserData();
}
function getCartTotal() {
return cart.reduce((sum, item) => {
const product = products.find(p => p.id === item.id);
return sum + (product ? product.price * item.qty : 0);
}, 0);
}
function getCartCount() { return cart.reduce((sum, item) => sum + item.qty, 0); }
function updateCartUI() {
const count = getCartCount();
const countEl = document.getElementById('cartCountBadge');
if (countEl) {
countEl.textContent = count;
countEl.style.display = count > 0 ? 'flex' : 'none';
}
}
function renderCartPage() {
const content = document.getElementById('cartPageContent');
const subtitle = document.getElementById('cartPageSubtitle');
if (!content) return;
if (cart.length === 0) {
subtitle.textContent = 'Ваша корзина пуста';
content.innerHTML = `
<div class="cart-empty-page">
<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
<h3>Корзина пуста</h3>
<p>Добавьте товары из каталога</p>
<button class="btn btn-primary" onclick="navigateTo('home')">Перейти в каталог</button>
</div>
`;
return;
}
const total = getCartTotal();
const shipping = total >= 50000 ? 0 : 5000;
const itemCount = getCartCount();
subtitle.textContent = `${itemCount} товар${itemCount > 1 ? (itemCount < 5 ? 'а' : 'ов') : ''} на сумму ${formatPrice(total)} ₽`;
let itemsHtml = '<div class="cart-items-list">';
cart.forEach(item => {
const product = products.find(p => p.id === item.id);
if (!product) return;
itemsHtml += `
<div class="cart-item-row">
<div class="cart-item-row-image" onclick="openProductModal(${product.id})">
<img src="${product.image}" alt="${product.name}">
</div>
<div class="cart-item-row-info">
<div class="cart-item-row-name" onclick="openProductModal(${product.id})">${product.name}</div>
<div class="cart-item-row-category">${product.categoryLabel}</div>
<div class="cart-item-row-controls">
<button class="qty-btn" onclick="updateQty(${product.id}, -1)">−</button>
<span class="qty-value">${item.qty}</span>
<button class="qty-btn" onclick="updateQty(${product.id}, 1)">+</button>
</div>
</div>
<div style="text-align:right;">
<div class="cart-item-row-price">${formatPrice(product.price * item.qty)} ₽</div>
<button class="cart-item-row-remove" onclick="removeFromCart(${product.id})" title="Удалить">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
</button>
</div>
</div>
`;
});
itemsHtml += '</div>';
let authNotice = '';
if (!currentUser) {
authNotice = `
<div class="auth-required-notice">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
<span>Для оформления заказа необходимо <a onclick="switchAuthTab('login'); toggleAuth();">войти</a> или <a onclick="switchAuthTab('register'); toggleAuth();">зарегистрироваться</a></span>
</div>
`;
}
content.innerHTML = `<div class="cart-layout">${itemsHtml}<div class="cart-summary"><h3>Ваш заказ</h3>${authNotice}<div class="cart-summary-row"><span>Подытог</span><span>${formatPrice(total)} ₽</span></div><div class="cart-summary-row"><span>Доставка</span><span>${shipping === 0 ? 'Бесплатно' : formatPrice(shipping) + ' ₽'}</span></div><div class="cart-summary-row total"><span>Итого</span><span>${formatPrice(total + shipping)} ₽</span></div><button class="checkout-btn" ${!currentUser ? 'disabled' : ''} onclick="${currentUser ? "navigateTo('checkout')" : "switchAuthTab('login'); toggleAuth();"}">${currentUser ? 'Оформить заказ' : 'Войдите для оформления'}</button><p style="font-size:12px;color:var(--text-light);text-align:center;margin-top:12px;">При заказе от 50 000 ₽ доставка бесплатно</p></div></div>`;
}
function renderFavoritesPage() {
const content = document.getElementById('favPageContent');
const subtitle = document.getElementById('favPageSubtitle');
if (!content) return;
const favProducts = products.filter(p => wishlist.includes(p.id));
if (favProducts.length === 0) {
subtitle.textContent = 'Вы ещё не добавили товары в избранное';
content.innerHTML = `<div class="favorites-empty"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg><h3>В избранном пока пусто</h3><p>Нажмите на сердечко на карточке товара, чтобы добавить его в избранное</p><button class="btn btn-primary" onclick="navigateTo('home')">Перейти в каталог</button></div>`;
return;
}
subtitle.textContent = `${favProducts.length} товар${favProducts.length > 1 ? (favProducts.length < 5 ? 'а' : 'ов') : ''} в избранном`;
let gridHtml = '<div class="products-grid">';
favProducts.forEach(product => {
const starsHtml = generateStars(product.rating);
gridHtml += `<div class="product-card"><div class="product-image" onclick="openProductModal(${product.id})"><img src="${product.image}" alt="${product.name}" loading="lazy"><div class="product-badges">${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge === 'new' ? 'Новинка' : product.badge === 'sale' ? 'Скидка' : 'Хит'}</span>` : ''}</div><div class="product-actions" style="opacity:1;transform:none;"><button class="product-action-btn wishlisted" onclick="event.stopPropagation(); toggleWishlist(${product.id}); renderFavoritesPage();"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button></div></div><div class="product-info"><div class="product-category">${product.categoryLabel}</div><div class="product-name" onclick="openProductModal(${product.id})">${product.name}</div><div class="product-desc">${product.description.substring(0, 80)}...</div><div class="product-rating"><div class="stars">${starsHtml}</div><span class="rating-text">${product.rating} (${product.reviews})</span></div><div class="product-footer"><div class="product-price"><span class="price-current">${formatPrice(product.price)} ₽</span>${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)} ₽</span>` : ''}</div><button class="add-to-cart-btn" onclick="addToCart(${product.id})" id="addBtn${product.id}" title="В корзину"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button></div></div></div>`;
});
gridHtml += '</div>';
content.innerHTML = gridHtml;
}
function renderOrdersPage() {
const content = document.getElementById('ordersPageContent');
const subtitle = document.getElementById('ordersPageSubtitle');
if (!content) return;
if (orders.length === 0) {
subtitle.textContent = 'У вас пока нет заказов';
content.innerHTML = `<div class="orders-empty"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg><h3>Заказов пока нет</h3><p>Оформите свой первый заказ в каталоге</p><button class="btn btn-primary" onclick="navigateTo('catalog')">Перейти в каталог</button></div>`;
return;
}
subtitle.textContent = `Всего заказов: ${orders.length}`;
let html = '';
orders.slice().reverse().forEach((order) => {
const statusClass = order.status === 'delivered' ? 'status-delivered' : order.status === 'shipped' ? 'status-shipped' : 'status-processing';
const statusText = order.status === 'delivered' ? 'Доставлен' : order.status === 'shipped' ? 'В пути' : 'Обработка';
let itemsHtml = '';
order.items.forEach(item => {
const product = products.find(p => p.id === item.id);
if (!product) return;
itemsHtml += `<div class="order-detail-item"><img src="${product.image}" alt="${product.name}"><div class="order-detail-item-info"><div class="order-detail-item-name">${product.name}</div><div class="order-detail-item-meta">${product.categoryLabel} • ${item.qty} шт.</div></div><div class="order-detail-item-price">${formatPrice(product.price * item.qty)} ₽</div></div>`;
});
const shipping = order.total >= 50000 ? 0 : 5000;
html += `<div class="order-card"><div class="order-card-header" onclick="toggleOrderCard(this)"><div><div class="order-card-id">${order.id}</div><div class="order-card-date">${order.date} • ${order.items.reduce((s, i) => s + i.qty, 0)} товар(ов)</div></div><div style="display:flex;align-items:center;gap:12px;"><span class="order-status ${statusClass}">${statusText}</span><div class="order-expand-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg></div></div></div><div class="order-card-body"><div class="order-detail-items">${itemsHtml}</div><div class="order-detail-info"><div class="order-info-block"><h4>Контакты</h4><p>${order.contact.name} ${order.contact.surname}</p><p>${order.contact.phone}</p><p>${order.contact.email}</p></div><div class="order-info-block"><h4>Доставка</h4><p>${order.delivery.method === 'courier' ? 'Курьер' : 'Самовывоз'}</p><p>${order.delivery.address || 'Хабаровск, ул. Запарина, 2Б'}</p><p>${order.delivery.date || ''} ${order.delivery.time || ''}</p></div><div class="order-info-block"><h4>Оплата</h4><p>${order.payment.method === 'card' ? 'Банковская карта' : order.payment.method === 'sbp' ? 'СБП' : 'Наличные'}</p><p>${order.payment.status === 'paid' ? 'Оплачено' : 'Ожидает оплаты'}</p></div><div class="order-info-block"><h4>Статус</h4><p style="font-weight:600;color:${order.status === 'delivered' ? '#4A7C59' : order.status === 'shipped' ? '#5C3D2E' : '#8B6F47'};">${statusText}</p><p>${order.status === 'delivered' ? 'Заказ доставлен' : order.status === 'shipped' ? 'Заказ в пути' : 'Заказ обрабатывается'}</p></div></div><div class="order-total-final"><span>Итого</span><span>${formatPrice(order.total + shipping)} ₽</span></div></div></div>`;
});
content.innerHTML = html;
}
function toggleOrderCard(header) {
const body = header.nextElementSibling;
const icon = header.querySelector('.order-expand-icon');
body.classList.toggle('open');
icon.classList.toggle('open');
}
function renderReviewsPage() {
const content = document.getElementById('reviewsContent');
if (!content) return;
let filteredReviews = [...reviewsData];
if (currentReviewFilter !== 'all') {
filteredReviews = reviewsData.filter(r => r.rating === parseInt(currentReviewFilter));
}
let html = '';
filteredReviews.forEach(review => {
const product = products.find(p => p.id === review.product);
const starsHtml = generateStars(review.rating);
html += `
<div class="review-card">
<div class="review-avatar" style="background:${review.color}">${review.author.charAt(0)}</div>
<div class="review-content">
<div class="review-header">
<span class="review-author">${review.author}</span>
<span class="review-date">${review.date}</span>
</div>
<div class="review-stars">${starsHtml}</div>
<p class="review-text">${review.text}</p>
${product ? `<div class="review-product"><img src="${product.image}" alt="${product.name}">${product.name}</div>` : ''}
</div>
</div>
`;
});
if (filteredReviews.length === 0) {
html = '<div style="text-align:center;padding:40px;color:var(--text-secondary);">Нет отзывов с таким рейтингом</div>';
}
content.innerHTML = html;
}
function filterReviews(btn, filter) {
currentReviewFilter = filter;
document.querySelectorAll('.reviews-filter-btn').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
renderReviewsPage();
}
function renderCheckoutPage() {
const content = document.getElementById('checkoutContent');
if (!content) return;
if (!currentUser) {
requireAuth();
return;
}
if (cart.length === 0) {
content.innerHTML = `<div class="cart-empty-page"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" style="width:80px;height:80px;stroke:var(--border);margin-bottom:24px;"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg><h3>Корзина пуста</h3><p>Добавьте товары перед оформлением заказа</p><button class="btn btn-primary" onclick="navigateTo('home')">Перейти в каталог</button></div>`;
return;
}
updateCheckoutUI();
}
function updateCheckoutUI() {
const content = document.getElementById('checkoutContent');
const stepsBar = document.getElementById('checkoutStepsBar');
const stepLabels = document.getElementById('checkoutStepLabels');
if (stepsBar) {
const bars = stepsBar.querySelectorAll('.checkout-step-bar');
bars.forEach((bar, idx) => {
bar.classList.remove('active', 'done');
if (idx + 1 < checkoutStep) bar.classList.add('done');
if (idx + 1 === checkoutStep) bar.classList.add('active');
});
}
if (stepLabels) {
const labels = stepLabels.querySelectorAll('span');
labels.forEach((label, idx) => {
label.classList.remove('active', 'done');
if (idx + 1 < checkoutStep) label.classList.add('done');
if (idx + 1 === checkoutStep) label.classList.add('active');
});
}
if (checkoutStep === 1) renderCheckoutStep1();
else if (checkoutStep === 2) renderCheckoutStep2();
else if (checkoutStep === 3) renderCheckoutStep3();
}
function renderCheckoutStep1() {
const content = document.getElementById('checkoutContent');
const prefilled = currentUser ? `value="${currentUser.name}"` : '';
const prefilledSurname = currentUser ? `value="${currentUser.surname}"` : '';
const prefilledEmail = currentUser ? `value="${currentUser.email}"` : '';
content.innerHTML = `
<div class="checkout-section">
<h3>Контактная информация</h3>
<div class="form-row">
<div class="form-group"><label class="form-label">Имя *</label><input type="text" class="form-input" id="checkName" placeholder="Ваше имя" ${prefilled} required></div>
<div class="form-group"><label class="form-label">Фамилия *</label><input type="text" class="form-input" id="checkSurname" placeholder="Ваша фамилия" ${prefilledSurname}></div>
</div>
<div class="form-group">
<label class="form-label">Телефон *</label>
<div class="phone-input-wrapper">
<span class="phone-prefix">+7</span>
<input type="tel" class="form-input phone-input" id="checkPhone" placeholder="(999) 123-45-67" maxlength="18">
</div>
<div class="phone-hint" id="phoneHint">Введите 10 цифр мобильного телефона</div>
</div>
<div class="form-group"><label class="form-label">Email *</label><input type="email" class="form-input" id="checkEmail" placeholder="your@email.com" ${prefilledEmail} readonly></div>
</div>
<div class="checkout-footer">
<button class="btn btn-ghost" onclick="navigateTo('cart')">← Вернуться в корзину</button>
<button class="btn btn-primary" onclick="checkoutNext()">Продолжить →</button>
</div>
`;
const phoneInput = document.getElementById('checkPhone');
if (phoneInput) {
initPhoneMask(phoneInput);
phoneInput.addEventListener('input', function() {
const digits = this.value.replace(/\D/g, '').substring(1);
const hint = document.getElementById('phoneHint');
if (digits.length === 10) {
hint.textContent = '✓ Номер введён корректно';
hint.className = 'phone-hint';
hint.style.color = '#6B8F49';
} else if (digits.length > 0) {
hint.textContent = `Осталось ввести ${10 - digits.length} ${digits.length < 9 ? 'цифр' : 'цифру'}`;
hint.className = 'phone-hint';
hint.style.color = '';
} else {
hint.textContent = 'Введите 10 цифр мобильного телефона';
hint.className = 'phone-hint';
hint.style.color = '';
}
});
}
}
function renderCheckoutStep2() {
const content = document.getElementById('checkoutContent');
content.innerHTML = `
<div class="checkout-section">
<h3>Способ доставки</h3>
<div class="delivery-options-checkout">
<div class="delivery-option-checkout selected" onclick="selectDeliveryCheckout(this, 'courier')">
<div class="delivery-option-checkout-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div>
<h4>Курьером</h4><p>1-3 дня</p>
</div>
<div class="delivery-option-checkout" onclick="selectDeliveryCheckout(this, 'pickup')">
<div class="delivery-option-checkout-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
<h4>Самовывоз</h4><p>Сегодня</p>
</div>
</div>
</div>
<div class="checkout-section">
<h3>Адрес доставки</h3>
<div class="form-group"><label class="form-label">Адрес *</label><input type="text" class="form-input" id="checkAddress" placeholder="Город, улица, дом, квартира"></div>
<div class="form-row">
<div class="form-group"><label class="form-label">Дата доставки</label><input type="date" class="form-input" id="checkDate"></div>
<div class="form-group"><label class="form-label">Время доставки</label><select class="form-input" id="checkTime"><option>10:00 — 14:00</option><option>14:00 — 18:00</option><option>18:00 — 22:00</option></select></div>
</div>
<div class="form-group"><label class="form-label">Комментарий</label><textarea class="form-textarea" id="checkComment" placeholder="Дополнительная информация..."></textarea></div>
</div>
<div class="checkout-footer">
<button class="btn btn-ghost" onclick="checkoutPrev()">← Назад</button>
<button class="btn btn-primary" onclick="checkoutNext()">Продолжить →</button>
</div>
`;
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const dateInput = document.getElementById('checkDate');
if (dateInput) {
dateInput.min = tomorrow.toISOString().split('T')[0];
dateInput.value = tomorrow.toISOString().split('T')[0];
}
}
function renderCheckoutStep3() {
const content = document.getElementById('checkoutContent');
const total = getCartTotal();
const shipping = total >= 50000 ? 0 : 5000;
let orderItems = '';
cart.forEach(item => {
const product = products.find(p => p.id === item.id);
if (!product) return;
orderItems += `<div class="order-item"><div class="order-item-left"><img src="${product.image}" alt="${product.name}"><span>${product.name} × ${item.qty}</span></div><div class="order-item-right">${formatPrice(product.price * item.qty)} ₽</div></div>`;
});
content.innerHTML = `
<div class="checkout-section">
<h3>Способ оплаты</h3>
<div class="payment-options-checkout">
<div class="payment-option-checkout selected" onclick="selectPaymentCheckout(this, 'card')">
<div class="payment-radio-checkout"></div>
<div><h4 style="font-size:14px;font-weight:600;">Банковская карта</h4><p style="font-size:12px;color:var(--text-secondary);">Visa, Mastercard, МИР</p></div>
</div>
<div class="payment-option-checkout" onclick="selectPaymentCheckout(this, 'sbp')">
<div class="payment-radio-checkout"></div>
<div><h4 style="font-size:14px;font-weight:600;">СБП</h4><p style="font-size:12px;color:var(--text-secondary);">Система быстрых платежей</p></div>
</div>
<div class="payment-option-checkout" onclick="selectPaymentCheckout(this, 'cash')">
<div class="payment-radio-checkout"></div>
<div><h4 style="font-size:14px;font-weight:600;">Наличными</h4><p style="font-size:12px;color:var(--text-secondary);">При получении</p></div>
</div>
</div>
</div>
<div class="checkout-section">
<div class="order-summary-checkout">
<h4>Ваш заказ</h4>
${orderItems}
<div class="order-total-row"><span>Подытог</span><span>${formatPrice(total)} ₽</span></div>
<div class="order-total-row"><span>Доставка</span><span>${shipping === 0 ? 'Бесплатно' : formatPrice(shipping) + ' ₽'}</span></div>
<div class="order-total-row total"><span>Итого</span><span>${formatPrice(total + shipping)} ₽</span></div>
</div>
</div>
<div class="checkout-footer">
<button class="btn btn-ghost" onclick="checkoutPrev()">← Назад</button>
<button class="btn btn-primary" onclick="submitOrder()">Оплатить ${formatPrice(total + shipping)} ₽</button>
</div>
`;
}
function checkoutNext() {
if (checkoutStep === 1) {
const name = document.getElementById('checkName')?.value.trim();
const phone = document.getElementById('checkPhone')?.value.trim();
const email = document.getElementById('checkEmail')?.value.trim();
if (!name || !phone || !email) { return; }
const digits = phone.replace(/\D/g, '').substring(1);
if (digits.length !== 10) {
const hint = document.getElementById('phoneHint');
if (hint) {
hint.textContent = 'Введите корректный номер (10 цифр после +7)';
hint.className = 'phone-hint error';
hint.style.color = '';
}
return;
}
}
if (checkoutStep === 2) {
const address = document.getElementById('checkAddress')?.value.trim();
const delivery = document.querySelector('.delivery-option-checkout.selected');
if (delivery && delivery.textContent.includes('Курьером') && !address) { return; }
}
if (checkoutStep === 3) { submitOrder(); return; }
checkoutStep++;
updateCheckoutUI();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function checkoutPrev() {
if (checkoutStep > 1) { checkoutStep--; updateCheckoutUI(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
function selectDeliveryCheckout(el, type) {
document.querySelectorAll('.delivery-option-checkout').forEach(opt => opt.classList.remove('selected'));
el.classList.add('selected');
}
function selectPaymentCheckout(el, type) {
document.querySelectorAll('.payment-option-checkout').forEach(opt => opt.classList.remove('selected'));
el.classList.add('selected');
}
function submitOrder() {
if (!currentUser) { requireAuth(); return; }
const orderNum = 'MB-' + String(Math.floor(Math.random() * 90000) + 10000);
const now = new Date();
const dateStr = now.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
const statuses = ['processing', 'processing', 'shipped'];
const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
const order = {
id: orderNum, date: dateStr,
items: cart.map(item => ({ id: item.id, qty: item.qty })),
total: getCartTotal(),
contact: {
name: document.getElementById('checkName')?.value.trim() || '',
surname: document.getElementById('checkSurname')?.value.trim() || '',
phone: document.getElementById('checkPhone')?.value.trim() || '',
email: document.getElementById('checkEmail')?.value.trim() || ''
},
delivery: {
method: 'courier',
address: document.getElementById('checkAddress')?.value.trim() || '',
date: document.getElementById('checkDate')?.value || '',
time: document.getElementById('checkTime')?.value || ''
},
payment: { method: 'card', status: 'paid' },
status: randomStatus
};
const deliveryEl = document.querySelector('.delivery-option-checkout.selected');
if (deliveryEl) order.delivery.method = deliveryEl.textContent.includes('Самовывоз') ? 'pickup' : 'courier';
const paymentEl = document.querySelector('.payment-option-checkout.selected');
if (paymentEl) {
const text = paymentEl.textContent;
if (text.includes('СБП')) order.payment.method = 'sbp';
else if (text.includes('Наличными')) order.payment.method = 'cash';
}
orders.push(order);
cart = [];
saveCart();
updateCartUI();
navigateTo('success');
}
function openProductModal(productId) {
const product = products.find(p => p.id === productId);
if (!product) return;
window._detailProduct = product;
window._detailQty = 1;
const starsHtml = generateStars(product.rating);
let specsHtml = '';
for (const [key, val] of Object.entries(product.specs)) {
specsHtml += `<div class="spec-row-modal"><span class="spec-label-modal">${key}</span><span class="spec-value-modal">${val}</span></div>`;
}
const isWishlisted = wishlist.includes(product.id);
const modal = document.createElement('div');
modal.className = 'product-modal-overlay';
modal.id = 'productModalOverlay';
modal.onclick = function(e) { if (e.target === modal) closeProductModal(); };
modal.innerHTML = `
<div class="product-modal">
<button class="product-modal-close" onclick="closeProductModal()">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
</button>
<div class="product-modal-grid">
<div class="product-modal-image-wrap">
<div class="product-modal-badge">
${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge === 'new' ? 'Новинка' : product.badge === 'sale' ? 'Скидка' : 'Хит'}</span>` : ''}
</div>
<img src="${product.image}" alt="${product.name}">
</div>
<div class="product-modal-content">
<div class="product-modal-category">${product.categoryLabel}</div>
<h2 class="product-modal-name">${product.name}</h2>
<div class="product-modal-rating">
<div class="stars">${starsHtml}</div>
<span class="rating-text">${product.rating} (${product.reviews} отзывов)</span>
</div>
<div class="product-modal-price">
<span class="price-current">${formatPrice(product.price)} ₽</span>
${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)} ₽</span>` : ''}
</div>
<p class="product-modal-desc">${product.description}</p>
<div class="product-modal-specs">${specsHtml}</div>
<div class="product-modal-qty">
<span class="product-modal-qty-label">Количество:</span>
<div style="display:flex;align-items:center;gap:12px;">
<button class="qty-btn" onclick="window._detailQty=Math.max(1,window._detailQty-1);document.getElementById('modalQty').textContent=window._detailQty;">−</button>
<span class="qty-value" id="modalQty">1</span>
<button class="qty-btn" onclick="window._detailQty++;document.getElementById('modalQty').textContent=window._detailQty;">+</button>
</div>
</div>
<div class="product-modal-actions">
<button class="btn btn-primary" onclick="addToCartFromModal(${product.id})">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
В корзину
</button>
<button class="btn-wishlist ${isWishlisted ? 'wishlisted' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id}); this.classList.toggle('wishlisted');">
<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
</button>
</div>
</div>
</div>
</div>
`;
document.body.appendChild(modal);
document.body.style.overflow = 'hidden';
requestAnimationFrame(() => { modal.classList.add('active'); });
}
function closeProductModal() {
const modal = document.getElementById('productModalOverlay');
if (modal) {
modal.classList.remove('active');
setTimeout(() => { modal.remove(); document.body.style.overflow = ''; }, 200);
}
}
function addToCartFromModal(productId) {
const product = products.find(p => p.id === productId);
if (!product) return;
const qty = window._detailQty || 1;
const existing = cart.find(item => item.id === productId);
if (existing) existing.qty += qty;
else cart.push({ id: productId, qty: qty });
saveCart();
updateCartUI();
closeProductModal();
}
function toggleMobileNav() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
}
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') {
const searchOverlay = document.getElementById('searchOverlay');
if (searchOverlay.classList.contains('active')) {
toggleSearch();
}
const mobileNav = document.getElementById('mobileNav');
if (mobileNav.classList.contains('active')) toggleMobileNav();
closeProductModal();
const authOverlay = document.getElementById('authOverlay');
if (authOverlay.classList.contains('active')) {
_pendingCheckout = false;
_needsCartRefresh = false;
toggleAuth();
}
}
});
function handleContactForm(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const phone = document.getElementById('contactPhone').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    showSuccessNotification('Ваше сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
    e.target.reset();
}
function showSuccessNotification(text) {
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: #6B8F49;
            color: white;
            padding: 16px 32px;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.2);
            z-index: 10000;
            font-size: 15px;
            font-weight: 500;
            animation: slideDown 0.3s ease;
        ">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
                style="width: 24px; height: 24px; vertical-align: middle; margin-right: 12px;">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            ${text}
        </div>
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translate(-50%, -100%); opacity: 0; }
        to { transform: translate(-50%, 0); opacity: 1; }
    }
    @keyframes slideUp {
        from { transform: translate(-50%, 0); opacity: 1; }
        to { transform: translate(-50%, -100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
function scrollToSection(sectionId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-info').classList.add('active');
    setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);
    window.scrollTo({ top: 0, behavior: 'instant' });
}
/* Language switcher for Velvet Cafe • Rafaello: Georgian (KA) / English (EN) / Russian (RU).
   Loaded from index.html. Georgian menu names are the source; EN/RU are looked up by them. */
(function(){
  var LANGS = ['ka','en','ru'];

  /* ---------- page texts ---------- */
  var UI = {
    en: {
      title:'Velvet Cafe • Rafaello — Kutaisi',
      nav_menu:'Menu', nav_reserve:'Reserve', nav_contact:'Contact',
      eyebrow:'Kutaisi • Georgia', tag:'Cozy ambience & delicious taste in Kutaisi',
      view_menu:'View Menu', book:'Book a Table',
      menu_h:'Our Menu', menu_p:'Made fresh, served warm.',
      note:'Prices in Georgian Lari (₾). Where two prices are shown (e.g. 8 / 18), the first is the smaller serving and the second the bottle or large size. Please tell us about any allergies when ordering.',
      res_eyebrow:'Reservations', res_h:'Reserve Your Table',
      res_p:"Fill in the details and we'll receive your request instantly on WhatsApp. We'll confirm your table as soon as possible.",
      wa_badge:'💬 Opens WhatsApp with your message ready to send',
      prefer:'Prefer to call? ',
      l_name:'Your name', ph_name:'e.g. Nino Beridze', l_phone:'Phone number', l_date:'Date', l_time:'Time', l_guests:'Number of guests',
      reserve_btn:'Reserve Table',
      last_h:'One last step', last_p:'Tap the button below, then press <b>Send</b> in WhatsApp to confirm your booking.',
      wa_btn:'💬 Open WhatsApp &amp; Send', wa_sum:"WhatsApp doesn't open?",
      wa_help:'Copy your details and send them to <b>+995 577 14 11 37</b> on WhatsApp, or call us.',
      copy:'Copy message', call_us:'Call us',
      f_about:'Cozy ambience & delicious taste in the heart of Kutaisi.',
      f_find:'Find Us', addr:'📍 Tamar Mepe St #17,<br>Kutaisi, Georgia', maps:'Open in Google Maps / Get directions →',
      f_hours:'Working Hours', hours:'<span>Every day</span>09:00 – 00:00',
      f_call:'Call Us', f_q:'Questions or last-minute bookings?', call_now:'Call Now',
      copyright:'Velvet Cafe • Rafaello, Kutaisi. All rights reserved.',
      guest1:' guest', guestN:' guests', large:'13+ (large group)', coming:'Coming soon',
      m_fill:'Please fill in all fields.', m_phone:'Please enter a valid phone number.', m_date:'Please choose today or a future date.', copied:'Copied ✓',
      aria_call:'Call the cafe', aria_menu:'Open menu',
      tabs:['🥗 Starters & Salads','🍲 Soups','🍽️ Main Dishes','🍕 Pizza, Pasta & Sauces','☕ Coffee & Shakes','🍹 Cocktails & Bar']
    },
    ka: {
      title:'Velvet Cafe • Rafaello — ქუთაისი',
      nav_menu:'მენიუ', nav_reserve:'დაჯავშნა', nav_contact:'კონტაქტი',
      eyebrow:'ქუთაისი • საქართველო', tag:'მყუდრო გარემო და გემრიელი გემო ქუთაისში',
      view_menu:'მენიუს ნახვა', book:'მაგიდის დაჯავშნა',
      menu_h:'ჩვენი მენიუ', menu_p:'ახალი, ცხელ-ცხელი.',
      note:'ფასები ლარშია (₾). სადაც ორი ფასია მითითებული (მაგ. 8 / 18), პირველი მცირე ულუფის ფასია, მეორე — ბოთლის ან დიდი ულუფის. შეკვეთისას გვითხარით ალერგიის შესახებ.',
      res_eyebrow:'დაჯავშნა', res_h:'დაჯავშნეთ მაგიდა',
      res_p:'შეავსეთ ველები და თქვენი მოთხოვნა მაშინვე მოგვივა WhatsApp-ზე. მაგიდას რაც შეიძლება მალე დაგიდასტურებთ.',
      wa_badge:'💬 იხსნება WhatsApp გასაგზავნად მზა შეტყობინებით',
      prefer:'გირჩევნიათ დარეკვა? ',
      l_name:'თქვენი სახელი', ph_name:'მაგ. ნინო ბერიძე', l_phone:'ტელეფონის ნომერი', l_date:'თარიღი', l_time:'დრო', l_guests:'სტუმრების რაოდენობა',
      reserve_btn:'მაგიდის დაჯავშნა',
      last_h:'ბოლო ნაბიჯი', last_p:'დააჭირეთ ქვემოთ მოცემულ ღილაკს, მერე WhatsApp-ში დააჭირეთ <b>გაგზავნას</b> ჯავშნის დასადასტურებლად.',
      wa_btn:'💬 გახსენი WhatsApp და გააგზავნე', wa_sum:'WhatsApp არ იხსნება?',
      wa_help:'დააკოპირეთ მონაცემები და გამოგვიგზავნეთ WhatsApp-ზე ნომერზე <b>+995 577 14 11 37</b>, ან დაგვირეკეთ.',
      copy:'შეტყობინების კოპირება', call_us:'დაგვირეკეთ',
      f_about:'მყუდრო გარემო და გემრიელი გემო ქუთაისის გულში.',
      f_find:'სად ვართ', addr:'📍 თამარ მეფის ქ. №17,<br>ქუთაისი, საქართველო', maps:'გახსენი Google Maps-ში / მარშრუტი →',
      f_hours:'სამუშაო საათები', hours:'<span>ყოველდღე</span>09:00 – 00:00',
      f_call:'დაგვირეკეთ', f_q:'კითხვები ან ბოლო წუთის ჯავშანი?', call_now:'დარეკვა',
      copyright:'Velvet Cafe • Rafaello, ქუთაისი. ყველა უფლება დაცულია.',
      guest1:' სტუმარი', guestN:' სტუმარი', large:'13+ (დიდი კომპანია)', coming:'მალე დაემატება',
      m_fill:'გთხოვთ, შეავსოთ ყველა ველი.', m_phone:'გთხოვთ, შეიყვანოთ სწორი ტელეფონის ნომერი.', m_date:'გთხოვთ, აირჩიოთ დღევანდელი ან მომავალი თარიღი.', copied:'დაკოპირდა ✓',
      aria_call:'კაფეში დარეკვა', aria_menu:'მენიუს გახსნა',
      tabs:['🥗 აპეტაიზერები და სალათები','🍲 სუპები','🍽️ მთავარი კერძები','🍕 ცომეული, პასტა და სოუსები','☕ ყავა და შეიქები','🍹 კოქტეილები და ბარი']
    },
    ru: {
      title:'Velvet Cafe • Rafaello — Кутаиси',
      nav_menu:'Меню', nav_reserve:'Бронь', nav_contact:'Контакты',
      eyebrow:'Кутаиси • Грузия', tag:'Уютная атмосфера и вкусная кухня в Кутаиси',
      view_menu:'Смотреть меню', book:'Забронировать стол',
      menu_h:'Наше меню', menu_p:'Свежее, подаём горячим.',
      note:'Цены указаны в грузинских лари (₾). Если указаны две цены (например, 8 / 18), первая — за небольшую порцию, вторая — за бутылку или большую порцию. Сообщите нам об аллергиях при заказе.',
      res_eyebrow:'Бронирование', res_h:'Забронируйте стол',
      res_p:'Заполните данные, и мы сразу получим вашу заявку в WhatsApp. Мы подтвердим стол как можно скорее.',
      wa_badge:'💬 Откроется WhatsApp с готовым сообщением',
      prefer:'Предпочитаете позвонить? ',
      l_name:'Ваше имя', ph_name:'напр. Нино Беридзе', l_phone:'Номер телефона', l_date:'Дата', l_time:'Время', l_guests:'Количество гостей',
      reserve_btn:'Забронировать стол',
      last_h:'Последний шаг', last_p:'Нажмите кнопку ниже, затем нажмите <b>«Отправить»</b> в WhatsApp, чтобы подтвердить бронь.',
      wa_btn:'💬 Открыть WhatsApp и отправить', wa_sum:'WhatsApp не открывается?',
      wa_help:'Скопируйте данные и отправьте их на номер <b>+995 577 14 11 37</b> в WhatsApp или позвоните нам.',
      copy:'Скопировать сообщение', call_us:'Позвонить',
      f_about:'Уютная атмосфера и вкусная кухня в самом сердце Кутаиси.',
      f_find:'Как нас найти', addr:'📍 ул. Тамар Мепе, №17,<br>Кутаиси, Грузия', maps:'Открыть в Google Maps / Маршрут →',
      f_hours:'Часы работы', hours:'<span>Ежедневно</span>09:00 – 00:00',
      f_call:'Позвоните нам', f_q:'Вопросы или бронь в последний момент?', call_now:'Позвонить',
      copyright:'Velvet Cafe • Rafaello, Кутаиси. Все права защищены.',
      guest1:' гость', guestN:' гостя', large:'13+ (большая компания)', coming:'Скоро',
      m_fill:'Пожалуйста, заполните все поля.', m_phone:'Пожалуйста, введите корректный номер телефона.', m_date:'Выберите сегодняшнюю или будущую дату.', copied:'Скопировано ✓',
      aria_call:'Позвонить в кафе', aria_menu:'Открыть меню',
      tabs:['🥗 Закуски и салаты','🍲 Супы','🍽️ Основные блюда','🍕 Выпечка, паста и соусы','☕ Кофе и шейки','🍹 Коктейли и бар']
    }
  };

  /* ---------- menu section titles (Georgian -> [EN, RU]) ---------- */
  var SEC = {
    'აპეტაიზერები':['Appetizers','Закуски'],
    'სალათები':['Salads','Салаты'],
    'სუპები და კრემსუპები':['Soups & Cream Soups','Супы и крем-супы'],
    'მთავარი კერძები':['Main Dishes','Основные блюда'],
    'გარნირები':['Side Dishes','Гарниры'],
    'სენდვიჩები':['Sandwiches & Burgers','Сэндвичи и бургеры'],
    'ცომეული':['Georgian Breads & Pizza','Выпечка и пицца'],
    'პასტები':['Pasta','Паста'],
    'სოუსები':['Sauces','Соусы'],
    'ყავა':['Coffee & Hot Drinks','Кофе и горячие напитки'],
    'მილქშეიქი & სმუზი':['Milkshakes & Smoothies','Милкшейки и смузи'],
    'კოქტეილები':['Cocktails','Коктейли'],
    'ლიმონათი':['Lemonades','Лимонады'],
    'ღვინო':['Wine','Вино'],
    'ვისკი':['Whisky & Spirits','Виски и крепкие напитки']
  };

  /* ---------- menu items (Georgian -> [EN, RU]) ---------- */
  var ITEM = {
    'ქართული ფხალეული':['Georgian pkhali plate','Грузинский пхали'],
    'ევროპული ყველის დაფა':['European cheese board','Сырная тарелка европейская'],
    'ორაგულის ტარტარი':['Salmon tartare','Тартар из лосося'],
    'ქართული ყველის დაფა':['Georgian cheese board','Сырная тарелка грузинская'],
    'გულ-ღვიძლი მჭადის ხეულებში':['Hearts & livers served in mchadi cornbread cups','Сердечки и печень в кукурузных лепёшках мчади'],
    'სულგუნის ფირფიტებში გახვეული ნადუღი პიტინითა და მწვანე აჯიკით':['Nadughi fresh cheese wrapped in sulguni slices, with mint and green adjika','Надуги в пластинах сулугуни с мятой и зелёной аджикой'],
    'სტეიკ სალათი':['Steak salad','Салат со стейком'],
    'ქათმის და სოკოს სალათი ტარხუნით':['Chicken & mushroom salad with tarragon','Салат с курицей и грибами, с тархуном'],
    'კიტრი პომიდვრის სალათი':['Cucumber & tomato salad','Салат из огурцов и помидоров'],
    'ცეზარი სალათი':['Caesar salad','Салат «Цезарь»'],
    'ბერძნული სალათი':['Greek salad','Греческий салат'],
    'შებოლილი ორაგულის სალათი ავოკადოთი და კრემ-ყველით':['Smoked salmon salad with avocado and cream cheese','Салат с копчёным лососем, авокадо и сливочным сыром'],
    'კიტრი პომიდორი მწვანე ნიგვზიანი აჯიკით':['Cucumber & tomato with green walnut adjika','Огурцы и помидоры с зелёной ореховой аджикой'],
    'სოკოს კრემსუპი ტრიუფელის პასტით':['Mushroom cream soup with truffle paste','Грибной крем-суп с трюфельной пастой'],
    'ბოსტნეულის კრემსუპი':['Vegetable cream soup','Овощной крем-суп'],
    'ხინკლუკების ნვნიანი':['Khinkluki soup','Суп с хинклуки'],
    'გოგრის კრემსუპი ბელგიური ვაფლის ბრუსკეტით':['Pumpkin cream soup with Belgian waffle bruschetta','Тыквенный крем-суп с брускеттой из бельгийской вафли'],
    'რავიოლის სუპი 4 ყველის შიგთავსით':['Ravioli soup with 4-cheese filling','Суп с равиоли, начинка из 4 сыров'],
    'ჩიხირთმა მწყრის პაშოტირებული კვერცხით':['Chikhirtma with poached quail egg','Чихиртма с яйцом перепёлки пашот'],
    'ზღვის პროდუქტების სუპი':['Seafood soup','Суп с морепродуктами'],
    'წიწილა მაყვლის სოუსში':['Chicken in blackberry sauce','Цыплёнок в ежевичном соусе'],
    'იმერული კუპატი თაშმიჯაბის გარნირით':['Imeretian kupati with tashmijabi','Имеретинский купати с ташмиджаби'],
    'ორაგულის სტეიკი ავოკადოს და კარტოფილის პიურეთი':['Salmon steak with avocado and mashed potato','Стейк из лосося с авокадо и картофельным пюре'],
    'შემწვარი წიწილა':['Fried chicken (tabaka-style)','Жареный цыплёнок'],
    'გამომცხვარი საქონლის ნეკნი ბარბექიუს სოუსით':['Baked beef ribs with BBQ sauce','Запечённые говяжьи рёбра с соусом барбекю'],
    'იმერული დაფა':['Imeretian platter','Имеретинская тарелка'],
    'ღორის ოჯახური':['Pork ojakhuri','Оджахури из свинины'],
    'მეგრული ხარჩო ღომის და ფუჩხოლიას ბურთებით':['Megrelian kharcho with ghomi and puchkholia balls','Мегрельское харчо с гоми и шариками пучхолиа'],
    'დასავლეთ საქართველოს დაფა':['West Georgian platter','Тарелка Западной Грузии'],
    'ღორის გულღვიძლი ბადექონში ელარჯის გარნირით':['Pork heart & liver in caul fat with elarji','Свиные сердце и печень в сетке с эларджи'],
    'ღორის ხორცის სტეიკი ანანასითა და ტკბილცხარე სოუსით':['Pork steak with pineapple and sweet-chili sauce','Свиной стейк с ананасом и сладко-острым соусом'],
    'ლობიო მჭავეულით და ნეშოიანი მჭადით':['Lobio (beans) with pickles and mchadi','Лобио с маринованными овощами и мчади'],
    'ალზე მოყვანილი ბოსტნეული':['Flame-grilled vegetables','Овощи на открытом огне'],
    'კარტოფილის კროკეტები რაჭული ლორით':['Potato croquettes with Rachian ham','Картофельные крокеты с рачинской ветчиной'],
    'მობრაწული სოკოს გარნირი':['Pan-fried mushrooms','Жареные грибы'],
    'კარტოფილი ფრი':['French fries','Картофель фри'],
    'მექსიკური კარტოფილი':['Mexican-style potatoes','Картофель по-мексикански'],
    'ბრინჯი ბოსტნეულით':['Rice with vegetables','Рис с овощами'],
    'ჩიზბურგერი':['Cheeseburger','Чизбургер'],
    'კლაბ-სენდვიჩი':['Club sandwich','Клаб-сэндвич'],
    'ორაგულის ბურგერი შავ ცომში':['Salmon burger in a black bun','Бургер с лососем в чёрной булочке'],
    'იმერული ხაჭაპური (6 ნაჭრიანი)':['Imeretian khachapuri (6 slices)','Имеретинский хачапури (6 кусочков)'],
    'იმერული ლობიანი (6 ნაჭრიანი)':['Imeretian lobiani (6 slices)','Имеретинский лобиани (6 кусочков)'],
    'ფენოვანი ხაჭაპური':['Puff-pastry khachapuri','Слоёный хачапури'],
    'ფენოვანი ლობიანი':['Puff-pastry lobiani','Слоёный лобиани'],
    'კუბდარი':['Kubdari','Кубдари'],
    'აჭარული ხაჭაპური':['Adjarian khachapuri','Хачапури по-аджарски'],
    'ლობიანი ვიჩინითა და მჭავეულობით':['Lobiani with vichin and pickles','Лобиани с вичином и маринованными овощами'],
    'ჭვიშტარი':['Chvishtari','Чвиштари'],
    'მჭადი':['Mchadi (cornbread)','Мчади (кукурузная лепёшка)'],
    'პიცა პეპერონი':['Pepperoni pizza','Пицца «Пепперони»'],
    'პიცა მარგარიტა მოცარელას ბურთებით':['Margherita pizza with mozzarella balls','Пицца «Маргарита» с шариками моцареллы'],
    'პიცა პროშუტო ლეღვით':['Prosciutto & fig pizza','Пицца с прошутто и инжиром'],
    'პიცა ოთხი ყველით':['Four-cheese pizza','Пицца «Четыре сыра»'],
    'პიცა დიავოლა':['Diavola pizza','Пицца «Дьявола»'],
    'პასტა კარბონარა':['Pasta carbonara','Паста карбонара'],
    'პასტა ბოლონეზე':['Pasta bolognese','Паста болоньезе'],
    'ოთხი ყველის პასტა მოცარელას ბურთებით':['Four-cheese pasta with mozzarella balls','Паста «Четыре сыра» с шариками моцареллы'],
    'პასტა ქათმითა და შებოლილი სულგუნით':['Pasta with chicken and smoked sulguni','Паста с курицей и копчёным сулугуни'],
    'ზღვის პროდუქტების პასტა':['Seafood pasta','Паста с морепродуктами'],
    'ტყემალი წითელი':['Red tkemali sauce','Ткемали красный'],
    'ტყემალი მწვანე':['Green tkemali sauce','Ткемали зелёный'],
    'პომიდვრის საწებელი':['Tomato sauce','Томатный соус'],
    'ტკბილ-ცხარე სოუსი':['Sweet & spicy sauce','Сладко-острый соус'],
    'კეტჩუპი':['Ketchup','Кетчуп'],
    'მექსიკური სოუსი':['Mexican sauce','Мексиканский соус'],
    'ყველის სოუსი 80 გრ':['Cheese sauce 80 g','Сырный соус 80 г'],
    'ესპრესო':['Espresso','Эспрессо'],
    'ორმაგი ესპრესო':['Double espresso','Двойной эспрессо'],
    'აფოგატო':['Affogato','Аффогато'],
    'ამერიკანო':['Americano','Американо'],
    'კაპუჩინო':['Cappuccino','Капучино'],
    'ლატე':['Latte','Латте'],
    'ცხელი შოკოლადი':['Hot chocolate','Горячий шоколад'],
    'ცხელი შოკოლადი მარშმელოუთი':['Hot chocolate with marshmallow','Горячий шоколад с маршмеллоу'],
    'ჩაი ველვეტი':['Velvet tea','Чай «Велвет»'],
    'ცივი ყავა':['Iced coffee','Холодный кофе'],
    'ცივი ყავა ნაყინით':['Iced coffee with ice cream','Холодный кофе с мороженым'],
    'ცივი ამერიკანო':['Iced americano','Холодный американо'],
    'ცივი კაპუჩინო':['Iced cappuccino','Холодный капучино'],
    'ცივი ლატე':['Iced latte','Холодный латте'],
    'ვანილის მილქშეიქი':['Vanilla milkshake','Ванильный милкшейк'],
    'მარწყვის მილქშეიქი':['Strawberry milkshake','Клубничный милкшейк'],
    'შოკოლადის მილქშეიქი':['Chocolate milkshake','Шоколадный милкшейк'],
    'კარამელის მილქშეიქი':['Caramel milkshake','Карамельный милкшейк'],
    'ბანანის სმუზი':['Banana smoothie','Банановый смузи'],
    'კენკრის სმუზი':['Berry smoothie','Ягодный смузи'],
    'მარწყვის სმუზი':['Strawberry smoothie','Клубничный смузи'],
    'რაფაელო ველვეტი':['Rafaello Velvet','Рафаэлло Велвет'],
    'აპეროლ სპრიცი':['Aperol Spritz','Апероль шприц'],
    'მოჰიტო':['Mojito','Мохито'],
    'მარწყვის მოჰიტო':['Strawberry mojito','Клубничный мохито'],
    'ესპრესო მარტინი':['Espresso Martini','Эспрессо мартини'],
    'პინა კოლადა':['Piña colada','Пина колада'],
    'ნეგრონი':['Negroni','Негрони'],
    'მარწყვის ლიმონათი':['Strawberry lemonade','Клубничный лимонад'],
    'კენკრის ლიმონათი':['Berry lemonade','Ягодный лимонад'],
    'ჟოლოს ლიმონათი':['Raspberry lemonade','Малиновый лимонад'],
    'მანგო მარაკუიას ლიმონათი':['Mango & passion fruit lemonade','Лимонад манго-маракуйя'],
    'პიტნა-ლიმონის ლიმონათი':['Mint & lemon lemonade','Лимонад мята-лимон'],
    'ქისი':['Kisi','Киси'],
    'კრახუნა':['Krakhuna','Крахуна'],
    'ტვიში':['Tvishi','Твиши'],
    'რქაწითელი':['Rkatsiteli','Ркацители'],
    'ოცხანური საფერე':['Okhanuri Sapere','Оцханури Сапере'],
    'ჯეკ დენიელსი':["Jack Daniel's",'Джек Дэниэлс'],
    'ჯეკ დენიელსი თაფლი':["Jack Daniel's Honey",'Джек Дэниэлс Медовый'],
    'ევან ვილიამსი':['Evan Williams','Эван Уильямс'],
    'იაგერ მაისტერი':['Jägermeister','Ягермейстер'],
    'ბეილისი':["Baileys",'Бейлис'],
    'კაპიტან მორგანი თეთრი / გოლდი / შავი':['Captain Morgan White / Gold / Black','Капитан Морган белый / золотой / чёрный'],
    'გრეი გუსი':['Grey Goose','Грей Гус'],
    'ჯინი ბროკერსი ვარდისფერი':['Brockmans Pink gin','Джин Брокманс розовый'],
    'ფინლანდია':['Finlandia','Финляндия'],
    'აბსოლუტი':['Absolut','Абсолют'],
    'ტეკილა სან ხოსე სილვერი შოტი':['San José Silver tequila (shot)','Текила Сан-Хосе Сильвер (шот)'],
    'ტეკილა სან ხოსე გოლდი შოტი':['San José Gold tequila (shot)','Текила Сан-Хосе Голд (шот)']
  };

  /* ---------- selector map: [selector, UI key, mode] ---------- */
  var MAP = [
    ['.nav-links li:nth-child(1) a','nav_menu'],['.nav-links li:nth-child(2) a','nav_reserve'],['.nav-links li:nth-child(3) a','nav_contact'],
    ['.hero .eyebrow','eyebrow'],['.hero .tag','tag'],['.hero .btn:not(.ghost)','view_menu'],['.hero .btn.ghost','book'],
    ['#menu .section-head h2','menu_h'],['#menu .section-head p','menu_p'],['#menu .note','note'],
    ['.reserve-text .eyebrow','res_eyebrow'],['.reserve-text h2','res_h'],['.reserve-text > p:nth-of-type(2)','res_p'],['.wa-badge','wa_badge'],
    ['label[for=name]','l_name'],['label[for=phone]','l_phone'],['label[for=date]','l_date'],['label[for=time]','l_time'],['label[for=guests]','l_guests'],
    ['#resForm button[type=submit]','reserve_btn'],
    ['#waBox h3','last_h'],['#waBox > p','last_p'],['#waLink','wa_btn'],['#waBox summary','wa_sum'],['#waBox details > p','wa_help'],
    ['#waCopy','copy'],['#waBox details a.btn','call_us'],
    ['#contact .foot-grid > div:nth-child(1) p','f_about'],
    ['#contact .foot-grid > div:nth-child(2) h3','f_find'],['#contact .foot-grid > div:nth-child(2) p:nth-of-type(1)','addr'],['#contact .foot-grid > div:nth-child(2) p:nth-of-type(2) a','maps'],
    ['#contact .foot-grid > div:nth-child(3) h3','f_hours'],['#hoursList li','hours'],
    ['#contact .foot-grid > div:nth-child(4) h3','f_call'],['#contact .foot-grid > div:nth-child(4) p:nth-of-type(1)','f_q'],['#callBtn','call_now']
  ];

  var lang = 'en';
  try { var s = localStorage.getItem('velvetLang'); if (LANGS.indexOf(s) >= 0) lang = s; else {
    var n = (navigator.language || 'en').slice(0,2).toLowerCase(); lang = n === 'ka' ? 'ka' : n === 'ru' ? 'ru' : 'en'; } } catch(_){}

  var $ = function(s){ return document.querySelector(s); };
  var $$ = function(s){ return [].slice.call(document.querySelectorAll(s)); };
  var t = function(k){ return UI[lang][k]; };
  window.tr = t;

  function setPrefer(){
    var p = $('.reserve-text > p[style]'); if (!p) return;
    var a = p.querySelector('a');
    p.firstChild.nodeValue = t('prefer');
    if (a && p.childNodes.length < 1) p.appendChild(a);
  }

  function apply(){
    var d = UI[lang];
    document.documentElement.lang = lang;
    document.title = d.title;
    MAP.forEach(function(m){ var el = $(m[0]); if (el) el.innerHTML = d[m[1]]; });
    var inp = $('#name'); if (inp) inp.placeholder = d.ph_name;
    setPrefer();
    var cp = $('.copy'); if (cp) { var y = $('#year'); cp.innerHTML = '© <span id="year">' + (y ? y.textContent : new Date().getFullYear()) + '</span> ' + d.copyright; }
    var fab = $('#callFab'); if (fab) fab.setAttribute('aria-label', d.aria_call);
    var bg = $('#burger'); if (bg) bg.setAttribute('aria-label', d.aria_menu);

    /* menu */
    $$('.tab').forEach(function(b, i){ if (d.tabs[i]) b.textContent = d.tabs[i]; });
    $$('.sec-title').forEach(function(h){
      if (!h.dataset.ka) h.dataset.ka = h.textContent;
      var tr = SEC[h.dataset.ka]; h.textContent = lang === 'ka' || !tr ? h.dataset.ka : tr[lang === 'en' ? 0 : 1];
    });
    $$('.item h4').forEach(function(h){
      if (!h.dataset.ka) h.dataset.ka = h.textContent;
      var tr = ITEM[h.dataset.ka]; h.textContent = lang === 'ka' || !tr ? h.dataset.ka : tr[lang === 'en' ? 0 : 1];
    });
    $$('.menu-panel .empty').forEach(function(e){ e.textContent = d.coming; });

    /* guests dropdown */
    var g = $('#guests');
    if (g) {
      var v = g.value; g.innerHTML = '';
      for (var i = 1; i <= 12; i++) g.add(new Option(i + (lang === 'ru' ? (i === 1 ? d.guest1 : (i < 5 ? d.guestN : ' гостей')) : (i === 1 ? d.guest1 : d.guestN)), i));
      g.add(new Option(d.large, '13+')); g.value = v || '2';
    }
    /* switcher state */
    $$('#langSw button').forEach(function(b){ b.classList.toggle('on', b.dataset.l === lang); });
  }

  /* translate the status messages written by the main script */
  var MSGKEYS = ['m_fill','m_phone','m_date'];
  function translateMsg(el, keys){
    var cur = el.textContent;
    for (var i = 0; i < keys.length; i++) for (var j = 0; j < LANGS.length; j++) {
      if (UI[LANGS[j]][keys[i]] === cur) { if (cur !== t(keys[i])) el.textContent = t(keys[i]); return; }
    }
  }

  function init(){
    var css = document.createElement('style');
    css.textContent = '.lang{display:flex;gap:4px;margin-left:auto;margin-right:16px}.lang button{background:transparent;border:1px solid rgba(216,178,122,.4);color:#cdbba0;border-radius:50px;padding:4px 11px;font:500 .8rem Jost,sans-serif;cursor:pointer}.lang button.on{background:#8e1b2e;border-color:#8e1b2e;color:#f6ecdc}@media(max-width:760px){.lang{margin-right:8px}.lang button{padding:4px 9px}.brand{font-size:1.05rem;white-space:nowrap}}';
    document.head.appendChild(css);
    var sw = document.createElement('div'); sw.className = 'lang'; sw.id = 'langSw';
    sw.innerHTML = '<button type="button" data-l="ka">ქარ</button><button type="button" data-l="en">EN</button><button type="button" data-l="ru">RU</button>';
    var inner = $('.nav-inner'), burger = $('#burger');
    inner.insertBefore(sw, burger || null);
    sw.addEventListener('click', function(e){
      var b = e.target.closest('button[data-l]'); if (!b) return;
      lang = b.dataset.l; try { localStorage.setItem('velvetLang', lang); } catch(_){}
      apply();
      var fm = $('#formMsg'); if (fm) translateMsg(fm, MSGKEYS);
    });
    var fm = $('#formMsg');
    if (fm) new MutationObserver(function(){ translateMsg(fm, MSGKEYS); }).observe(fm, {childList:true, characterData:true, subtree:true});
    var cb = $('#waCopy');
    if (cb) new MutationObserver(function(){
      var txt = cb.textContent;
      if (txt === 'Copied ✓' && lang !== 'en') cb.textContent = t('copied');
      if (txt === UI.ka.copied && lang === 'en') cb.textContent = 'Copied ✓';
    }).observe(cb, {childList:true, characterData:true, subtree:true});
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

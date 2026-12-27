import type { Lang } from "@/i18n";

type Section = { heading: string; body: string };
type LocaleContent = {
  title: string;
  excerpt: string;
  readTime: string;
  ctaLabel: string;
  intro: string;
  sections: Section[];
  outro: string;
};

export type BlogPost = {
  slug: string;
  emoji: string;
  date: string;
  ctaHref: string;
  i18n: Record<Lang, LocaleContent>;
};

export type LocalizedPost = {
  slug: string;
  emoji: string;
  date: string;
  title: string;
  excerpt: string;
  readTime: string;
  intro: string;
  sections: Section[];
  outro: string;
  cta: { label: string; href: string };
};

export const posts: BlogPost[] = [
  {
      slug: "onlayn-zapis-klientov",
      emoji: "📅",
      date: "2026-12-27",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "Онлайн-запись клиентов: сайт, Telegram-бот или готовый сервис",
          excerpt: "Салоны, мастера, клиники и автосервисы теряют клиентов, пока не ответили на звонок. Разбираю три способа принимать записи онлайн и кому какой подходит.",
          readTime: "5 мин",
          ctaLabel: "Обсудить онлайн-запись",
          intro: "Клиент хочет записаться в 23:40, когда вспомнил, что пора стричься. Звонить поздно, писать в директ — непонятно, ответят ли. Он открывает поиск и записывается к тому, у кого можно выбрать время самому. Онлайн-запись нужна не для красоты: она ловит клиентов, которые иначе ушли бы к конкуренту.",
          sections: [
            {
              heading: "Кому это нужно в первую очередь",
              body: "Всем, кто работает по времени: парикмахерские и барбершопы, маникюр, косметологи, массаж, стоматологии, ветклиники, автосервисы и шиномонтажи, репетиторы, фотостудии. Если вы или администратор полдня отвечаете на «а на завтра есть время?» — запись окупится в первый же месяц."
            },
            {
              heading: "Вариант 1. Готовый сервис записи",
              body: "Есть сервисы, где можно завести расписание мастеров и получить ссылку на запись за вечер. Плюсы — быстро и недорого на старте. Минусы — ежемесячная плата растёт с числом мастеров, оформление общее для всех, а клиенты ваших конкурентов видят в том же каталоге и вас, и их. Хороший вариант, чтобы попробовать."
            },
            {
              heading: "Вариант 2. Запись на вашем сайте",
              body: "Форма записи встроена прямо в ваш сайт: клиент выбирает услугу, мастера и свободное время, а вам приходит уведомление. Сайт при этом работает и как реклама: Google показывает его по запросам вроде «маникюр Тирасполь». Абонентской платы за каждого мастера нет, и всё выглядит в вашем стиле."
            },
            {
              heading: "Вариант 3. Telegram-бот",
              body: "У нас почти у всех есть Telegram, и записаться через бота людям проще, чем ставить приложение. Бот показывает свободное время, принимает запись, сам напоминает клиенту за день и за пару часов — это заметно снижает количество тех, кто «забыл и не пришёл». Мастер получает список записей на день прямо в Telegram."
            },
            {
              heading: "Что должно быть в любой записи",
              body: "Свободное время показывается честно и сразу обновляется. Клиент получает подтверждение и напоминание. Отменить или перенести можно без звонка. Вы видите все записи в одном месте, а не в трёх мессенджерах и тетради. Если чего-то из этого нет — запись будет создавать путаницу, а не убирать её."
            }
          ],
          outro: "Расскажите, как у вас сейчас записываются клиенты, — подскажу, что подойдёт: сайт, бот или их связка. Делаю онлайн-запись для бизнеса в Тирасполе, Бендерах и по Молдове. Напишите мне."
        },
        en: {
          title: "Online booking for clients: website, Telegram bot or a ready-made service",
          excerpt: "Salons, specialists, clinics and car services lose clients while the phone goes unanswered. Three ways to take bookings online and who each one suits.",
          readTime: "5 min",
          ctaLabel: "Discuss online booking",
          intro: "A client wants to book at 11:40 pm, when they remember it is time for a haircut. It is too late to call, and it is unclear whether anyone will answer a direct message. So they search and book with whoever lets them pick a time themselves. Online booking is not decoration: it catches clients who would otherwise go to a competitor.",
          sections: [
            {
              heading: "Who needs it most",
              body: "Anyone who works by appointment: hairdressers and barbers, nail studios, cosmetologists, massage, dentists, vet clinics, car services and tyre shops, tutors, photo studios. If you or your administrator spend half the day answering «do you have a slot tomorrow?», booking pays for itself in the first month."
            },
            {
              heading: "Option 1. A ready-made booking service",
              body: "There are services where you can set up your specialists' schedules and get a booking link in one evening. The upside is speed and a low starting price. The downside: the monthly fee grows with every specialist, the design is the same for everyone, and your competitors appear in the same catalogue next to you. A good way to try the idea."
            },
            {
              heading: "Option 2. Booking on your own website",
              body: "The booking form is built into your site: the client picks a service, a specialist and a free slot, and you get a notification. The site also works as advertising, because Google shows it for searches like «manicure Tiraspol». There is no per-specialist subscription, and everything looks like your brand."
            },
            {
              heading: "Option 3. A Telegram bot",
              body: "Almost everyone here uses Telegram, and booking through a bot is easier for people than installing an app. The bot shows free slots, takes the booking and reminds the client a day and a couple of hours before — which noticeably cuts the «forgot and did not come» cases. The specialist gets the day's bookings right in Telegram."
            },
            {
              heading: "What any booking system must have",
              body: "Free slots are shown honestly and update instantly. The client gets a confirmation and a reminder. Cancelling or rescheduling works without a phone call. You see all bookings in one place, not across three messengers and a notebook. Without these, booking creates confusion instead of removing it."
            }
          ],
          outro: "Tell me how clients book with you now, and I will suggest what fits: a website, a bot or both together. I build online booking for businesses in Tiraspol, Bender and across Moldova. Write to me."
        },
        ro: {
          title: "Programare online pentru clienți: site, bot Telegram sau serviciu gata făcut",
          excerpt: "Saloanele, meșterii, clinicile și service-urile auto pierd clienți cât timp nu răspund la telefon. Trei moduri de a primi programări online și cui i se potrivește fiecare.",
          readTime: "5 min",
          ctaLabel: "Discutăm programarea online",
          intro: "Clientul vrea să se programeze la 23:40, când își amintește că e timpul pentru tuns. E prea târziu să sune și nu e clar dacă i se va răspunde în mesaje. Așa că caută și se programează la cel care îi permite să-și aleagă singur ora. Programarea online nu e un decor: ea prinde clienții care altfel ar pleca la concurență.",
          sections: [
            {
              heading: "Cui îi trebuie în primul rând",
              body: "Tuturor celor care lucrează pe ore: frizerii și barbershop-uri, manichiură, cosmetologi, masaj, stomatologii, clinici veterinare, service-uri auto și vulcanizări, meditatori, studiouri foto. Dacă tu sau administratorul răspundeți jumătate de zi la «aveți loc mâine?», programarea se amortizează din prima lună."
            },
            {
              heading: "Varianta 1. Un serviciu de programare gata făcut",
              body: "Există servicii unde poți introduce programul meșterilor și primi un link de programare într-o seară. Avantaj — rapid și ieftin la început. Dezavantaj — abonamentul crește cu fiecare meșter, designul e același pentru toți, iar concurenții tăi apar în același catalog lângă tine. O variantă bună pentru a testa ideea."
            },
            {
              heading: "Varianta 2. Programare pe site-ul tău",
              body: "Formularul de programare este integrat în site: clientul alege serviciul, meșterul și ora liberă, iar tu primești o notificare. Site-ul lucrează totodată ca reclamă, pentru că Google îl afișează la căutări precum «manichiură Tiraspol». Nu există abonament pentru fiecare meșter, iar totul arată în stilul tău."
            },
            {
              heading: "Varianta 3. Bot în Telegram",
              body: "Aproape toți folosim Telegram, iar programarea printr-un bot e mai simplă pentru oameni decât instalarea unei aplicații. Botul arată orele libere, primește programarea și îi reamintește clientului cu o zi și cu câteva ore înainte — asta reduce vizibil cazurile «am uitat și n-am venit». Meșterul primește lista programărilor pe zi direct în Telegram."
            },
            {
              heading: "Ce trebuie să aibă orice sistem de programare",
              body: "Orele libere sunt afișate corect și se actualizează imediat. Clientul primește confirmare și memento. Anularea sau mutarea se face fără apel. Tu vezi toate programările într-un singur loc, nu în trei mesagerii și un caiet. Fără acestea, programarea creează confuzie în loc să o elimine."
            }
          ],
          outro: "Spune-mi cum se programează acum clienții tăi și îți voi sugera ce se potrivește: site, bot sau ambele. Fac programare online pentru afaceri din Tiraspol, Bender și din toată Moldova. Scrie-mi."
        }
      }
  },
  {
      slug: "sayt-dlya-kafe-s-dostavkoy",
      emoji: "🍕",
      date: "2026-12-27",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "Сайт для кафе и доставки еды: меню, заказ и оплата без посредников",
          excerpt: "Агрегаторы доставки забирают заметный процент с каждого заказа. Свой сайт или Telegram-бот с меню возвращает эти деньги и клиентов. Что в нём должно быть.",
          readTime: "6 мин",
          ctaLabel: "Обсудить сайт для кафе",
          intro: "У кафе с доставкой обычно три канала заказов: телефон, Instagram и агрегатор. Телефон занят в час пик, в Instagram отвечают через двадцать минут, а агрегатор берёт свой процент с каждого заказа. Свой сайт с меню и корзиной закрывает все три проблемы: клиент заказывает сам, когда удобно, а деньги и база клиентов остаются у вас.",
          sections: [
            {
              heading: "Меню, которое хочется заказать",
              body: "Главное на сайте кафе — меню с нормальными фотографиями, ценами и весом порции. Не PDF и не картинка с меню из зала, а карточки блюд, которые открываются на телефоне и сразу добавляются в корзину. Хорошие фото продают лучше любого текста: на них не стоит экономить."
            },
            {
              heading: "Заказ в три касания",
              body: "Выбрал блюда, указал адрес и телефон, подтвердил. Без регистрации, паролей и десяти полей. Каждый лишний шаг — это клиенты, которые бросили корзину. Повторные заказы ускоряет сохранённый адрес: второй раз человек заказывает за полминуты."
            },
            {
              heading: "Заказы сразу на кухню и в Telegram",
              body: "Заказ не должен лежать в почте, которую никто не открывает. Он сразу приходит в Telegram администратору или на кухню: состав, адрес, телефон, время доставки. Клиент получает подтверждение, что заказ принят. Так ничего не теряется даже в пятницу вечером."
            },
            {
              heading: "Оплата и зона доставки",
              body: "Можно принимать оплату наличными курьеру, картой при получении или онлайн. Обязательно покажите на сайте зону доставки, минимальную сумму заказа и стоимость доставки по районам — это частый вопрос, на который клиенты не хотят звонить."
            },
            {
              heading: "Как клиенты найдут сайт",
              body: "Люди ищут «доставка пиццы Тирасполь» или «суши Бендеры». Сайт с правильными страницами и описаниями появляется в Google по таким запросам, а ещё в Google Картах через бизнес-профиль. Ссылку на сайт ставьте в Instagram, на коробки и чеки: каждый, кто заказал один раз, должен знать, где заказать снова без процента посреднику."
            }
          ],
          outro: "Делаю сайты и Telegram-ботов для кафе, пиццерий и доставки еды в Тирасполе, Бендерах и по Молдове: меню, корзина, заказы в Telegram, оплата. Напишите — посчитаю под ваше меню."
        },
        en: {
          title: "A website for a café and food delivery: menu, ordering and payment without middlemen",
          excerpt: "Delivery aggregators take a noticeable cut of every order. Your own website or Telegram bot with a menu brings that money and those customers back. What it needs.",
          readTime: "6 min",
          ctaLabel: "Discuss a café website",
          intro: "A café with delivery usually takes orders through three channels: the phone, Instagram and an aggregator. The phone is busy at rush hour, Instagram replies come twenty minutes later, and the aggregator takes its percentage of every order. Your own site with a menu and a cart solves all three: customers order themselves whenever they like, and the money and the customer base stay with you.",
          sections: [
            {
              heading: "A menu people want to order from",
              body: "The heart of a café website is a menu with proper photos, prices and portion weight. Not a PDF or a picture of the in-house menu, but dish cards that open on a phone and go straight into the cart. Good photos sell better than any text, so do not save on them."
            },
            {
              heading: "Ordering in three taps",
              body: "Pick dishes, enter an address and phone number, confirm. No registration, passwords or ten form fields. Every extra step means customers abandoning the cart. A saved address speeds up repeat orders: the second time takes half a minute."
            },
            {
              heading: "Orders go straight to the kitchen and Telegram",
              body: "An order should not sit in an inbox nobody opens. It arrives instantly in Telegram for the administrator or the kitchen: items, address, phone, delivery time. The customer gets a confirmation that the order was accepted. Nothing gets lost, even on a Friday night."
            },
            {
              heading: "Payment and delivery zone",
              body: "You can take cash to the courier, card on delivery or online payment. Be sure to show the delivery zone, the minimum order and the delivery price by district on the site — customers ask this a lot and do not want to call for it."
            },
            {
              heading: "How customers will find the site",
              body: "People search for «pizza delivery Tiraspol» or «sushi Bender». A site with the right pages and descriptions appears in Google for those searches, and in Google Maps through a business profile. Put the link in Instagram, on boxes and receipts: everyone who ordered once should know where to order again without paying a middleman."
            }
          ],
          outro: "I build websites and Telegram bots for cafés, pizzerias and food delivery in Tiraspol, Bender and across Moldova: menu, cart, orders in Telegram, payment. Write to me and I will estimate it for your menu."
        },
        ro: {
          title: "Site pentru cafenea și livrare de mâncare: meniu, comandă și plată fără intermediari",
          excerpt: "Agregatoarele de livrare iau un procent vizibil din fiecare comandă. Propriul site sau bot Telegram cu meniu îți aduce înapoi acești bani și clienții. Ce trebuie să conțină.",
          readTime: "6 min",
          ctaLabel: "Discutăm site-ul cafenelei",
          intro: "O cafenea cu livrare primește de obicei comenzi pe trei canale: telefon, Instagram și un agregator. Telefonul e ocupat la ora de vârf, în Instagram se răspunde după douăzeci de minute, iar agregatorul ia procentul său din fiecare comandă. Propriul site cu meniu și coș rezolvă toate trei: clientul comandă singur când îi convine, iar banii și baza de clienți rămân la tine.",
          sections: [
            {
              heading: "Un meniu din care vrei să comanzi",
              body: "Principalul pe site-ul unei cafenele este meniul cu fotografii bune, prețuri și gramajul porției. Nu un PDF sau o poză cu meniul din sală, ci carduri de feluri care se deschid pe telefon și se adaugă imediat în coș. Fotografiile bune vând mai bine decât orice text, nu economisi la ele."
            },
            {
              heading: "Comanda în trei atingeri",
              body: "Alegi felurile, indici adresa și telefonul, confirmi. Fără înregistrare, parole și zece câmpuri. Fiecare pas în plus înseamnă clienți care abandonează coșul. Adresa salvată grăbește comenzile repetate: a doua oară omul comandă în jumătate de minut."
            },
            {
              heading: "Comenzile ajung direct în bucătărie și în Telegram",
              body: "Comanda nu trebuie să stea într-un e-mail pe care nu-l deschide nimeni. Ea ajunge imediat în Telegram la administrator sau în bucătărie: componență, adresă, telefon, ora livrării. Clientul primește confirmarea că a fost acceptată. Nimic nu se pierde, nici vineri seara."
            },
            {
              heading: "Plata și zona de livrare",
              body: "Poți accepta numerar la curier, card la primire sau plată online. Arată neapărat pe site zona de livrare, suma minimă și prețul livrării pe cartiere — e o întrebare frecventă pentru care clienții nu vor să sune."
            },
            {
              heading: "Cum vor găsi clienții site-ul",
              body: "Oamenii caută «livrare pizza Tiraspol» sau «sushi Bender». Un site cu paginile și descrierile potrivite apare în Google la astfel de căutări, iar în Google Maps — prin profilul de afacere. Pune linkul în Instagram, pe cutii și bonuri: oricine a comandat o dată trebuie să știe unde să comande din nou fără procentul intermediarului."
            }
          ],
          outro: "Fac site-uri și boți Telegram pentru cafenele, pizzerii și livrare de mâncare în Tiraspol, Bender și în toată Moldova: meniu, coș, comenzi în Telegram, plată. Scrie-mi și calculez pentru meniul tău."
        }
      }
  },
  {
      slug: "avtomatizaciya-biznesa-2027",
      emoji: "⚙️",
      date: "2026-12-27",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "Автоматизация малого бизнеса в 2027: что можно отдать программам",
          excerpt: "Январь — хорошее время навести порядок. Пять рутинных задач, которые в малом бизнесе до сих пор делают руками, хотя их давно можно поручить программе или боту.",
          readTime: "5 мин",
          ctaLabel: "Обсудить автоматизацию",
          intro: "В январе спрос обычно затихает, и у владельца бизнеса наконец появляется время подумать не о том, как пережить завтра, а о том, как работать проще. Хороший вопрос на начало года: что из того, что вы делаете каждый день руками, можно поручить программе? Обычно таких задач находится больше, чем кажется.",
          sections: [
            {
              heading: "Ответы на одинаковые вопросы",
              body: "«Сколько стоит?», «Есть в наличии?», «Во сколько работаете?», «Где вы находитесь?» — до половины сообщений клиентов повторяются слово в слово. Telegram-бот или AI-ассистент отвечает на них сразу и круглосуточно, а сложные вопросы передаёт вам. Вы перестаёте отвлекаться, а клиент не ждёт ответа до утра."
            },
            {
              heading: "Заявки и заказы в одном месте",
              body: "Когда заявки приходят в WhatsApp, Instagram, на почту и по телефону, часть из них теряется. Простая CRM собирает всё в один список: кто обратился, что хотел, на каком этапе. Видно, кому перезвонить, а кто уже купил. Это самая быстро окупаемая автоматизация для любого бизнеса."
            },
            {
              heading: "Напоминания клиентам",
              body: "Напомнить о записи, о том, что пора на повторное обслуживание, о неоплаченном счёте. Руками это делают от случая к случаю, программа — всегда. Автоматические напоминания в Telegram заметно уменьшают неявки и возвращают клиентов, которые просто забыли о вас."
            },
            {
              heading: "Отчёты, которые собираются сами",
              body: "Сколько было заказов за неделю, какой средний чек, что продаётся лучше, какой менеджер сколько закрыл. Если сейчас вы сводите это в Excel вечером в воскресенье, отчёт можно получать в Telegram сам по себе — каждый день или каждую неделю."
            },
            {
              heading: "С чего начать",
              body: "Не нужно автоматизировать всё сразу. Запишите на неделю, на что уходит ваше время и время сотрудников. Выберите одну задачу, которая повторяется чаще всего и раздражает больше всего, — с неё и начните. Маленькая автоматизация, которая работает, лучше большой системы, которая полгода в разработке."
            }
          ],
          outro: "Делаю Telegram-ботов, CRM и AI-ассистентов для малого бизнеса в Тирасполе, Бендерах и по Молдове. Расскажите, что отнимает у вас больше всего времени, — подскажу, как это упростить."
        },
        en: {
          title: "Small business automation in 2027: what you can hand over to software",
          excerpt: "January is a good time to tidy up. Five routine tasks small businesses still do by hand, even though a program or a bot could have taken them over long ago.",
          readTime: "5 min",
          ctaLabel: "Discuss automation",
          intro: "Demand usually quiets down in January, and a business owner finally has time to think not about surviving tomorrow but about working more simply. A good question for the start of the year: what do you do by hand every day that a program could do instead? Usually there are more such tasks than it seems.",
          sections: [
            {
              heading: "Answering the same questions",
              body: "«How much is it?», «Is it in stock?», «What are your hours?», «Where are you?» — up to half of customer messages repeat word for word. A Telegram bot or an AI assistant answers them instantly and around the clock, and hands the tricky questions to you. You stop getting distracted, and the customer does not wait until morning."
            },
            {
              heading: "Enquiries and orders in one place",
              body: "When enquiries come through WhatsApp, Instagram, email and the phone, some get lost. A simple CRM gathers everything into one list: who contacted you, what they wanted, at what stage. You can see who to call back and who has already bought. It is the fastest-paying automation for any business."
            },
            {
              heading: "Reminders for customers",
              body: "Remind about an appointment, about the next service, about an unpaid invoice. People do it now and then; a program does it every time. Automatic Telegram reminders noticeably cut no-shows and bring back customers who simply forgot about you."
            },
            {
              heading: "Reports that build themselves",
              body: "How many orders this week, the average ticket, what sells best, how much each manager closed. If you currently put this together in Excel on Sunday evening, the report can arrive in Telegram on its own — daily or weekly."
            },
            {
              heading: "Where to start",
              body: "You do not need to automate everything at once. For one week, write down what your time and your staff's time goes to. Pick the task that repeats most and annoys most, and start there. A small automation that works beats a big system that has been in development for six months."
            }
          ],
          outro: "I build Telegram bots, CRMs and AI assistants for small businesses in Tiraspol, Bender and across Moldova. Tell me what takes up most of your time, and I will suggest how to make it simpler."
        },
        ro: {
          title: "Automatizarea micilor afaceri în 2027: ce poți lăsa pe seama programelor",
          excerpt: "Ianuarie e un moment bun pentru a face ordine. Cinci sarcini de rutină pe care micile afaceri încă le fac manual, deși de mult le-ar putea prelua un program sau un bot.",
          readTime: "5 min",
          ctaLabel: "Discutăm automatizarea",
          intro: "În ianuarie cererea de obicei scade, iar proprietarul afacerii are în sfârșit timp să se gândească nu la cum să treacă ziua de mâine, ci la cum să lucreze mai simplu. O întrebare bună pentru început de an: ce faci manual în fiecare zi și ar putea face un program în locul tău? De obicei astfel de sarcini sunt mai multe decât pare.",
          sections: [
            {
              heading: "Răspunsuri la aceleași întrebări",
              body: "«Cât costă?», «Este în stoc?», «Ce program aveți?», «Unde vă aflați?» — până la jumătate din mesajele clienților se repetă cuvânt cu cuvânt. Un bot Telegram sau un asistent AI le răspunde imediat și non-stop, iar întrebările complicate ți le transmite ție. Nu mai ești distras, iar clientul nu așteaptă până dimineață."
            },
            {
              heading: "Cereri și comenzi într-un singur loc",
              body: "Când cererile vin prin WhatsApp, Instagram, e-mail și telefon, o parte se pierd. Un CRM simplu adună totul într-o listă: cine a scris, ce a vrut, în ce etapă e. Se vede pe cine trebuie să suni și cine a cumpărat deja. Este automatizarea care se amortizează cel mai repede în orice afacere."
            },
            {
              heading: "Mementouri pentru clienți",
              body: "Să amintești de programare, de următoarea revizie, de o factură neachitată. Oamenii o fac din când în când, programul — mereu. Mementourile automate în Telegram reduc vizibil neprezentările și aduc înapoi clienții care pur și simplu au uitat de tine."
            },
            {
              heading: "Rapoarte care se fac singure",
              body: "Câte comenzi au fost săptămâna aceasta, bonul mediu, ce se vinde mai bine, cât a închis fiecare manager. Dacă acum aduni asta în Excel duminică seara, raportul poate veni singur în Telegram — zilnic sau săptămânal."
            },
            {
              heading: "De unde să începi",
              body: "Nu trebuie să automatizezi totul deodată. Notează timp de o săptămână pe ce se duce timpul tău și al angajaților. Alege sarcina care se repetă cel mai des și enervează cel mai mult și începe cu ea. O automatizare mică ce funcționează e mai bună decât un sistem mare aflat de jumătate de an în dezvoltare."
            }
          ],
          outro: "Fac boți Telegram, CRM-uri și asistenți AI pentru mici afaceri din Tiraspol, Bender și din toată Moldova. Spune-mi ce îți ia cel mai mult timp și îți voi sugera cum să simplifici."
        }
      }
  },
  {
      slug: "sayt-k-prazdnichnym-prodazham",
      emoji: "🎁",
      date: "2026-12-03",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "Как подготовить сайт к праздничным продажам за две недели",
          excerpt: "Декабрь — месяц, когда люди покупают больше всего, а сайт часто к этому не готов. Что проверить и поправить заранее, чтобы праздничный поток не прошёл мимо.",
          readTime: "5 мин",
          ctaLabel: "Подготовить сайт",
          intro: "В декабре люди ищут подарки, заказывают продукты к столу, бронируют столики и записываются в салоны. Поиск по любой нише растёт, и часть этих людей попадает на ваш сайт. Обидно, если в этот момент там висят цены прошлого года, график без праздничных дней, а форма заявки третью неделю отправляет письма в никуда.",
          sections: [
            {
              heading: "Проверьте, что заявки доходят",
              body: "Это первое и самое важное. Оставьте на своём сайте тестовую заявку и заказ, если он есть, и посмотрите, пришли ли они вам. Формы ломаются тихо: поменяли почту, истёк пароль, хостинг обновил настройки — а сайт продолжает вежливо писать посетителю «спасибо, мы свяжемся». Я регулярно вижу клиентов, которые теряли заявки месяцами и узнавали об этом случайно."
            },
            {
              heading: "Обновите цены, наличие и график",
              body: "Человек, который увидел на сайте одну цену, а по телефону услышал другую, чаще всего просто уходит. Пройдитесь по главным страницам и поправьте цены. Добавьте график работы на праздники: работаете ли вы 31 декабря, 1 и 2 января, до скольки. Это вопрос, который задают все, и ответ на сайте снимает десятки звонков."
            },
            {
              heading: "Сделайте праздничное предложение заметным",
              body: "Если у вас есть подарочные сертификаты, наборы, скидка на предзаказ — вынесите это на первый экран главной страницы. Не в раздел «Акции», куда заходят единицы, а туда, где посетитель смотрит в первые секунды. Одной плашки с понятной выгодой и кнопкой «Заказать» достаточно."
            },
            {
              heading: "Посмотрите сайт с телефона",
              body: "В праздники с телефона заходит ещё больше людей, чем обычно: в дороге, в очереди, между делами. Откройте свой сайт со смартфона и попробуйте пройти путь клиента: найти товар или услугу, позвонить, оставить заявку. Если где-то пришлось увеличивать текст пальцами или кнопка не нажимается — это нужно поправить до наплыва, а не после."
            },
            {
              heading: "Не затевайте большой ремонт в декабре",
              body: "Неделю-две до праздников — плохое время для смены дизайна или переезда сайта на новую платформу. Если что-то пойдёт не так, исправлять придётся в самый горячий период. В декабре делайте точечные правки, а большие изменения планируйте на январь, когда спрос затихает."
            }
          ],
          outro: "Если хотите, я посмотрю ваш сайт перед праздниками: проверю заявки, мобильную версию и скорость, подскажу, что поправить в первую очередь. Мелкие правки делаю быстро, чтобы вы успели к сезону. Напишите мне."
        },
        en: {
          title: "How to get your website ready for holiday sales in two weeks",
          excerpt: "December is the month people buy the most, and websites are often not ready for it. What to check and fix in advance so the holiday rush does not pass you by.",
          readTime: "5 min",
          ctaLabel: "Get my site ready",
          intro: "In December people look for gifts, order food for the table, book restaurant tables and salon appointments. Searches grow in almost every niche, and some of those people land on your website. It is a shame if at that moment it shows last year's prices, opening hours without the holidays, and an enquiry form that has been sending messages into the void for three weeks.",
          sections: [
            {
              heading: "Check that enquiries actually arrive",
              body: "This comes first. Send a test enquiry through your own site, and a test order if you have a shop, and see whether they reach you. Forms break quietly: an email address changes, a password expires, the hosting updates its settings — and the site keeps politely telling visitors «thank you, we will be in touch». I regularly meet clients who lost enquiries for months and found out by accident."
            },
            {
              heading: "Update prices, stock and opening hours",
              body: "Someone who sees one price on the site and hears another on the phone usually just leaves. Go through your main pages and correct the prices. Add your holiday schedule: are you open on 31 December, 1 and 2 January, and until what time. Everyone asks this, and having the answer on the site saves dozens of calls."
            },
            {
              heading: "Make the holiday offer impossible to miss",
              body: "If you have gift vouchers, bundles or a pre-order discount, put them on the first screen of the home page. Not in a «Promotions» section that hardly anyone opens, but where the visitor looks in the first seconds. One banner with a clear benefit and an «Order» button is enough."
            },
            {
              heading: "Look at the site on a phone",
              body: "Over the holidays even more people browse from phones than usual: on the road, in queues, between errands. Open your site on a smartphone and walk the customer's path: find a product or service, call, send an enquiry. If you had to pinch-zoom the text or a button would not respond, fix it before the rush, not after."
            },
            {
              heading: "Do not start a big rebuild in December",
              body: "The last couple of weeks before the holidays is a bad time to change the design or move the site to a new platform. If something goes wrong, you will be fixing it during the busiest period. In December make targeted fixes, and plan big changes for January when demand quiets down."
            }
          ],
          outro: "If you like, I can look at your site before the holidays: check the enquiry forms, the mobile version and the speed, and tell you what to fix first. Small fixes I do quickly so you are ready for the season. Write to me."
        },
        ro: {
          title: "Cum pregătești site-ul pentru vânzările de sărbători în două săptămâni",
          excerpt: "Decembrie este luna în care oamenii cumpără cel mai mult, iar site-urile adesea nu sunt pregătite. Ce să verifici și să corectezi din timp, ca fluxul de sărbători să nu treacă pe lângă tine.",
          readTime: "5 min",
          ctaLabel: "Pregătesc site-ul",
          intro: "În decembrie oamenii caută cadouri, comandă mâncare pentru masa de sărbători, rezervă mese la restaurant și programări la saloane. Căutările cresc în aproape orice domeniu, iar o parte dintre acești oameni ajung pe site-ul tău. Ar fi păcat ca tocmai atunci să afișeze prețurile de anul trecut, un program fără zilele de sărbătoare și un formular care de trei săptămâni trimite cereri în gol.",
          sections: [
            {
              heading: "Verifică dacă cererile chiar ajung",
              body: "Acesta este primul pas. Trimite o cerere de test prin propriul site, și o comandă de test dacă ai magazin, și vezi dacă ajung la tine. Formularele se strică în tăcere: s-a schimbat adresa de e-mail, a expirat o parolă, hostingul și-a actualizat setările — iar site-ul continuă să-i spună politicos vizitatorului «mulțumim, vă contactăm». Întâlnesc des clienți care au pierdut cereri luni întregi și au aflat întâmplător."
            },
            {
              heading: "Actualizează prețurile, stocul și programul",
              body: "Cine vede un preț pe site și aude altul la telefon, de cele mai multe ori pur și simplu pleacă. Treci prin paginile principale și corectează prețurile. Adaugă programul de sărbători: lucrezi pe 31 decembrie, 1 și 2 ianuarie, până la ce oră. Toată lumea întreabă asta, iar răspunsul pe site economisește zeci de apeluri."
            },
            {
              heading: "Pune oferta de sărbători la vedere",
              body: "Dacă ai certificate cadou, seturi sau reducere la precomandă, pune-le pe primul ecran al paginii principale. Nu în secțiunea «Promoții», pe care o deschid puțini, ci acolo unde vizitatorul se uită în primele secunde. Un singur banner cu un beneficiu clar și un buton «Comandă» este suficient."
            },
            {
              heading: "Uită-te la site de pe telefon",
              body: "De sărbători, și mai mulți oameni intră de pe telefon decât de obicei: pe drum, la coadă, între treburi. Deschide site-ul pe smartphone și parcurge drumul clientului: găsește un produs sau un serviciu, sună, trimite o cerere. Dacă a trebuit să mărești textul cu degetele sau un buton nu răspunde, repară asta înainte de aglomerație, nu după."
            },
            {
              heading: "Nu începe o renovare mare în decembrie",
              body: "Ultimele două săptămâni dinaintea sărbătorilor sunt un moment prost pentru schimbarea designului sau mutarea site-ului pe altă platformă. Dacă ceva nu merge, vei repara exact în perioada cea mai aglomerată. În decembrie fă corecturi punctuale, iar schimbările mari planifică-le pentru ianuarie, când cererea scade."
            }
          ],
          outro: "Dacă vrei, mă uit la site-ul tău înainte de sărbători: verific formularele, versiunea mobilă și viteza și îți spun ce să corectezi mai întâi. Micile corecturi le fac repede, ca să fii gata pentru sezon. Scrie-mi."
        }
      }
  },
  {
      slug: "telegram-mini-app-dlya-magazina",
      emoji: "📲",
      date: "2026-12-03",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "Telegram Mini App: магазин прямо внутри Telegram",
          excerpt: "Каталог, корзина и заказ открываются в Telegram одной кнопкой, без установки приложений и без сайта. Кому это подходит и чем отличается от обычного бота.",
          readTime: "5 мин",
          ctaLabel: "Хочу Mini App",
          intro: "В Приднестровье и Молдове заказывают через мессенджеры больше, чем через сайты. Человек пишет в Telegram «а это есть?», ему отвечают фотографией, потом ценой, потом спрашивают адрес. Пять сообщений ради одного заказа, и всё это вручную. Mini App убирает эту переписку: клиент нажимает кнопку в боте и попадает в полноценный магазин, не выходя из Telegram.",
          sections: [
            {
              heading: "Что это такое",
              body: "Mini App — это небольшое веб-приложение, которое открывается внутри Telegram поверх чата. Выглядит как приложение: каталог с фотографиями, фильтры, корзина, оформление заказа. Ничего скачивать не нужно, регистрироваться тоже: Telegram уже знает имя клиента, а номер телефона он передаёт одной кнопкой. Заказ сразу приходит вам в Telegram или в таблицу."
            },
            {
              heading: "Чем это лучше обычного бота",
              body: "Обычный бот общается кнопками и сообщениями: выберите категорию, выберите товар, нажмите «Далее». Для трёх товаров это терпимо, для сотни уже мучение. Mini App показывает каталог как на сайте: листаешь, смотришь фото, кладёшь в корзину. Покупателю привычно, и он не бросает заказ на середине."
            },
            {
              heading: "Чем это лучше сайта",
              body: "Сайт нужно найти, открыть, запомнить. Mini App живёт там, где клиент и так проводит время: в Telegram. Ссылку на неё можно закрепить в канале, отправить в рассылке, поставить в описание профиля. Повторный заказ — два нажатия: открыл бота, нажал кнопку. А ещё можно отправить клиенту уведомление о статусе заказа или новой акции прямо в чат."
            },
            {
              heading: "Кому подходит",
              body: "Магазинам с постоянными покупателями: продукты, бытовая химия, косметика, цветы, кафе с доставкой. Тем, у кого уже есть Telegram-канал с подписчиками и заказы идут в личку. Сервисам с записью: салоны, мастера, автомойки. Если у вас разовые дорогие покупки и клиенты приходят из Google, сайт будет полезнее — но Mini App к нему можно добавить."
            },
            {
              heading: "Сколько это стоит и сколько делается",
              body: "Простой Mini App с каталогом и заказом в Telegram делается за одну-две недели. Если нужна оплата картой, учёт остатков или личный кабинет с историей заказов — дольше. Товары можно подгрузить из таблицы или с вашего сайта, вручную переносить не обязательно. Цена зависит от количества функций, точную назову после короткого разговора о вашем бизнесе."
            }
          ],
          outro: "У меня есть рабочий пример Mini App, который можно открыть и потрогать: каталог, корзина, оформление заказа. Напишите — покажу и расскажу, как это будет выглядеть для вашего магазина."
        },
        en: {
          title: "Telegram Mini App: a shop right inside Telegram",
          excerpt: "A catalogue, a cart and checkout that open in Telegram with one tap, with no app to install and no website needed. Who it suits and how it differs from a regular bot.",
          readTime: "5 min",
          ctaLabel: "I want a Mini App",
          intro: "In Transnistria and Moldova people order through messengers more than through websites. A customer writes on Telegram «do you have this?», gets a photo back, then a price, then a question about the address. Five messages for one order, all handled by hand. A Mini App removes that back-and-forth: the customer taps a button in the bot and lands in a full shop without leaving Telegram.",
          sections: [
            {
              heading: "What it is",
              body: "A Mini App is a small web application that opens inside Telegram on top of the chat. It looks like an app: a catalogue with photos, filters, a cart, checkout. Nothing to download and no sign-up: Telegram already knows the customer's name, and they share their phone number with one tap. The order lands with you in Telegram or in a spreadsheet straight away."
            },
            {
              heading: "Why it beats a regular bot",
              body: "A regular bot talks through buttons and messages: choose a category, choose a product, press «Next». For three products that is bearable; for a hundred it is torture. A Mini App shows the catalogue the way a website does: scroll, look at photos, add to cart. It feels familiar, so customers do not abandon the order halfway."
            },
            {
              heading: "Why it beats a website",
              body: "A website has to be found, opened and remembered. A Mini App lives where the customer already spends their time: in Telegram. You can pin the link in your channel, send it in a broadcast, put it in your profile description. A repeat order takes two taps: open the bot, press the button. You can also send the customer order-status updates or a new offer right in the chat."
            },
            {
              heading: "Who it suits",
              body: "Shops with regular customers: groceries, household goods, cosmetics, flowers, cafés with delivery. Businesses that already have a Telegram channel with subscribers and get orders in private messages. Booking-based services: salons, craftsmen, car washes. If you sell one-off expensive items and customers come from Google, a website will serve you better — but a Mini App can be added to it."
            },
            {
              heading: "Cost and timeline",
              body: "A simple Mini App with a catalogue and orders delivered to Telegram takes one to two weeks. Card payments, stock tracking or a personal account with order history take longer. Products can be loaded from a spreadsheet or from your website, so there is no need to retype them. The price depends on the features; I will give an exact figure after a short conversation about your business."
            }
          ],
          outro: "I have a working Mini App example you can open and try: catalogue, cart, checkout. Write to me — I will show it and explain how it would look for your shop."
        },
        ro: {
          title: "Telegram Mini App: un magazin direct în Telegram",
          excerpt: "Catalog, coș și comandă care se deschid în Telegram cu un singur buton, fără aplicații de instalat și fără site. Cui i se potrivește și prin ce diferă de un bot obișnuit.",
          readTime: "5 min",
          ctaLabel: "Vreau un Mini App",
          intro: "În Transnistria și Moldova oamenii comandă prin mesagerie mai mult decât prin site-uri. Clientul scrie în Telegram «aveți asta?», primește o fotografie, apoi prețul, apoi întrebarea despre adresă. Cinci mesaje pentru o comandă, toate scrise manual. Un Mini App elimină această corespondență: clientul apasă un buton în bot și ajunge într-un magazin complet, fără să iasă din Telegram.",
          sections: [
            {
              heading: "Ce este",
              body: "Un Mini App este o mică aplicație web care se deschide în Telegram, peste chat. Arată ca o aplicație: catalog cu fotografii, filtre, coș, finalizarea comenzii. Nu trebuie descărcat nimic și nici înregistrare: Telegram știe deja numele clientului, iar numărul de telefon îl transmite cu un singur buton. Comanda îți ajunge imediat în Telegram sau într-un tabel."
            },
            {
              heading: "De ce e mai bun decât un bot obișnuit",
              body: "Un bot obișnuit comunică prin butoane și mesaje: alege categoria, alege produsul, apasă «Mai departe». Pentru trei produse e suportabil, pentru o sută e un chin. Mini App arată catalogul ca pe un site: derulezi, te uiți la poze, pui în coș. E familiar pentru cumpărător, așa că nu abandonează comanda la jumătate."
            },
            {
              heading: "De ce e mai bun decât un site",
              body: "Un site trebuie găsit, deschis, ținut minte. Mini App trăiește acolo unde clientul își petrece oricum timpul: în Telegram. Linkul poate fi fixat în canal, trimis într-o difuzare, pus în descrierea profilului. O comandă repetată înseamnă două atingeri: deschizi botul, apeși butonul. În plus, poți trimite clientului notificări despre statutul comenzii sau o promoție nouă direct în chat."
            },
            {
              heading: "Cui i se potrivește",
              body: "Magazinelor cu clienți fideli: alimente, produse de uz casnic, cosmetică, flori, cafenele cu livrare. Celor care au deja un canal de Telegram cu abonați și primesc comenzi în privat. Serviciilor cu programare: saloane, meșteri, spălătorii auto. Dacă vinzi produse scumpe, cumpărate o singură dată, iar clienții vin din Google, un site îți va fi mai util — dar Mini App se poate adăuga la el."
            },
            {
              heading: "Cât costă și în cât timp se face",
              body: "Un Mini App simplu, cu catalog și comenzi trimise în Telegram, se face în una-două săptămâni. Plata cu cardul, evidența stocului sau un cont personal cu istoricul comenzilor cer mai mult timp. Produsele pot fi încărcate dintr-un tabel sau de pe site-ul tău, nu e nevoie să le introduci din nou. Prețul depinde de funcții; îți spun suma exactă după o scurtă discuție despre afacerea ta."
            }
          ],
          outro: "Am un exemplu funcțional de Mini App pe care îl poți deschide și încerca: catalog, coș, comandă. Scrie-mi — ți-l arăt și îți explic cum ar arăta pentru magazinul tău."
        }
      }
  },
  {
      slug: "crm-dlya-malogo-biznesa",
      emoji: "🗂️",
      date: "2026-12-03",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "CRM для малого бизнеса: когда пора уходить от тетради и Excel",
          excerpt: "Клиенты в блокноте, заявки в мессенджерах, телефоны в Excel. Как понять, что бизнесу нужна CRM, что в ней должно быть и почему не стоит брать самую навороченную.",
          readTime: "6 мин",
          ctaLabel: "Обсудить CRM",
          intro: "Почти у каждого малого бизнеса клиентская база начинается с тетради. Потом появляется таблица в Excel, потом заметки в телефоне, потом часть заявок живёт в Telegram, часть в Viber, а часть в голове у менеджера, который ушёл в отпуск. Всё работает, пока клиентов немного. А потом кто-то кому-то не перезвонил, и выясняется это только через неделю.",
          sections: [
            {
              heading: "Признаки, что пора",
              body: "Вы не можете быстро ответить, сколько заявок было за прошлый месяц и сколько из них стали продажами. Клиент звонит повторно, а вы не помните, о чём говорили в прошлый раз. Менеджеры ведут каждый свой список, и при увольнении контакты уходят вместе с человеком. Заявки теряются между мессенджерами. Если узнали хотя бы два пункта — тетрадь вы уже переросли."
            },
            {
              heading: "Что такое CRM без умных слов",
              body: "Это общая база клиентов, где у каждого есть карточка: имя, телефон, что хотел, о чём договорились, когда перезвонить. Плюс список сделок со статусами: новая заявка, в работе, ждём оплату, закрыта. Каждый сотрудник видит свою работу, руководитель видит всё. И главное: система сама напоминает, кому и когда позвонить, поэтому ничего не забывается."
            },
            {
              heading: "Почему не стоит брать самую навороченную",
              body: "Большие CRM умеют сотню вещей, и для команды из трёх-пяти человек это проблема, а не плюс. Сотрудники путаются, заполняют карточки через раз, и через месяц все снова ведут Excel, а дорогая подписка продолжает списываться. Для малого бизнеса лучше простая система, в которой есть только нужное, и которой реально пользуются каждый день."
            },
            {
              heading: "Безопасность базы",
              body: "Клиентская база — один из самых ценных активов бизнеса, и утекает она чаще всего не через хакеров, а через своих. Хорошая CRM даёт каждому сотруднику доступ только к его клиентам, ведёт журнал, кто что смотрел и выгружал, и не позволяет одним кликом скачать всю базу. Ещё стоит подумать, где хранятся данные: на своём сервере или в облаке, и в какой стране это облако."
            },
            {
              heading: "Готовая или своя",
              body: "Готовую CRM можно запустить за день, но придётся подстраиваться под её логику и платить за каждого пользователя каждый месяц. Своя делается дольше, зато работает ровно так, как устроен ваш бизнес, данные лежат у вас, а ежемесячных платежей за места нет. Для типовых продаж обычно хватает готовой. Если процесс нестандартный или важна полная защита базы, есть смысл сделать свою."
            }
          ],
          outro: "Я делаю простые CRM для небольших команд: клиенты, статусы, напоминания, роли и защита базы от выгрузки. Напишите — расскажу, что подойдёт именно вам, готовое решение или своя система."
        },
        en: {
          title: "CRM for a small business: when to move on from notebooks and Excel",
          excerpt: "Clients in a notebook, enquiries in messengers, phone numbers in Excel. How to tell your business needs a CRM, what it should include and why the most feature-packed one is a bad choice.",
          readTime: "6 min",
          ctaLabel: "Discuss a CRM",
          intro: "Almost every small business starts its client base in a notebook. Then comes an Excel sheet, then notes on a phone, then some enquiries live in Telegram, some in Viber, and some in the head of a manager who has gone on holiday. It all works while there are few clients. Then someone fails to call someone back, and you only find out a week later.",
          sections: [
            {
              heading: "Signs it is time",
              body: "You cannot quickly say how many enquiries came in last month and how many turned into sales. A client calls again and you do not remember what you discussed last time. Each manager keeps their own list, and when someone leaves, the contacts leave with them. Enquiries get lost between messengers. If two of these sound familiar, you have already outgrown the notebook."
            },
            {
              heading: "What a CRM is, without the jargon",
              body: "A shared client base where everyone has a card: name, phone, what they wanted, what was agreed, when to call back. Plus a list of deals with statuses: new enquiry, in progress, awaiting payment, closed. Each employee sees their own work; the owner sees everything. Most importantly, the system reminds you whom to call and when, so nothing slips."
            },
            {
              heading: "Why not to pick the most feature-packed one",
              body: "Big CRMs can do a hundred things, and for a team of three to five people that is a problem rather than a benefit. Staff get confused, fill in the cards every other time, and a month later everyone is back in Excel while the expensive subscription keeps billing. A small business is better off with a simple system that contains only what is needed and that people actually use every day."
            },
            {
              heading: "Keeping the database safe",
              body: "A client base is one of a business's most valuable assets, and it leaks far more often through insiders than through hackers. A good CRM gives each employee access only to their own clients, keeps a log of who viewed and exported what, and does not let anyone download the whole base in one click. It is also worth thinking about where the data is stored: on your own server or in the cloud, and in which country that cloud is."
            },
            {
              heading: "Off-the-shelf or custom",
              body: "An off-the-shelf CRM can be running in a day, but you have to adapt to its logic and pay for every user every month. A custom one takes longer, but it works exactly the way your business does, the data stays with you, and there are no monthly per-seat fees. For standard sales an off-the-shelf tool is usually enough. If your process is unusual or full protection of the base matters, a custom system makes sense."
            }
          ],
          outro: "I build simple CRMs for small teams: clients, statuses, reminders, roles and protection against bulk export of the base. Write to me and I will tell you what fits you best, a ready-made tool or your own system."
        },
        ro: {
          title: "CRM pentru afaceri mici: când e timpul să renunți la caiet și Excel",
          excerpt: "Clienți în caiet, cereri în mesagerie, numere de telefon în Excel. Cum îți dai seama că afacerea are nevoie de un CRM, ce trebuie să conțină și de ce nu merită să alegi cel mai complicat.",
          readTime: "6 min",
          ctaLabel: "Discutăm despre CRM",
          intro: "Aproape fiecare afacere mică își începe baza de clienți într-un caiet. Apoi apare un tabel Excel, apoi notițe în telefon, apoi o parte din cereri stau în Telegram, o parte în Viber, iar o parte în capul managerului plecat în concediu. Totul merge cât timp clienții sunt puțini. Apoi cineva nu sună înapoi pe cineva, iar afli abia peste o săptămână.",
          sections: [
            {
              heading: "Semne că e momentul",
              body: "Nu poți spune repede câte cereri au fost luna trecută și câte au devenit vânzări. Un client sună din nou, iar tu nu-ți amintești despre ce ați vorbit ultima dată. Fiecare manager își ține propria listă, iar când pleacă cineva, contactele pleacă odată cu el. Cererile se pierd între aplicațiile de mesagerie. Dacă te regăsești în cel puțin două puncte, ai depășit deja caietul."
            },
            {
              heading: "Ce este un CRM, fără cuvinte complicate",
              body: "O bază comună de clienți în care fiecare are o fișă: nume, telefon, ce a dorit, ce s-a convenit, când trebuie sunat înapoi. Plus o listă de tranzacții cu statusuri: cerere nouă, în lucru, așteptăm plata, închisă. Fiecare angajat își vede munca, conducătorul vede tot. Și, cel mai important, sistemul îți amintește singur pe cine și când să suni, așa că nimic nu se uită."
            },
            {
              heading: "De ce nu merită să alegi cel mai complicat",
              body: "CRM-urile mari știu să facă o sută de lucruri, iar pentru o echipă de trei-cinci oameni asta e o problemă, nu un avantaj. Angajații se încurcă, completează fișele din când în când, iar peste o lună toți lucrează din nou în Excel, în timp ce abonamentul scump se plătește în continuare. Pentru o afacere mică e mai bun un sistem simplu, cu exact ce e nevoie, pe care oamenii îl folosesc cu adevărat în fiecare zi."
            },
            {
              heading: "Siguranța bazei de date",
              body: "Baza de clienți este unul dintre cele mai valoroase bunuri ale afacerii și se scurge mult mai des prin oamenii proprii decât prin hackeri. Un CRM bun îi dă fiecărui angajat acces doar la clienții lui, ține un jurnal cu cine ce a văzut și exportat și nu permite descărcarea întregii baze dintr-un clic. Merită să te gândești și unde sunt stocate datele: pe serverul tău sau în cloud, și în ce țară se află acel cloud."
            },
            {
              heading: "Gata făcut sau propriu",
              body: "Un CRM gata făcut poate fi pornit într-o zi, dar va trebui să te adaptezi la logica lui și să plătești lunar pentru fiecare utilizator. Unul propriu se face mai greu, în schimb funcționează exact cum e organizată afacerea ta, datele rămân la tine și nu există plăți lunare pe utilizator. Pentru vânzări obișnuite, de regulă ajunge unul gata făcut. Dacă procesul e neobișnuit sau contează protecția completă a bazei, are sens unul propriu."
            }
          ],
          outro: "Fac CRM-uri simple pentru echipe mici: clienți, statusuri, mementouri, roluri și protecția bazei împotriva exportului. Scrie-mi și îți spun ce ți se potrivește: o soluție gata făcută sau un sistem propriu."
        }
      }
  },
  {
      slug: "tehnicheskoe-zadanie-na-sayt",
      emoji: "📐",
      date: "2026-10-28",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "Зачем сайту техническое задание и что в нём пишут",
          excerpt: "Без ТЗ сайт почти всегда выходит не таким, каким его представлял заказчик. Что это за документ, кто его составляет и как он экономит деньги обеим сторонам.",
          readTime: "5 мин",
          ctaLabel: "Обсудить проект",
          intro: "Самый частый конфликт между заказчиком и разработчиком звучит так: «я думал, это будет входить». Думал заказчик, не включил разработчик, виноватых нет — просто никто не записал. Техническое задание и есть та самая запись, после которой спорить не о чем.",
          sections: [
            {
              heading: "Что это такое простыми словами",
              body: "Это список того, что будет на сайте и как оно работает. Не юридический документ и не сто страниц текста: для сайта визитки хватает двух-трёх страниц. Главное свойство — конкретность. Не «удобный каталог», а «товары делятся на категории, у товара есть фото, цена, описание и кнопка заказа». Второе звучит скучнее, зато это нельзя понять двумя разными способами."
            },
            {
              heading: "Почему без него выходит не то",
              body: "В голове у заказчика уже есть готовый сайт, он его видит. Разработчик этого не видит и достраивает недостающее из своего опыта. Совпадают картинки редко. Потом начинается переделка: заказчик недоволен, разработчик считает, что сделал всё как договаривались, и оба по-своему правы. ТЗ просто переносит картинку из головы на бумагу, пока за неё ещё не заплачено."
            },
            {
              heading: "Что внутри",
              body: "Список страниц и что на каждой. Как выглядит заявка и куда она приходит. Нужны ли языки кроме одного. Что заказчик сможет менять сам, а что только через разработчика. Кто даёт тексты и фотографии — это, кстати, самый частый срыв сроков. Сроки по этапам и что входит в поддержку после запуска. Отдельно — чего на сайте точно не будет, этот пункт экономит больше всего нервов."
            },
            {
              heading: "Кто его пишет",
              body: "Обычно разработчик, после разговора с заказчиком. Клиент не обязан знать, как формулируют требования, его дело — рассказать про бизнес и ответить на вопросы. Я делаю так: созваниваемся, я расспрашиваю, потом присылаю документ. Заказчик читает и говорит, где я его не так понял. Поправили, согласовали — дальше работаем по нему, и к этому тексту возвращаемся при любом споре."
            },
            {
              heading: "Когда можно обойтись",
              body: "Если задача на пару часов — поправить текст, добавить страницу, поменять телефон, — писать ТЗ дольше, чем сделать. Хватит переписки. Но всё, что дороже нескольких сотен долларов и дольше недели, лучше начинать с документа. Не из любви к бюрократии, а потому что переделка стоит дороже, чем день на согласование."
            }
          ],
          outro: "Если вы собираетесь заказывать сайт — не важно, у меня или у кого-то ещё — попросите техническое задание до начала работ. Разработчик, который отказывается его писать, экономит свой день сейчас и ваши деньги потом. Напишите мне, и я составлю такой документ по вашему проекту."
        },
        en: {
          title: "Why a website needs a written brief and what goes in it",
          excerpt: "Without a brief a site almost always comes out different from what the client pictured. What the document is, who writes it and how it saves both sides money.",
          readTime: "5 min",
          ctaLabel: "Discuss a project",
          intro: "The most common argument between a client and a developer sounds like this: «I thought that was included». The client thought so, the developer did not include it, and nobody is at fault — it simply was never written down. A technical brief is that written record, and after it there is nothing left to argue about.",
          sections: [
            {
              heading: "What it actually is",
              body: "A list of what the site will contain and how it behaves. Not a legal contract and not a hundred pages: for a small business site two or three pages are enough. Its one essential quality is being specific. Not «a convenient catalogue», but «products are grouped into categories; a product has photos, a price, a description and an order button». The second version is duller, but it cannot be read two different ways."
            },
            {
              heading: "Why things go wrong without it",
              body: "The client already has a finished site in their head and can see it. The developer cannot, so they fill the gaps from their own experience. The two pictures rarely match. Then come the rebuilds: the client is unhappy, the developer believes they built what was agreed, and both are right in their own way. A brief moves the picture out of someone's head and onto paper while it is still free to change."
            },
            {
              heading: "What goes inside",
              body: "The list of pages and what sits on each. What an enquiry looks like and where it lands. Whether more than one language is needed. What the client will be able to edit alone and what needs the developer. Who supplies texts and photos — this, incidentally, is the most common reason deadlines slip. Milestones, and what support after launch covers. And separately: what the site will definitely not have. That last point saves the most nerves."
            },
            {
              heading: "Who writes it",
              body: "Usually the developer, after talking to the client. A client is not supposed to know how requirements are phrased; their job is to explain the business and answer questions. My own routine: we talk, I ask a lot, then I send the document over. The client reads it and points out where I misunderstood. We fix it, agree on it, and from then on it is the reference we return to whenever a question comes up."
            },
            {
              heading: "When you can skip it",
              body: "If the job takes a couple of hours — edit some text, add a page, change a phone number — writing a brief takes longer than doing the work. A chat thread is fine. But anything costing more than a few hundred dollars and running longer than a week is better started with a document. Not out of love for paperwork, but because redoing work costs more than a day of agreeing on it."
            }
          ],
          outro: "If you are about to commission a website — from me or from anyone else — ask for a written brief before the work starts. A developer who refuses to write one saves a day of their own time now and spends your money later. Write to me and I will put that document together for your project."
        },
        ro: {
          title: "De ce are nevoie un site de caiet de sarcini și ce conține",
          excerpt: "Fără un caiet de sarcini, site-ul iese aproape mereu altfel decât și-l imagina clientul. Ce este acest document, cine îl scrie și cum economisește bani pentru ambele părți.",
          readTime: "5 min",
          ctaLabel: "Discutăm proiectul",
          intro: "Cel mai frecvent conflict dintre client și dezvoltator sună așa: «credeam că asta e inclusă». Clientul a crezut, dezvoltatorul nu a inclus, iar vinovați nu există — pur și simplu nimeni nu a scris-o. Caietul de sarcini este exact acea notă scrisă, după care nu mai rămâne nimic de disputat.",
          sections: [
            {
              heading: "Ce este, pe scurt",
              body: "O listă cu ce va fi pe site și cum funcționează. Nu un document juridic și nu o sută de pagini: pentru un site de prezentare ajung două-trei pagini. Singura calitate esențială este să fie concret. Nu «un catalog comod», ci «produsele se împart în categorii, iar un produs are fotografii, preț, descriere și buton de comandă». A doua variantă e mai plictisitoare, în schimb nu poate fi înțeleasă în două feluri."
            },
            {
              heading: "De ce fără el iese altceva",
              body: "Clientul are deja site-ul gata în cap și îl vede. Dezvoltatorul nu îl vede și completează golurile din propria experiență. Cele două imagini coincid rar. Apoi încep refacerile: clientul e nemulțumit, dezvoltatorul consideră că a făcut ce s-a convenit, și fiecare are dreptate în felul lui. Caietul de sarcini mută imaginea din cap pe hârtie, cât timp schimbările sunt încă gratuite."
            },
            {
              heading: "Ce conține",
              body: "Lista paginilor și ce se află pe fiecare. Cum arată o cerere și unde ajunge. Dacă e nevoie de mai multe limbi. Ce va putea modifica singur clientul și ce doar prin dezvoltator. Cine furnizează textele și fotografiile — acesta este, de altfel, cel mai frecvent motiv de întârziere. Etapele și ce include suportul după lansare. Și separat: ce nu va avea site-ul. Acest ultim punct economisește cei mai mulți nervi."
            },
            {
              heading: "Cine îl scrie",
              body: "De obicei dezvoltatorul, după discuția cu clientul. Clientul nu e obligat să știe cum se formulează cerințele; treaba lui este să povestească despre afacere și să răspundă la întrebări. Eu procedez așa: vorbim, întreb mult, apoi trimit documentul. Clientul îl citește și îmi arată unde l-am înțeles greșit. Corectăm, aprobăm, iar de atunci el rămâne referința la care ne întoarcem la orice neclaritate."
            },
            {
              heading: "Când te poți lipsi de el",
              body: "Dacă munca durează câteva ore — o corectură de text, o pagină în plus, schimbarea unui număr de telefon — scrierea documentului durează mai mult decât lucrarea. O conversație ajunge. Dar orice costă mai mult de câteva sute de dolari și durează peste o săptămână merită început cu un document. Nu din dragoste de birocrație, ci pentru că refacerea costă mai mult decât o zi de discuții."
            }
          ],
          outro: "Dacă urmează să comandați un site — de la mine sau de la altcineva — cereți un caiet de sarcini înainte de începerea lucrului. Un dezvoltator care refuză să îl scrie economisește o zi din timpul lui acum și cheltuiește banii dumneavoastră mai târziu. Scrieți-mi și întocmesc acest document pentru proiectul dumneavoastră."
        }
      }
    },
    {
      slug: "sayt-na-dvuh-yazykah",
      emoji: "🗣️",
      date: "2026-10-28",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "Нужен ли сайту второй язык в Молдове и Приднестровье",
          excerpt: "Русский, румынский, английский: когда второй язык приносит заявки, когда это выброшенные деньги и почему автоперевод делает хуже, чем его отсутствие.",
          readTime: "5 мин",
          ctaLabel: "Обсудить мой случай",
          intro: "Вопрос про языки всплывает почти в каждом проекте, и ответ на него не «чем больше, тем лучше». Каждый язык — это не кнопка-переключатель, а вторая версия всех текстов, которую потом надо поддерживать. Разберём, когда это окупается, а когда нет.",
          sections: [
            {
              heading: "Сначала посмотрите, как вас ищут",
              body: "Не гадайте, а проверьте. Откройте Google и наберите то, что набрал бы ваш клиент: «жалюзи Тирасполь», «jaluzele Chișinău». Посмотрите, на каком языке написаны сайты в выдаче и сколько их. Если по-русски конкурентов десять, а по-румынски два — второй язык это не расход, а свободная ниша. В Приднестровье поиск идёт почти полностью по-русски, в Кишинёве картина другая, и это стоит учитывать."
            },
            {
              heading: "Когда второй язык окупается",
              body: "Когда вы работаете или собираетесь работать за пределами своего города. Когда среди клиентов есть юридические лица из правобережья — там документооборот на румынском, и сайт на одном русском выглядит чужим. Когда вы продаёте то, что покупают приезжие: аренда, туризм, медицина, перевозки. И когда есть экспорт или заказы из-за границы — тогда нужен английский, а не румынский."
            },
            {
              heading: "Когда это лишние деньги",
              body: "Магазин, кафе или мастерская, которые обслуживают свой район, прекрасно живут на одном языке. Второй язык тут не добавит ни одного клиента, зато добавит работы: каждую новую цену, акцию и статью придётся писать дважды. Через полгода вторая версия устаревает, и сайт начинает выглядеть заброшенным — это хуже, чем если бы её не было вовсе."
            },
            {
              heading: "Как это устроено внутри",
              body: "Правильно сделанный мультиязычный сайт — это не одна страница с переключателем, который подменяет надписи. У каждого языка свой адрес: site.com/ru/uslugi и site.com/ro/servicii. Так Google видит две отдельные страницы и показывает каждую своей аудитории. Если же текст подменяется скриптом на одном адресе, поисковик видит одну страницу на одном языке, и вторая версия в выдачу не попадает — то есть деньги потрачены впустую."
            },
            {
              heading: "Главная ошибка — автоперевод",
              body: "Поставить плагин, который переводит страницу на лету, кажется разумной экономией. На деле получается текст, который носитель языка читает с усмешкой, а Google помечает как некачественный. Отдельно смешно выходит с названиями услуг и товаров. Лучше один язык, написанный нормально, чем два, один из которых машинный. Если бюджет не тянет перевод всего сайта, переведите главную и страницу услуг, а блог оставьте на основном языке."
            }
          ],
          outro: "Если сомневаетесь, нужен ли вам второй язык — напишите мне, посмотрю вашу нишу и конкурентов в поиске и честно скажу, окупится это или нет. Бывает, что честный ответ — «не нужен», и это тоже экономия."
        },
        en: {
          title: "Does your website need a second language in Moldova?",
          excerpt: "Russian, Romanian, English: when a second language brings enquiries, when it is money thrown away, and why machine translation is worse than none at all.",
          readTime: "5 min",
          ctaLabel: "Discuss my case",
          intro: "The language question comes up in almost every project, and the answer is not «the more the better». A language is not a toggle button; it is a second version of every text that then has to be maintained. Let us look at when it pays off and when it does not.",
          sections: [
            {
              heading: "First check how people search for you",
              body: "Do not guess, look. Open Google and type what your client would type: «blinds Tiraspol», «jaluzele Chișinău». See which language the results are written in and how many there are. If there are ten competitors in Russian and two in Romanian, a second language is not a cost but an open niche. In Transnistria search runs almost entirely in Russian; in Chișinău the picture differs, and that is worth taking into account."
            },
            {
              heading: "When a second language pays off",
              body: "When you work, or plan to work, beyond your own town. When your clients include companies from the right bank — their paperwork is in Romanian and a Russian-only site feels foreign to them. When you sell what visitors buy: rentals, tourism, medicine, transport. And when there is export or work coming from abroad — in that case you need English, not Romanian."
            },
            {
              heading: "When it is wasted money",
              body: "A shop, a café or a workshop serving its own neighbourhood does perfectly well in one language. A second one will not add a single client, but it will add work: every new price, promotion and article has to be written twice. Six months later the second version is out of date and the site starts to look abandoned — which is worse than never having had it."
            },
            {
              heading: "How it works underneath",
              body: "A properly built multilingual site is not one page with a switch that swaps the labels. Each language gets its own address: site.com/en/services and site.com/ro/servicii. That way Google sees two separate pages and shows each to its own audience. If the text is swapped by a script at a single address, search engines see one page in one language and the second version never reaches results — meaning the money was spent for nothing."
            },
            {
              heading: "The main mistake is machine translation",
              body: "Installing a plugin that translates the page on the fly looks like sensible thrift. In practice you get text a native speaker reads with a smirk and Google flags as low quality. Service and product names come out especially funny. One language written properly beats two where one is machine-made. If the budget will not stretch to translating everything, translate the home and services pages and leave the blog in your main language."
            }
          ],
          outro: "If you are unsure whether you need a second language, write to me — I will look at your niche and your competitors in search and tell you honestly whether it will pay for itself. Sometimes the honest answer is «you do not need it», and that is a saving too."
        },
        ro: {
          title: "Are nevoie site-ul de a doua limbă în Moldova?",
          excerpt: "Rusă, română, engleză: când a doua limbă aduce cereri, când sunt bani aruncați și de ce traducerea automată e mai rea decât lipsa ei.",
          readTime: "5 min",
          ctaLabel: "Discutăm cazul meu",
          intro: "Întrebarea despre limbi apare aproape în fiecare proiect, iar răspunsul nu este «cu cât mai multe, cu atât mai bine». O limbă nu este un buton de comutare, ci a doua versiune a tuturor textelor, care apoi trebuie întreținută. Să vedem când se justifică și când nu.",
          sections: [
            {
              heading: "Întâi verificați cum vă caută lumea",
              body: "Nu ghiciți, verificați. Deschideți Google și scrieți ce ar scrie clientul dumneavoastră: «jaluzele Chișinău», «жалюзи Тирасполь». Uitați-vă în ce limbă sunt site-urile din rezultate și câte sunt. Dacă în rusă aveți zece concurenți, iar în română doi, a doua limbă nu este o cheltuială, ci o nișă liberă. În Transnistria căutarea se face aproape integral în rusă; la Chișinău tabloul e altul, iar asta contează."
            },
            {
              heading: "Când se justifică",
              body: "Când lucrați, sau vreți să lucrați, dincolo de orașul dumneavoastră. Când printre clienți sunt firme de pe malul drept — acolo actele sunt în română, iar un site doar în rusă pare străin. Când vindeți ce cumpără vizitatorii: cazare, turism, servicii medicale, transport. Și când aveți export sau comenzi din străinătate — atunci vă trebuie engleza, nu româna."
            },
            {
              heading: "Când sunt bani aruncați",
              body: "Un magazin, o cafenea sau un atelier care își servește cartierul funcționează foarte bine într-o singură limbă. A doua nu va aduce niciun client în plus, dar va adăuga muncă: fiecare preț nou, promoție sau articol trebuie scris de două ori. După o jumătate de an, a doua versiune rămâne în urmă, iar site-ul începe să pară abandonat — ceea ce e mai rău decât dacă nu ar fi existat."
            },
            {
              heading: "Cum funcționează pe dinăuntru",
              body: "Un site multilingv făcut corect nu este o pagină cu un comutator care schimbă etichetele. Fiecare limbă are adresa ei: site.com/ro/servicii și site.com/ru/uslugi. Astfel Google vede două pagini separate și o arată pe fiecare publicului potrivit. Dacă textul este schimbat de un script la aceeași adresă, motorul de căutare vede o singură pagină într-o singură limbă, iar a doua versiune nu ajunge în rezultate — adică banii au fost cheltuiți degeaba."
            },
            {
              heading: "Greșeala principală: traducerea automată",
              body: "Un plugin care traduce pagina din mers pare o economie rezonabilă. În realitate iese un text pe care un vorbitor nativ îl citește zâmbind, iar Google îl marchează drept de slabă calitate. Mai ales denumirile serviciilor și produselor sună caraghios. Mai bine o limbă scrisă ca lumea decât două, dintre care una făcută de mașină. Dacă bugetul nu acoperă tot site-ul, traduceți pagina principală și serviciile, iar blogul lăsați-l în limba de bază."
            }
          ],
          outro: "Dacă nu sunteți sigur că vă trebuie a doua limbă, scrieți-mi: mă uit la nișa dumneavoastră și la concurenții din căutare și vă spun sincer dacă se va amortiza. Uneori răspunsul cinstit este «nu vă trebuie», iar asta e tot o economie."
        }
      }
    },
    {
      slug: "otkuda-prihodyat-klienty-analitika",
      emoji: "📊",
      date: "2026-10-28",
      ctaHref: "/#contact",
      i18n: {
        ru: {
          title: "Как понять, откуда к вам приходят клиенты",
          excerpt: "«Кажется, из Instagram» — это не ответ. Какие три цифры смотреть владельцу сайта, что поставить, чтобы их видеть, и какие решения из них следуют.",
          readTime: "6 мин",
          ctaLabel: "Настроить аналитику",
          intro: "Спросите у владельца бизнеса, откуда приходят клиенты, и чаще всего услышите «по-разному» или «наверное, сарафан». Это честный ответ, но на нём нельзя построить ни одного решения. А цифры, которые превращают догадку в факт, собираются бесплатно и ставятся за час.",
          sections: [
            {
              heading: "Почему «сарафан» — это не ответ",
              body: "Пока вы не знаете, что работает, вы не можете это усилить. Вкладывать в рекламу наугад — всё равно что поливать огород в темноте: что-то вырастет, но вы не узнаете что и почему. Самая дорогая ошибка здесь не потраченные деньги, а брошенный канал, который на самом деле приносил больше всех, просто его никто не считал."
            },
            {
              heading: "Что показывает аналитика",
              body: "Она отвечает на три вопроса. Сколько людей было на сайте. Откуда они пришли: из поиска Google, из Instagram, по прямой ссылке, из рекламы. Что они делали: на какие страницы заходили, сколько времени провели, оставили заявку или ушли с главной. Этого набора хватает, чтобы перестать гадать."
            },
            {
              heading: "Что поставить",
              body: "Google Analytics — бесплатно, показывает источники и поведение. Google Search Console — тоже бесплатно, и это важнее: она показывает, по каким запросам вас находят в поиске и на каком месте вы стоите. Для Яндекса есть Метрика с записью визитов: можно буквально посмотреть видео, как человек водил мышкой по вашему сайту и где закрыл вкладку. Всё это ставится один раз и дальше собирает данные само."
            },
            {
              heading: "Какие три цифры смотреть",
              body: "Первая: сколько посетителей в месяц и растёт ли число. Вторая: из какого источника приходит больше всего — именно эту колонку стоит открывать раз в месяц. Третья, самая важная: сколько заявок на сто посетителей. Если на сайт заходит триста человек, а заявок три, проблема не в рекламе, а в самом сайте — люди приходят и не понимают, что делать дальше."
            },
            {
              heading: "Что с этим делать",
              body: "Канал, который даёт заявки, усиливайте. Канал, который даёт переходы, но не даёт заявок, разбирайте: возможно, вы обещаете в рекламе одно, а на странице другое. Если из поиска приходит мало, смотрите в Search Console, по каким запросам вас уже показывают, и дописывайте под них страницы. Самое ценное свойство этих цифр в том, что они превращают спор «реклама не работает» в конкретную задачу."
            }
          ],
          outro: "Если на вашем сайте ничего не стоит или стоит, но вы туда ни разу не заходили — напишите мне. Настрою аналитику и покажу, как читать отчёты, чтобы вы сами видели, откуда приходят люди и на каком шаге вы их теряете."
        },
        en: {
          title: "How to find out where your clients actually come from",
          excerpt: "«Instagram, I think» is not an answer. The three numbers a site owner should watch, what to install to see them, and what decisions follow.",
          readTime: "6 min",
          ctaLabel: "Set up analytics",
          intro: "Ask a business owner where their clients come from and you will usually hear «it varies» or «word of mouth, probably». It is an honest answer, but not one you can build a single decision on. The numbers that turn a guess into a fact are free to collect and take about an hour to set up.",
          sections: [
            {
              heading: "Why «word of mouth» is not an answer",
              body: "Until you know what works, you cannot do more of it. Spending on ads blindly is like watering a garden in the dark: something will grow, but you will not know what or why. The costliest mistake here is not the money spent — it is abandoning a channel that was quietly bringing in the most, simply because nobody counted it."
            },
            {
              heading: "What analytics shows you",
              body: "It answers three questions. How many people visited the site. Where they came from: Google search, Instagram, a direct link, paid ads. And what they did: which pages they opened, how long they stayed, whether they sent an enquiry or left from the home page. That set is enough to stop guessing."
            },
            {
              heading: "What to install",
              body: "Google Analytics — free, shows sources and behaviour. Google Search Console — also free and arguably more important: it shows which search queries bring people to you and what position you hold. For the Russian-speaking market, Yandex Metrica records sessions, so you can literally watch a video of someone moving their mouse around your site and see where they closed the tab. All of it is installed once and then collects data on its own."
            },
            {
              heading: "The three numbers to watch",
              body: "First: visitors per month, and whether the number is growing. Second: which source brings the most — that is the column worth opening once a month. Third, and most important: enquiries per hundred visitors. If three hundred people reach the site and you get three enquiries, the problem is not advertising but the site itself; people arrive and cannot tell what to do next."
            },
            {
              heading: "What to do with it",
              body: "Put more into the channel that produces enquiries. Take apart the channel that produces visits but no enquiries — often the advert promises one thing and the landing page says another. If little arrives from search, open Search Console, see which queries already show your site and write pages that answer them. The real value of these numbers is that they turn «advertising does not work» into a specific task."
            }
          ],
          outro: "If your site has nothing installed, or has it but you have never opened the reports — write to me. I will set analytics up and show you how to read it, so you can see for yourself where people come from and at which step you lose them."
        },
        ro: {
          title: "Cum aflați de unde vin de fapt clienții",
          excerpt: "«Cred că de pe Instagram» nu este un răspuns. Cele trei cifre pe care trebuie să le urmărească un proprietar de site, ce să instaleze ca să le vadă și ce decizii urmează.",
          readTime: "6 min",
          ctaLabel: "Configurăm analiza",
          intro: "Întrebați un antreprenor de unde îi vin clienții și de cele mai multe ori veți auzi «depinde» sau «probabil din recomandări». Este un răspuns sincer, dar pe el nu se poate construi nicio decizie. Iar cifrele care transformă presupunerea în fapt se adună gratuit și se instalează într-o oră.",
          sections: [
            {
              heading: "De ce «din recomandări» nu e un răspuns",
              body: "Până nu știți ce funcționează, nu puteți amplifica. Să investiți în reclamă la nimereală e ca și cum ați uda grădina pe întuneric: ceva va crește, dar nu veți ști ce și de ce. Cea mai scumpă greșeală aici nu sunt banii cheltuiți, ci canalul abandonat care, în realitate, aducea cel mai mult, doar că nimeni nu l-a numărat."
            },
            {
              heading: "Ce arată analiza",
              body: "Răspunde la trei întrebări. Câți oameni au fost pe site. De unde au venit: din căutarea Google, de pe Instagram, printr-un link direct, din reclamă. Și ce au făcut: ce pagini au deschis, cât au stat, dacă au trimis o cerere sau au plecat de pe prima pagină. Atât este suficient ca să nu mai ghiciți."
            },
            {
              heading: "Ce să instalați",
              body: "Google Analytics — gratuit, arată sursele și comportamentul. Google Search Console — tot gratuit și, de fapt, mai important: arată după ce căutări sunteți găsit și pe ce poziție vă aflați. Pentru publicul rusofon există Yandex Metrica, care înregistrează vizitele: puteți urmări literalmente un film cu mișcarea mouse-ului pe site și locul unde omul a închis fila. Toate se instalează o singură dată și apoi adună date singure."
            },
            {
              heading: "Cele trei cifre de urmărit",
              body: "Prima: câți vizitatori pe lună și dacă numărul crește. A doua: din ce sursă vin cei mai mulți — exact această coloană merită deschisă o dată pe lună. A treia, cea mai importantă: câte cereri la o sută de vizitatori. Dacă pe site intră trei sute de oameni și primiți trei cereri, problema nu e reclama, ci site-ul: oamenii ajung și nu înțeleg ce să facă mai departe."
            },
            {
              heading: "Ce faceți cu aceste date",
              body: "Canalul care aduce cereri merită întărit. Canalul care aduce vizite, dar nu cereri, merită analizat: deseori reclama promite una, iar pagina spune alta. Dacă din căutare vine puțin, deschideți Search Console, vedeți la ce întrebări apăreți deja și scrieți pagini care le răspund. Valoarea reală a acestor cifre este că transformă disputa «reclama nu funcționează» într-o sarcină concretă."
            }
          ],
          outro: "Dacă pe site-ul dumneavoastră nu este instalat nimic, sau este, dar nu ați deschis niciodată rapoartele — scrieți-mi. Configurez analiza și vă arăt cum se citește, ca să vedeți singur de unde vin oamenii și la ce pas îi pierdeți."
        }
      }
    },
  {
    slug: "mobilnaya-versiya-sayta",
    emoji: "📱",
    date: "2026-10-20",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Почему сайт обязан хорошо работать на телефоне",
        excerpt:
          "Больше 70% посетителей заходят с телефона. Что ломается на маленьком экране, как это проверить самому и во что обходится неудобный мобильный сайт.",
        readTime: "5 мин",
        ctaLabel: "Проверить мой сайт",
        intro:
          "Владелец открывает свой сайт на ноутбуке, видит красивую картинку и доволен. А три четверти его клиентов в этот момент смотрят совсем другое: мелкий текст, съехавшие кнопки и форму, в которую невозможно попасть пальцем. Разберём, почему так выходит и как проверить себя.",
        sections: [
          { heading: "С телефона заходят почти все", body: "По нашим сайтам в Приднестровье и Молдове доля мобильного трафика держится в районе 70-80%, а у магазинов и услуг бывает и выше. Человек увидел ссылку в Instagram, в переписке или в поиске — и открыл её там же, с телефона. Компьютер он включит в лучшем случае вечером, а скорее не включит вовсе." },
          { heading: "Что обычно ломается", body: "Текст приходится увеличивать пальцами. Кнопка «Заказать» уезжает за край экрана. Меню не открывается. Таблица с ценами не помещается и режется. Форма требует заполнить семь полей на крошечной клавиатуре. Телефон на сайте написан текстом, по нему нельзя позвонить нажатием. Каждая из этих мелочей по отдельности терпима, вместе они выгоняют человека за десять секунд." },
          { heading: "Google понижает такие сайты", body: "Поисковик давно оценивает сайты по мобильной версии, а не по компьютерной. Если страница неудобна на телефоне и грузится медленно, она опускается в выдаче — даже при хорошем тексте. То есть плохая мобильная версия бьёт дважды: и по тем, кто зашёл, и по тем, кто уже не зайдёт." },
          { heading: "Как проверить за пять минут", body: "Откройте свой сайт с телефона и попробуйте пройти путь клиента целиком: найти цену, найти адрес, оставить заявку. Не глазами, а пальцами, как обычный человек. Всё, обо что вы споткнулись, споткнёт и клиента. Дополнительно прогоните адрес через PageSpeed Insights от Google — он покажет скорость и прямо назовёт проблемы." },
          { heading: "Что обычно нужно исправить", body: "Увеличить шрифт до читаемого без приближения. Сделать кнопки крупнее — палец это не курсор. Сжать картинки, они главная причина медленной загрузки. Убрать из формы всё лишнее, оставив имя и телефон. Сделать номер кликабельным, а мессенджеры вынести на видное место. Обычно это день работы, а не переделка сайта с нуля." },
        ],
        outro:
          "Если не уверены, как ваш сайт выглядит у клиента в руках, пришлите мне адрес — посмотрю с телефона и честно скажу, что мешает людям оставить заявку. Это бесплатно и ни к чему не обязывает.",
      },
      en: {
        title: "Why your website must work well on a phone",
        excerpt:
          "Over 70% of visitors arrive from a phone. What breaks on a small screen, how to check it yourself and what an awkward mobile site costs you.",
        readTime: "5 min",
        ctaLabel: "Check my website",
        intro:
          "The owner opens the site on a laptop, sees a nice picture and feels fine. Meanwhile three quarters of their clients are looking at something else entirely: tiny text, buttons pushed off the screen and a form you cannot hit with a finger. Let's see why that happens and how to test yourself.",
        sections: [
          { heading: "Almost everyone arrives from a phone", body: "Across our sites in Transnistria and Moldova mobile traffic stays around 70-80%, and for shops and services it runs higher. People see a link on Instagram, in a chat or in search — and open it right there on the phone. They will switch on a computer in the evening at best, and more likely never." },
          { heading: "What usually breaks", body: "Text has to be pinch-zoomed. The «Order» button slides off the edge. The menu will not open. A price table does not fit and gets cut. A form asks for seven fields on a tiny keyboard. The phone number is plain text you cannot tap to call. Any one of these is survivable; together they push people away in ten seconds." },
          { heading: "Google ranks such sites lower", body: "Search has long judged sites by their mobile version, not the desktop one. If a page is awkward on a phone and loads slowly, it drops in results even with good content. So a poor mobile version hurts twice: those who came, and those who now never will." },
          { heading: "How to check in five minutes", body: "Open your site on a phone and walk the client's path end to end: find a price, find the address, submit a request. With your fingers, like a normal person, not with your eyes. Everything you stumble over will trip a client too. Then run the address through Google PageSpeed Insights — it shows speed and names the problems directly." },
          { heading: "What usually needs fixing", body: "Raise the font size so it reads without zooming. Make buttons bigger — a finger is not a cursor. Compress images, they are the main cause of slow loading. Strip the form down to a name and a phone number. Make the number tappable and put messenger links where they are easy to see. That is usually a day of work, not a rebuild." },
        ],
        outro:
          "If you are not sure how your site looks in a client's hand, send me the address — I will open it on a phone and tell you honestly what stops people from getting in touch. Free and with no obligation.",
      },
      ro: {
        title: "De ce site-ul trebuie să funcționeze bine pe telefon",
        excerpt:
          "Peste 70% dintre vizitatori intră de pe telefon. Ce se strică pe ecranul mic, cum verifici singur și cât te costă un site mobil incomod.",
        readTime: "5 min",
        ctaLabel: "Verifică-mi site-ul",
        intro:
          "Proprietarul deschide site-ul pe laptop, vede o imagine frumoasă și e mulțumit. Între timp trei sferturi dintre clienții lui văd cu totul altceva: text mărunt, butoane ieșite din ecran și un formular în care nu nimerești cu degetul. Să vedem de ce se întâmplă și cum te verifici singur.",
        sections: [
          { heading: "Aproape toți intră de pe telefon", body: "Pe site-urile noastre din Transnistria și Moldova traficul mobil se menține în jur de 70-80%, iar la magazine și servicii e și mai mare. Omul vede un link pe Instagram, într-o conversație sau în căutare — și îl deschide acolo, pe telefon. Calculatorul îl va porni cel mult seara, iar cel mai probabil deloc." },
          { heading: "Ce se strică de obicei", body: "Textul trebuie mărit cu degetele. Butonul «Comandă» iese din ecran. Meniul nu se deschide. Tabelul cu prețuri nu încape și se taie. Formularul cere șapte câmpuri pe o tastatură minusculă. Numărul de telefon e scris ca text simplu, nu poți suna dintr-o atingere. Fiecare în parte e suportabil, împreună alungă omul în zece secunde." },
          { heading: "Google coboară astfel de site-uri", body: "Căutarea evaluează de mult site-urile după versiunea mobilă, nu după cea de calculator. Dacă pagina e incomodă pe telefon și se încarcă greu, coboară în rezultate chiar și cu un text bun. Deci o versiune mobilă slabă lovește de două ori: în cei care au intrat și în cei care nu vor mai intra." },
          { heading: "Cum verifici în cinci minute", body: "Deschide site-ul pe telefon și parcurge tot drumul clientului: găsește un preț, găsește adresa, trimite o cerere. Cu degetele, ca un om obișnuit, nu doar cu ochii. Tot ce te încurcă pe tine va încurca și clientul. În plus, trece adresa prin Google PageSpeed Insights — arată viteza și numește direct problemele." },
          { heading: "Ce trebuie reparat de obicei", body: "Mărit fontul ca să se citească fără zoom. Butoane mai mari — degetul nu e cursor. Comprimat imaginile, ele sunt principala cauză a încărcării lente. Scos din formular tot ce e în plus, rămân numele și telefonul. Numărul făcut apelabil, iar linkurile de mesagerie puse la vedere. De obicei e o zi de lucru, nu o refacere de la zero." },
        ],
        outro:
          "Dacă nu ești sigur cum arată site-ul tău în mâna clientului, trimite-mi adresa — îl deschid pe telefon și îți spun sincer ce îi împiedică pe oameni să lase o cerere. Gratuit și fără obligații.",
      },
    },
  },
  {
    slug: "bezopasnost-sayta-ssl-bekapy",
    emoji: "🔒",
    date: "2026-10-20",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Безопасность сайта: сертификат, бэкапы и обновления",
        excerpt:
          "Что такое SSL и почему без него браузер пугает посетителей. Зачем нужны резервные копии, как часто их делать и что происходит со взломанными сайтами.",
        readTime: "6 мин",
        ctaLabel: "Проверить безопасность",
        intro:
          "О безопасности сайта вспоминают в двух случаях: когда браузер начал писать «Не защищено» и когда сайт уже лежит. Разберём заранее, что реально нужно небольшому бизнесу, без запугивания и лишней техники.",
        sections: [
          { heading: "SSL-сертификат: без него теряются клиенты", body: "Это то, из-за чего адрес начинается с https, а в браузере горит замочек. Сертификат шифрует данные между посетителем и сайтом, чтобы их нельзя было перехватить по дороге. Без него Chrome крупно пишет «Не защищено» прямо в адресной строке, и человек закрывает страницу, не разбираясь. Хорошая новость: нормальный сертификат сегодня бесплатный и ставится за десять минут. Если на вашем сайте его до сих пор нет, это просто недосмотр." },
          { heading: "Резервные копии — главное, на чём не стоит экономить", body: "Сайт может лечь от чего угодно: неудачное обновление, ошибка при правке, сбой хостинга, взлом. Если есть свежая копия, всё это чинится за полчаса. Если копии нет, сайт собирают заново, и это недели работы и новые деньги. Копии должны делаться автоматически и храниться отдельно от самого сайта — копия на том же сервере пропадёт вместе с ним." },
          { heading: "Как часто делать копии", body: "Для сайта-визитки, который меняется раз в месяц, хватит еженедельной копии. Для интернет-магазина с заказами нужна ежедневная, а лучше чаще: потерянные за сутки заказы — это живые деньги и обиженные клиенты. И раз в несколько месяцев копию надо проверять: восстановить её куда-нибудь и убедиться, что она рабочая. Копия, которую ни разу не разворачивали, нередко оказывается пустышкой." },
          { heading: "Обновления", body: "Большинство взломов происходит не потому, что сайтом занялся хакер, а потому, что робот нашёл известную дыру в старой версии движка или плагина. Такие дыры закрывают обновлениями, которые никто не ставит. Правило простое: обновлять раз в месяц и сразу после новостей о серьёзных уязвимостях. На самописном сайте движка нет, но библиотеки обновлять всё равно нужно." },
          { heading: "Что бывает со взломанным сайтом", body: "Обычно его не ломают ради вас. На страницы тихо вставляют чужие ссылки или перенаправление на другой сайт, и месяцами никто не замечает. А замечает Google: сайт вылетает из поиска и получает пометку «может быть опасен». Вернуть позиции потом дольше и дороже, чем было бы предотвратить. Отдельная беда — магазины: там воруют данные покупателей, и это уже вопрос репутации и ответственности." },
          { heading: "Минимум, который нужен каждому", body: "Сертификат SSL. Автоматические резервные копии в отдельном месте. Регулярные обновления. Разные и сложные пароли к хостингу, панели и почте — одинаковый пароль везде обесценивает всё остальное. И двухфакторный вход там, где он есть. Этого достаточно, чтобы не попасть в 99% неприятностей." },
        ],
        outro:
          "Если не знаете, есть ли у вашего сайта копии и когда он обновлялся — пришлите адрес, посмотрю и скажу прямо, что стоит починить в первую очередь. Поддержка сайта у меня входит в обслуживание, отдельно за это не беру.",
      },
      en: {
        title: "Website security: certificate, backups and updates",
        excerpt:
          "What SSL is and why browsers scare visitors away without it. Why backups matter, how often to make them and what happens to hacked sites.",
        readTime: "6 min",
        ctaLabel: "Check my security",
        intro:
          "People remember website security in two situations: when the browser starts saying «Not secure», and when the site is already down. Let's go through what a small business actually needs, without scare tactics or unnecessary technical detail.",
        sections: [
          { heading: "An SSL certificate: without it you lose visitors", body: "It is what makes the address start with https and puts a padlock in the browser. The certificate encrypts data between visitor and site so it cannot be intercepted on the way. Without it Chrome prints «Not secure» right in the address bar, and people close the page without thinking. The good news: a proper certificate is free today and takes ten minutes to install. If your site still lacks one, that is simply an oversight." },
          { heading: "Backups are the last thing to save money on", body: "A site can go down for any reason: a bad update, a mistake while editing, a hosting failure, a hack. With a fresh backup all of that is fixed in half an hour. Without one the site is rebuilt from scratch, which means weeks of work and new money. Backups must run automatically and be stored away from the site itself — a copy on the same server disappears along with it." },
          { heading: "How often to back up", body: "For a business-card site that changes once a month, weekly is enough. An online shop with orders needs daily or more often: a day of lost orders is real money and upset customers. And every few months a backup should be tested by actually restoring it somewhere. A backup nobody has ever restored quite often turns out to be empty." },
          { heading: "Updates", body: "Most hacks happen not because a hacker targeted you, but because a bot found a known hole in an outdated engine or plugin. Those holes are closed by updates nobody installs. The rule is simple: update monthly, and immediately after news of a serious vulnerability. A custom-built site has no engine, but its libraries still need updating." },
          { heading: "What happens to a hacked site", body: "Usually nobody breaks in for your sake. Hidden links or a redirect to another site are quietly inserted into your pages, and for months no one notices. Google does notice: the site falls out of search and gets flagged as possibly dangerous. Recovering those positions takes longer and costs more than prevention would have. Shops are a separate story: customer data gets stolen, and that becomes a matter of reputation and liability." },
          { heading: "The minimum everyone needs", body: "An SSL certificate. Automatic backups kept somewhere else. Regular updates. Different, strong passwords for hosting, admin panel and email — one shared password cancels out everything else. And two-factor login wherever it is offered. That is enough to stay out of 99% of trouble." },
        ],
        outro:
          "If you do not know whether your site has backups or when it was last updated, send me the address — I will look and tell you plainly what to fix first. Support is part of my maintenance work, I do not charge separately for it.",
      },
      ro: {
        title: "Securitatea site-ului: certificat, copii de rezervă și actualizări",
        excerpt:
          "Ce este SSL și de ce fără el browserul sperie vizitatorii. De ce ai nevoie de copii de rezervă, cât de des și ce se întâmplă cu site-urile sparte.",
        readTime: "6 min",
        ctaLabel: "Verifică securitatea",
        intro:
          "De securitatea site-ului oamenii își amintesc în două situații: când browserul începe să scrie «Nesecurizat» și când site-ul e deja căzut. Să vedem din timp ce îi trebuie în realitate unei afaceri mici, fără sperieturi și detalii tehnice inutile.",
        sections: [
          { heading: "Certificatul SSL: fără el pierzi clienți", body: "El face ca adresa să înceapă cu https și pune lacătul în browser. Certificatul criptează datele dintre vizitator și site, ca să nu poată fi interceptate pe drum. Fără el Chrome scrie mare «Nesecurizat» chiar în bara de adrese, iar omul închide pagina fără să stea pe gânduri. Vestea bună: un certificat normal e gratuit azi și se instalează în zece minute. Dacă site-ul tău încă nu îl are, e pur și simplu o scăpare." },
          { heading: "Copiile de rezervă — ultimul lucru la care să economisești", body: "Un site poate cădea din orice: o actualizare nereușită, o greșeală la editare, o defecțiune a hostingului, o spargere. Cu o copie proaspătă toate astea se repară în jumătate de oră. Fără copie, site-ul se reface de la zero, adică săptămâni de muncă și bani noi. Copiile trebuie făcute automat și păstrate separat de site — o copie pe același server dispare odată cu el." },
          { heading: "Cât de des", body: "Pentru un site de vizită care se schimbă o dată pe lună, o copie săptămânală ajunge. Un magazin online cu comenzi are nevoie de una zilnică sau mai des: comenzile pierdute pe o zi înseamnă bani reali și clienți supărați. Iar o dată la câteva luni copia trebuie testată, restaurând-o undeva. O copie pe care nimeni nu a desfăcut-o vreodată se dovedește adesea goală." },
          { heading: "Actualizări", body: "Majoritatea spargerilor nu se întâmplă pentru că un hacker s-a ocupat de tine, ci pentru că un robot a găsit o gaură cunoscută într-o versiune veche de motor sau plugin. Acele găuri se închid prin actualizări pe care nu le instalează nimeni. Regula e simplă: actualizezi lunar și imediat după știri despre vulnerabilități serioase. Un site scris la comandă nu are motor, dar bibliotecile tot trebuie actualizate." },
          { heading: "Ce pățește un site spart", body: "De obicei nimeni nu intră de dragul tău. În pagini se strecoară discret linkuri străine sau o redirecționare către alt site, și luni de zile nu observă nimeni. Observă însă Google: site-ul iese din căutare și primește eticheta de posibil periculos. Recuperarea pozițiilor durează mai mult și costă mai mult decât ar fi costat prevenirea. Magazinele sunt o poveste aparte: acolo se fură datele cumpărătorilor, și devine o chestiune de reputație și răspundere." },
          { heading: "Minimul necesar oricui", body: "Certificat SSL. Copii automate păstrate în altă parte. Actualizări regulate. Parole diferite și puternice la hosting, panou și e-mail — o parolă comună anulează tot restul. Și autentificare în doi pași acolo unde există. Atât e de ajuns ca să eviți 99% dintre probleme." },
        ],
        outro:
          "Dacă nu știi dacă site-ul tău are copii de rezervă sau când a fost actualizat ultima dată, trimite-mi adresa — mă uit și îți spun direct ce trebuie reparat întâi. Suportul intră în întreținerea pe care o fac, nu îl taxez separat.",
      },
    },
  },
  {
    slug: "nuzhen-li-blog-biznesu",
    emoji: "📰",
    date: "2026-10-20",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Нужен ли блог на сайте и о чём там писать",
        excerpt:
          "Зачем небольшому бизнесу блог, как он приводит клиентов из поиска, о чём писать, если «у нас ничего интересного», и как часто публиковать.",
        readTime: "5 мин",
        ctaLabel: "Завести блог на сайте",
        intro:
          "Фраза «вам нужен блог» звучит как навязывание лишней работы. У вас магазин или услуги, а не журнал. Но блог решает одну вполне конкретную задачу: он приводит людей из поиска бесплатно и постоянно. Объясню, как это устроено.",
        sections: [
          { heading: "Как блог приводит клиентов", body: "Страница «Жалюзи в Тирасполе» отвечает ровно на один запрос. А люди ищут иначе: «почему потеет пластиковое окно», «чем отмыть пригоревшую кастрюлю», «сколько стоит сделать сайт». Это сотни разных формулировок, и под каждую нужна своя страница. Статья и есть такая страница. Человек приходит за ответом, получает его, видит, что вы в теме, и остаётся — а дальше становится клиентом." },
          { heading: "Почему это выгоднее рекламы", body: "Реклама работает, пока вы платите: выключили бюджет — поток прекратился. Статья, попавшая в поиск, приводит людей годами и бесплатно. Она не исчезает и не дорожает. Разница в том, что реклама даёт результат завтра, а блог через два-три месяца. Поэтому разумно делать и то и другое: реклама на сейчас, статьи на потом." },
          { heading: "О чём писать, если «ничего интересного»", body: "Пишите ответы на вопросы, которые клиенты задают вам каждый день. Вы отвечаете на них по телефону годами и считаете очевидными — а для человека со стороны это как раз то, что он гуглит. Как выбрать, сколько стоит, чем отличается, как ухаживать, что делать, если сломалось. Один вопрос — одна статья. Список тем на год набирается за вечер, если просто вспомнить переписки." },
          { heading: "Как часто и какого объёма", body: "Лучше две-три статьи в месяц стабильно, чем десять за неделю и потом тишина полгода. Поиск ценит регулярность. Объём — 600-1200 слов: этого хватает, чтобы раскрыть тему, и не настолько много, чтобы читатель устал. Важнее объёма конкретика: живые примеры, цифры, случаи из практики. Вода из нейросети без единого факта не ранжируется и не читается." },
          { heading: "Чего делать не стоит", body: "Не пишите «о нас» и новости компании — это никто не ищет. Не копируйте чужие тексты, поиск это видит. Не набивайте ключевые слова, сейчас это работает против вас. И не бросайте блог после трёх статей: первые результаты приходят месяца через три, а большинство сдаётся раньше." },
        ],
        outro:
          "Если решите вести блог, но не хотите писать сами — я делаю это для своих клиентов: подбираю темы под то, что реально ищут в вашей нише, пишу и публикую. Напишите, обсудим, подходит ли это вашему случаю.",
      },
      en: {
        title: "Does your site need a blog, and what to write there",
        excerpt:
          "Why a small business needs a blog, how it brings clients from search, what to write about when «nothing interesting happens here», and how often to publish.",
        readTime: "5 min",
        ctaLabel: "Start a blog on my site",
        intro:
          "«You need a blog» sounds like someone pushing extra work on you. You run a shop or a service, not a magazine. But a blog solves one very specific task: it brings people from search, for free and continuously. Here is how it works.",
        sections: [
          { heading: "How a blog brings clients", body: "A page titled «Blinds in Tiraspol» answers exactly one query. People search differently: «why does my window fog up», «how to clean a burnt pot», «how much does a website cost». That is hundreds of phrasings, and each needs its own page. An article is that page. Someone arrives for an answer, gets it, sees that you know the subject and stays — and later becomes a client." },
          { heading: "Why it beats advertising", body: "Advertising works while you pay: switch off the budget and the flow stops. An article that ranks brings people for years, for free. It does not disappear and does not get more expensive. The difference is that ads produce results tomorrow, a blog in two or three months. So doing both makes sense: ads for now, articles for later." },
          { heading: "What to write when «nothing is interesting»", body: "Write answers to the questions clients ask you every single day. You have been answering them on the phone for years and consider them obvious — but for an outsider that is exactly what they google. How to choose, what it costs, what the difference is, how to care for it, what to do when it breaks. One question, one article. A year's worth of topics comes together in one evening if you just go through your chats." },
          { heading: "How often and how long", body: "Two or three articles a month, steadily, beat ten in a week followed by six months of silence. Search rewards consistency. Length — 600 to 1200 words: enough to cover a topic, not so much that the reader gives up. Specifics matter more than length: real examples, numbers, cases from practice. Vague AI filler with no facts neither ranks nor gets read." },
          { heading: "What not to do", body: "Do not write «about us» pieces and company news — nobody searches for those. Do not copy other people's texts, search notices. Do not stuff keywords, that works against you now. And do not abandon the blog after three posts: first results arrive around month three, and most people quit before that." },
        ],
        outro:
          "If you decide to run a blog but do not want to write it yourself — I do this for my clients: I pick topics based on what people actually search in your niche, write and publish them. Message me and we will see whether it fits your case.",
      },
      ro: {
        title: "Are nevoie site-ul de un blog și despre ce să scrii acolo",
        excerpt:
          "De ce are nevoie o afacere mică de blog, cum aduce clienți din căutare, despre ce scrii dacă «la noi nu e nimic interesant» și cât de des publici.",
        readTime: "5 min",
        ctaLabel: "Pornește un blog",
        intro:
          "Expresia «ai nevoie de blog» sună a muncă în plus impusă. Tu ai un magazin sau servicii, nu o revistă. Dar blogul rezolvă o sarcină foarte concretă: aduce oameni din căutare, gratuit și constant. Îți explic cum funcționează.",
        sections: [
          { heading: "Cum aduce blogul clienți", body: "O pagină «Jaluzele în Tiraspol» răspunde exact la o singură căutare. Oamenii caută altfel: «de ce transpiră geamul de plastic», «cum curăț o oală arsă», «cât costă un site». Sunt sute de formulări, iar fiecare are nevoie de pagina ei. Articolul este acea pagină. Omul vine după un răspuns, îl primește, vede că te pricepi și rămâne — iar mai târziu devine client." },
          { heading: "De ce e mai avantajos decât reclama", body: "Reclama funcționează cât timp plătești: oprești bugetul, se oprește fluxul. Un articol ajuns în căutare aduce oameni ani la rând și gratuit. Nu dispare și nu se scumpește. Diferența e că reclama dă rezultat mâine, iar blogul peste două-trei luni. De aceea are sens să le faci pe amândouă: reclama pentru acum, articolele pentru mai târziu." },
          { heading: "Despre ce scrii dacă «nu e nimic interesant»", body: "Scrie răspunsuri la întrebările pe care clienții ți le pun în fiecare zi. Le răspunzi la telefon de ani de zile și ți se par evidente — dar pentru un om din afară exact asta caută pe Google. Cum aleg, cât costă, prin ce diferă, cum se îngrijește, ce fac dacă s-a stricat. O întrebare, un articol. O listă de teme pentru un an se adună într-o seară, dacă îți recitești conversațiile." },
          { heading: "Cât de des și cât de lung", body: "Mai bine două-trei articole pe lună, constant, decât zece într-o săptămână și apoi tăcere jumătate de an. Căutarea apreciază regularitatea. Lungimea — 600-1200 de cuvinte: destul cât să acoperi tema, nu atât cât să obosească cititorul. Mai important decât lungimea e concretul: exemple reale, cifre, cazuri din practică. Textul vag scos din inteligență artificială, fără niciun fapt, nu se clasează și nu se citește." },
          { heading: "Ce să nu faci", body: "Nu scrie texte «despre noi» și știri ale companiei — nimeni nu le caută. Nu copia texte străine, căutarea observă. Nu îndesa cuvinte cheie, acum lucrează împotriva ta. Și nu abandona blogul după trei articole: primele rezultate vin pe la luna a treia, iar majoritatea renunță înainte." },
        ],
        outro:
          "Dacă te hotărăști să ții un blog, dar nu vrei să scrii singur — fac asta pentru clienții mei: aleg temele după ce se caută în realitate în nișa ta, scriu și public. Scrie-mi și vedem dacă se potrivește cazului tău.",
      },
    },
  },
  {
    slug: "sayt-dlya-mastera-chastnika",
    emoji: "💇",
    date: "2026-10-01",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Нужен ли сайт мастеру-частнику: парикмахеру, мастеру маникюра, репетитору",
        excerpt:
          "Зачем сайт частному мастеру, если есть Instagram и сарафанное радио. Что должно быть на такой странице и сколько это стоит в Тирасполе и Молдове.",
        readTime: "5 мин",
        ctaLabel: "Сделать сайт мастеру",
        intro:
          "Мастер маникюра, парикмахер, репетитор, фотограф, мастер по ремонту — у большинства клиенты идут по рекомендациям и через Instagram. Вопрос справедливый: зачем тогда сайт. Разберём, что он даёт в реальности, а не в теории.",
        sections: [
          { heading: "Вас находят в Google, а не только по рекомендации", body: "Сарафанное радио работает, но оно ограничено кругом знакомых. А человек, который только что переехал в район или ищет мастера срочно, пишет в поиске «маникюр Тирасполь» или «репетитор по математике Бендеры». Instagram в таком поиске почти не показывается, а простой сайт-визитка — да. Это новые клиенты, которые про вас никогда не слышали." },
          { heading: "Сайт отвечает за вас в нерабочее время", body: "Цены, услуги, адрес, как записаться — всё это клиенты спрашивают в переписке по десять раз в день. На сайте это написано один раз и доступно круглосуточно. Вы перестаёте отвечать на одни и те же вопросы и тратите время только на реальные записи." },
          { heading: "Выглядит солиднее профиля в соцсети", body: "Когда у мастера есть свой адрес в интернете, доверия больше: это сигнал, что человек работает всерьёз и надолго. Особенно заметно в услугах, где важна репутация: ремонт, медицина, обучение, фото." },
          { heading: "Что должно быть на сайте мастера", body: "Первый экран: кто вы, что делаете и кнопка записи. Дальше услуги с ценами, портфолио работ, отзывы клиентов, адрес с картой и ссылки на мессенджеры. Главное — чтобы с телефона можно было в один клик позвонить или написать в WhatsApp. Большинство заходит именно с телефона." },
          { heading: "Сколько стоит", body: "Простой сайт-визитка для мастера — от 150 $, срок 3-5 дней. В стоимость входят адаптация под телефон, форма записи с уведомлением в Telegram и базовая настройка для поиска. Домен обходится примерно в 10-15 $ в год. Это разовые вложения, которые дальше работают сами." },
        ],
        outro:
          "Если клиенты приходят только по знакомым, а в поиске вас нет, вы теряете тех, кто готов платить, но просто не знает о вас. Напишите мне, расскажите о своих услугах, и я подскажу, что имеет смысл сделать именно в вашем случае.",
      },
      en: {
        title: "Does a solo professional need a website: stylist, nail artist, tutor",
        excerpt:
          "Why a private professional needs a website when they already have Instagram and word of mouth. What such a page should contain and what it costs in Tiraspol and Moldova.",
        readTime: "5 min",
        ctaLabel: "Build a website for me",
        intro:
          "Nail artists, hairdressers, tutors, photographers, repair specialists — most of them get clients through recommendations and Instagram. So the question is fair: why bother with a website. Let's look at what it actually gives you in practice.",
        sections: [
          { heading: "People find you on Google, not only by referral", body: "Word of mouth works, but it is limited to the circle of people who already know you. Someone who just moved to the area or needs a specialist urgently types «manicure Tiraspol» or «maths tutor Bender» into search. Instagram barely shows up in those results, a simple business-card website does. Those are new clients who have never heard of you." },
          { heading: "The site answers for you after hours", body: "Prices, services, address, how to book — clients ask the same things ten times a day in chat. On a website it is written once and available around the clock. You stop repeating yourself and spend time only on real bookings." },
          { heading: "It looks more solid than a social profile", body: "When a specialist has their own address online, trust goes up: it signals that the person works seriously and for the long run. This matters most in services where reputation counts: repairs, health, education, photography." },
          { heading: "What a specialist's website needs", body: "First screen: who you are, what you do and a booking button. Then services with prices, a portfolio, client reviews, address with a map and messenger links. The key thing is that from a phone a visitor can call or message on WhatsApp in one tap. Most people arrive from a phone." },
          { heading: "What it costs", body: "A simple business-card site for a specialist — from $150, ready in 3-5 days. The price includes mobile-responsive design, a booking form with a Telegram notification and basic search setup. A domain costs about $10-15 a year. It is a one-time investment that keeps working on its own." },
        ],
        outro:
          "If clients come only through acquaintances and search does not show you at all, you are losing people who are ready to pay but simply do not know about you. Message me, tell me about your services, and I will suggest what makes sense in your case.",
      },
      ro: {
        title: "Are nevoie un meșter independent de site: coafor, manichiuristă, meditator",
        excerpt:
          "De ce are nevoie de site un specialist independent, dacă are deja Instagram și recomandări. Ce trebuie să conțină o astfel de pagină și cât costă în Tiraspol și Moldova.",
        readTime: "5 min",
        ctaLabel: "Fă-mi un site",
        intro:
          "Manichiuriste, coafori, meditatori, fotografi, meșteri — majoritatea își găsesc clienții prin recomandări și Instagram. Întrebarea e corectă: atunci de ce un site. Să vedem ce îți oferă în realitate, nu în teorie.",
        sections: [
          { heading: "Te găsesc pe Google, nu doar prin recomandare", body: "Recomandările funcționează, dar sunt limitate la cercul celor care te cunosc deja. Omul care tocmai s-a mutat în zonă sau caută urgent un specialist scrie în căutare «manichiură Tiraspol» sau «meditator matematică Bender». Instagram aproape nu apare în acele rezultate, un site de vizită simplu apare. Aceștia sunt clienți noi, care nu au auzit niciodată de tine." },
          { heading: "Site-ul răspunde în locul tău după program", body: "Prețuri, servicii, adresă, cum se face programarea — clienții întreabă aceleași lucruri de zece ori pe zi în chat. Pe site sunt scrise o dată și sunt disponibile non-stop. Nu mai repeți aceleași răspunsuri și pierzi timp doar cu programările reale." },
          { heading: "Arată mai serios decât un profil de rețea socială", body: "Când un specialist are propria adresă online, încrederea crește: e un semn că omul lucrează serios și pe termen lung. Se observă mai ales în servicii unde contează reputația: reparații, sănătate, educație, fotografie." },
          { heading: "Ce trebuie să aibă site-ul unui specialist", body: "Primul ecran: cine ești, ce faci și un buton de programare. Apoi serviciile cu prețuri, portofoliul lucrărilor, recenzii, adresa cu hartă și linkuri către mesagerie. Cel mai important: de pe telefon să se poată suna sau scrie pe WhatsApp dintr-o atingere. Majoritatea intră de pe telefon." },
          { heading: "Cât costă", body: "Un site de vizită simplu pentru un specialist — de la 150 $, gata în 3-5 zile. Prețul include adaptarea pentru telefon, formular de programare cu notificare în Telegram și configurarea de bază pentru căutare. Domeniul costă circa 10-15 $ pe an. E o investiție unică ce lucrează apoi singură." },
        ],
        outro:
          "Dacă clienții vin doar prin cunoscuți, iar în căutare nu apari deloc, pierzi oameni gata să plătească, dar care pur și simplu nu știu de tine. Scrie-mi, spune-mi despre serviciile tale și îți sugerez ce merită făcut în cazul tău.",
      },
    },
  },
  {
    slug: "kak-napisat-teksty-dlya-sayta",
    emoji: "✍️",
    date: "2026-10-01",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Как написать тексты для сайта, которые приводят клиентов",
        excerpt:
          "Как написать тексты для своего сайта: о чём писать на главной, как рассказать об услугах и чего избегать. Простые правила для владельца бизнеса.",
        readTime: "5 мин",
        ctaLabel: "Помочь с текстами",
        intro:
          "Самый частый затык при создании сайта — тексты. Дизайн готов, фото есть, а написать о себе пару абзацев оказывается тяжелее всего. Разберём, что и как писать, чтобы человек не закрыл страницу через пять секунд.",
        sections: [
          { heading: "Пишите о клиенте, а не о себе", body: "Самая частая ошибка: «мы динамично развивающаяся компания с индивидуальным подходом». Клиенту всё равно. Его волнует своя задача: починить, купить, успеть к сроку. Переверните фразу: не «мы предлагаем широкий ассортимент», а «привезём к двери в день заказа». Проверка простая: если фразу можно поставить на сайт любого конкурента, она бесполезна." },
          { heading: "Первый экран решает", body: "В первые секунды человек должен понять три вещи: что здесь предлагают, для кого это и что делать дальше. Один понятный заголовок, одна строка пояснения, одна кнопка. Красивый слоган без конкретики на этом месте только мешает." },
          { heading: "Конкретика вместо прилагательных", body: "«Быстрая доставка» — пусто. «Доставим за 2 часа по Тирасполю» — понятно. «Большой опыт» — пусто. «12 лет, более 400 установленных окон» — понятно. Цифры, сроки, города, гарантии работают в разы сильнее любых эпитетов." },
          { heading: "Короткие абзацы и подзаголовки", body: "Сайт не читают подряд, его просматривают по диагонали. Пишите абзацы по 2-3 предложения, разбивайте текст подзаголовками, выносите главное в списки. Человек должен понять суть, даже если прочитает только жирные строчки." },
          { heading: "Если писать совсем не получается", body: "Не мучайтесь. Запишите голосом, как вы объясняете свою услугу клиенту по телефону, и расшифруйте. Это почти готовый текст, живой и понятный. Я из такой расшифровки собираю страницу: убираю лишнее, выстраиваю структуру и добавляю ключевые слова для поиска." },
        ],
        outro:
          "Тексты можно не писать самому: достаточно рассказать мне про свой бизнес, а остальное я соберу. Напишите, и обсудим, что должно быть на вашем сайте.",
      },
      en: {
        title: "How to write website copy that actually brings clients",
        excerpt:
          "How to write the copy for your own website: what to put on the home page, how to describe services and what to avoid. Simple rules for a business owner.",
        readTime: "5 min",
        ctaLabel: "Help me with the copy",
        intro:
          "The most common blocker when building a website is the copy. The design is ready, the photos are there, but writing a couple of paragraphs about yourself turns out to be the hardest part. Let's go through what to write so a visitor does not close the page in five seconds.",
        sections: [
          { heading: "Write about the client, not about yourself", body: "The most common mistake: «we are a dynamically developing company with an individual approach». The client does not care. They care about their own problem: fix it, buy it, make the deadline. Flip the sentence: not «we offer a wide range», but «delivered to your door the same day». Simple test: if the sentence could sit on any competitor's site, it is useless." },
          { heading: "The first screen decides everything", body: "In the first seconds a person must understand three things: what is offered here, who it is for and what to do next. One clear headline, one line of explanation, one button. A beautiful slogan with no substance only gets in the way here." },
          { heading: "Specifics instead of adjectives", body: "«Fast delivery» is empty. «Delivered within 2 hours across Tiraspol» is clear. «Extensive experience» is empty. «12 years, over 400 windows installed» is clear. Numbers, deadlines, cities and guarantees work far better than any adjectives." },
          { heading: "Short paragraphs and subheadings", body: "Nobody reads a website top to bottom, people scan it. Write paragraphs of 2-3 sentences, break the text with subheadings, move the key points into lists. A visitor should get the gist even if they only read the bold lines." },
          { heading: "If writing just does not work", body: "Do not force it. Record yourself explaining your service to a client on the phone, then transcribe it. That is almost finished copy: alive and clear. I take such a transcript and turn it into a page: cut the extra, build the structure and add the keywords for search." },
        ],
        outro:
          "You do not have to write the copy yourself: just tell me about your business and I will put the rest together. Message me and we will go through what your site should say.",
      },
      ro: {
        title: "Cum scrii textele pentru site ca să aducă clienți",
        excerpt:
          "Cum scrii textele pentru propriul site: ce pui pe pagina principală, cum descrii serviciile și ce să eviți. Reguli simple pentru un proprietar de afacere.",
        readTime: "5 min",
        ctaLabel: "Ajută-mă cu textele",
        intro:
          "Cel mai frecvent blocaj când se face un site sunt textele. Designul e gata, pozele există, dar să scrii două paragrafe despre tine se dovedește cel mai greu. Să vedem ce și cum să scrii, ca vizitatorul să nu închidă pagina în cinci secunde.",
        sections: [
          { heading: "Scrie despre client, nu despre tine", body: "Cea mai frecventă greșeală: «suntem o companie în dezvoltare dinamică, cu abordare individuală». Clientului nu-i pasă. Pe el îl interesează problema lui: să repare, să cumpere, să se încadreze în termen. Întoarce fraza: nu «oferim o gamă largă», ci «livrăm la ușă în ziua comenzii». Testul e simplu: dacă fraza poate sta pe site-ul oricărui concurent, e inutilă." },
          { heading: "Primul ecran decide", body: "În primele secunde omul trebuie să înțeleagă trei lucruri: ce se oferă aici, pentru cine și ce să facă mai departe. Un titlu clar, un rând de explicație, un buton. Un slogan frumos fără concret doar încurcă în acest loc." },
          { heading: "Concret în loc de adjective", body: "«Livrare rapidă» e gol. «Livrăm în 2 ore în Tiraspol» e clar. «Experiență vastă» e gol. «12 ani, peste 400 de ferestre montate» e clar. Cifrele, termenele, orașele și garanțiile funcționează mult mai bine decât orice epitet." },
          { heading: "Paragrafe scurte și subtitluri", body: "Un site nu se citește rând cu rând, se parcurge în diagonală. Scrie paragrafe de 2-3 propoziții, împarte textul cu subtitluri, pune esențialul în liste. Omul trebuie să prindă ideea chiar dacă citește doar rândurile îngroșate." },
          { heading: "Dacă chiar nu îți iese să scrii", body: "Nu te chinui. Înregistrează-te vocal explicând serviciul tău unui client la telefon și transcrie. E aproape un text gata, viu și clar. Din așa o transcriere eu construiesc pagina: scot ce e în plus, fac structura și adaug cuvintele cheie pentru căutare." },
        ],
        outro:
          "Nu trebuie să scrii textele singur: e suficient să-mi povestești despre afacerea ta, restul adun eu. Scrie-mi și discutăm ce trebuie să conțină site-ul tău.",
      },
    },
  },
  {
    slug: "oshibki-pri-zakaze-sayta",
    emoji: "⚠️",
    date: "2026-10-01",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "5 ошибок при заказе сайта, из-за которых теряют деньги",
        excerpt:
          "Частые ошибки при заказе сайта: домен на разработчика, нет доступов, нет мобильной версии, оплата без договорённостей. Как не потерять деньги и время.",
        readTime: "5 мин",
        ctaLabel: "Обсудить мой проект",
        intro:
          "Чаще всего ко мне приходят не с нуля, а переделывать. И проблемы почти всегда одинаковые. Собрал пять ошибок, которые дороже всего обходятся заказчику, чтобы вы их не повторили, даже если делать будет не моя команда.",
        sections: [
          { heading: "1. Домен и хостинг оформлены на разработчика", body: "Самая дорогая ошибка. Пока всё хорошо, разницы не видно. Но стоит поссориться или потерять контакт с человеком, и сайт оказывается заложником: вы не можете ни перенести его, ни продлить домен. Регистрируйте домен и хостинг на свою почту и свой аккаунт, даже если вам предлагают «сделать всё под ключ»." },
          { heading: "2. Нет доступов на руках", body: "После сдачи проекта у вас должны остаться: доступ к домену, к хостингу или панели управления, к админке сайта и к почте, на которую всё оформлено. Если доступов нет, любое мелкое изменение будет возможно только через того же человека, и цена этих правок со временем вырастет." },
          { heading: "3. Сайт не проверили с телефона", body: "Больше половины посетителей заходят со смартфона. Сайт может отлично выглядеть на большом мониторе и разваливаться на телефоне: мелкий текст, кнопки, в которые не попасть, формы, которые не отправляются. Принимая работу, откройте сайт с телефона и пройдите весь путь клиента: от главной до отправки заявки." },
          { heading: "4. Забыли про заявки и аналитику", body: "Сайт сдан, а заявки уходят на почту, которую никто не проверяет, или не уходят вообще. Проверьте на приёмке: заполните форму сами и убедитесь, что сообщение пришло туда, где вы его увидите, например в Telegram. И сразу подключите счётчик посещений, иначе через полгода будет непонятно, работает сайт или нет." },
          { heading: "5. Нет договорённостей о поддержке", body: "Сайт — не картина на стене, ему нужны обновления, продление домена, иногда правки. Обсудите заранее: кто и на каких условиях вносит изменения после сдачи, сколько стоит час работы, как быстро реагируют на проблему. Это снимает большинство конфликтов." },
        ],
        outro:
          "Если сомневаетесь в своём текущем сайте или подрядчике, пришлите ссылку: бесплатно посмотрю и скажу, всё ли в порядке с доступами, мобильной версией и заявками.",
      },
      en: {
        title: "5 mistakes when ordering a website that cost you money",
        excerpt:
          "Common mistakes when ordering a website: the domain registered to the developer, no access credentials, no mobile version, no support agreement. How to avoid losing money and time.",
        readTime: "5 min",
        ctaLabel: "Discuss my project",
        intro:
          "Most people come to me not to start from scratch but to fix something. And the problems are almost always the same. Here are the five mistakes that cost clients the most, so you can avoid them even if someone else builds your site.",
        sections: [
          { heading: "1. The domain and hosting are registered to the developer", body: "The most expensive mistake. While everything is fine you see no difference. But once you fall out or lose contact with that person, the site becomes a hostage: you can neither move it nor renew the domain. Register the domain and hosting under your own email and account, even if you are offered a full turnkey service." },
          { heading: "2. You do not hold the access credentials", body: "After the project is delivered you should keep: access to the domain, to the hosting or control panel, to the site admin area and to the email everything is registered to. Without them any small change will only be possible through the same person, and the price of those edits tends to grow over time." },
          { heading: "3. Nobody tested the site on a phone", body: "More than half of visitors arrive from a smartphone. A site can look great on a large monitor and fall apart on a phone: tiny text, buttons you cannot hit, forms that do not submit. When accepting the work, open the site on your phone and walk the whole client path, from the home page to submitting a request." },
          { heading: "4. Leads and analytics were forgotten", body: "The site is delivered, but requests go to an inbox nobody checks, or do not arrive at all. Check it at handover: fill in the form yourself and make sure the message lands where you will see it, for example in Telegram. And connect a visitor counter right away, otherwise in six months nobody will know whether the site works." },
          { heading: "5. No agreement about support", body: "A website is not a painting on the wall: it needs updates, domain renewal and occasional edits. Agree in advance who makes changes after handover and on what terms, what an hour of work costs and how fast problems are handled. That removes most conflicts." },
        ],
        outro:
          "If you have doubts about your current site or contractor, send me the link: I will take a free look and tell you whether the access, the mobile version and the lead forms are in order.",
      },
      ro: {
        title: "5 greșeli la comandarea unui site care te costă bani",
        excerpt:
          "Greșeli frecvente la comandarea unui site: domeniul pe numele dezvoltatorului, lipsa accesurilor, lipsa versiunii mobile, fără înțelegere de suport. Cum să nu pierzi bani și timp.",
        readTime: "5 min",
        ctaLabel: "Discutăm proiectul meu",
        intro:
          "Cel mai des oamenii vin la mine nu de la zero, ci să refacem ceva. Iar problemele sunt aproape mereu aceleași. Am adunat cinci greșeli care costă cel mai scump, ca să le eviți chiar dacă site-ul ți-l face altcineva.",
        sections: [
          { heading: "1. Domeniul și hostingul sunt pe numele dezvoltatorului", body: "Cea mai scumpă greșeală. Cât timp e totul bine, nu se vede diferența. Dar dacă vă certați sau pierzi legătura cu omul acela, site-ul devine ostatic: nu-l poți nici muta, nici prelungi domeniul. Înregistrează domeniul și hostingul pe email-ul și contul tău, chiar dacă ți se propune «la cheie»." },
          { heading: "2. Nu ai accesurile la tine", body: "După predarea proiectului trebuie să-ți rămână: accesul la domeniu, la hosting sau panoul de control, la panoul de administrare al site-ului și la email-ul pe care e înregistrat totul. Fără ele, orice modificare mică va fi posibilă doar prin aceeași persoană, iar prețul acestor corecturi crește în timp." },
          { heading: "3. Site-ul nu a fost verificat de pe telefon", body: "Peste jumătate dintre vizitatori intră de pe smartphone. Un site poate arăta excelent pe un monitor mare și să se destrame pe telefon: text mic, butoane pe care nu nimerești, formulare care nu se trimit. Când primești lucrarea, deschide site-ul pe telefon și parcurge tot drumul clientului, de la pagina principală până la trimiterea cererii." },
          { heading: "4. S-a uitat de cereri și statistici", body: "Site-ul e predat, dar cererile ajung pe un email pe care nu-l verifică nimeni, sau nu ajung deloc. Verifică la predare: completează formularul tu însuți și asigură-te că mesajul ajunge acolo unde îl vei vedea, de exemplu în Telegram. Și conectează imediat un contor de vizite, altfel peste jumătate de an nu se va ști dacă site-ul funcționează." },
          { heading: "5. Nicio înțelegere despre suport", body: "Un site nu e un tablou pe perete: are nevoie de actualizări, prelungirea domeniului și uneori corecturi. Stabiliți din timp cine face modificările după predare și în ce condiții, cât costă o oră de lucru și cât de repede se reacționează la o problemă. Asta elimină majoritatea conflictelor." },
        ],
        outro:
          "Dacă ai dubii legate de site-ul tău actual sau de executant, trimite-mi linkul: mă uit gratuit și îți spun dacă accesurile, versiunea mobilă și formularele de cerere sunt în regulă.",
      },
    },
  },
  {
    slug: "zayavki-s-sayta-v-telegram",
    emoji: "📨",
    date: "2026-09-14",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Заявки с сайта сразу в Telegram: зачем и как это работает",
        excerpt:
          "Как сделать, чтобы заявка с сайта через секунду приходила вам в Telegram. Почему это ускоряет продажи и что нужно, чтобы настроить это для бизнеса в Тирасполе и Молдове.",
        readTime: "4 мин",
        ctaLabel: "Подключить заявки в Telegram",
        intro:
          "Клиент оставил заявку на сайте, а вы увидели её в почте через три часа. За это время он уже позвонил конкуренту. Решение простое: заявки должны приходить туда, где вы и так сидите весь день, — в Telegram. Разберём, как это работает.",
        sections: [
          { heading: "Как это работает", body: "Клиент заполняет форму на сайте: имя, телефон, что нужно. В ту же секунду бот присылает это сообщение вам в Telegram — в личку или в общий чат с менеджерами. Никаких писем, которые теряются в спаме, и никаких входов в админку. Открыл телефон — видишь заявку." },
          { heading: "Почему скорость решает", body: "Чем быстрее вы перезвонили, тем выше шанс продажи. Человек, который оставил заявку пять минут назад, ещё помнит, что ему нужно, и ещё не написал другим. Через пару часов он уже остыл или договорился с конкурентом. Заявки в Telegram позволяют ответить почти мгновенно, даже если вы не за компьютером." },
          { heading: "Что можно передавать", body: "Не только имя и телефон. В сообщение можно добавить, какую услугу выбрал клиент, с какой страницы пришла заявка, сумму заказа и комментарий. Если на сайте есть корзина, бот пришлёт полный состав заказа. Так менеджер сразу понимает, о чём разговор, и не переспрашивает." },
          { heading: "Сколько стоит и сроки", body: "Если сайт делаю я, отправка заявок в Telegram входит в стоимость. Подключить её к уже готовому сайту тоже можно — цена и срок зависят от того, на чём он сделан. Напишите, и я назову точную стоимость. Работаю в ПМР, так что обсудить и настроить можно быстро." },
        ],
        outro:
          "Если заявки с вашего сайта приходят на почту или вы их вообще не видите вовремя — это потерянные клиенты. Напишите мне адрес сайта, и я подскажу, как подключить заявки в Telegram.",
      },
      en: {
        title: "Website leads straight to Telegram: why and how it works",
        excerpt:
          "How to get a lead from your website delivered to your Telegram within a second. Why it speeds up sales and what it takes to set it up for a business in Tiraspol and Moldova.",
        readTime: "4 min",
        ctaLabel: "Connect leads to Telegram",
        intro:
          "A customer left a request on your site, and you saw it in your email three hours later. By then they had already called a competitor. The fix is simple: leads should arrive where you already spend your whole day — in Telegram. Here's how it works.",
        sections: [
          { heading: "How it works", body: "A customer fills out the form on your site: name, phone, what they need. That same second a bot sends the message to your Telegram — to your private chat or a shared chat with managers. No emails lost in spam and no logging into an admin panel. Open your phone and see the lead." },
          { heading: "Why speed matters", body: "The faster you call back, the higher the chance of a sale. Someone who left a request five minutes ago still remembers what they need and hasn't written to anyone else yet. A couple of hours later they've cooled off or agreed with a competitor. Leads in Telegram let you reply almost instantly, even when you're away from your computer." },
          { heading: "What can be sent", body: "Not only the name and phone. The message can include the service the customer chose, the page the request came from, the order amount and a comment. If the site has a cart, the bot sends the full order. That way a manager instantly understands the context and doesn't have to ask again." },
          { heading: "Cost and timeline", body: "If I build your site, sending leads to Telegram is included in the price. It can also be connected to an existing site — the price and timeline depend on what the site is built with. Message me and I'll give you the exact cost. I work in Transnistria, so we can discuss and set it up quickly." },
        ],
        outro:
          "If leads from your site go to email or you don't see them in time, those are lost customers. Send me your site address and I'll tell you how to connect leads to Telegram.",
      },
      ro: {
        title: "Cererile de pe site direct în Telegram: de ce și cum funcționează",
        excerpt:
          "Cum faci ca o cerere de pe site să-ți ajungă în Telegram într-o secundă. De ce accelerează vânzările și ce e nevoie pentru a o configura pentru o afacere în Tiraspol și Moldova.",
        readTime: "4 min",
        ctaLabel: "Conectează cererile la Telegram",
        intro:
          "Un client a lăsat o cerere pe site, iar tu ai văzut-o în email după trei ore. Între timp, el a sunat deja la concurent. Soluția e simplă: cererile trebuie să ajungă acolo unde stai oricum toată ziua — în Telegram. Să vedem cum funcționează.",
        sections: [
          { heading: "Cum funcționează", body: "Clientul completează formularul de pe site: nume, telefon, de ce are nevoie. În aceeași secundă, un bot îți trimite mesajul în Telegram — în chatul personal sau într-un chat comun cu managerii. Fără emailuri pierdute în spam și fără intrări în panoul de administrare. Deschizi telefonul și vezi cererea." },
          { heading: "De ce contează viteza", body: "Cu cât suni înapoi mai repede, cu atât șansa de vânzare e mai mare. Omul care a lăsat o cerere acum cinci minute încă își amintește de ce are nevoie și încă nu a scris altora. După câteva ore s-a răcit sau s-a înțeles cu un concurent. Cererile în Telegram îți permit să răspunzi aproape instantaneu, chiar dacă nu ești la calculator." },
          { heading: "Ce se poate transmite", body: "Nu doar numele și telefonul. Mesajul poate include serviciul ales de client, pagina de pe care a venit cererea, suma comenzii și un comentariu. Dacă site-ul are coș, botul trimite comanda completă. Astfel managerul înțelege imediat despre ce e vorba și nu mai întreabă din nou." },
          { heading: "Cost și termene", body: "Dacă site-ul îl fac eu, trimiterea cererilor în Telegram e inclusă în preț. Se poate conecta și la un site existent — prețul și termenul depind de platforma pe care e făcut. Scrie-mi și îți spun costul exact. Lucrez în Transnistria, așa că putem discuta și configura rapid." },
        ],
        outro:
          "Dacă cererile de pe site-ul tău ajung pe email sau nu le vezi la timp, aceștia sunt clienți pierduți. Trimite-mi adresa site-ului și îți spun cum conectăm cererile la Telegram.",
      },
    },
  },
  {
    slug: "google-biznes-profil-na-kartah",
    emoji: "📍",
    date: "2026-09-14",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Google Бизнес-профиль: как попасть на карты и получать звонки",
        excerpt:
          "Что такое Google Бизнес-профиль, почему он приводит клиентов даже без сайта и как его правильно заполнить. Простая инструкция для бизнеса в Тирасполе и Молдове.",
        readTime: "5 мин",
        ctaLabel: "Помочь с профилем",
        intro:
          "Когда человек ищет «ремонт телефонов Тирасполь» или «кафе рядом», Google первым делом показывает карту с компаниями. Попасть туда можно бесплатно — через Google Бизнес-профиль. Разберём, зачем он нужен и как заполнить его, чтобы звонили вам.",
        sections: [
          { heading: "Что это и зачем", body: "Бизнес-профиль — это карточка вашей компании в Google Поиске и на Google Картах: адрес, телефон, часы работы, фото, отзывы и кнопка «Позвонить». Для многих клиентов это первое, что они видят. Если карточки нет, на карте показываются только конкуренты." },
          { heading: "Как создать", body: "Профиль создаётся бесплатно на google.com/business через ваш Google-аккаунт. Нужно указать название, категорию, адрес или зону обслуживания, телефон и сайт. Затем Google подтверждает, что компания настоящая — обычно по телефону, SMS или видео. После подтверждения карточка появляется в поиске." },
          { heading: "Как заполнить, чтобы звонили", body: "Выберите точную основную категорию — от неё сильно зависит, по каким запросам вас покажут. Заполните часы работы, добавьте 10–20 живых фото и опишите услуги. Главное — отзывы: просите довольных клиентов оставить отзыв и отвечайте на каждый, в том числе на плохие. Карточки с отзывами и фото получают больше звонков." },
          { heading: "Профиль и сайт вместе", body: "Профиль приводит людей, а сайт их убеждает. Добавьте ссылку на сайт в карточку, а на сайте разместите карту и те же контакты. Одинаковые название, адрес и телефон везде помогают Google доверять вашей компании и показывать её выше." },
        ],
        outro:
          "Если у вас нет карточки в Google или она заполнена наполовину — вы теряете клиентов, которые ищут рядом. Напишите мне: помогу создать и заполнить профиль, а при необходимости сделаю сайт, который будет работать вместе с ним.",
      },
      en: {
        title: "Google Business Profile: how to get on the map and get calls",
        excerpt:
          "What a Google Business Profile is, why it brings customers even without a website and how to fill it out properly. A simple guide for businesses in Tiraspol and Moldova.",
        readTime: "5 min",
        ctaLabel: "Help with my profile",
        intro:
          "When someone searches for «phone repair Tiraspol» or «cafe near me», Google first shows a map with businesses. You can get there for free — with a Google Business Profile. Let's look at why you need it and how to fill it out so people call you.",
        sections: [
          { heading: "What it is and why", body: "A Business Profile is your company's card in Google Search and Google Maps: address, phone, opening hours, photos, reviews and a «Call» button. For many customers it's the first thing they see. If you don't have a card, only your competitors appear on the map." },
          { heading: "How to create it", body: "The profile is created for free at google.com/business with your Google account. You enter the name, category, address or service area, phone and website. Then Google confirms the business is real — usually by phone, SMS or video. After verification, the card appears in search." },
          { heading: "How to fill it out so people call", body: "Choose an accurate primary category — it strongly affects which searches you appear for. Fill in opening hours, add 10–20 real photos and describe your services. Most important are reviews: ask happy customers to leave one and reply to every review, including negative ones. Cards with reviews and photos get more calls." },
          { heading: "Profile and website together", body: "The profile brings people in, and the website convinces them. Add your website link to the card, and put a map and the same contacts on your site. The same name, address and phone everywhere help Google trust your business and rank it higher." },
        ],
        outro:
          "If you don't have a Google card or it's only half filled out, you're losing customers who search nearby. Message me: I'll help create and fill out your profile and, if needed, build a website that works together with it.",
      },
      ro: {
        title: "Profilul de companie Google: cum apari pe hartă și primești apeluri",
        excerpt:
          "Ce este Profilul de companie Google, de ce aduce clienți chiar și fără site și cum îl completezi corect. Un ghid simplu pentru afaceri din Tiraspol și Moldova.",
        readTime: "5 min",
        ctaLabel: "Ajutor cu profilul",
        intro:
          "Când cineva caută «reparații telefoane Tiraspol» sau «cafenea în apropiere», Google arată mai întâi o hartă cu companii. Poți ajunge acolo gratuit — prin Profilul de companie Google. Să vedem de ce ai nevoie de el și cum îl completezi ca să te sune pe tine.",
        sections: [
          { heading: "Ce este și de ce", body: "Profilul de companie este fișa firmei tale în Căutarea Google și pe Google Maps: adresă, telefon, program, poze, recenzii și butonul «Sună». Pentru mulți clienți e primul lucru pe care îl văd. Dacă nu ai fișă, pe hartă apar doar concurenții." },
          { heading: "Cum îl creezi", body: "Profilul se creează gratuit pe google.com/business cu contul tău Google. Introduci numele, categoria, adresa sau zona deservită, telefonul și site-ul. Apoi Google confirmă că firma e reală — de obicei prin telefon, SMS sau video. După confirmare, fișa apare în căutare." },
          { heading: "Cum îl completezi ca să te sune", body: "Alege o categorie principală exactă — de ea depinde mult la ce căutări apari. Completează programul, adaugă 10–20 de poze reale și descrie serviciile. Cel mai important sunt recenziile: roagă clienții mulțumiți să lase una și răspunde la fiecare, inclusiv la cele negative. Fișele cu recenzii și poze primesc mai multe apeluri." },
          { heading: "Profilul și site-ul împreună", body: "Profilul aduce oamenii, iar site-ul îi convinge. Adaugă linkul site-ului în fișă, iar pe site pune harta și aceleași contacte. Același nume, aceeași adresă și același telefon peste tot ajută Google să aibă încredere în firma ta și s-o afișeze mai sus." },
        ],
        outro:
          "Dacă nu ai fișă în Google sau e completată pe jumătate, pierzi clienții care caută în apropiere. Scrie-mi: te ajut să creezi și să completezi profilul, iar la nevoie fac un site care să funcționeze împreună cu el.",
      },
    },
  },
  {
    slug: "otzyvy-na-sayte-dlya-biznesa",
    emoji: "⭐",
    date: "2026-09-14",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Отзывы на сайте: почему без них клиенты не доверяют",
        excerpt:
          "Как отзывы влияют на решение клиента, где их собирать и как правильно показать на сайте, чтобы им верили. Советы для бизнеса в Тирасполе и Молдове.",
        readTime: "4 мин",
        ctaLabel: "Сделать блок отзывов",
        intro:
          "Прежде чем позвонить незнакомой компании, большинство людей ищет отзывы. Сайт без них выглядит как магазин с пустыми полками: вроде всё есть, но заходить страшно. Разберём, как отзывы помогают продавать и как их правильно показать.",
        sections: [
          { heading: "Почему отзывы продают", body: "Клиент не знает вас лично, и ему нужен знак, что до него здесь уже покупали и остались довольны. Отзывы других людей работают сильнее любых слов компании о себе. Особенно в небольших городах, где многие услуги ищут по рекомендации." },
          { heading: "Где взять отзывы", body: "Попросите постоянных клиентов написать пару предложений после заказа — большинство соглашается, если попросить сразу. Сохраняйте благодарности из Telegram, WhatsApp и Viber (с разрешения автора). Собирайте отзывы в Google Бизнес-профиле — их можно показывать и на сайте." },
          { heading: "Как показать, чтобы верили", body: "Имя и, по возможности, фото клиента или фото работы. Конкретика: что заказывали и что понравилось. Живой язык, а не одинаковые гладкие фразы. Скриншоты переписки часто убеждают лучше красивого текста. Никогда не пишите отзывы сами за клиентов — это видно и подрывает доверие." },
          { heading: "Где разместить на сайте", body: "Блок отзывов — на главной странице рядом с кнопкой заявки, а отдельные отзывы — на страницах конкретных услуг. Человек сомневается как раз перед тем, как нажать «Заказать», и отзыв в этот момент помогает решиться." },
        ],
        outro:
          "Если на вашем сайте нет отзывов или они спрятаны где-то внизу — напишите мне. Добавлю аккуратный блок отзывов со скриншотами и фото и размещу его там, где он поможет получать больше заявок.",
      },
      en: {
        title: "Reviews on your website: why customers don't trust you without them",
        excerpt:
          "How reviews affect a customer's decision, where to collect them and how to show them on your site so people believe them. Tips for businesses in Tiraspol and Moldova.",
        readTime: "4 min",
        ctaLabel: "Add a reviews section",
        intro:
          "Before calling an unfamiliar company, most people look for reviews. A website without them feels like a shop with empty shelves: everything seems to be there, but it's scary to walk in. Let's see how reviews help sell and how to show them properly.",
        sections: [
          { heading: "Why reviews sell", body: "A customer doesn't know you personally and needs a sign that others have already bought here and were happy. Other people's reviews work better than anything a company says about itself. Especially in smaller cities, where many services are found by recommendation." },
          { heading: "Where to get reviews", body: "Ask regular customers to write a couple of sentences after an order — most agree if you ask right away. Save thank-you messages from Telegram, WhatsApp and Viber (with the author's permission). Collect reviews in your Google Business Profile — they can be shown on your site too." },
          { heading: "How to show them so people believe", body: "The customer's name and, if possible, a photo of them or of the work. Specifics: what they ordered and what they liked. Natural language, not identical polished phrases. Screenshots of chats often convince better than nice text. Never write reviews yourself on behalf of customers — it shows and destroys trust." },
          { heading: "Where to place them on the site", body: "A reviews block on the home page next to the request button, and individual reviews on specific service pages. A person hesitates right before clicking «Order», and a review at that moment helps them decide." },
        ],
        outro:
          "If your site has no reviews or they're hidden somewhere at the bottom, message me. I'll add a neat reviews section with screenshots and photos and place it where it helps you get more requests.",
      },
      ro: {
        title: "Recenziile pe site: de ce fără ele clienții nu au încredere",
        excerpt:
          "Cum influențează recenziile decizia clientului, unde le aduni și cum le arăți pe site ca să fie crezute. Sfaturi pentru afaceri din Tiraspol și Moldova.",
        readTime: "4 min",
        ctaLabel: "Adaugă un bloc de recenzii",
        intro:
          "Înainte să sune la o firmă necunoscută, majoritatea oamenilor caută recenzii. Un site fără ele arată ca un magazin cu rafturi goale: pare că e totul, dar îți e teamă să intri. Să vedem cum ajută recenziile la vânzări și cum le arăți corect.",
        sections: [
          { heading: "De ce vând recenziile", body: "Clientul nu te cunoaște personal și are nevoie de un semn că alții au cumpărat deja aici și au fost mulțumiți. Recenziile altor oameni funcționează mai bine decât orice spune firma despre sine. Mai ales în orașele mici, unde multe servicii se găsesc prin recomandare." },
          { heading: "De unde iei recenzii", body: "Roagă clienții fideli să scrie câteva propoziții după comandă — majoritatea acceptă dacă îi rogi imediat. Păstrează mesajele de mulțumire din Telegram, WhatsApp și Viber (cu permisiunea autorului). Adună recenzii în Profilul de companie Google — le poți afișa și pe site." },
          { heading: "Cum le arăți ca să fie crezute", body: "Numele clientului și, dacă se poate, o poză cu el sau cu lucrarea. Detalii concrete: ce a comandat și ce i-a plăcut. Limbaj natural, nu fraze identice și lustruite. Capturile de ecran ale conversațiilor conving adesea mai bine decât un text frumos. Nu scrie niciodată recenzii în locul clienților — se vede și distruge încrederea." },
          { heading: "Unde le pui pe site", body: "Un bloc de recenzii pe pagina principală, lângă butonul de cerere, și recenzii separate pe paginile serviciilor. Omul ezită chiar înainte să apese «Comandă», iar o recenzie în acel moment îl ajută să se decidă." },
        ],
        outro:
          "Dacă pe site-ul tău nu sunt recenzii sau sunt ascunse undeva jos, scrie-mi. Adaug un bloc de recenzii îngrijit, cu capturi și poze, și îl pun acolo unde te ajută să primești mai multe cereri.",
      },
    },
  },
  {
    slug: "chto-nuzhno-dlya-sozdaniya-sayta",
    emoji: "📋",
    date: "2026-09-02",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Что нужно подготовить для создания сайта: чек-лист",
        excerpt:
          "Что подготовить перед заказом сайта: тексты, фото, логотип, домен и примеры. Простой чек-лист, чтобы сайт сделали быстро и без задержек. Для бизнеса в Тирасполе и Молдове.",
        readTime: "5 мин",
        ctaLabel: "Заказать сайт",
        intro:
          "Часто сайт делается дольше не из-за разработки, а потому что от клиента долго нет материалов. Если подготовить всё заранее — сайт соберётся быстро и получится именно таким, как нужно. Вот простой чек-лист, что подготовить перед стартом. Не пугайся: если чего-то нет — помогу собрать.",
        sections: [
          { heading: "1. Понять цель сайта", body: "Главное — зачем сайт. Принимать заявки? Показать услуги и цены? Продавать товары? Просто чтобы находили в Google? От этого зависит структура. Достаточно в двух словах описать: чем занимаешься, кто твои клиенты и что человек должен сделать на сайте (позвонить, написать, купить). Остальное я помогу оформить." },
          { heading: "2. Тексты и информация", body: "Собери базовую информацию: описание бизнеса, список услуг или товаров, цены (или «от»), как заказать, часы работы, контакты. Не нужно писать красиво — накидай как есть, своими словами, а я причешу текст под сайт и SEO. Реальная информация о тебе всегда работает лучше «воды»." },
          { heading: "3. Фото и логотип", body: "Живые фото твоих работ, товаров, помещения или команды повышают доверие лучше любых стоков. Скинь что есть, даже с телефона — обработаю. Логотип: если есть — в хорошем качестве; если нет — не проблема, можно сделать простой аккуратный вариант или обойтись красивым названием." },
          { heading: "4. Домен и контакты", body: "Определись с адресом сайта (доменом) — обычно это название бизнеса латиницей. Подскажу, свободен ли он, и помогу зарегистрировать. Плюс собери контакты, которые будут на сайте: телефон, WhatsApp/Telegram/Viber, адрес, карта, соцсети — всё, куда клиенту удобно писать." },
          { heading: "5. Примеры, которые нравятся", body: "Скинь 2-3 сайта (можно конкурентов или из другой сферы), которые тебе нравятся, и коротко — чем именно. Это лучший способ быстро попасть в нужный стиль, чем описывать словами. Не обязательно, но сильно ускоряет." },
        ],
        outro:
          "Если что-то из списка не готово — ничего страшного, это не блокирует старт, соберём по ходу. Напиши мне, опиши бизнес в двух словах — подскажу, что реально нужно именно для твоего сайта, и с чего начнём. Работаю в ПМР, на связи в Telegram, WhatsApp и Viber.",
      },
      en: {
        title: "What to prepare for building a website: a checklist",
        excerpt:
          "What to prepare before ordering a website: texts, photos, a logo, a domain and examples. A simple checklist so the site gets built fast and without delays. For business in Tiraspol and Moldova.",
        readTime: "5 min",
        ctaLabel: "Order a website",
        intro:
          "Often a website takes longer not because of development, but because the client is slow to send materials. Prepare everything in advance and the site comes together fast and turns out exactly right. Here's a simple checklist of what to prepare before we start. Don't worry: if something is missing, I'll help gather it.",
        sections: [
          { heading: "1. Understand the site's goal", body: "The main thing is why you need the site. To take leads? Show services and prices? Sell products? Just to be found on Google? The structure depends on that. It's enough to describe in a couple of words: what you do, who your customers are, and what a person should do on the site (call, message, buy). I'll help shape the rest." },
          { heading: "2. Texts and information", body: "Gather the basics: a business description, a list of services or products, prices (or 'from'), how to order, working hours, contacts. No need to write it beautifully — jot it down as is, in your own words, and I'll polish the text for the site and SEO. Real information about you always works better than filler." },
          { heading: "3. Photos and a logo", body: "Real photos of your work, products, premises or team build trust better than any stock images. Send what you have, even from a phone — I'll process it. Logo: if you have one, in good quality; if not, no problem — we can make a simple neat version or use a nice wordmark." },
          { heading: "4. Domain and contacts", body: "Decide on the site's address (domain) — usually your business name in Latin letters. I'll tell you if it's free and help register it. Also gather the contacts that will be on the site: phone, WhatsApp/Telegram/Viber, address, map, socials — everywhere it's convenient for a client to reach you." },
          { heading: "5. Examples you like", body: "Send 2-3 sites (competitors or from another field) that you like, and briefly say what exactly you like about them. That's the fastest way to hit the right style, better than describing it in words. Optional, but it speeds things up a lot." },
        ],
        outro:
          "If something on the list isn't ready — no problem, it doesn't block the start, we'll gather it along the way. Message me, describe your business in a couple of words, and I'll tell you what's actually needed for your site and where we begin. I work in Transnistria, reachable on Telegram, WhatsApp and Viber.",
      },
      ro: {
        title: "Ce trebuie pregătit pentru crearea unui site: checklist",
        excerpt:
          "Ce să pregătești înainte de a comanda un site: texte, poze, logo, domeniu și exemple. Un checklist simplu ca site-ul să fie făcut repede și fără întârzieri. Pentru afaceri în Tiraspol și Moldova.",
        readTime: "5 min",
        ctaLabel: "Comandă un site",
        intro:
          "Adesea un site durează mai mult nu din cauza dezvoltării, ci pentru că clientul întârzie să trimită materialele. Dacă pregătești totul din timp — site-ul se face repede și iese exact cum trebuie. Iată un checklist simplu, ce să pregătești înainte de start. Nu te speria: dacă lipsește ceva, te ajut să aduni.",
        sections: [
          { heading: "1. Înțelege scopul site-ului", body: "Cel mai important — de ce ai nevoie de site. Să primești cereri? Să arăți servicii și prețuri? Să vinzi produse? Doar să fii găsit pe Google? De asta depinde structura. E suficient să descrii în două vorbe: ce faci, cine sunt clienții tăi și ce trebuie să facă omul pe site (să sune, să scrie, să cumpere). Restul te ajut să formulezi." },
          { heading: "2. Texte și informații", body: "Adună baza: descrierea afacerii, lista de servicii sau produse, prețuri (sau «de la»), cum se comandă, programul, contactele. Nu trebuie scris frumos — notează cum e, cu cuvintele tale, iar eu șlefuiesc textul pentru site și SEO. Informația reală despre tine funcționează mereu mai bine decât «apa»." },
          { heading: "3. Poze și logo", body: "Pozele reale ale lucrărilor, produselor, spațiului sau echipei cresc încrederea mai bine decât orice stoc. Trimite ce ai, chiar și de pe telefon — le prelucrez. Logo: dacă ai, în calitate bună; dacă nu, nu-i problemă — putem face o variantă simplă și îngrijită sau folosim un nume scris frumos." },
          { heading: "4. Domeniu și contacte", body: "Decide adresa site-ului (domeniul) — de obicei numele afacerii cu litere latine. Îți spun dacă e liber și te ajut să-l înregistrezi. Plus adună contactele care vor fi pe site: telefon, WhatsApp/Telegram/Viber, adresă, hartă, rețele — tot unde îi e comod clientului să scrie." },
          { heading: "5. Exemple care îți plac", body: "Trimite 2-3 site-uri (concurenți sau din alt domeniu) care îți plac și spune pe scurt ce anume îți place la ele. E cel mai rapid mod de a nimeri stilul potrivit, mai bine decât să descrii în cuvinte. Opțional, dar accelerează mult." },
        ],
        outro:
          "Dacă ceva din listă nu e gata — nu-i problemă, nu blochează startul, adunăm pe parcurs. Scrie-mi, descrie afacerea în două vorbe, și îți spun ce e cu adevărat necesar pentru site-ul tău și de unde începem. Lucrez în Transnistria, disponibil pe Telegram, WhatsApp și Viber.",
      },
    },
  },
  {
    slug: "pochemu-vazhna-skorost-sayta",
    emoji: "⚡",
    date: "2026-09-02",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Почему важна скорость загрузки сайта и как её улучшить",
        excerpt:
          "Почему медленный сайт теряет клиентов и позиции в Google, что его тормозит и как ускорить. Простое объяснение и что можно сделать. Для бизнеса в Тирасполе и Молдове.",
        readTime: "5 мин",
        ctaLabel: "Ускорить мой сайт",
        intro:
          "Скорость сайта — это не про «гиков», это про деньги. Медленный сайт теряет клиентов ещё до того, как они увидели твоё предложение, и хуже ранжируется в Google. Разберём простыми словами, почему это важно и что с этим делать.",
        sections: [
          { heading: "Люди уходят с медленных сайтов", body: "Человек не будет ждать. Если страница грузится дольше 3 секунд, значительная часть посетителей просто закрывает её и уходит к конкуренту. Ты платишь за рекламу или продвижение, приводишь человека на сайт — а он уходит из-за загрузки. Это прямые потерянные заявки, которые ты даже не видишь." },
          { heading: "Google понижает медленные сайты", body: "Скорость — официальный фактор ранжирования Google. Из двух похожих сайтов выше в поиске будет тот, что грузится быстрее, особенно на телефоне. То есть медленный сайт теряет не только тех, кто зашёл, но и тех, кто вообще не увидел его в поиске." },
          { heading: "Что чаще всего тормозит сайт", body: "Главные виновники: тяжёлые несжатые картинки (фото по 5-10 МБ прямо с телефона), перегруженные шаблоны и конструкторы, которые тянут кучу лишнего кода, много сторонних скриптов (виджеты, счётчики, чаты) и дешёвый медленный хостинг. Часто сайт можно ускорить в разы, просто убрав лишнее и сжав картинки." },
          { heading: "Как ускорить", body: "Сжать и оптимизировать изображения, убрать лишние скрипты и виджеты, использовать лёгкий чистый код вместо тяжёлого шаблона, подключить кеширование и нормальный хостinг. На заказном сайте это закладывается сразу; готовый чужой сайт обычно тоже реально заметно ускорить." },
          { heading: "Как проверить свой сайт", body: "Открой бесплатный Google PageSpeed Insights, вставь адрес сайта — он покажет оценку скорости на телефоне и компьютере и что именно тормозит. Красные и оранжевые цифры — сигнал, что пора оптимизировать. Могу проверить твой сайт и сказать, где узкие места." },
        ],
        outro:
          "Если твой сайт долго грузится — это тихо съедает клиентов и позиции. Пришли мне ссылку, бесплатно проверю скорость и скажу, что тормозит и насколько реально ускорить. Работаю в ПМР, на связи в Telegram, WhatsApp и Viber.",
      },
      en: {
        title: "Why website loading speed matters and how to improve it",
        excerpt:
          "Why a slow website loses customers and Google rankings, what slows it down and how to speed it up. A simple explanation and what can be done. For business in Tiraspol and Moldova.",
        readTime: "5 min",
        ctaLabel: "Speed up my site",
        intro:
          "Site speed isn't a 'geek' thing — it's about money. A slow site loses customers before they even see your offer, and it ranks worse on Google. Let's break down in simple terms why it matters and what to do about it.",
        sections: [
          { heading: "People leave slow sites", body: "A person won't wait. If a page takes longer than 3 seconds to load, a large share of visitors simply close it and go to a competitor. You pay for ads or promotion, bring a person to the site — and they leave because of loading. Those are lost leads you don't even see." },
          { heading: "Google demotes slow sites", body: "Speed is an official Google ranking factor. Of two similar sites, the faster one ranks higher, especially on mobile. So a slow site loses not only those who arrived, but also those who never saw it in search at all." },
          { heading: "What slows a site down most", body: "The main culprits: heavy uncompressed images (5-10 MB photos straight from a phone), bloated templates and builders that pull in tons of extra code, many third-party scripts (widgets, counters, chats) and cheap slow hosting. Often a site can be sped up several times over just by removing excess and compressing images." },
          { heading: "How to speed it up", body: "Compress and optimize images, remove unnecessary scripts and widgets, use light clean code instead of a heavy template, enable caching and decent hosting. On a custom site this is built in from the start; someone's existing site can usually be noticeably sped up too." },
          { heading: "How to check your site", body: "Open the free Google PageSpeed Insights, paste your site address — it shows a speed score for mobile and desktop and exactly what's slowing it down. Red and orange numbers signal it's time to optimize. I can check your site and point out the bottlenecks." },
        ],
        outro:
          "If your site loads slowly, it quietly eats your customers and rankings. Send me the link, I'll check the speed for free and tell you what's slowing it down and how much it can realistically be sped up. I work in Transnistria, reachable on Telegram, WhatsApp and Viber.",
      },
      ro: {
        title: "De ce contează viteza de încărcare a site-ului și cum s-o îmbunătățești",
        excerpt:
          "De ce un site lent pierde clienți și poziții în Google, ce îl încetinește și cum îl accelerezi. O explicație simplă și ce se poate face. Pentru afaceri în Tiraspol și Moldova.",
        readTime: "5 min",
        ctaLabel: "Accelerează-mi site-ul",
        intro:
          "Viteza site-ului nu e o chestie de «tocilari» — e despre bani. Un site lent pierde clienți înainte ca ei să-ți vadă oferta și se clasează mai prost în Google. Să vedem pe înțeles de ce contează și ce să faci.",
        sections: [
          { heading: "Oamenii pleacă de pe site-urile lente", body: "Omul nu așteaptă. Dacă pagina se încarcă mai mult de 3 secunde, o parte mare din vizitatori pur și simplu o închid și merg la concurent. Plătești reclamă sau promovare, aduci omul pe site — iar el pleacă din cauza încărcării. Sunt cereri pierdute pe care nici nu le vezi." },
          { heading: "Google retrogradează site-urile lente", body: "Viteza e un factor oficial de clasare Google. Dintre două site-uri similare, cel mai rapid apare mai sus, mai ales pe telefon. Deci un site lent pierde nu doar pe cei care au intrat, ci și pe cei care nu l-au văzut deloc în căutare." },
          { heading: "Ce încetinește cel mai des un site", body: "Principalii vinovați: imagini grele necomprimate (poze de 5-10 MB direct de pe telefon), șabloane și constructoare supraîncărcate care trag mult cod inutil, multe scripturi terțe (widget-uri, contoare, chat-uri) și hosting ieftin și lent. Adesea un site poate fi accelerat de câteva ori doar scoțând ce e în plus și comprimând imaginile." },
          { heading: "Cum să-l accelerezi", body: "Comprimă și optimizează imaginile, scoate scripturile și widget-urile inutile, folosește cod ușor și curat în loc de un șablon greu, activează caching și un hosting decent. La un site la comandă asta se pune de la început; și un site existent poate fi de obicei accelerat vizibil." },
          { heading: "Cum să-ți verifici site-ul", body: "Deschide gratuitul Google PageSpeed Insights, pune adresa site-ului — arată un scor de viteză pentru telefon și calculator și exact ce îl încetinește. Cifrele roșii și portocalii sunt semnal că e timpul de optimizat. Pot verifica site-ul tău și să-ți spun unde sunt punctele slabe." },
        ],
        outro:
          "Dacă site-ul tău se încarcă greu, îți mănâncă în tăcere clienții și pozițiile. Trimite-mi linkul, verific gratuit viteza și îți spun ce îl încetinește și cât de mult poate fi accelerat realist. Lucrez în Transnistria, disponibil pe Telegram, WhatsApp și Viber.",
      },
    },
  },
  {
    slug: "domen-i-hosting-dlya-nachinayushchih",
    emoji: "🌐",
    date: "2026-09-02",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Домен и хостинг простыми словами: что это и сколько стоит",
        excerpt:
          "Что такое домен и хостинг, зачем они нужны, сколько стоят в год и на кого их регистрировать. Простое объяснение без терминов для владельца бизнеса в Тирасполе и Молдове.",
        readTime: "4 мин",
        ctaLabel: "Помогу с доменом и сайтом",
        intro:
          "Когда заказываешь сайт, всплывают два слова — «домен» и «хостинг». Звучит технически, но на деле всё просто. Объясню на пальцах, что это, сколько стоит и на что обратить внимание, чтобы сайт всегда оставался твоим.",
        sections: [
          { heading: "Домен — это адрес сайта", body: "Домен — то, что человек набирает в браузере, чтобы попасть на твой сайт: например, tvoy-biznes.com или .md. Это как адрес магазина, только в интернете. Домен арендуется на год (потом продлевается) и должен быть уникальным — двух одинаковых не бывает. Обычно берут название бизнеса латиницей." },
          { heading: "Хостинг — это место, где живёт сайт", body: "Сайт — это файлы, и они должны где-то храниться и быть доступны 24/7. Хостинг — это и есть тот «участок» на сервере, где лежит сайт и откуда он отдаётся посетителям. Нет хостинга — сайт негде разместить. Домен ведёт людей по адресу, а хостинг — то, что по этому адресу стоит." },
          { heading: "Сколько это стоит", body: "Домен — примерно 10-20 $ в год в зависимости от зоны (.com, .md, .ru и т.д.). Хостинг для сайта-визитки или лендинга — недорого, а часто для небольших сайтов его вообще можно разместить бесплатно на современных платформах. Итого поддержка адреса обходится в символические деньги в год — это не то, на чём разоряются." },
          { heading: "Важно: регистрируй на СЕБЯ", body: "Домен и хостинг должны быть оформлены на тебя (на твою почту/аккаунт), а не «где-то у разработчика». Иначе однажды можешь оказаться в ситуации, когда сайт вроде твой, а адрес и доступы — у чужого человека. Я всегда регистрирую на аккаунт клиента и отдаю все доступы — сайт полностью твой." },
          { heading: "Что беру на себя я", body: "Тебе не нужно разбираться в этом самому. Я подскажу свободный домен, помогу зарегистрировать его на тебя, подключу к сайту и настрою хостинг. Ты получаешь готовый работающий сайт по своему адресу и все доступы к нему на руки." },
        ],
        outro:
          "Если не хочешь вникать в домены и хостинги — и не надо. Напиши мне, я всё объясню простыми словами, подберу адрес и настрою так, чтобы сайт был полностью твой. Работаю в ПМР, на связи в Telegram, WhatsApp и Viber.",
      },
      en: {
        title: "Domain and hosting in simple words: what they are and what they cost",
        excerpt:
          "What a domain and hosting are, why you need them, what they cost per year and whose name to register them under. A simple, jargon-free explanation for a business owner in Tiraspol and Moldova.",
        readTime: "4 min",
        ctaLabel: "Help me with a domain and site",
        intro:
          "When you order a website, two words come up — 'domain' and 'hosting'. It sounds technical, but it's actually simple. Let me explain plainly what they are, what they cost, and what to watch for so the site always stays yours.",
        sections: [
          { heading: "A domain is the site's address", body: "A domain is what a person types into the browser to reach your site: for example, your-business.com or .md. It's like a shop's address, only online. A domain is rented per year (then renewed) and must be unique — no two are the same. Usually it's the business name in Latin letters." },
          { heading: "Hosting is where the site lives", body: "A website is files, and they have to be stored somewhere and available 24/7. Hosting is that 'plot' on a server where the site sits and from which it's served to visitors. No hosting — nowhere to put the site. The domain leads people to the address; hosting is what stands at that address." },
          { heading: "What it costs", body: "A domain — roughly $10-20 a year depending on the zone (.com, .md, .ru, etc.). Hosting for a business-card site or a landing page is cheap, and often small sites can even be hosted for free on modern platforms. So keeping the address running costs a symbolic amount per year — it's not where budgets go." },
          { heading: "Important: register it under YOUR name", body: "The domain and hosting must be registered under you (your email/account), not 'somewhere at the developer's'. Otherwise you may one day find the site is supposedly yours, but the address and access belong to someone else. I always register under the client's account and hand over all access — the site is fully yours." },
          { heading: "What I take care of", body: "You don't need to figure this out yourself. I'll suggest an available domain, help register it under you, connect it to the site and set up hosting. You get a ready, working site at your address and all its access in your hands." },
        ],
        outro:
          "If you don't want to dig into domains and hosting — you don't have to. Message me, I'll explain it plainly, pick an address and set it up so the site is fully yours. I work in Transnistria, reachable on Telegram, WhatsApp and Viber.",
      },
      ro: {
        title: "Domeniu și hosting pe înțeles: ce sunt și cât costă",
        excerpt:
          "Ce este un domeniu și un hosting, de ce ai nevoie de ele, cât costă pe an și pe numele cui să le înregistrezi. O explicație simplă, fără termeni, pentru un proprietar de afacere din Tiraspol și Moldova.",
        readTime: "4 min",
        ctaLabel: "Ajută-mă cu domeniu și site",
        intro:
          "Când comanzi un site, apar două cuvinte — «domeniu» și «hosting». Sună tehnic, dar de fapt e simplu. Îți explic pe înțeles ce sunt, cât costă și la ce să fii atent, ca site-ul să rămână mereu al tău.",
        sections: [
          { heading: "Domeniul este adresa site-ului", body: "Domeniul e ceea ce tastează omul în browser ca să ajungă pe site-ul tău: de exemplu, afacerea-ta.com sau .md. E ca adresa unui magazin, doar că online. Domeniul se închiriază pe an (apoi se prelungește) și trebuie să fie unic — nu există două la fel. De obicei e numele afacerii cu litere latine." },
          { heading: "Hostingul este locul unde trăiește site-ul", body: "Un site înseamnă fișiere, iar ele trebuie stocate undeva și disponibile 24/7. Hostingul e acel «lot» de pe server unde stă site-ul și de unde e livrat vizitatorilor. Fără hosting — nu ai unde pune site-ul. Domeniul duce oamenii la adresă, iar hostingul e ceea ce se află la acea adresă." },
          { heading: "Cât costă", body: "Un domeniu — aproximativ 10-20 $ pe an, în funcție de zonă (.com, .md, .ru etc.). Hostingul pentru un site de vizită sau un landing e ieftin, iar adesea site-urile mici pot fi găzduite chiar gratuit pe platforme moderne. Deci menținerea adresei costă o sumă simbolică pe an — nu aici se duc bugetele." },
          { heading: "Important: înregistrează pe numele TĂU", body: "Domeniul și hostingul trebuie să fie pe numele tău (pe email-ul/contul tău), nu «undeva la dezvoltator». Altfel poți ajunge într-o zi în situația în care site-ul e chipurile al tău, dar adresa și accesele sunt la altcineva. Eu înregistrez mereu pe contul clientului și predau toate accesele — site-ul e complet al tău." },
          { heading: "De ce mă ocup eu", body: "Nu trebuie să te descurci singur cu asta. Îți sugerez un domeniu liber, te ajut să-l înregistrezi pe numele tău, îl conectez la site și configurez hostingul. Primești un site gata, funcțional, la adresa ta, și toate accesele în mână." },
        ],
        outro:
          "Dacă nu vrei să intri în detalii de domenii și hosting — nici nu trebuie. Scrie-mi, îți explic pe înțeles, aleg o adresă și configurez așa încât site-ul să fie complet al tău. Lucrez în Transnistria, disponibil pe Telegram, WhatsApp și Viber.",
      },
    },
  },
  {
    slug: "konstruktor-ili-sayt-na-zakaz",
    emoji: "🧩",
    date: "2026-08-20",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Сайт на конструкторе или на заказ: что выбрать бизнесу",
        excerpt:
          "Tilda, Wix и другие конструкторы против сайта на заказ: сравниваем цену, скорость, SEO и владение. Что реально выгоднее бизнесу в Тирасполе и Молдове.",
        readTime: "6 мин",
        ctaLabel: "Заказать сайт",
        intro:
          "«Сделаю сам на конструкторе за вечер» или «закажу разработчику» — с этого выбора начинается почти каждый сайт. Конструкторы вроде Tilda и Wix кажутся дешёвыми и быстрыми, но у них есть подводные камни, о которых узнают позже. Разберём честно, где выгоднее конструктор, а где — сайт на заказ, без рекламы одного и другого.",
        sections: [
          { heading: "Что такое конструктор и что такое «на заказ»", body: "Конструктор — сервис, где сайт собирается из готовых блоков мышкой, по подписке (Tilda, Wix, Craftum). Сайт на заказ — это когда разработчик делает его под вашу задачу: свой дизайн, нужные функции, код, который принадлежит вам. Конструктор — как съёмная квартира с мебелью: быстро заехать, но всё чужое и по правилам хозяина. Заказная разработка — своя квартира: дороже на старте, зато делаете что хотите." },
          { heading: "Цена: где дешевле на самом деле", body: "Конструктор дешевле на входе, но платить нужно постоянно: подписка 10-25 $ в месяц, и как только перестал платить — сайт выключается. За 2-3 года набегает сумма, сравнимая с заказным сайтом, который вы оплатили один раз. Сайт на заказ дороже сразу (от 150-300 $ за визитку), но дальше вы платите только за домен и хостинг — копейки. Для долгого проекта разовая оплата обычно выгоднее подписки." },
          { heading: "Скорость, SEO и телефоны", body: "Сайты на конструкторах часто тяжёлые: тянут лишний код, медленнее грузятся, и Google это учитывает при ранжировании. Заказной сайт можно сделать лёгким и быстрым, с чистой SEO-структурой, чтобы он выходил в поиске выше. Мобильная версия у конструкторов бывает кривой на нестандартных блоках — на заказ её вылизывают под ваши реальные экраны. Для продвижения в Google это ощутимая разница." },
          { heading: "Чей это сайт на самом деле", body: "Главный риск конструктора — вы не владеете сайтом. Он живёт на чужой платформе по её правилам: поднимут цены, изменят условия, заблокируют аккаунт — и вы не всегда можете просто забрать сайт и перенести. Заказной сайт — ваш: код, домен и хостинг под вашим контролем, его можно перенести к любому разработчику. Для бизнеса, который строится надолго, это важно." },
          { heading: "Что выбрать под задачу", body: "Нужно быстро и на пробу, бюджет минимальный, сайт «чтобы был» — начните с конструктора, это нормально. Нужен сайт, который продаёт, выходит в Google, имеет нужные функции (заявки в Telegram, каталог, оплата, интеграции) и принадлежит вам — берите на заказ. Часто оптимально начать с недорогого заказного сайта-визитки и наращивать по мере роста бизнеса." },
        ],
        outro:
          "Не уверены, что выбрать под ваш случай и бюджет? Напишите мне — честно скажу, где вам хватит конструктора, а где выгоднее сайт на заказ, и предложу вариант без переплат. Работаю в ПМР, на связи в Telegram, WhatsApp и Viber.",
      },
      en: {
        title: "Website builder or custom-made: what a business should choose",
        excerpt:
          "Tilda, Wix and other builders vs a custom-made website: comparing price, speed, SEO and ownership. What is actually cheaper for a business in Tiraspol and Moldova.",
        readTime: "6 min",
        ctaLabel: "Order a website",
        intro:
          "«I'll build it myself on a builder in one evening» or «I'll hire a developer» — almost every website starts with this choice. Builders like Tilda and Wix look cheap and fast, but they have pitfalls you learn about later. Let's honestly sort out where a builder is better and where a custom site wins — without pushing either one.",
        sections: [
          { heading: "What a builder is vs custom-made", body: "A builder is a service where the site is assembled from ready blocks by mouse, on a subscription (Tilda, Wix, Craftum). A custom site is when a developer makes it for your task: your design, the functions you need, code that belongs to you. A builder is like a furnished rental: quick to move in, but everything is someone else's and by the landlord's rules. Custom development is your own flat: pricier upfront, but you do what you want." },
          { heading: "Price: where it's actually cheaper", body: "A builder is cheaper to start, but you pay constantly: a subscription of $10–25 a month, and the moment you stop paying the site switches off. Over 2–3 years it adds up to a sum comparable to a custom site you paid for once. A custom site costs more upfront (from $150–300 for a business card), but after that you only pay for a domain and hosting — pennies. For a long-term project a one-time payment usually beats a subscription." },
          { heading: "Speed, SEO and phones", body: "Builder sites are often heavy: they carry extra code, load slower, and Google factors this into ranking. A custom site can be made light and fast, with a clean SEO structure so it ranks higher. The mobile version on builders can break on non-standard blocks — a custom one is polished for your real screens. For Google promotion this is a noticeable difference." },
          { heading: "Whose site is it, really", body: "The main risk of a builder is that you don't own the site. It lives on someone else's platform by their rules: they raise prices, change terms, block the account — and you can't always just take the site and move it. A custom site is yours: the code, domain and hosting are under your control and can be moved to any developer. For a business built for the long run, this matters." },
          { heading: "What to choose for your task", body: "Need it fast, as a test, minimal budget, a site «just to have one» — start with a builder, that's fine. Need a site that sells, ranks in Google, has the functions you need (Telegram leads, a catalog, payments, integrations) and belongs to you — go custom. Often the best move is to start with an affordable custom business-card site and grow it as the business grows." },
        ],
        outro:
          "Not sure what fits your case and budget? Message me — I'll honestly say where a builder is enough for you and where a custom site pays off, and suggest an option without overpaying. I work in Transnistria, reachable on Telegram, WhatsApp and Viber.",
      },
      ro: {
        title: "Site pe constructor sau la comandă: ce să aleagă o afacere",
        excerpt:
          "Tilda, Wix și alte constructoare vs un site la comandă: comparăm prețul, viteza, SEO și proprietatea. Ce e cu adevărat mai avantajos pentru o afacere în Tiraspol și Moldova.",
        readTime: "6 min",
        ctaLabel: "Comandă un site",
        intro:
          "«Îl fac singur pe un constructor într-o seară» sau «angajez un dezvoltator» — aproape orice site începe cu această alegere. Constructoarele precum Tilda și Wix par ieftine și rapide, dar au capcane pe care le afli mai târziu. Să vedem sincer unde e mai bun un constructor și unde câștigă un site la comandă — fără să laud vreunul.",
        sections: [
          { heading: "Ce e un constructor și ce e «la comandă»", body: "Un constructor este un serviciu unde site-ul se asamblează din blocuri gata făcute, cu mouse-ul, pe abonament (Tilda, Wix, Craftum). Un site la comandă e când dezvoltatorul îl face pentru sarcina ta: design propriu, funcțiile de care ai nevoie, cod care îți aparține. Constructorul e ca o chirie mobilată: intri repede, dar totul e al altcuiva și după regulile proprietarului. Dezvoltarea la comandă e apartamentul tău: mai scump la început, dar faci ce vrei." },
          { heading: "Prețul: unde e de fapt mai ieftin", body: "Constructorul e mai ieftin la start, dar plătești constant: abonament de 10–25 $ pe lună, iar în clipa în care încetezi să plătești, site-ul se stinge. În 2–3 ani se adună o sumă comparabilă cu un site la comandă plătit o singură dată. Site-ul la comandă costă mai mult imediat (de la 150–300 $ pentru o vizită), dar apoi plătești doar domeniul și hostingul — mărunțiș. Pentru un proiect de durată, plata unică e de obicei mai avantajoasă decât abonamentul." },
          { heading: "Viteză, SEO și telefoane", body: "Site-urile pe constructoare sunt adesea grele: cară cod în plus, se încarcă mai lent, iar Google ține cont de asta la clasare. Un site la comandă poate fi făcut ușor și rapid, cu o structură SEO curată, ca să apară mai sus în căutare. Versiunea mobilă pe constructoare poate fi stricată pe blocuri nestandard — una la comandă e șlefuită pentru ecranele tale reale. Pentru promovarea în Google, e o diferență sesizabilă." },
          { heading: "Al cui e site-ul, de fapt", body: "Riscul principal al unui constructor e că nu deții site-ul. El trăiește pe platforma altcuiva, după regulile ei: ridică prețurile, schimbă condițiile, blochează contul — și nu întotdeauna poți pur și simplu să iei site-ul și să-l muți. Un site la comandă e al tău: codul, domeniul și hostingul sunt sub controlul tău și pot fi mutate la orice dezvoltator. Pentru o afacere construită pe termen lung, asta contează." },
          { heading: "Ce să alegi în funcție de sarcină", body: "Ai nevoie repede, ca test, buget minim, un site «doar ca să existe» — începe cu un constructor, e în regulă. Ai nevoie de un site care vinde, apare în Google, are funcțiile necesare (cereri în Telegram, catalog, plăți, integrări) și îți aparține — alege la comandă. Adesea cel mai bun pas e să începi cu un site de vizită la comandă accesibil și să-l dezvolți pe măsură ce crește afacerea." },
        ],
        outro:
          "Nu ești sigur ce ți se potrivește după caz și buget? Scrie-mi — îți spun sincer unde îți ajunge un constructor și unde merită un site la comandă, și îți propun o variantă fără plăți în plus. Lucrez în Transnistria, disponibil pe Telegram, WhatsApp și Viber.",
      },
    },
  },
  {
    slug: "pochemu-sayt-ne-prinosit-klientov",
    emoji: "📉",
    date: "2026-08-20",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Почему сайт не приносит клиентов: 5 частых ошибок",
        excerpt:
          "Сайт есть, а заявок нет — знакомо? Разбираем 5 главных причин, почему сайт не продаёт, и как это исправить. Практический разбор для бизнеса в Тирасполе и Молдове.",
        readTime: "6 мин",
        ctaLabel: "Проверить мой сайт",
        intro:
          "«Сделали сайт, а толку ноль» — частая жалоба. Но сайт сам по себе не приносит клиентов: приносит правильно собранный сайт, который находят и которому доверяют. Разберём 5 самых частых причин, из-за которых сайт молчит, и что с каждой делать — по опыту работы с бизнесом в ПМР и Молдове.",
        sections: [
          { heading: "1. Сайт никто не находит", body: "Самая частая причина: сайт есть, но его нет в поиске. Если он не настроен под Google (нет нормальных заголовков, описаний, sitemap, скорости), он висит на 5-й странице, куда никто не заходит. Проверьте: загуглите свою услугу и город — вы там есть? Если нет, нужно базовое SEO и время на индексацию. Без этого сайт видят только те, кому вы сами дали ссылку." },
          { heading: "2. Непонятно, что вы предлагаете", body: "Посетитель решает за 3-5 секунд, остаться или уйти. Если на первом экране красивая картинка, но не написано, что вы делаете, для кого и почему к вам — человек уходит. Первый экран должен сразу отвечать: кто вы, какую проблему решаете и что сделать дальше. Размытые слоганы «мы лидеры рынка» не работают — работает конкретика." },
          { heading: "3. Некуда нажать (нет призыва к действию)", body: "Сайт рассказал о себе — и всё, тупик. Нет кнопки «заказать», формы заявки, кликабельного телефона, ссылки на WhatsApp или Telegram. Клиент, готовый написать, просто не находит как. На каждом экране должно быть очевидное следующее действие: позвонить, оставить заявку, написать в мессенджер. Чем меньше усилий — тем больше заявок." },
          { heading: "4. Неудобно с телефона", body: "Больше половины посетителей заходят с телефона. Если на мобильном текст мелкий, кнопки не нажимаются, форма разъезжается — человек закрывает сайт. Проверьте свой сайт с телефона как обычный клиент: удобно ли читать, легко ли нажать «позвонить», быстро ли грузится. Кривая мобильная версия убивает заявки тихо и незаметно." },
          { heading: "5. Сайту не доверяют", body: "Даже найдя вас, человек колеблется: реальный ли это бизнес. Нет фото работ, отзывов, контактов, адреса, цен — доверия нет, заявки нет. Добавьте живые фото (не только стоки), реальные отзывы, понятные цены или «от», контакты и лицо/имя за бизнесом. Доверие — это то, что превращает посетителя в клиента." },
        ],
        outro:
          "Если сайт есть, а заявок нет — почти всегда дело в одной-двух из этих причин, и это чинится. Пришлите мне ссылку на свой сайт — бесплатно посмотрю, что мешает ему продавать, и скажу, что исправить в первую очередь.",
      },
      en: {
        title: "Why your website brings no customers: 5 common mistakes",
        excerpt:
          "You have a site but no leads — sound familiar? We break down the 5 main reasons a website doesn't sell and how to fix them. A practical guide for business in Tiraspol and Moldova.",
        readTime: "6 min",
        ctaLabel: "Check my website",
        intro:
          "«We made a site and it's useless» is a common complaint. But a website on its own brings no customers — a properly built site that gets found and trusted does. Let's go through the 5 most common reasons a site stays silent and what to do about each, based on work with businesses in Transnistria and Moldova.",
        sections: [
          { heading: "1. Nobody finds the site", body: "The most common reason: the site exists but isn't in search. If it isn't set up for Google (no proper titles, descriptions, sitemap, speed), it sits on page 5 where nobody looks. Test it: google your service and city — are you there? If not, you need basic SEO and time to index. Without it, only people you hand the link to ever see the site." },
          { heading: "2. It's unclear what you offer", body: "A visitor decides in 3–5 seconds whether to stay. If the first screen has a pretty picture but doesn't say what you do, for whom and why you — they leave. The first screen must instantly answer: who you are, what problem you solve and what to do next. Vague slogans like «market leader» don't work — specifics do." },
          { heading: "3. Nowhere to click (no call to action)", body: "The site talks about itself and then — a dead end. No «order» button, no lead form, no clickable phone, no WhatsApp or Telegram link. A customer ready to write simply can't find how. Every screen needs an obvious next step: call, leave a request, message on a messenger. The less effort required, the more leads you get." },
          { heading: "4. It's inconvenient on a phone", body: "More than half of visitors come from a phone. If on mobile the text is tiny, buttons don't tap, the form falls apart — the person closes the site. Check your own site from a phone like a regular customer: is it easy to read, easy to tap «call», does it load fast? A broken mobile version kills leads quietly and invisibly." },
          { heading: "5. The site isn't trusted", body: "Even after finding you, a person hesitates: is this a real business? No work photos, reviews, contacts, address or prices — no trust, no lead. Add real photos (not just stock), genuine reviews, clear prices or «from», contacts, and a face/name behind the business. Trust is what turns a visitor into a customer." },
        ],
        outro:
          "If you have a site but no leads, it's almost always one or two of these reasons — and it's fixable. Send me the link to your site — I'll take a free look at what stops it from selling and tell you what to fix first.",
      },
      ro: {
        title: "De ce site-ul nu aduce clienți: 5 greșeli frecvente",
        excerpt:
          "Ai un site, dar nu ai cereri — sună cunoscut? Analizăm cele 5 motive principale pentru care un site nu vinde și cum le repari. Ghid practic pentru afaceri în Tiraspol și Moldova.",
        readTime: "6 min",
        ctaLabel: "Verifică-mi site-ul",
        intro:
          "«Am făcut un site și n-are niciun rost» e o plângere frecventă. Dar un site în sine nu aduce clienți — aduce un site bine construit, care e găsit și în care oamenii au încredere. Să trecem prin cele 5 motive frecvente pentru care un site tace și ce faci cu fiecare, din experiența cu afaceri din Transnistria și Moldova.",
        sections: [
          { heading: "1. Nimeni nu găsește site-ul", body: "Cel mai frecvent motiv: site-ul există, dar nu e în căutare. Dacă nu e configurat pentru Google (fără titluri, descrieri, sitemap, viteză), stă pe pagina 5, unde nu intră nimeni. Testează: caută pe Google serviciul tău și orașul — apari? Dacă nu, îți trebuie SEO de bază și timp de indexare. Fără asta, site-ul îl văd doar cei cărora le dai tu linkul." },
          { heading: "2. Nu e clar ce oferi", body: "Un vizitator decide în 3–5 secunde dacă rămâne. Dacă pe primul ecran e o poză frumoasă, dar nu scrie ce faci, pentru cine și de ce la tine — pleacă. Primul ecran trebuie să răspundă imediat: cine ești, ce problemă rezolvi și ce să facă mai departe. Sloganele vagi «lideri de piață» nu funcționează — concretul funcționează." },
          { heading: "3. Nu are unde apăsa (fără îndemn la acțiune)", body: "Site-ul a povestit despre sine și atât — fundătură. Fără buton «comandă», fără formular, fără telefon apelabil, fără link de WhatsApp sau Telegram. Clientul gata să scrie pur și simplu nu găsește cum. Pe fiecare ecran trebuie un pas următor evident: sună, lasă o cerere, scrie pe messenger. Cu cât mai puțin efort, cu atât mai multe cereri." },
          { heading: "4. E incomod pe telefon", body: "Peste jumătate dintre vizitatori intră de pe telefon. Dacă pe mobil textul e mic, butoanele nu se apasă, formularul se destramă — omul închide site-ul. Verifică-ți site-ul de pe telefon ca un client obișnuit: e ușor de citit, e ușor de apăsat «sună», se încarcă rapid? O versiune mobilă stricată omoară cererile tăcut și pe nevăzute." },
          { heading: "5. Nu se are încredere în site", body: "Chiar și după ce te găsește, omul ezită: e o afacere reală? Fără poze cu lucrări, recenzii, contacte, adresă sau prețuri — fără încredere, fără cerere. Adaugă poze reale (nu doar stoc), recenzii adevărate, prețuri clare sau «de la», contacte și un chip/nume în spatele afacerii. Încrederea e ceea ce transformă un vizitator în client." },
        ],
        outro:
          "Dacă ai un site, dar n-ai cereri, aproape mereu e unul-două dintre aceste motive — și se poate repara. Trimite-mi linkul site-ului tău — mă uit gratuit ce îl împiedică să vândă și îți spun ce să repari mai întâi.",
      },
    },
  },
  {
    slug: "onlayn-oplata-na-sayte-pmr-moldova",
    emoji: "💳",
    date: "2026-08-20",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Онлайн-оплата на сайте в Молдове и ПМР: как подключить",
        excerpt:
          "Как принимать оплату на сайте в Молдове и ПМР: карты, QR-перевод, оплата при получении. Какие способы реально работают и как их подключить к сайту или боту.",
        readTime: "6 мин",
        ctaLabel: "Подключить оплату",
        intro:
          "«Хочу, чтобы клиент оплачивал прямо на сайте» — запрос частый, но в наших реалиях есть нюансы: не все привычные платёжные системы работают в ПМР и Молдове одинаково. Разберём, какие способы приёма оплаты реально доступны, что проще подключить и как это устроить на сайте или в Telegram-боте без лишних сложностей.",
        sections: [
          { heading: "Оплата картой онлайн", body: "Классический вариант — приём карт прямо на сайте. В Молдове это реально через местные банки и платёжные провайдеры (эквайринг): клиент вводит карту, деньги идут на ваш счёт. Для этого нужен оформленный бизнес и договор с банком. Технически я подключаю платёжную форму к сайту, а условия эквайринга вы получаете в своём банке. Это самый «взрослый» способ для магазина с потоком заказов." },
          { heading: "QR-перевод и оплата по реквизитам", body: "Самый простой и рабочий способ в наших условиях — оплата переводом по QR-коду или реквизитам. На странице заказа показывается QR вашего банка, клиент оплачивает из приложения, вы видите поступление. Подключается быстро, без сложного эквайринга, и отлично подходит для ПМР, где карточный онлайн-эквайринг ограничен. Часто именно с этого стоит начать." },
          { heading: "Оплата при получении", body: "Не стоит недооценивать наличные и оплату при доставке — в ПМР и Молдове это по-прежнему самый привычный для многих способ. На сайте это просто вариант «оплата при получении» в форме заказа, а заявка сразу падает вам в Telegram. Ноль комиссий, ноль сложностей, максимум доверия у осторожного покупателя. Обычно этот способ оставляют как основной или запасной." },
          { heading: "Оплата прямо в Telegram-боте", body: "Если продажи идут через бота, оплату можно встроить прямо в него: клиент выбирает товар, оформляет и оплачивает не выходя из чата (картой через провайдера или переводом по QR с подтверждением). Удобно для тех, кто торгует в мессенджерах и не хочет полноценный магазин. Бот сам присылает заказ и отмечает оплату." },
          { heading: "Что выбрать и с чего начать", body: "Для небольшого бизнеса в ПМР я обычно советую начать с QR-перевода плюс оплата при получении — это дёшево, надёжно и запускается за пару дней. Когда поток заказов растёт, добавляем полноценный приём карт через банк. Главное — чтобы оплатить было легко и в один-два шага, иначе клиент бросит корзину. Точную связку подбираю под ваш банк, товар и объём." },
        ],
        outro:
          "Хотите принимать оплату на сайте или в боте, но не знаете, что реально работает в ПМР и Молдове? Напишите мне — разберёмся с вашим банком и товаром и подключим самый простой рабочий способ без лишних комиссий и сложностей.",
      },
      en: {
        title: "Online payments on a website in Moldova and Transnistria: how to set it up",
        excerpt:
          "How to accept payments on a website in Moldova and Transnistria: cards, QR transfer, cash on delivery. Which methods actually work and how to connect them to a site or bot.",
        readTime: "6 min",
        ctaLabel: "Set up payments",
        intro:
          "«I want the customer to pay right on the site» is a common request, but in our region there are nuances: not all the usual payment systems work the same in Transnistria and Moldova. Let's sort out which payment methods are really available, what's easier to connect and how to arrange it on a website or a Telegram bot without extra hassle.",
        sections: [
          { heading: "Online card payments", body: "The classic option — accepting cards right on the site. In Moldova this works through local banks and payment providers (acquiring): the customer enters a card and the money goes to your account. This requires a registered business and a bank contract. Technically I connect a payment form to the site, while the acquiring terms you get from your bank. It's the most «grown-up» method for a store with a flow of orders." },
          { heading: "QR transfer and payment by details", body: "The simplest working method in our conditions — payment by QR code or bank details. The order page shows your bank's QR, the customer pays from their app, you see the incoming transfer. It connects quickly, without complex acquiring, and fits Transnistria well, where online card acquiring is limited. Often this is exactly where to start." },
          { heading: "Cash on delivery", body: "Don't underestimate cash and payment on delivery — in Transnistria and Moldova it's still the most familiar method for many. On the site it's simply a «pay on delivery» option in the order form, and the request drops straight into your Telegram. Zero fees, zero complexity, maximum trust for a cautious buyer. Usually this method is kept as the main or backup one." },
          { heading: "Payment right inside a Telegram bot", body: "If sales go through a bot, payment can be built right into it: the customer picks a product, checks out and pays without leaving the chat (by card via a provider, or by QR transfer with confirmation). Handy for those who sell in messengers and don't want a full store. The bot itself sends the order and marks it paid." },
          { heading: "What to choose and where to start", body: "For a small business in Transnistria I usually advise starting with a QR transfer plus cash on delivery — it's cheap, reliable and launches in a couple of days. As order flow grows, we add full card acceptance through a bank. The main thing is that paying is easy and takes one or two steps, otherwise the customer abandons the cart. I tailor the exact setup to your bank, product and volume." },
        ],
        outro:
          "Want to accept payments on a site or bot but don't know what actually works in Transnistria and Moldova? Message me — we'll sort out your bank and product and connect the simplest working method without extra fees or hassle.",
      },
      ro: {
        title: "Plăți online pe site în Moldova și Transnistria: cum le conectezi",
        excerpt:
          "Cum accepți plăți pe site în Moldova și Transnistria: carduri, transfer QR, plata la livrare. Ce metode chiar funcționează și cum le conectezi la un site sau bot.",
        readTime: "6 min",
        ctaLabel: "Conectează plățile",
        intro:
          "«Vreau ca clientul să plătească chiar pe site» e o cerere frecventă, dar în realitatea noastră sunt nuanțe: nu toate sistemele de plată obișnuite funcționează la fel în Transnistria și Moldova. Să vedem ce metode de plată sunt cu adevărat disponibile, ce e mai ușor de conectat și cum le pui pe un site sau într-un bot Telegram fără bătăi de cap.",
        sections: [
          { heading: "Plata cu cardul online", body: "Opțiunea clasică — acceptarea cardurilor direct pe site. În Moldova asta merge prin bănci locale și furnizori de plăți (acquiring): clientul introduce cardul, iar banii ajung în contul tău. Pentru asta e nevoie de o afacere înregistrată și un contract cu banca. Tehnic, eu conectez formularul de plată la site, iar condițiile de acquiring le primești de la banca ta. E metoda cea mai «serioasă» pentru un magazin cu flux de comenzi." },
          { heading: "Transfer QR și plata după rechizite", body: "Cea mai simplă metodă care funcționează în condițiile noastre — plata prin cod QR sau rechizite bancare. Pe pagina comenzii se afișează QR-ul băncii tale, clientul plătește din aplicație, iar tu vezi încasarea. Se conectează repede, fără acquiring complicat, și se potrivește bine în Transnistria, unde acquiring-ul online pe card e limitat. Adesea exact de aici merită să începi." },
          { heading: "Plata la livrare", body: "Nu subestima numerarul și plata la livrare — în Transnistria și Moldova rămâne metoda cea mai familiară pentru mulți. Pe site e pur și simplu opțiunea «plata la primire» în formularul de comandă, iar cererea îți ajunge direct în Telegram. Zero comisioane, zero complicații, încredere maximă pentru un cumpărător precaut. De obicei această metodă se păstrează ca principală sau de rezervă." },
          { heading: "Plata direct în botul de Telegram", body: "Dacă vânzările merg printr-un bot, plata poate fi integrată direct în el: clientul alege produsul, finalizează și plătește fără să iasă din chat (cu cardul printr-un furnizor sau prin transfer QR cu confirmare). Comod pentru cei care vând în mesagerie și nu vor un magazin complet. Botul trimite singur comanda și o marchează plătită." },
          { heading: "Ce să alegi și de unde să începi", body: "Pentru o afacere mică din Transnistria de obicei recomand să începi cu transfer QR plus plata la livrare — e ieftin, sigur și se lansează în câteva zile. Când fluxul de comenzi crește, adăugăm acceptarea completă a cardurilor prin bancă. Important e ca plata să fie ușoară și în unul-doi pași, altfel clientul abandonează coșul. Configurația exactă o potrivesc după banca, produsul și volumul tău." },
        ],
        outro:
          "Vrei să accepți plăți pe site sau în bot, dar nu știi ce chiar funcționează în Transnistria și Moldova? Scrie-mi — lămurim cu banca și produsul tău și conectăm cea mai simplă metodă care merge, fără comisioane și complicații în plus.",
      },
    },
  },
  {
    slug: "ai-chatbot-gpt-dlya-biznesa",
    emoji: "🧠",
    date: "2026-07-29",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "AI-чат-бот на GPT для бизнеса: отвечает клиентам вместо вас",
        excerpt:
          "Что такое AI-чат-бот на GPT, чем он отличается от обычного бота и сколько стоит заказать его в Тирасполе и Молдове. Умный помощник, который отвечает на вопросы клиентов 24/7.",
        readTime: "6 мин",
        ctaLabel: "Заказать AI-бота",
        intro:
          "Обычный бот работает по кнопкам и сценариям: шаг влево, шаг вправо — и он теряется. AI-бот на базе GPT понимает живые вопросы, отвечает своими словами и ведёт диалог как настоящий консультант. Разберём, что он умеет, кому подходит и сколько стоит заказать такого бота в ПМР и Молдове.",
        sections: [
          {
            heading: "Чем AI-бот отличается от обычного",
            body: "Обычный бот показывает меню с кнопками и отвечает только на то, что в него заранее заложили. Спросил не по сценарию — бот не понял. AI-бот на GPT работает иначе: он понимает вопрос в свободной форме, даже с опечатками, и отвечает по сути — как живой сотрудник. Его не нужно программировать под каждую фразу, достаточно дать ему информацию о вашем бизнесе, и он сам сформулирует ответ.",
          },
          {
            heading: "Что умеет AI-бот для бизнеса",
            body: "Он отвечает на вопросы клиентов о товарах, услугах, ценах, наличии, доставке и условиях — круглосуточно и мгновенно. Консультирует и помогает выбрать, подсказывает подходящий товар, снимает с вас поток одинаковых вопросов. Сложные или спорные случаи передаёт живому менеджеру. Может работать и в Telegram, и прямо на сайте в виде окна чата.",
          },
          {
            heading: "Кому это выгодно",
            body: "Магазинам и услугам, куда постоянно пишут одно и то же («сколько стоит», «есть ли в наличии», «как заказать»). Бот забирает эту рутину на себя, а вы занимаетесь делом. Особенно полезно, если заявки идут вечером и в выходные, когда ответить некому — AI-бот отвечает всегда и не даёт клиенту уйти к конкуренту из-за молчания.",
          },
          {
            heading: "Обучение на вашей базе знаний",
            body: "Главная ценность AI-бота — он отвечает не общими фразами, а по вашему бизнесу. Я обучаю его на вашей информации: каталог, услуги, частые вопросы, условия работы. После этого бот говорит как ваш сотрудник, который знает всё о компании. Информацию можно в любой момент дополнить, и бот сразу начнёт отвечать с учётом изменений.",
          },
          {
            heading: "Сколько стоит и как заказать",
            body: "AI-бот на GPT — от 600 $, срок 1-2 недели в зависимости от объёма базы знаний и интеграций. В стоимость входит разработка, обучение на ваших данных, размещение и первый месяц поддержки. Я живу и работаю в Приднестровье, поэтому обсудить задачу и запустить бота можно быстро и на связи — в Telegram, WhatsApp или Viber.",
          },
        ],
        outro:
          "Если клиенты пишут вам одно и то же, а отвечать на всё вручную нет времени — AI-бот на GPT решит это за вас. Напишите мне, опишите бизнес, и я подскажу, как такой бот поможет именно вам и сколько это будет стоить.",
      },
      en: {
        title: "GPT AI chatbot for business: it answers customers for you",
        excerpt:
          "What a GPT-based AI chatbot is, how it differs from a regular bot and how much it costs to order one in Tiraspol and Moldova. A smart assistant that answers customer questions 24/7.",
        readTime: "6 min",
        ctaLabel: "Order an AI bot",
        intro:
          "A regular bot works with buttons and scripts: one step off the path and it's lost. A GPT-based AI bot understands real questions, answers in its own words and holds a conversation like a real consultant. Let's look at what it can do, who it fits and how much it costs to order one in Transnistria and Moldova.",
        sections: [
          {
            heading: "How an AI bot differs from a regular one",
            body: "A regular bot shows a button menu and only answers what was pre-programmed. Ask something off-script and it doesn't understand. A GPT AI bot works differently: it understands a free-form question, even with typos, and answers to the point — like a live employee. You don't program it for every phrase; you just give it information about your business and it formulates the answer itself.",
          },
          {
            heading: "What an AI bot can do for a business",
            body: "It answers customer questions about products, services, prices, stock, delivery and terms — around the clock and instantly. It advises and helps choose, suggests a suitable product, and takes the stream of repetitive questions off your hands. Complex or sensitive cases it hands to a live manager. It can work both in Telegram and right on the website as a chat window.",
          },
          {
            heading: "Who benefits from it",
            body: "Shops and services that constantly get the same messages ('how much', 'is it in stock', 'how to order'). The bot takes that routine off your plate so you can focus on the work. It's especially useful when requests come in the evening and on weekends with no one to answer — the AI bot always replies and keeps the customer from leaving for a competitor because of silence.",
          },
          {
            heading: "Trained on your knowledge base",
            body: "The main value of an AI bot is that it answers from your business, not with generic phrases. I train it on your information: catalogue, services, frequent questions, terms. After that the bot speaks like an employee who knows everything about the company. You can update the information at any time and the bot immediately answers with the changes in mind.",
          },
          {
            heading: "How much it costs and how to order",
            body: "A GPT AI bot — from $600, 1-2 weeks depending on the size of the knowledge base and integrations. The price includes development, training on your data, hosting and the first month of support. I live and work in Transnistria, so we can discuss the task and launch the bot quickly and stay in touch — via Telegram, WhatsApp or Viber.",
          },
        ],
        outro:
          "If customers keep asking you the same things and you have no time to answer it all by hand — a GPT AI bot will handle it for you. Message me, describe your business, and I'll tell you how such a bot would help you and how much it would cost.",
      },
      ro: {
        title: "Chatbot AI pe GPT pentru afaceri: răspunde clienților în locul tău",
        excerpt:
          "Ce este un chatbot AI pe bază de GPT, prin ce diferă de un bot obișnuit și cât costă să comanzi unul în Tiraspol și Moldova. Un asistent inteligent care răspunde clienților 24/7.",
        readTime: "6 min",
        ctaLabel: "Comandă un bot AI",
        intro:
          "Un bot obișnuit lucrează cu butoane și scenarii: un pas în lateral și se pierde. Un bot AI pe bază de GPT înțelege întrebări reale, răspunde cu cuvintele sale și poartă o conversație ca un consultant adevărat. Vedem ce poate face, cui i se potrivește și cât costă să comanzi unul în Transnistria și Moldova.",
        sections: [
          {
            heading: "Prin ce diferă un bot AI de unul obișnuit",
            body: "Un bot obișnuit arată un meniu cu butoane și răspunde doar la ce a fost programat dinainte. Întrebi ceva în afara scenariului și nu înțelege. Un bot AI pe GPT funcționează altfel: înțelege o întrebare liberă, chiar și cu greșeli, și răspunde la obiect — ca un angajat real. Nu îl programezi pentru fiecare frază; îi dai doar informații despre afacerea ta și el formulează singur răspunsul.",
          },
          {
            heading: "Ce poate face un bot AI pentru o afacere",
            body: "Răspunde la întrebările clienților despre produse, servicii, prețuri, stoc, livrare și condiții — non-stop și instant. Consiliază și ajută la alegere, sugerează un produs potrivit și preia fluxul de întrebări repetitive. Cazurile complexe le transferă unui manager real. Poate lucra atât în Telegram, cât și direct pe site, ca fereastră de chat.",
          },
          {
            heading: "Cui îi este de folos",
            body: "Magazinelor și serviciilor cărora li se scrie constant același lucru («cât costă», «este în stoc», «cum comand»). Botul preia această rutină, iar tu te ocupi de treabă. E util mai ales când cererile vin seara și în weekend, când nu are cine răspunde — botul AI răspunde mereu și nu lasă clientul să plece la concurență din cauza tăcerii.",
          },
          {
            heading: "Antrenat pe baza ta de cunoștințe",
            body: "Valoarea principală a unui bot AI e că răspunde din afacerea ta, nu cu fraze generice. Îl antrenez pe informația ta: catalog, servicii, întrebări frecvente, condiții. După aceea botul vorbește ca un angajat care știe totul despre companie. Poți actualiza informația oricând, iar botul răspunde imediat ținând cont de modificări.",
          },
          {
            heading: "Cât costă și cum comanzi",
            body: "Un bot AI pe GPT — de la 600 $, 1-2 săptămâni în funcție de volumul bazei de cunoștințe și integrări. Prețul include dezvoltarea, antrenarea pe datele tale, hostingul și prima lună de suport. Locuiesc și lucrez în Transnistria, așa că putem discuta rapid și lansa botul, rămânând în legătură — prin Telegram, WhatsApp sau Viber.",
          },
        ],
        outro:
          "Dacă clienții te întreabă mereu aceleași lucruri și nu ai timp să răspunzi la toate manual — un bot AI pe GPT rezolvă asta pentru tine. Scrie-mi, descrie afacerea, iar eu îți spun cum te-ar ajuta un astfel de bot și cât ar costa.",
      },
    },
  },
  {
    slug: "podderzhka-i-obsluzhivanie-sayta",
    emoji: "🛠️",
    date: "2026-07-29",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Поддержка и обслуживание сайта: зачем нужно и сколько стоит",
        excerpt:
          "Что входит в поддержку сайта, зачем она нужна после запуска и сколько стоит обслуживание сайта в Тирасполе и Молдове. Обновления, безопасность, правки и спокойствие владельца.",
        readTime: "5 мин",
        ctaLabel: "Заказать поддержку",
        intro:
          "Сайт — это не «сделал и забыл». Как и машине, ему нужно обслуживание: обновления, резервные копии, мелкие правки, слежение за безопасностью. Без этого сайт со временем начинает тормозить, ломаться или становится уязвимым. Разберём, что входит в поддержку и зачем она нужна.",
        sections: [
          {
            heading: "Что входит в поддержку сайта",
            body: "Обновление системы и компонентов, чтобы сайт не устаревал и не открывались дыры в безопасности. Регулярные резервные копии — чтобы при любом сбое всё можно было восстановить. Мелкие правки: поменять текст, цену, добавить товар или акцию, поправить контакты. Слежение за тем, что сайт работает и открывается быстро. По сути — вы спокойны, что сайт всегда на ходу.",
          },
          {
            heading: "Зачем это нужно после запуска",
            body: "Многие думают, что после сдачи сайта делать больше нечего. Но бизнес меняется: новые цены, товары, акции, телефоны. Плюс интернет не стоит на месте — выходят обновления, находят уязвимости, что-то может отвалиться. Сайт без поддержки за год-два обрастает мелкими проблемами, начинает медленно грузиться или становится лёгкой мишенью для взлома. Поддержка держит его в форме.",
          },
          {
            heading: "Безопасность и резервные копии",
            body: "Самое важное в обслуживании — защита и бэкапы. Регулярные резервные копии означают, что даже при серьёзном сбое, ошибке или атаке сайт восстанавливается за считанные часы, а не собирается заново. Плюс я слежу за защитой: обновления, правильные настройки, закрытые уязвимости. Это та страховка, о которой не думаешь, пока однажды она не спасёт.",
          },
          {
            heading: "Сколько стоит и как это устроено",
            body: "Поддержка обычно оформляется как небольшая ежемесячная подписка — вы платите фиксированную сумму, а я держу сайт в порядке и оперативно вношу правки, когда нужно. Это дешевле и спокойнее, чем срочно искать разработчика, когда что-то сломалось. Точную стоимость называю после того, как посмотрю на сайт и пойму объём — она зависит от размера и сложности.",
          },
        ],
        outro:
          "Если у вас уже есть сайт и хочется, чтобы он всегда работал, был защищён и вовремя обновлялся — я возьму обслуживание на себя. Напишите мне, и мы обсудим, что нужно именно вашему сайту и сколько это будет стоить.",
      },
      en: {
        title: "Website support and maintenance: why you need it and what it costs",
        excerpt:
          "What website support includes, why you need it after launch and how much website maintenance costs in Tiraspol and Moldova. Updates, security, edits and peace of mind for the owner.",
        readTime: "5 min",
        ctaLabel: "Order support",
        intro:
          "A website isn't 'build it and forget it'. Like a car, it needs maintenance: updates, backups, small edits, security monitoring. Without that, a site eventually slows down, breaks or becomes vulnerable. Let's look at what support includes and why it matters.",
        sections: [
          {
            heading: "What website support includes",
            body: "Updating the system and components so the site doesn't get outdated or open up security holes. Regular backups — so anything can be restored after any failure. Small edits: change text, a price, add a product or promotion, fix contacts. Monitoring that the site works and loads fast. In short — you have peace of mind that the site is always up and running.",
          },
          {
            heading: "Why you need it after launch",
            body: "Many think there's nothing to do once the site is delivered. But business changes: new prices, products, promotions, phone numbers. Plus the web doesn't stand still — updates come out, vulnerabilities are found, something can break. An unsupported site accumulates small problems over a year or two, starts loading slowly or becomes an easy target for hacking. Support keeps it in shape.",
          },
          {
            heading: "Security and backups",
            body: "The most important part of maintenance is protection and backups. Regular backups mean that even after a serious failure, mistake or attack, the site is restored within hours instead of being rebuilt from scratch. Plus I keep an eye on security: updates, correct settings, closed vulnerabilities. It's the kind of insurance you don't think about until it saves you one day.",
          },
          {
            heading: "How much it costs and how it works",
            body: "Support is usually arranged as a small monthly subscription — you pay a fixed amount and I keep the site in order and make edits promptly when needed. That's cheaper and calmer than urgently looking for a developer when something breaks. I give the exact cost after I look at the site and understand the scope — it depends on size and complexity.",
          },
        ],
        outro:
          "If you already have a website and want it to always work, stay secure and get updated on time — I'll take the maintenance off your hands. Message me and we'll discuss what your site needs and what it will cost.",
      },
      ro: {
        title: "Suport și mentenanță pentru site: de ce ai nevoie și cât costă",
        excerpt:
          "Ce include suportul unui site, de ce ai nevoie de el după lansare și cât costă mentenanța unui site în Tiraspol și Moldova. Actualizări, securitate, modificări și liniște pentru proprietar.",
        readTime: "5 min",
        ctaLabel: "Comandă suport",
        intro:
          "Un site nu e «l-am făcut și gata». Ca o mașină, are nevoie de mentenanță: actualizări, copii de rezervă, mici modificări, monitorizarea securității. Fără asta, un site în timp încetinește, se strică sau devine vulnerabil. Vedem ce include suportul și de ce contează.",
        sections: [
          {
            heading: "Ce include suportul unui site",
            body: "Actualizarea sistemului și componentelor, ca site-ul să nu se învechească și să nu se deschidă breșe de securitate. Copii de rezervă regulate — ca orice să poată fi restaurat după orice defecțiune. Mici modificări: schimbi un text, un preț, adaugi un produs sau o promoție, corectezi contactele. Monitorizarea că site-ul funcționează și se încarcă rapid. Pe scurt — ai liniștea că site-ul e mereu funcțional.",
          },
          {
            heading: "De ce ai nevoie după lansare",
            body: "Mulți cred că, odată predat site-ul, nu mai e nimic de făcut. Dar afacerea se schimbă: prețuri noi, produse, promoții, numere de telefon. În plus, internetul nu stă pe loc — apar actualizări, se găsesc vulnerabilități, ceva se poate strica. Un site fără suport adună mici probleme într-un an-doi, începe să se încarce greu sau devine o țintă ușoară pentru atacuri. Suportul îl menține în formă.",
          },
          {
            heading: "Securitate și copii de rezervă",
            body: "Cea mai importantă parte a mentenanței e protecția și copiile de rezervă. Copiile regulate înseamnă că, chiar și după o defecțiune serioasă, o greșeală sau un atac, site-ul se restaurează în câteva ore, nu se reface de la zero. În plus, am grijă de securitate: actualizări, setări corecte, vulnerabilități închise. E acea asigurare la care nu te gândești până când, într-o zi, te salvează.",
          },
          {
            heading: "Cât costă și cum funcționează",
            body: "Suportul se face de obicei ca un mic abonament lunar — plătești o sumă fixă, iar eu țin site-ul în ordine și fac modificări prompt când e nevoie. E mai ieftin și mai liniștit decât să cauți urgent un dezvoltator când ceva se strică. Prețul exact îl spun după ce mă uit la site și înțeleg volumul — depinde de mărime și complexitate.",
          },
        ],
        outro:
          "Dacă ai deja un site și vrei să funcționeze mereu, să fie protejat și actualizat la timp — preiau eu mentenanța. Scrie-mi și discutăm de ce are nevoie site-ul tău și cât va costa.",
      },
    },
  },
  {
    slug: "zakazat-sayt-v-benderah",
    emoji: "🏙️",
    date: "2026-07-14",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Заказать сайт в Бендерах: цена, сроки и что входит",
        excerpt:
          "Где и как заказать сайт в Бендерах — сколько стоит, за какой срок делается и что входит. Сайты-визитки, лендинги и интернет-магазины для бизнеса Бендер и всего Приднестровья.",
        readTime: "5 мин",
        ctaLabel: "Заказать сайт",
        intro:
          "Бендеры — второй по величине город ПМР, и здесь у бизнеса те же задачи, что и везде: чтобы клиент нашёл вас в Google, увидел цены и услуги и связался за минуту. Разберём, какой сайт нужен бизнесу в Бендерах, сколько это стоит в 2026 году и как заказать разработку, не тратя недели на переписку.",
        sections: [
          {
            heading: "Зачем бизнесу в Бендерах свой сайт",
            body: "Когда человек в Бендерах ищет «где заказать окна», «купить цветы с доставкой» или «мастер по ремонту», он открывает Google — и заходит к тому, у кого есть аккуратный сайт с ценами и контактами. Страница в Instagram этого не заменяет: её не находят в поиске, там неудобно смотреть каталог, а половина людей просто не хочет писать в Директ. Свой сайт работает как витрина 24/7 и вызывает больше доверия, чем профиль в соцсети.",
          },
          {
            heading: "Какие сайты я делаю",
            body: "Сайт-визитка (1-5 страниц) — коротко о вас, услугах, ценах и контактах, идеально для мастеров и небольших компаний. Лендинг — одна страница под конкретную услугу или акцию, заточенная на заявки. Интернет-магазин — каталог с корзиной, заказом и оплатой. Плюс подключаю приём заявок прямо в Telegram или Viber, чтобы вы получали обращения мгновенно. Все сайты адаптированы под телефон — с него заходит большинство клиентов в ПМР.",
          },
          {
            heading: "Сколько стоит и за какой срок",
            body: "Сайт-визитка — от 150 $, срок 3-7 дней. Лендинг — от 200 $, до недели. Интернет-магазин с каталогом — от 400 $, 2-4 недели. Telegram-бот для приёма заказов — от 200 $. В стоимость входит адаптация под телефон, базовая SEO-настройка (чтобы вас находил Google), размещение на хостинге и первый месяц поддержки. Точную цену называю после короткого разговора о задаче.",
          },
          {
            heading: "Как заказать сайт в Бендерах",
            body: "Я живу и работаю в Приднестровье, поэтому обсудить проект с бизнесом из Бендер можно быстро и на связи — в Telegram, WhatsApp или Viber, вся работа ведётся онлайн. Вы описываете задачу, я предлагаю решение и цену, дальше делаю сайт и показываю на каждом этапе. Никаких офисов и долгих встреч — только результат в оговорённый срок.",
          },
        ],
        outro:
          "Если у вас бизнес в Бендерах и нужен сайт, лендинг или интернет-магазин — напишите мне. За 15 минут разберём, что вам подойдёт, и я назову точную цену и срок.",
      },
      en: {
        title: "Order a website in Bender: price, timeline and what's included",
        excerpt:
          "Where and how to order a website in Bender — how much it costs, how long it takes and what's included. Business-card sites, landing pages and online stores for Bender and all of Transnistria.",
        readTime: "5 min",
        ctaLabel: "Order a website",
        intro:
          "Bender is the second-largest city in Transnistria, and businesses here face the same task as everywhere: to be found on Google, show prices and services, and let a customer get in touch in a minute. Let's look at what kind of website a business in Bender needs, how much it costs in 2026 and how to order one without spending weeks on messaging.",
        sections: [
          {
            heading: "Why a business in Bender needs its own website",
            body: "When someone in Bender searches for 'where to order windows', 'buy flowers with delivery' or 'repair specialist', they open Google — and go to whoever has a clean site with prices and contacts. An Instagram page doesn't replace that: it isn't found in search, the catalogue is inconvenient, and half the people simply don't want to DM. Your own website works as a 24/7 storefront and builds more trust than a social profile.",
          },
          {
            heading: "What kinds of sites I build",
            body: "A business-card site (1-5 pages) — a short overview of you, services, prices and contacts, ideal for independent pros and small companies. A landing page — a single page for a specific service or promotion, focused on leads. An online store — a catalogue with cart, checkout and payment. Plus I connect lead capture straight to Telegram or Viber so you get requests instantly. Every site is mobile-friendly — that's how most customers in Transnistria browse.",
          },
          {
            heading: "How much it costs and how long it takes",
            body: "A business-card site — from $150, 3-7 days. A landing page — from $200, up to a week. An online store with a catalogue — from $400, 2-4 weeks. A Telegram bot for order intake — from $200. The price includes mobile adaptation, basic SEO setup (so Google finds you), hosting and the first month of support. I give the exact price after a short chat about your task.",
          },
          {
            heading: "How to order a website in Bender",
            body: "I live and work in Transnistria, so discussing a project with a business from Bender is quick and easy — via Telegram, WhatsApp or Viber, with all work done online. You describe the task, I propose a solution and price, then build the site and show progress at every step. No offices, no long meetings — just results within the agreed deadline.",
          },
        ],
        outro:
          "If you run a business in Bender and need a website, landing page or online store — message me. In 15 minutes we'll figure out what fits you, and I'll give you the exact price and timeline.",
      },
      ro: {
        title: "Comandă un site în Bender: preț, termene și ce include",
        excerpt:
          "Unde și cum comanzi un site în Bender — cât costă, în cât timp se face și ce include. Site-uri de prezentare, landing-uri și magazine online pentru Bender și toată Transnistria.",
        readTime: "5 min",
        ctaLabel: "Comandă un site",
        intro:
          "Bender este al doilea oraș ca mărime din Transnistria, iar afacerile de aici au aceeași sarcină ca peste tot: să fie găsite pe Google, să arate prețuri și servicii și să permită clientului să ia legătura într-un minut. Vedem ce fel de site are nevoie o afacere din Bender, cât costă în 2026 și cum comanzi unul fără să pierzi săptămâni în mesaje.",
        sections: [
          {
            heading: "De ce o afacere din Bender are nevoie de site propriu",
            body: "Când cineva din Bender caută «unde comand ferestre», «flori cu livrare» sau «specialist în reparații», deschide Google — și intră la cel care are un site îngrijit, cu prețuri și contacte. O pagină de Instagram nu înlocuiește asta: nu e găsită în căutare, catalogul e incomod, iar jumătate dintre oameni pur și simplu nu vor să scrie în privat. Site-ul propriu funcționează ca o vitrină 24/7 și inspiră mai multă încredere decât un profil de rețea socială.",
          },
          {
            heading: "Ce fel de site-uri fac",
            body: "Site de prezentare (1-5 pagini) — pe scurt despre tine, servicii, prețuri și contacte, ideal pentru specialiști și companii mici. Landing — o singură pagină pentru un serviciu sau o promoție anume, axată pe cereri. Magazin online — catalog cu coș, comandă și plată. În plus, conectez preluarea cererilor direct în Telegram sau Viber, ca să primești solicitările instant. Toate site-urile sunt adaptate pentru telefon — de acolo intră majoritatea clienților din Transnistria.",
          },
          {
            heading: "Cât costă și în cât timp",
            body: "Site de prezentare — de la 150 $, 3-7 zile. Landing — de la 200 $, până la o săptămână. Magazin online cu catalog — de la 400 $, 2-4 săptămâni. Bot Telegram pentru preluarea comenzilor — de la 200 $. Prețul include adaptarea pentru telefon, configurarea SEO de bază (ca să te găsească Google), hosting și prima lună de suport. Prețul exact îl spun după o scurtă discuție despre sarcină.",
          },
          {
            heading: "Cum comanzi un site în Bender",
            body: "Locuiesc și lucrez în Transnistria, așa că discuția unui proiect cu o afacere din Bender e rapidă și comodă — prin Telegram, WhatsApp sau Viber, totul online. Îmi descrii sarcina, îți propun o soluție și un preț, apoi fac site-ul și îți arăt progresul la fiecare etapă. Fără birouri și întâlniri lungi — doar rezultat în termenul stabilit.",
          },
        ],
        outro:
          "Dacă ai o afacere în Bender și ai nevoie de un site, landing sau magazin online — scrie-mi. În 15 minute vedem ce ți se potrivește, iar eu îți spun prețul și termenul exact.",
      },
    },
  },
  {
    slug: "skolko-stoit-telegram-bot",
    emoji: "💰",
    date: "2026-07-14",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Сколько стоит Telegram-бот в 2026: цены в Тирасполе и Молдове",
        excerpt:
          "Сколько стоит заказать Telegram-бота в 2026 году — от простого бота с заявками до AI-бота на GPT. Реальные цены, сроки и что входит. Для бизнеса ПМР и Молдовы.",
        readTime: "6 мин",
        ctaLabel: "Заказать бота",
        intro:
          "Telegram-бот — один из самых окупаемых инструментов для местного бизнеса: он принимает заказы круглосуточно, отвечает мгновенно и не теряет клиентов. Но перед заказом все спрашивают одно: сколько это стоит. Разберём честно — от чего зависит цена и сколько стоит бот в 2026 году в Тирасполе, Бендерах и по всей Молдове.",
        sections: [
          {
            heading: "От чего зависит цена бота",
            body: "Стоимость бота определяют три вещи: что он должен уметь, откуда берёт данные и нужен ли ему искусственный интеллект. Простой бот с парой сценариев стоит недорого. Бот с каталогом, корзиной и оплатой — дороже, потому что это уже мини-магазин. AI-бот, который понимает живые вопросы и отвечает по вашей базе знаний, — верхний сегмент. Ещё на цену влияет интеграция с сайтом, таблицей или CRM. Ниже — реальные вилки по каждому типу.",
          },
          {
            heading: "Простой бот с заявками — от 200 $",
            body: "Это бот, который встречает клиента, показывает меню кнопками (услуги, цены, контакты), принимает заявку и присылает её вам в Telegram. Подходит мастерам, салонам, небольшим услугам — всем, кому нужно просто не терять обращения и отвечать даже ночью. Делается за 3-5 дней. Самый быстрый способ перестать терять клиентов в переписке.",
          },
          {
            heading: "Бот с каталогом и заказом — от 400 $",
            body: "Полноценный «магазин в чате»: каталог с фото и ценами, корзина, оформление заказа, расчёт доставки, уведомления о статусе («заказ принят», «курьер выехал»). Подходит доставке еды, магазинам, шоурумам. Можно связать с таблицей или сайтом, чтобы заказы падали в одно место. Срок — 1-2 недели. Такой бот реально заменяет менеджера на приёме заказов.",
          },
          {
            heading: "AI-бот на GPT — от 600 $",
            body: "Бот, обученный на вашей информации: он понимает вопросы своими словами и отвечает клиентам как живой консультант — о товарах, услугах, наличии, условиях. Работает 24/7, разгружает вас от одинаковых вопросов и передаёт сложные случаи человеку. Верхний сегмент по цене, но и отдача выше: он не только принимает заказы, но и продаёт, отвечая на возражения. В стоимость всех ботов входит размещение на сервере и первый месяц поддержки.",
          },
        ],
        outro:
          "Точную цену бота я называю после короткого разговора — она зависит от того, что именно вам нужно. Напишите мне, опишите задачу, и я скажу, какой бот подойдёт и сколько он будет стоить.",
      },
      en: {
        title: "How much a Telegram bot costs in 2026: prices in Tiraspol and Moldova",
        excerpt:
          "How much it costs to order a Telegram bot in 2026 — from a simple lead bot to a GPT-based AI bot. Real prices, timelines and what's included. For businesses in Transnistria and Moldova.",
        readTime: "6 min",
        ctaLabel: "Order a bot",
        intro:
          "A Telegram bot is one of the highest-ROI tools for a local business: it takes orders around the clock, replies instantly and never loses customers. But before ordering, everyone asks the same thing: how much does it cost. Let's break it down honestly — what drives the price and how much a bot costs in 2026 in Tiraspol, Bender and across Moldova.",
        sections: [
          {
            heading: "What determines the price of a bot",
            body: "Three things set the cost: what the bot needs to do, where it pulls data from and whether it needs artificial intelligence. A simple bot with a couple of scenarios is cheap. A bot with a catalogue, cart and payment costs more because it's already a mini-store. An AI bot that understands live questions and answers from your knowledge base is the top tier. Integration with a website, spreadsheet or CRM also affects price. Below are the real ranges for each type.",
          },
          {
            heading: "A simple lead bot — from $200",
            body: "This is a bot that greets the customer, shows a button menu (services, prices, contacts), takes a request and sends it to you in Telegram. It suits independent pros, salons and small services — anyone who just needs to stop losing inquiries and reply even at night. Built in 3-5 days. The fastest way to stop losing customers in chat threads.",
          },
          {
            heading: "A bot with catalogue and checkout — from $400",
            body: "A full 'store in a chat': a catalogue with photos and prices, cart, checkout, delivery calculation, status notifications ('order accepted', 'courier on the way'). It suits food delivery, shops and showrooms. It can connect to a spreadsheet or website so orders land in one place. Timeline — 1-2 weeks. This kind of bot genuinely replaces a manager at order intake.",
          },
          {
            heading: "A GPT-based AI bot — from $600",
            body: "A bot trained on your information: it understands questions in plain words and answers customers like a live consultant — about products, services, stock, terms. It works 24/7, frees you from repetitive questions and hands complex cases to a human. The top price tier, but a higher return: it not only takes orders but sells by handling objections. The price of every bot includes hosting and the first month of support.",
          },
        ],
        outro:
          "I give the exact bot price after a short chat — it depends on what exactly you need. Message me, describe the task, and I'll tell you which bot fits and how much it will cost.",
      },
      ro: {
        title: "Cât costă un bot Telegram în 2026: prețuri în Tiraspol și Moldova",
        excerpt:
          "Cât costă să comanzi un bot Telegram în 2026 — de la un bot simplu cu cereri la un bot AI pe GPT. Prețuri reale, termene și ce include. Pentru afaceri din Transnistria și Moldova.",
        readTime: "6 min",
        ctaLabel: "Comandă un bot",
        intro:
          "Un bot Telegram este unul dintre cele mai rentabile instrumente pentru o afacere locală: preia comenzi non-stop, răspunde instant și nu pierde clienți. Dar înainte de a comanda, toți întreabă același lucru: cât costă. Vedem sincer — de ce depinde prețul și cât costă un bot în 2026 în Tiraspol, Bender și în toată Moldova.",
        sections: [
          {
            heading: "De ce depinde prețul unui bot",
            body: "Costul e determinat de trei lucruri: ce trebuie să facă botul, de unde ia datele și dacă are nevoie de inteligență artificială. Un bot simplu cu câteva scenarii e ieftin. Un bot cu catalog, coș și plată costă mai mult, fiindcă e deja un mini-magazin. Un bot AI care înțelege întrebări reale și răspunde din baza ta de cunoștințe este segmentul de vârf. Integrarea cu un site, un tabel sau CRM influențează și ea prețul. Mai jos sunt intervalele reale pentru fiecare tip.",
          },
          {
            heading: "Un bot simplu cu cereri — de la 200 $",
            body: "Este un bot care întâmpină clientul, arată un meniu cu butoane (servicii, prețuri, contacte), preia cererea și ți-o trimite în Telegram. Potrivit specialiștilor, saloanelor și serviciilor mici — oricui vrea doar să nu piardă solicitări și să răspundă chiar și noaptea. Se face în 3-5 zile. Cel mai rapid mod de a nu mai pierde clienți în conversații.",
          },
          {
            heading: "Un bot cu catalog și comandă — de la 400 $",
            body: "Un «magazin în chat» complet: catalog cu poze și prețuri, coș, finalizarea comenzii, calculul livrării, notificări de status («comandă acceptată», «curierul a plecat»). Potrivit livrărilor de mâncare, magazinelor și showroom-urilor. Se poate conecta la un tabel sau site, ca să primești comenzile într-un singur loc. Termen — 1-2 săptămâni. Un astfel de bot chiar înlocuiește un manager la preluarea comenzilor.",
          },
          {
            heading: "Un bot AI pe GPT — de la 600 $",
            body: "Un bot antrenat pe informația ta: înțelege întrebările în cuvinte proprii și răspunde clienților ca un consultant real — despre produse, servicii, stoc, condiții. Lucrează 24/7, te scutește de întrebările repetitive și transferă cazurile complexe unui om. Segmentul de preț de vârf, dar cu randament mai mare: nu doar preia comenzi, ci și vinde, tratând obiecțiile. Prețul fiecărui bot include hostingul și prima lună de suport.",
          },
        ],
        outro:
          "Prețul exact al botului îl spun după o scurtă discuție — depinde de ce anume ai nevoie. Scrie-mi, descrie sarcina, iar eu îți spun ce bot ți se potrivește și cât va costa.",
      },
    },
  },
  {
    slug: "sayt-vizitka-tiraspol",
    emoji: "🪪",
    date: "2026-07-02",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Заказать сайт-визитку в Тирасполе: зачем нужен и что внутри",
        excerpt:
          "Что такое сайт-визитка, кому он нужен и сколько стоит заказать его в Тирасполе, Бендерах и по всей ПМР. Простой сайт, который работает как ваша витрина 24/7.",
        readTime: "5 мин",
        ctaLabel: "Заказать сайт",
        intro:
          "Сайт-визитка — это небольшой сайт на 1-5 страниц, который коротко и понятно рассказывает о вас: что вы делаете, сколько стоит, как связаться. Это первое, что видит клиент, когда гуглит вашу компанию или мастера. В ПМР, где многие ищут услуги через Google и мессенджеры, аккуратная визитка часто решает, позвонят вам или конкуренту.",
        sections: [
          { heading: "Чем визитка отличается от лендинга", body: "Визитка — это спокойная презентация бизнеса: главная, услуги, о нас, контакты с картой и формой заявки. Лендинг — одна длинная страница, заточенная под одно действие. Визитка отвечает на вопрос «кто вы и можно ли вам доверять», лендинг — «купите это сейчас». Часто начинают именно с визитки, а лендинги добавляют под отдельные услуги." },
          { heading: "Кому нужна визитка в первую очередь", body: "Мастера и специалисты (ремонт, фотограф, юрист, репетитор) — чтобы клиент увидел работы, цены и написал. Небольшие компании — чтобы выглядеть солиднее «странички в Инстаграме» и попадать в поиск Google. Кафе, салоны, автосервисы — контакты, часы работы, карта и кнопка «позвонить». Если у вас пока только Instagram — визитка даёт свой адрес в интернете и место в поиске." },
          { heading: "Что должно быть на хорошей визитке", body: "Понятный первый экран (кто вы + чем полезны + кнопка действия), блок услуг с ценами или «от», примеры работ или отзывы, контакты с кликабельным телефоном, картой и формой заявки в мессенджер. Обязательно — быстрая загрузка, удобство на телефоне и базовое SEO, чтобы сайт находился по названию и услуге в вашем городе." },
          { heading: "Сколько стоит и сроки", body: "Простая визитка на 1-3 страницы — от 150 $, срок 3-5 дней. Расширенная (услуги, галерея, отзывы, форма в Telegram) — от 250 $. В стоимость входят адаптив под телефон, подключение домена, форма заявок и базовая SEO-настройка. Домен — отдельно, недорого (около 10-15 $/год). Обсудить и запустить можно быстро — я работаю в ПМР." },
        ],
        outro:
          "Нужна аккуратная визитка, которая находится в Google и превращает посетителей в звонки? Напишите мне — за 15 минут разберём, что именно вам нужно, и предложу вариант под ваш бюджет.",
      },
      en: {
        title: "Order a business-card website in Tiraspol: why and what's inside",
        excerpt:
          "What a business-card website is, who needs it and how much it costs to order one in Tiraspol, Bender and across Transnistria. A simple 24/7 storefront.",
        readTime: "5 min",
        ctaLabel: "Order a website",
        intro:
          "A business-card website is a small 1–5 page site that clearly explains who you are: what you do, what it costs, how to reach you. It's the first thing a customer sees when they google your company or your name. In Transnistria, where many look for services through Google and messengers, a neat business card often decides whether they call you or a competitor.",
        sections: [
          { heading: "How it differs from a landing page", body: "A business card is a calm presentation of your business: home, services, about, contacts with a map and a lead form. A landing page is one long page focused on a single action. The business card answers 'who are you and can you be trusted', the landing page — 'buy this now'. Many start with a business card and add landing pages for specific services later." },
          { heading: "Who needs a business card first", body: "Independent pros (repair, photographer, lawyer, tutor) — so a client sees the work, prices and gets in touch. Small companies — to look more solid than 'an Instagram page' and appear in Google search. Cafes, salons, car services — contacts, hours, a map and a 'call' button. If you only have Instagram, a business card gives you your own address online and a place in search." },
          { heading: "What a good business card should have", body: "A clear first screen (who you are + how you help + a call-to-action), a services block with prices or 'from', work samples or reviews, contacts with a clickable phone number, a map and a lead form to a messenger. A must — fast loading, comfort on a phone and basic SEO so the site is found by your name and service in your city." },
          { heading: "Cost and timeline", body: "A simple 1–3 page business card — from $150, ready in 3–5 days. An extended one (services, gallery, reviews, a Telegram form) — from $250. The price includes mobile-responsive design, domain connection, a lead form and basic SEO. A domain is separate and cheap (about $10–15/year). We can discuss and launch quickly — I work in Transnistria." },
        ],
        outro:
          "Need a neat business card that shows up in Google and turns visitors into calls? Message me — in 15 minutes we'll figure out what you need and I'll suggest an option within your budget.",
      },
      ro: {
        title: "Comandă un site de vizită în Tiraspol: de ce și ce conține",
        excerpt:
          "Ce este un site de vizită, cui îi trebuie și cât costă în Tiraspol, Bender și în toată Transnistria. Un site simplu care lucrează ca vitrina ta 24/7.",
        readTime: "5 min",
        ctaLabel: "Comandă un site",
        intro:
          "Un site de vizită este un site mic, de 1–5 pagini, care spune clar cine ești: ce faci, cât costă, cum te contactează. Este primul lucru pe care îl vede clientul când îți caută compania sau numele pe Google. În Transnistria, unde mulți caută servicii prin Google și mesagerie, un site de vizită îngrijit decide adesea dacă te sună pe tine sau pe concurent.",
        sections: [
          { heading: "Cum diferă de un landing", body: "Site-ul de vizită este o prezentare calmă a afacerii: acasă, servicii, despre, contacte cu hartă și formular. Un landing este o singură pagină lungă, axată pe o acțiune. Vizita răspunde la «cine ești și ai încredere», landing-ul — «cumpără acum». Mulți încep cu site-ul de vizită și adaugă landing-uri pentru servicii aparte mai târziu." },
          { heading: "Cui îi trebuie în primul rând", body: "Specialiști independenți (meșter, fotograf, avocat, meditator) — ca clientul să vadă lucrările, prețurile și să scrie. Companii mici — ca să arate mai serios decât «o pagină de Instagram» și să apară în Google. Cafenele, saloane, service auto — contacte, program, hartă și buton «sună». Dacă ai doar Instagram, un site de vizită îți dă propria adresă online și un loc în căutare." },
          { heading: "Ce trebuie să aibă un site de vizită bun", body: "Un prim ecran clar (cine ești + cu ce ajuți + buton de acțiune), un bloc de servicii cu prețuri sau «de la», exemple de lucrări sau recenzii, contacte cu telefon apelabil, hartă și formular către un messenger. Obligatoriu — încărcare rapidă, confort pe telefon și SEO de bază, ca site-ul să fie găsit după nume și serviciu în orașul tău." },
          { heading: "Cât costă și în cât timp", body: "Un site de vizită simplu de 1–3 pagini — de la 150 $, gata în 3–5 zile. Unul extins (servicii, galerie, recenzii, formular Telegram) — de la 250 $. Prețul include design adaptat pentru telefon, conectarea domeniului, formular și SEO de bază. Domeniul e separat și ieftin (circa 10–15 $/an). Putem discuta și lansa rapid — lucrez în Transnistria." },
        ],
        outro:
          "Ai nevoie de un site de vizită îngrijit care apare în Google și transformă vizitatorii în apeluri? Scrie-mi — în 15 minute vedem ce îți trebuie și îți propun o variantă în bugetul tău.",
      },
    },
  },
  {
    slug: "neyroseti-dlya-biznesa",
    emoji: "🧠",
    date: "2026-07-02",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Нейросети для бизнеса: как ИИ экономит время и деньги",
        excerpt:
          "Простыми словами о том, как нейросети помогают малому бизнесу в ПМР и Молдове: ответы клиентам, тексты, обработка заявок, аналитика. Примеры и цены на внедрение.",
        readTime: "6 мин",
        ctaLabel: "Внедрить ИИ",
        intro:
          "Нейросети (искусственный интеллект) — это уже не фантастика, а рабочий инструмент, который экономит бизнесу часы рутины. Не обязательно быть большой компанией: небольшой бизнес в Тирасполе или Кишинёве может подключить ИИ к переписке с клиентами, генерации текстов и обработке заявок — и разгрузить себя уже на этой неделе.",
        sections: [
          { heading: "Что нейросети реально умеют для бизнеса", body: "Отвечать клиентам в чате на типовые вопросы (цена, наличие, доставка) человеческим языком и в любое время. Писать тексты — описания товаров, посты, ответы на отзывы. Разбирать входящие заявки и сортировать по важности. Расшифровывать звонки и голосовые в текст. Подсказывать по данным: что продаётся, какие вопросы задают чаще. Всё это — без найма отдельного человека." },
          { heading: "Где это даёт деньги, а не просто «модно»", body: "Меньше потерянных заявок — ИИ-бот отвечает мгновенно, пока менеджер занят или спит. Экономия времени — рутинные ответы и тексты уходят на ИИ. Больше повторных продаж — ИИ вовремя напоминает клиентам и подсказывает допродажи. Быстрее реакция на отзывы — важно для репутации в Google. Для малого бизнеса это часто эквивалент 1 сотрудника, но в разы дешевле." },
          { heading: "Примеры внедрения в ПМР и Молдове", body: "Магазин — ИИ-консультант в Telegram отвечает на вопросы о товарах и помогает выбрать. Услуги — бот принимает заявку, уточняет детали и заносит в таблицу/CRM. Кафе/доставка — ИИ обрабатывает заказы и отвечает на «а что у вас есть». Любой бизнес с перепиской — ИИ пишет черновики ответов, а человек только проверяет. Начать можно с одной задачи, которая отнимает больше всего времени." },
          { heading: "Сколько стоит внедрить ИИ", body: "Подключить ИИ-ответы к вашему чату или боту — от 300 $. ИИ-ассистент, обученный на вашей базе (прайс, услуги, частые вопросы) — от 600 $. Автоматизация под конкретный процесс — по задаче. В стоимость входят настройка, подключение и обучение вас пользоваться. Обычно окупается за 1-2 месяца сэкономленного времени." },
        ],
        outro:
          "Хотите понять, где именно ИИ сэкономит время в вашем деле — а не внедрять «нейросети ради нейросетей»? Напишите мне, разберём ваш процесс и найдём 1-2 задачи, которые ИИ заберёт на себя уже сейчас.",
      },
      en: {
        title: "Neural networks for business: how AI saves time and money",
        excerpt:
          "In plain words, how AI helps small business in Transnistria and Moldova: customer replies, texts, lead handling, analytics. Examples and prices for implementation.",
        readTime: "6 min",
        ctaLabel: "Add AI",
        intro:
          "Neural networks (artificial intelligence) are no longer science fiction but a working tool that saves businesses hours of routine. You don't have to be a big company: a small business in Tiraspol or Chișinău can connect AI to customer chats, text generation and lead handling — and offload itself this very week.",
        sections: [
          { heading: "What neural networks can actually do", body: "Answer customers in chat to common questions (price, availability, delivery) in natural language, any time. Write texts — product descriptions, posts, replies to reviews. Sort incoming leads by importance. Transcribe calls and voice messages into text. Give hints from your data: what sells, what questions come up most. All of this — without hiring a separate person." },
          { heading: "Where it makes money, not just 'looks trendy'", body: "Fewer lost leads — an AI bot replies instantly while the manager is busy or asleep. Time savings — routine replies and texts go to AI. More repeat sales — AI reminds customers on time and suggests upsells. Faster reaction to reviews — important for your Google reputation. For a small business this is often the equivalent of one employee, but many times cheaper." },
          { heading: "Examples in Transnistria and Moldova", body: "A shop — an AI consultant in Telegram answers product questions and helps choose. Services — a bot takes a request, clarifies details and adds it to a spreadsheet/CRM. Cafe/delivery — AI handles orders and answers 'what do you have'. Any business with messaging — AI drafts replies and a person just checks them. Start with the single task that eats the most time." },
          { heading: "How much AI implementation costs", body: "Connecting AI replies to your chat or bot — from $300. An AI assistant trained on your data (prices, services, common questions) — from $600. Automation for a specific process — depends on the task. The price includes setup, connection and teaching you to use it. It usually pays off in 1–2 months of saved time." },
        ],
        outro:
          "Want to see where exactly AI will save time in your business — instead of adding 'neural networks for the sake of it'? Message me, we'll look at your process and find 1–2 tasks AI can take over right now.",
      },
      ro: {
        title: "Rețele neuronale pentru afaceri: cum AI economisește timp și bani",
        excerpt:
          "Pe înțelesul tuturor, cum AI ajută afacerile mici din Transnistria și Moldova: răspunsuri clienților, texte, procesarea cererilor, analiză. Exemple și prețuri.",
        readTime: "6 min",
        ctaLabel: "Adaugă AI",
        intro:
          "Rețelele neuronale (inteligența artificială) nu mai sunt science fiction, ci un instrument de lucru care economisește ore de rutină. Nu trebuie să fii o companie mare: o afacere mică din Tiraspol sau Chișinău poate conecta AI la conversațiile cu clienții, la generarea de texte și la procesarea cererilor — și se poate descărca chiar săptămâna asta.",
        sections: [
          { heading: "Ce pot face cu adevărat rețelele neuronale", body: "Să răspundă clienților în chat la întrebări uzuale (preț, stoc, livrare) natural, oricând. Să scrie texte — descrieri de produse, postări, răspunsuri la recenzii. Să sorteze cererile după importanță. Să transcrie apeluri și mesaje vocale. Să ofere sugestii din datele tale: ce se vinde, ce întrebări apar cel mai des. Totul — fără a angaja o persoană separată." },
          { heading: "Unde aduce bani, nu doar «e la modă»", body: "Mai puține cereri pierdute — un bot AI răspunde instant cât managerul e ocupat sau doarme. Economie de timp — răspunsurile și textele de rutină merg la AI. Mai multe vânzări repetate — AI reamintește clienților la timp. Reacție mai rapidă la recenzii — important pentru reputația în Google. Pentru o afacere mică e adesea echivalentul unui angajat, dar de câteva ori mai ieftin." },
          { heading: "Exemple în Transnistria și Moldova", body: "Un magazin — un consultant AI în Telegram răspunde la întrebări despre produse. Servicii — un bot preia cererea, clarifică detaliile și o adaugă într-un tabel/CRM. Cafenea/livrare — AI procesează comenzile și răspunde la «ce aveți». Orice afacere cu mesagerie — AI scrie ciorne de răspunsuri, iar omul doar verifică. Începe cu o singură sarcină care îți ia cel mai mult timp." },
          { heading: "Cât costă implementarea AI", body: "Conectarea răspunsurilor AI la chatul sau botul tău — de la 300 $. Un asistent AI antrenat pe datele tale (prețuri, servicii, întrebări frecvente) — de la 600 $. Automatizarea pentru un proces anume — în funcție de sarcină. Prețul include configurarea, conectarea și instruirea ta. De obicei se amortizează în 1–2 luni de timp economisit." },
        ],
        outro:
          "Vrei să vezi unde exact îți economisește AI timp în afacere — nu «rețele neuronale de dragul lor»? Scrie-mi, ne uităm la procesul tău și găsim 1–2 sarcini pe care AI le poate prelua acum.",
      },
    },
  },
  {
    slug: "chat-bot-dlya-priyoma-zakazov",
    emoji: "🛒",
    date: "2026-07-02",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Чат-бот для приёма заказов: как перестать терять клиентов",
        excerpt:
          "Как чат-бот принимает заказы за вас в Telegram и на сайте: каталог, корзина, оформление и уведомления. Для магазинов, доставки и услуг в ПМР и Молдове.",
        readTime: "5 мин",
        ctaLabel: "Заказать бота",
        intro:
          "Когда заказы принимают вручную, часть их теряется: клиент написал ночью, менеджер не увидел; переспросили цену — человек передумал; заявка утонула в переписке. Чат-бот берёт приём заказов на себя: он работает круглосуточно, ведёт клиента по шагам и отдаёт вам готовый заказ. Ничего не теряется.",
        sections: [
          { heading: "Как бот принимает заказ по шагам", body: "Клиент открывает бота, видит каталог с фото и ценами, добавляет товары в корзину. Бот сам считает сумму и доставку, спрашивает адрес и телефон, предлагает способ оплаты. Готовый заказ мгновенно падает вам — в Telegram, таблицу или CRM — со всеми деталями. Клиент получает подтверждение и номер заказа. Всё это без единого сообщения вручную с вашей стороны." },
          { heading: "Почему это лучше приёма «руками» и в директе", body: "Бот не спит и не уходит на обед — заказы принимаются 24/7. Нет ошибок в сумме — считает автоматически. Клиенту быстрее, чем описывать заказ словами в переписке. Вы видите все заказы в одном месте, а не ищете их по чатам. И главное — ни одна заявка не теряется, потому что бот отвечает сразу." },
          { heading: "Для какого бизнеса подходит", body: "Доставка еды и продуктов — корзина и оформление прямо в чате. Магазины — каталог с наличием и заказ без звонка. Услуги — заявка с выбором услуги, даты и деталей. Аптеки, цветы, вода — быстрый повторный заказ в пару кликов. Если сейчас вы принимаете заказы через «напишите в Директ» — бот заменит это и заберёт рутину." },
          { heading: "Сколько стоит и что входит", body: "Бот с приёмом заявок и уведомлениями — от 200 $. Бот с каталогом, корзиной и оформлением заказа — от 400 $, срок 1-2 недели. Оплата картой, связь с таблицей/CRM и админ-панель — по задаче. В стоимость входят разработка, размещение и первый месяц поддержки. Настрою так, чтобы вам приходили готовые заказы туда, где удобно." },
        ],
        outro:
          "Устали, что заявки теряются в переписке и приходят не вовремя? Чат-бот примет заказ за вас — быстро, круглосуточно и без ошибок. Напишите мне, покажу, как это будет работать в вашем случае.",
      },
      en: {
        title: "Order-taking chatbot: stop losing customers in chat threads",
        excerpt:
          "How a chatbot takes orders for you in Telegram and on your site: catalogue, cart, checkout and notifications. For shops, delivery and services in Transnistria and Moldova.",
        readTime: "5 min",
        ctaLabel: "Order a bot",
        intro:
          "When orders are taken manually, some get lost: a customer wrote at night and the manager missed it; you asked about the price and the person changed their mind; the request drowned in a chat thread. A chatbot takes order-taking off your hands: it works around the clock, guides the customer step by step and hands you a finished order. Nothing gets lost.",
        sections: [
          { heading: "How the bot takes an order step by step", body: "The customer opens the bot, sees a catalogue with photos and prices, adds items to the cart. The bot calculates the total and delivery, asks for address and phone, offers a payment method. The finished order instantly lands with you — in Telegram, a spreadsheet or CRM — with all the details. The customer gets a confirmation and an order number. All without a single manual message on your side." },
          { heading: "Why it beats taking orders 'by hand' and in DMs", body: "The bot doesn't sleep or take lunch — orders come in 24/7. No errors in the total — it's calculated automatically. It's faster for the customer than describing an order in words. You see all orders in one place instead of hunting through chats. And most importantly — no request is lost, because the bot replies instantly." },
          { heading: "Which businesses it fits", body: "Food and grocery delivery — cart and checkout right in the chat. Shops — catalogue with stock and ordering without a call. Services — a request with a choice of service, date and details. Pharmacies, flowers, water — a quick repeat order in a couple of clicks. If you currently take orders via 'DM us' — a bot replaces that and takes over the routine." },
          { heading: "Cost and what's included", body: "A bot with lead capture and notifications — from $200. A bot with catalogue, cart and checkout — from $400, 1–2 weeks. Card payments, spreadsheet/CRM integration and an admin panel — depending on the task. The price includes development, hosting and the first month of support. I'll set it up so finished orders reach you wherever is convenient." },
        ],
        outro:
          "Tired of leads getting lost in chat threads and arriving too late? A chatbot will take the order for you — fast, around the clock and without errors. Message me and I'll show how it would work in your case.",
      },
      ro: {
        title: "Chatbot pentru preluarea comenzilor: nu mai pierde clienți",
        excerpt:
          "Cum un chatbot preia comenzile pentru tine în Telegram și pe site: catalog, coș, finalizare și notificări. Pentru magazine, livrare și servicii în Transnistria și Moldova.",
        readTime: "5 min",
        ctaLabel: "Comandă un bot",
        intro:
          "Când comenzile sunt preluate manual, o parte se pierd: clientul a scris noaptea și managerul nu a văzut; ai întrebat prețul și omul s-a răzgândit; cererea s-a pierdut în conversație. Un chatbot preia comenzile în locul tău: lucrează non-stop, ghidează clientul pas cu pas și îți predă o comandă gata. Nimic nu se pierde.",
        sections: [
          { heading: "Cum preia botul o comandă, pas cu pas", body: "Clientul deschide botul, vede catalogul cu poze și prețuri, adaugă produse în coș. Botul calculează suma și livrarea, cere adresa și telefonul, propune metoda de plată. Comanda gata ajunge instant la tine — în Telegram, un tabel sau CRM — cu toate detaliile. Clientul primește confirmarea și numărul comenzii. Totul fără niciun mesaj manual din partea ta." },
          { heading: "De ce e mai bine decât preluarea «manuală» și în privat", body: "Botul nu doarme și nu iese în pauză — comenzile intră non-stop. Fără greșeli la sumă — se calculează automat. E mai rapid pentru client decât să descrie comanda în cuvinte. Vezi toate comenzile într-un singur loc, nu le cauți prin conversații. Și cel mai important — nicio cerere nu se pierde, pentru că botul răspunde imediat." },
          { heading: "Pentru ce afaceri se potrivește", body: "Livrare de mâncare și alimente — coș și finalizare direct în chat. Magazine — catalog cu stoc și comandă fără apel. Servicii — cerere cu alegerea serviciului, datei și detaliilor. Farmacii, flori, apă — o comandă repetată rapid. Dacă acum preiei comenzi prin «scrieți-ne în privat» — un bot înlocuiește asta și preia rutina." },
          { heading: "Cât costă și ce include", body: "Un bot cu preluare de cereri și notificări — de la 200 $. Un bot cu catalog, coș și finalizare — de la 400 $, 1–2 săptămâni. Plată cu cardul, integrare cu tabel/CRM și panou de administrare — în funcție de sarcină. Prețul include dezvoltarea, hostingul și prima lună de suport. Îl configurez ca să primești comenzile gata acolo unde îți convine." },
        ],
        outro:
          "Te-ai săturat ca cererile să se piardă în conversații și să vină prea târziu? Un chatbot preia comanda în locul tău — rapid, non-stop și fără greșeli. Scrie-mi și îți arăt cum ar funcționa în cazul tău.",
      },
    },
  },
  {
    slug: "skolko-delaetsya-sayt-etapy",
    emoji: "⏱️",
    date: "2026-07-02",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Сколько времени делается сайт и как проходит работа",
        excerpt:
          "Реальные сроки разработки сайта, лендинга и интернет-магазина, из каких этапов состоит работа и что нужно от вас. Прозрачно, на примере проектов в ПМР и Молдове.",
        readTime: "5 мин",
        ctaLabel: "Обсудить проект",
        intro:
          "«Сколько будет делаться сайт?» — первый вопрос почти каждого клиента. Честный ответ зависит от типа сайта, но сроки предсказуемы, если работать по этапам. Ниже — как проходит работа от заявки до запуска, реальные сроки и что понадобится от вас, чтобы не затягивать.",
        sections: [
          { heading: "Реальные сроки по типам", body: "Сайт-визитка (1-5 страниц) — 3-7 дней. Лендинг под одну услугу — 3-5 дней. Корпоративный сайт с каталогом — 1-2 недели. Интернет-магазин с корзиной и оплатой — 2-4 недели. Telegram-бот — от 3 дней до 2 недель по сложности. Сроки сдвигаются в основном из-за того, что ждём тексты, фото и правки от клиента — а не из-за самой разработки." },
          { heading: "Из каких этапов состоит работа", body: "1) Бриф — 15-30 минут разбираем задачу, кто клиент, что должен делать сайт. 2) Структура и дизайн — согласуем, как всё будет выглядеть. 3) Разработка — собираю сайт, подключаю форму заявок, адаптирую под телефон. 4) Наполнение — тексты, фото, услуги, цены. 5) Тесты и запуск — проверяем на устройствах, подключаем домен. 6) SEO и поддержка — настраиваю поиск и остаюсь на связи для правок." },
          { heading: "Что нужно от вас, чтобы не затягивать", body: "Коротко — что за бизнес и что должен делать сайт. Логотип (если есть) и пару фото работ/товаров. Тексты или хотя бы буллеты — я помогу оформить. Контакты, адрес, часы работы. Куда присылать заявки (Telegram/почта). Чем быстрее приходят материалы, тем быстрее запуск — обычно это и есть главный «тормоз», а не код." },
          { heading: "Как я работаю и почему это удобно", body: "Держу вас в курсе на каждом этапе, показываю промежуточный результат — никаких «пропал на месяц». Правки в разумных пределах входят в работу. После запуска сайт не бросаю: домен, хостинг, безопасность и мелкие правки — на поддержке. Я в ПМР, на связи в Telegram, поэтому обсудить и подкрутить что-то можно быстро." },
        ],
        outro:
          "Хотите понять сроки и цену под ваш проект? Напишите мне пару слов о бизнесе — за 15 минут скажу реальные сроки, этапы и стоимость, без сюрпризов.",
      },
      en: {
        title: "How long a website takes and how the work goes",
        excerpt:
          "Realistic timelines for a website, landing page and online store, what stages the work includes and what's needed from you. Transparent, based on projects in Transnistria and Moldova.",
        readTime: "5 min",
        ctaLabel: "Discuss a project",
        intro:
          "'How long will the website take?' is the first question almost every client asks. The honest answer depends on the type of site, but timelines are predictable when you work in stages. Below — how the work goes from request to launch, real timelines and what you'll need to provide so things don't drag.",
        sections: [
          { heading: "Real timelines by type", body: "A business-card site (1–5 pages) — 3–7 days. A landing page for one service — 3–5 days. A corporate site with a catalogue — 1–2 weeks. An online store with cart and payments — 2–4 weeks. A Telegram bot — from 3 days to 2 weeks depending on complexity. Timelines mostly shift because we're waiting on texts, photos and feedback — not because of the development itself." },
          { heading: "What stages the work consists of", body: "1) Brief — 15–30 minutes to understand the task, who the customer is, what the site should do. 2) Structure and design — we agree on how it will look. 3) Development — I build the site, connect the lead form, make it mobile-responsive. 4) Content — texts, photos, services, prices. 5) Testing and launch — we check on devices, connect the domain. 6) SEO and support — I set up search and stay in touch for edits." },
          { heading: "What's needed from you so it doesn't drag", body: "Briefly — what the business is and what the site should do. A logo (if you have one) and a few photos of work/products. Texts or at least bullet points — I'll help polish them. Contacts, address, hours. Where to send leads (Telegram/email). The faster the materials arrive, the faster the launch — that's usually the real bottleneck, not the code." },
          { heading: "How I work and why it's convenient", body: "I keep you in the loop at every stage and show interim results — no 'disappearing for a month'. Reasonable edits are included. After launch I don't abandon the site: domain, hosting, security and small edits are on support. I'm in Transnistria, reachable on Telegram, so we can discuss and tweak things quickly." },
        ],
        outro:
          "Want to understand the timeline and price for your project? Send me a few words about your business — in 15 minutes I'll give you real timelines, stages and cost, with no surprises.",
      },
      ro: {
        title: "Cât durează un site și cum decurge lucrul",
        excerpt:
          "Termene realiste pentru un site, landing și magazin online, din ce etape constă lucrul și ce e nevoie de la tine. Transparent, pe exemplul proiectelor din Transnistria și Moldova.",
        readTime: "5 min",
        ctaLabel: "Discută un proiect",
        intro:
          "«Cât durează site-ul?» este prima întrebare a aproape fiecărui client. Răspunsul sincer depinde de tipul site-ului, dar termenele sunt previzibile dacă lucrezi pe etape. Mai jos — cum decurge lucrul de la cerere la lansare, termene reale și ce vei avea nevoie să oferi ca să nu se tergiverseze.",
        sections: [
          { heading: "Termene reale pe tipuri", body: "Un site de vizită (1–5 pagini) — 3–7 zile. Un landing pentru un serviciu — 3–5 zile. Un site corporativ cu catalog — 1–2 săptămâni. Un magazin online cu coș și plăți — 2–4 săptămâni. Un bot Telegram — de la 3 zile la 2 săptămâni, în funcție de complexitate. Termenele se mută mai ales pentru că așteptăm texte, poze și feedback — nu din cauza dezvoltării." },
          { heading: "Din ce etape constă lucrul", body: "1) Brief — 15–30 minute pentru a înțelege sarcina, cine e clientul, ce trebuie să facă site-ul. 2) Structură și design — stabilim cum va arăta. 3) Dezvoltare — construiesc site-ul, conectez formularul, îl adaptez la telefon. 4) Conținut — texte, poze, servicii, prețuri. 5) Testare și lansare — verificăm pe dispozitive, conectăm domeniul. 6) SEO și suport — configurez căutarea și rămân în legătură pentru modificări." },
          { heading: "Ce e nevoie de la tine ca să nu se tergiverseze", body: "Pe scurt — ce afacere e și ce trebuie să facă site-ul. Un logo (dacă ai) și câteva poze cu lucrări/produse. Texte sau măcar idei pe puncte — te ajut să le finisez. Contacte, adresă, program. Unde să trimit cererile (Telegram/email). Cu cât vin mai repede materialele, cu atât mai rapidă lansarea — de obicei acolo e frâna, nu la cod." },
          { heading: "Cum lucrez și de ce e convenabil", body: "Te țin la curent la fiecare etapă și îți arăt rezultate intermediare — fără «dispărut o lună». Modificările rezonabile sunt incluse. După lansare nu abandonez site-ul: domeniu, hosting, securitate și modificări mici — pe suport. Sunt în Transnistria, disponibil pe Telegram, așa că putem discuta și ajusta rapid." },
        ],
        outro:
          "Vrei să afli termenul și prețul pentru proiectul tău? Trimite-mi câteva cuvinte despre afacere — în 15 minute îți dau termene reale, etape și cost, fără surprize.",
      },
    },
  },
  {
    slug: "telegram-bot-pmr-tiraspol",
    emoji: "🤖",
    date: "2026-07-02",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Telegram-бот для бизнеса в ПМР: Тирасполь, Бендеры, Рыбница",
        excerpt:
          "Зачем бизнесу в Приднестровье Telegram-бот, что он умеет и сколько стоит заказать бота в Тирасполе и Бендерах. Приём заказов, каталог, оплата и запись — прямо в чате.",
        readTime: "6 мин",
        ctaLabel: "Заказать бота",
        intro:
          "В ПМР Telegram — мессенджер номер один: в нём сидят клиенты в Тирасполе, Бендерах, Рыбнице и Дубоссарах. Большинство местного бизнеса принимает заказы вручную — «пишите в Директ» или «звоните на Viber», — и часть заявок теряется, особенно вечером и в выходные. Telegram-бот превращает этот канал в круглосуточного продавца, который отвечает мгновенно и не теряет ни одного клиента.",
        sections: [
          {
            heading: "Почему в Приднестровье бот работает лучше «пишите в Директ»",
            body: "Когда заказы принимаются вручную, клиент ждёт ответа, менеджер переспрашивает наличие и цену, считает сумму — и на каждом шаге часть людей отваливается. Ночью и в выходные не отвечает никто. Бот убирает эти «ступеньки»: клиент сам открывает каталог, выбирает товар, оставляет заказ и получает подтверждение — за минуту и в любое время. Для приднестровского бизнеса, где многие покупки идут именно через мессенджеры, это прямой рост заявок.",
          },
          {
            heading: "Что умеет Telegram-бот для местного бизнеса",
            body: "Бот показывает каталог с фото и ценами, принимает заказы и заявки, считает сумму и доставку, ведёт запись на услугу, отправляет напоминания и уведомления («заказ принят», «курьер выехал»), собирает отзывы и передаёт сложные вопросы живому менеджеру. Всё это — внутри Telegram, клиенту не нужно ставить приложения или заходить на сайт. Бот можно связать с сайтом, таблицей или CRM, чтобы заказы падали туда, где вам удобно.",
          },
          {
            heading: "Кому в ПМР это особенно нужно",
            body: "Доставка продуктов и еды — приём заказа и корзина прямо в чате вместо долгой переписки. Магазины и шоурумы — каталог с наличием и ценами 24/7. Салоны красоты и мастера — онлайн-запись и напоминание за час, меньше «неявок». Услуги (ремонт, автосервис, доставка воды) — заявка в два клика и уведомления о статусе. Даже небольшой бизнес на 1-2 человека бот разгружает, забирая рутину приёма заказов на себя.",
          },
          {
            heading: "Сколько стоит и как заказать в Тирасполе",
            body: "Простой бот с приёмом заявок и автоответами — от 200 $, готов за 3-5 дней. Бот с каталогом, корзиной и оформлением заказа — от 400 $, 1-2 недели. AI-бот на базе GPT, который отвечает на вопросы клиентов по вашей базе — от 600 $. В цену входят разработка, размещение на сервере и первый месяц поддержки. Я живу и работаю в ПМР, поэтому обсудить задачу и запустить бота можно быстро и на связи.",
          },
        ],
        outro:
          "Если вы ведёте бизнес в Тирасполе, Бендерах или где-то ещё в Приднестровье и устали терять заявки в переписке — Telegram-бот решит это за вас. Напишите мне, и за 15 минут разберём, какой бот подойдёт именно вашему делу.",
      },
      en: {
        title: "Telegram bot for business in Transnistria: Tiraspol, Bender, Rîbnița",
        excerpt:
          "Why a business in Transnistria needs a Telegram bot, what it can do and how much it costs to order one in Tiraspol and Bender. Orders, catalogue, payments and booking — right in the chat.",
        readTime: "6 min",
        ctaLabel: "Order a bot",
        intro:
          "In Transnistria, Telegram is the number one messenger — customers in Tiraspol, Bender, Rîbnița and Dubăsari all use it. Most local businesses take orders manually — 'DM us' or 'call our Viber' — and part of the leads get lost, especially in the evening and on weekends. A Telegram bot turns this channel into a 24/7 salesperson that replies instantly and never loses a customer.",
        sections: [
          {
            heading: "Why a bot beats 'send us a DM' in Transnistria",
            body: "When orders are handled manually, the customer waits for a reply, the manager re-checks stock and price, adds it up — and at every step some people drop off. At night and on weekends nobody answers. A bot removes these steps: the customer opens the catalogue, picks a product, places an order and gets a confirmation — in a minute, any time. For Transnistrian businesses, where many purchases go through messengers, this is a direct increase in leads.",
          },
          {
            heading: "What a Telegram bot can do for a local business",
            body: "The bot shows a catalogue with photos and prices, takes orders and requests, calculates totals and delivery, handles appointment booking, sends reminders and notifications ('order accepted', 'courier is on the way'), collects reviews and hands complex questions to a live manager. All inside Telegram — no apps to install, no website to visit. The bot can connect to your website, spreadsheet or CRM so orders land wherever is convenient for you.",
          },
          {
            heading: "Who in Transnistria needs it most",
            body: "Grocery and food delivery — order intake and cart right in the chat instead of back-and-forth messages. Shops and showrooms — catalogue with stock and prices 24/7. Beauty salons and independent pros — online booking and an hour-ahead reminder, fewer no-shows. Services (repairs, car service, water delivery) — a two-click request and status notifications. Even a small one or two person business gets relief as the bot takes over the routine of order taking.",
          },
          {
            heading: "How much it costs and how to order in Tiraspol",
            body: "A simple bot with lead capture and auto-replies — from $200, ready in 3-5 days. A bot with catalogue, cart and checkout — from $400, 1-2 weeks. A GPT-based AI bot that answers customer questions from your knowledge base — from $600. The price includes development, hosting and the first month of support. I live and work in Transnistria, so we can discuss the task and launch the bot quickly and stay in touch.",
          },
        ],
        outro:
          "If you run a business in Tiraspol, Bender or anywhere in Transnistria and you're tired of losing leads in chat threads — a Telegram bot will fix that for you. Message me and in 15 minutes we'll figure out which bot fits your case.",
      },
      ro: {
        title: "Bot Telegram pentru afaceri în Transnistria: Tiraspol, Bender, Rîbnița",
        excerpt:
          "De ce o afacere din Transnistria are nevoie de un bot Telegram, ce poate face și cât costă să comanzi unul în Tiraspol și Bender. Comenzi, catalog, plăți și programări — direct în chat.",
        readTime: "6 min",
        ctaLabel: "Comandă un bot",
        intro:
          "În Transnistria, Telegram este mesagerul numărul unu — îl folosesc clienții din Tiraspol, Bender, Rîbnița și Dubăsari. Majoritatea afacerilor locale preiau comenzile manual — «scrieți-ne în privat» sau «sunați pe Viber» — și o parte din cereri se pierd, mai ales seara și în weekend. Un bot Telegram transformă acest canal într-un vânzător 24/7 care răspunde instant și nu pierde niciun client.",
        sections: [
          {
            heading: "De ce un bot funcționează mai bine decât «scrieți-ne în privat»",
            body: "Când comenzile sunt preluate manual, clientul așteaptă răspunsul, managerul verifică din nou stocul și prețul, calculează suma — și la fiecare pas o parte din oameni renunță. Noaptea și în weekend nu răspunde nimeni. Botul elimină acești pași: clientul deschide catalogul, alege produsul, lasă comanda și primește confirmarea — într-un minut, oricând. Pentru afacerile din Transnistria, unde multe achiziții trec prin mesagerie, aceasta înseamnă mai multe cereri.",
          },
          {
            heading: "Ce poate face un bot Telegram pentru o afacere locală",
            body: "Botul afișează catalogul cu poze și prețuri, preia comenzi și cereri, calculează totalul și livrarea, gestionează programările, trimite remindere și notificări («comandă acceptată», «curierul a plecat»), colectează recenzii și transferă întrebările complexe către un manager real. Totul în Telegram — fără aplicații de instalat, fără site de vizitat. Botul se poate conecta la site, la un tabel sau la CRM, ca să primești comenzile unde îți convine.",
          },
          {
            heading: "Cine din Transnistria are cea mai mare nevoie",
            body: "Livrare de alimente și mâncare — preluarea comenzii și coșul direct în chat, în loc de mesaje înainte și înapoi. Magazine și showroom-uri — catalog cu stoc și prețuri 24/7. Saloane și specialiști independenți — programări online și reminder cu o oră înainte, mai puține neprezentări. Servicii (reparații, service auto, livrare apă) — cerere din două clickuri și notificări de status. Chiar și o afacere mică, de una-două persoane, este ușurată, botul preluând rutina comenzilor.",
          },
          {
            heading: "Cât costă și cum comanzi în Tiraspol",
            body: "Un bot simplu cu preluare de cereri și răspunsuri automate — de la 200 $, gata în 3-5 zile. Un bot cu catalog, coș și finalizarea comenzii — de la 400 $, 1-2 săptămâni. Un bot AI pe bază de GPT care răspunde la întrebările clienților din baza ta de cunoștințe — de la 600 $. Prețul include dezvoltarea, hostingul și prima lună de suport. Locuiesc și lucrez în Transnistria, așa că putem discuta rapid și lansa botul, rămânând în legătură.",
          },
        ],
        outro:
          "Dacă ai o afacere în Tiraspol, Bender sau oriunde în Transnistria și te-ai săturat să pierzi cereri în conversații — un bot Telegram rezolvă asta. Scrie-mi și în 15 minute vedem ce bot ți se potrivește.",
      },
    },
  },
  {
    slug: "telegram-bot-dlya-biznesa-moldova",
    emoji: "🤖",
    date: "2026-05-10",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Зачем Telegram-бот для вашего бизнеса в Молдове",
        excerpt:
          "Как Telegram-бот автоматизирует продажи и поддержку для бизнеса в Кишинёве, Тирасполе и по всей Молдове и ПМР.",
        readTime: "6 мин",
        ctaLabel: "Заказать бота",
        intro:
          "Telegram давно стал главным мессенджером в Молдове и ПМР — им пользуются клиенты в Кишинёве, Тирасполе, Бендерах и небольших городах. Бот превращает этот канал в круглосуточного продавца и оператора поддержки, который не уходит на обед и не теряет заявки.",
        sections: [
          {
            heading: "Что такое Telegram-бот и как он работает",
            body: "Telegram-бот — это программа внутри мессенджера, с которой клиент общается так же, как с обычным человеком: пишет сообщение, нажимает кнопки, получает ответы. Под капотом бот связан с вашей базой данных, CRM, сайтом или платёжной системой. Он умеет показывать каталог, принимать заявки, выставлять счета, напоминать о записи и передавать сложные диалоги живому менеджеру. Для клиента это выглядит как обычный чат — никаких приложений ставить не надо.",
          },
          {
            heading: "5 причин, почему бизнесу в Молдове нужен бот",
            body: "1) Автоответы 24/7 — бот мгновенно отвечает на типовые вопросы о цене, адресе, доставке и часах работы, даже ночью. 2) Приём заявок прямо в чате — клиент из Кишинёва оставляет контакты в два клика, не уходя из Telegram. 3) Напоминания клиентам — бот сам пишет за час до записи или о брошенной корзине, и возвраты вырастают на 20–30%. 4) Экономия времени — менеджер перестаёт отвечать на одни и те же вопросы и занимается тёплыми заявками. 5) Дешевле колл-центра — один бот заменяет 1–2 операторов и работает без выходных и больничных.",
          },
          {
            heading: "Примеры: магазин, ресторан, салон красоты, доставка",
            body: "Магазин в Тирасполе — каталог с фото, корзина, оплата картой и трек-номер заказа прямо в чате. Ресторан в Кишинёве — меню, бронь стола, заказ доставки и отзыв после визита. Салон красоты — онлайн-запись к мастеру, напоминание за час и автоматический сбор отзывов. Служба доставки в Бендерах — приём заказа, расчёт цены по адресу и уведомление 'курьер выехал'. Один бот закрывает работу администратора, оператора и части маркетинга.",
          },
          {
            heading: "Сколько стоит разработка бота",
            body: "Простой бот с автоответами и приёмом заявок — от 200 €, срок 3–5 дней. Бот с каталогом, корзиной и оплатой — от 400 €, срок 1–2 недели. AI-бот на базе GPT с обучением по вашей базе знаний — от 600 €. В стоимость входят разработка, размещение на сервере и первый месяц поддержки. Для бизнеса в Молдове и ПМР бот окупается за 1–2 месяца за счёт сэкономленного времени и непотерянных заявок.",
          },
        ],
        outro:
          "Если вы ведёте бизнес в Молдове или ПМР и хотите перестать терять заявки в нерабочее время — Telegram-бот сделает это за вас. Напишите мне, и за 15 минут разберём, какой бот подойдёт именно вашему делу.",
      },
      en: {
        title: "Why your business in Moldova needs a Telegram bot",
        excerpt:
          "How a Telegram bot automates sales and support for businesses in Chișinău, Tiraspol and across Moldova and Transnistria.",
        readTime: "6 min",
        ctaLabel: "Order a bot",
        intro:
          "Telegram has long been the main messenger in Moldova and Transnistria — it's used by customers in Chișinău, Tiraspol, Bender and smaller towns. A bot turns this channel into a 24/7 salesperson and support agent that never takes a lunch break and never loses a lead.",
        sections: [
          {
            heading: "What a Telegram bot is and how it works",
            body: "A Telegram bot is a program inside the messenger that customers talk to the same way they would a human: they send a message, tap buttons, get answers. Under the hood the bot is connected to your database, CRM, website or payment system. It can show a catalogue, take orders, issue invoices, remind clients about appointments and hand complex conversations off to a live manager. For the customer it looks like a regular chat — no extra apps to install.",
          },
          {
            heading: "5 reasons a business in Moldova needs a bot",
            body: "1) 24/7 auto-replies — the bot instantly answers common questions about price, address, delivery and hours, even at night. 2) Orders right in the chat — a customer in Chișinău leaves their contacts in two clicks without leaving Telegram. 3) Customer reminders — the bot writes an hour before an appointment or about an abandoned cart, and recovered orders grow by 20–30%. 4) Time savings — your manager stops answering the same questions and focuses on warm leads. 5) Cheaper than a call center — one bot replaces 1–2 operators and works with no weekends or sick days.",
          },
          {
            heading: "Examples: shop, restaurant, beauty salon, delivery",
            body: "A shop in Tiraspol — catalogue with photos, cart, card payment and tracking number right in the chat. A restaurant in Chișinău — menu, table booking, delivery order and post-visit feedback. A beauty salon — online booking, reminders an hour ahead and automatic review collection. A delivery service in Bender — order intake, price calculation by address and a 'courier is on the way' notification. One bot covers the work of an admin, an operator and part of marketing.",
          },
          {
            heading: "How much a bot costs",
            body: "A simple bot with auto-replies and lead capture — from €200, ready in 3–5 days. A bot with catalogue, cart and payments — from €400, 1–2 weeks. A GPT-based AI bot trained on your knowledge base — from €600. The price includes development, hosting and the first month of support. For businesses in Moldova and Transnistria a bot pays for itself in 1–2 months thanks to saved time and recovered leads.",
          },
        ],
        outro:
          "If you run a business in Moldova or Transnistria and want to stop losing leads outside of business hours — a Telegram bot will do it for you. Drop me a message and in 15 minutes we'll figure out which bot fits your case.",
      },
      ro: {
        title: "De ce afacerea ta în Moldova are nevoie de un bot Telegram",
        excerpt:
          "Cum un bot Telegram automatizează vânzările și suportul pentru afaceri din Chișinău, Tiraspol și din toată Moldova și Transnistria.",
        readTime: "6 min",
        ctaLabel: "Comandă un bot",
        intro:
          "Telegram a devenit principalul messenger din Moldova și Transnistria — îl folosesc clienții din Chișinău, Tiraspol, Bender și orașele mai mici. Un bot transformă acest canal într-un vânzător și operator de suport 24/7, care nu iese în pauză și nu pierde cereri.",
        sections: [
          {
            heading: "Ce este un bot Telegram și cum funcționează",
            body: "Un bot Telegram este un program în messenger cu care clientul vorbește la fel ca cu un om: trimite mesaje, apasă butoane, primește răspunsuri. În spate, botul este conectat la baza ta de date, CRM, site sau sistemul de plăți. Poate afișa catalogul, prelua comenzi, emite facturi, trimite remindere și transfera dialogurile complexe către un manager real. Pentru client arată ca un chat obișnuit — fără aplicații suplimentare.",
          },
          {
            heading: "5 motive pentru care afacerile din Moldova au nevoie de bot",
            body: "1) Răspunsuri automate 24/7 — botul răspunde instant la întrebări despre preț, adresă, livrare și program, chiar și noaptea. 2) Cereri direct în chat — un client din Chișinău lasă contactele în două clickuri, fără să iasă din Telegram. 3) Remindere pentru clienți — botul scrie cu o oră înainte de programare sau despre coșul abandonat, iar revenirea crește cu 20–30%. 4) Economie de timp — managerul nu mai răspunde la aceleași întrebări și se ocupă de leadurile calde. 5) Mai ieftin decât un call center — un bot înlocuiește 1–2 operatori și lucrează fără weekenduri sau concedii medicale.",
          },
          {
            heading: "Exemple: magazin, restaurant, salon, livrare",
            body: "Magazin în Tiraspol — catalog cu poze, coș, plată cu cardul și număr de tracking direct în chat. Restaurant în Chișinău — meniu, rezervare de masă, comandă livrare și feedback după vizită. Salon de înfrumusețare — programări online, reminder cu o oră înainte și colectare automată a recenziilor. Serviciu de livrare în Bender — preluarea comenzii, calculul prețului după adresă și notificarea 'curierul a plecat'. Un singur bot acoperă munca unui administrator, operator și parte din marketing.",
          },
          {
            heading: "Cât costă un bot",
            body: "Un bot simplu cu răspunsuri automate și preluare de cereri — de la 200 €, gata în 3–5 zile. Un bot cu catalog, coș și plăți — de la 400 €, 1–2 săptămâni. Un bot AI pe bază de GPT antrenat pe baza ta de cunoștințe — de la 600 €. Prețul include dezvoltarea, hostingul și prima lună de suport. Pentru afacerile din Moldova și Transnistria, botul se amortizează în 1–2 luni datorită timpului economisit și leadurilor recuperate.",
          },
        ],
        outro:
          "Dacă ai o afacere în Moldova sau Transnistria și vrei să nu mai pierzi cereri în afara programului — un bot Telegram face asta pentru tine. Scrie-mi și în 15 minute vedem ce bot ți se potrivește.",
      },
    },
  },
  {
    slug: "kak-sayt-pomogaet-prodavat-bolshe",
    emoji: "🌐",
    date: "2026-05-12",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Как сайт помогает продавать больше",
        excerpt:
          "Почему современный сайт — это не визитка, а инструмент продаж для бизнеса в Молдове, Кишинёве и ПМР.",
        readTime: "5 мин",
        ctaLabel: "Заказать сайт",
        intro:
          "Многие предприниматели в Молдове считают, что 'сайт — это для крупных компаний'. На самом деле даже небольшой лендинг приносит заявки клиентам в Кишинёве, Тирасполе и Бендерах каждый день — нужно только правильно его построить.",
        sections: [
          {
            heading: "Сайт — это не визитка, а инструмент продаж",
            body: "Старое представление о сайте: 'красивая страница с телефоном'. Современный сайт — это машина продаж: он сам ведёт клиента от первого клика до заявки. Чёткое предложение на первом экране, понятные блоки 'что вы получите', отзывы реальных клиентов, кнопки заказа в нужных местах и форма, которая отправляет заявку прямо в Telegram или CRM. Каждый элемент работает на одну цель — превратить посетителя в клиента.",
          },
          {
            heading: "Клиенты в Молдове и ПМР ищут услуги в Google",
            body: "Когда человеку в Кишинёве нужен сантехник, фотограф или ремонт телефона — он первым делом открывает Google или Яндекс. Если вашего сайта там нет, клиент уходит к конкуренту. Правильно сделанный сайт ранжируется по запросам типа 'заказать сайт в Молдове', 'купить в Тирасполе', 'услуги в Бендерах' и приводит тёплых клиентов из поиска бесплатно — без бюджета на рекламу.",
          },
          {
            heading: "Доверие: бизнес с сайтом = серьёзная компания",
            body: "Аккуратный сайт с фото, ценами, отзывами и реквизитами сразу выделяет вас среди тех, у кого только страничка в Instagram или WhatsApp-каталог. Клиент в Молдове или ПМР, который видит профессиональный сайт, бессознательно считает компанию надёжной и готов платить больше. Это +30–50% к конверсии без вложений в рекламу — просто за счёт уровня подачи.",
          },
          {
            heading: "Сайт работает 24/7 без выходных",
            body: "В отличие от менеджера, сайт не уходит на обед, не болеет и не отвечает 'перезвоню завтра'. Клиент из Кишинёва изучает услуги в час ночи и оставляет заявку — утром вы получаете готового тёплого лида с историей просмотров. Один сайт = один сотрудник, который работает 720 часов в месяц и не просит зарплату.",
          },
        ],
        outro:
          "Сайт — это не разовая трата, а актив, который продаёт за вас 24/7 по всей Молдове и ПМР. Чем раньше вы его сделаете, тем раньше начнёт работать.",
      },
      en: {
        title: "How a website helps you sell more",
        excerpt:
          "Why a modern website is not a business card but a sales tool for businesses in Moldova, Chișinău and Transnistria.",
        readTime: "5 min",
        ctaLabel: "Order a website",
        intro:
          "Many entrepreneurs in Moldova think 'a website is for big companies'. In reality even a small landing page brings in leads for clients in Chișinău, Tiraspol and Bender every day — you just have to build it the right way.",
        sections: [
          {
            heading: "A website is not a business card — it's a sales tool",
            body: "The old view of a website: 'a pretty page with a phone number'. A modern website is a sales machine: it walks the customer from the first click to the lead. A clear offer on the first screen, easy-to-scan 'what you get' blocks, real client reviews, order buttons in the right places and a form that sends the lead straight to Telegram or your CRM. Every element works toward one goal — turning a visitor into a customer.",
          },
          {
            heading: "Customers in Moldova and Transnistria search on Google",
            body: "When someone in Chișinău needs a plumber, a photographer or phone repair — they open Google or Yandex first. If your site isn't there, the customer goes to a competitor. A properly built website ranks for queries like 'order a website in Moldova', 'buy in Tiraspol', 'services in Bender' and brings warm leads from search for free — with no ad budget.",
          },
          {
            heading: "Trust: a business with a website = a serious company",
            body: "A clean website with photos, prices, reviews and company details instantly sets you apart from those who only have an Instagram page or a WhatsApp catalogue. A customer in Moldova or Transnistria who sees a professional site subconsciously sees a reliable company and is ready to pay more. That's +30–50% to conversion with no ad spend — just because of how it's presented.",
          },
          {
            heading: "A website works 24/7 with no days off",
            body: "Unlike a manager, a website doesn't take a break, doesn't get sick and doesn't say 'I'll call you tomorrow'. A customer in Chișinău reads about your services at 1 a.m. and leaves a request — in the morning you have a warm lead with browsing history. One website = one employee working 720 hours a month and asking for no salary.",
          },
        ],
        outro:
          "A website isn't a one-off expense, it's an asset that sells for you 24/7 across Moldova and Transnistria. The sooner you build it, the sooner it starts working.",
      },
      ro: {
        title: "Cum te ajută un site să vinzi mai mult",
        excerpt:
          "De ce un site modern nu este o carte de vizită, ci un instrument de vânzări pentru afaceri din Moldova, Chișinău și Transnistria.",
        readTime: "5 min",
        ctaLabel: "Comandă un site",
        intro:
          "Mulți antreprenori din Moldova cred că 'site-ul e pentru companiile mari'. În realitate, chiar și un landing mic aduce cereri zilnic clienților din Chișinău, Tiraspol și Bender — trebuie doar construit corect.",
        sections: [
          {
            heading: "Site-ul nu e o carte de vizită, ci un instrument de vânzări",
            body: "Vechea idee despre site: 'o pagină frumoasă cu un telefon'. Un site modern e o mașină de vânzări: ghidează clientul de la primul click până la cerere. Ofertă clară pe primul ecran, blocuri simple 'ce primești', recenzii reale, butoane de comandă la locul potrivit și un formular care trimite cererea direct în Telegram sau CRM. Fiecare element lucrează pentru un singur scop — transformarea vizitatorului în client.",
          },
          {
            heading: "Clienții din Moldova și Transnistria caută pe Google",
            body: "Când cineva din Chișinău are nevoie de un instalator, fotograf sau reparat telefonul — deschide întâi Google sau Yandex. Dacă site-ul tău nu apare, clientul merge la concurență. Un site făcut corect se clasează pentru căutări de tip 'comandă site în Moldova', 'cumpără în Tiraspol', 'servicii în Bender' și aduce clienți calzi din căutări gratuit, fără buget de publicitate.",
          },
          {
            heading: "Încredere: o afacere cu site = o companie serioasă",
            body: "Un site îngrijit cu poze, prețuri, recenzii și date de contact te diferențiază imediat de cei care au doar o pagină de Instagram sau un catalog pe WhatsApp. Un client din Moldova sau Transnistria care vede un site profesionist consideră inconștient compania de încredere și e dispus să plătească mai mult. Asta înseamnă +30–50% la conversie fără buget de reclamă — doar din prezentare.",
          },
          {
            heading: "Site-ul lucrează 24/7 fără zile libere",
            body: "Spre deosebire de un manager, site-ul nu pleacă în pauză, nu se îmbolnăvește și nu spune 'te sun mâine'. Un client din Chișinău citește despre servicii la 1 noaptea și lasă o cerere — dimineața ai un lead cald cu istoricul vizitei. Un site = un angajat care lucrează 720 de ore pe lună și nu cere salariu.",
          },
        ],
        outro:
          "Un site nu e o cheltuială unică, ci un activ care vinde pentru tine 24/7 în toată Moldova și Transnistria. Cu cât îl faci mai repede, cu atât începe să lucreze mai repede.",
      },
    },
  },
  {
    slug: "ai-resheniya-dlya-malogo-biznesa",
    emoji: "🧠",
    date: "2026-05-14",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "AI-решения для малого бизнеса — что это и зачем",
        excerpt:
          "Как искусственный интеллект экономит время и деньги для малого бизнеса в Кишинёве, Тирасполе и по всей Молдове и ПМР.",
        readTime: "7 мин",
        ctaLabel: "Узнать подробнее",
        intro:
          "AI перестал быть игрушкой для корпораций. Сегодня малый бизнес в Молдове и ПМР внедряет умные решения за пару недель и сразу экономит десятки часов в месяц. Главное — понять, какие задачи отдать AI, а какие оставить людям.",
        sections: [
          {
            heading: "Что такое AI для бизнеса простыми словами",
            body: "AI (искусственный интеллект) — это программа, которая умеет понимать живой текст, анализировать данные и принимать простые решения без человека. Для малого бизнеса это означает: программа сама читает заявки клиентов, отвечает на вопросы, сортирует письма, пишет тексты и собирает отчёты. Ничего магического — просто умный помощник, который не устаёт и работает за копейки.",
          },
          {
            heading: "Чат-бот на базе GPT — отвечает как живой менеджер",
            body: "GPT-бот понимает речь так же, как человек: клиент пишет вопрос своими словами ('а у вас есть такое же, но синее и до 500 лей?'), а бот отвечает по вашей базе знаний — прайсам, услугам, FAQ. Для салонов, медцентров и онлайн-школ в Кишинёве это закрывает 80% входящих вопросов до того, как они дойдут до менеджера. Клиент получает ответ за 2 секунды в любое время суток, а вы — освобождённого сотрудника.",
          },
          {
            heading: "Автоматизация: заявки, рассылки, аналитика",
            body: "AI обрабатывает входящие заявки и сам распределяет их по менеджерам. Пишет персональные рассылки для разных сегментов клиентов в Тирасполе и Бендерах. Анализирует продажи и подсказывает, какой товар заканчивается. Переводит документы, делает описания товаров для сайта, сводит отчёты из Excel. Бухгалтер или менеджер перестаёт тратить время на копипаст и занимается тем, что реально приносит деньги.",
          },
          {
            heading: "Сколько времени и денег экономит AI",
            body: "Реальные цифры по проектам в Молдове: AI-бот для службы доставки сэкономил 40 часов работы оператора в месяц (~300 €). Автоматическая обработка заявок в школе английского — минус 1 ставка администратора (~500 €). GPT-помощник для копирайтинга в маркетинговом агентстве — в 3 раза больше текстов за то же время. Внедрение типового AI-решения стоит 300–800 € и окупается за 1–2 месяца.",
          },
        ],
        outro:
          "AI-решения — это не будущее, а уже работающий инструмент. Чем раньше вы внедрите его, тем сильнее обгоните конкурентов в ПМР и Молдове. Напишите мне — за 20 минут разберём, какие задачи в вашем бизнесе можно отдать AI прямо сейчас.",
      },
      en: {
        title: "AI solutions for small business — what and why",
        excerpt:
          "How artificial intelligence saves time and money for small businesses in Chișinău, Tiraspol and across Moldova and Transnistria.",
        readTime: "7 min",
        ctaLabel: "Learn more",
        intro:
          "AI is no longer a toy for big corporations. Today small businesses in Moldova and Transnistria roll out smart solutions in a couple of weeks and immediately save dozens of hours per month. The key is knowing which tasks to hand off to AI and which to keep with people.",
        sections: [
          {
            heading: "What AI for business is in plain words",
            body: "AI (artificial intelligence) is a program that can understand natural text, analyze data and make simple decisions without a human. For a small business that means: the program reads customer requests, answers questions, sorts emails, writes copy and pulls together reports. Nothing magical — just a smart assistant that doesn't get tired and costs pennies.",
          },
          {
            heading: "A GPT chatbot — answers like a live manager",
            body: "A GPT bot understands speech the way a human does: the customer asks in their own words ('do you have the same thing in blue under 500 lei?'), and the bot answers from your knowledge base — price list, services, FAQ. For salons, medical centers and online schools in Chișinău it closes 80% of incoming questions before they reach a manager. The customer gets an answer in 2 seconds at any hour, and you get a freed-up employee.",
          },
          {
            heading: "Automation: leads, mailings, analytics",
            body: "AI processes incoming leads and routes them to managers itself. It writes personal mailings for different customer segments in Tiraspol and Bender. It analyzes sales and tells you which item is running out. It translates documents, writes product descriptions for the site and combines Excel reports. Your accountant or manager stops wasting time on copy-paste and works on what actually brings in money.",
          },
          {
            heading: "How much time and money AI saves",
            body: "Real numbers from Moldovan projects: an AI bot for a delivery service saved 40 hours of operator time per month (~€300). Automatic lead processing at an English school — minus one admin position (~€500). A GPT copywriting assistant at a marketing agency — 3× more texts in the same time. A typical AI rollout costs €300–800 and pays back in 1–2 months.",
          },
        ],
        outro:
          "AI isn't the future, it's already a working tool. The sooner you adopt it, the further ahead you'll get from competitors in Transnistria and Moldova. Drop me a message — in 20 minutes we'll figure out which tasks in your business can be handed to AI right now.",
      },
      ro: {
        title: "Soluții AI pentru afaceri mici — ce este și de ce",
        excerpt:
          "Cum inteligența artificială economisește timp și bani pentru afacerile mici din Chișinău, Tiraspol și din toată Moldova și Transnistria.",
        readTime: "7 min",
        ctaLabel: "Află mai multe",
        intro:
          "AI nu mai este o jucărie pentru corporații. Astăzi, afacerile mici din Moldova și Transnistria implementează soluții inteligente în câteva săptămâni și economisesc imediat zeci de ore pe lună. Important e să înțelegi ce sarcini dai AI-ului și ce lași oamenilor.",
        sections: [
          {
            heading: "Ce este AI pentru afaceri pe înțelesul tuturor",
            body: "AI (inteligența artificială) e un program care poate înțelege text natural, analiza date și lua decizii simple fără om. Pentru o afacere mică asta înseamnă: programul citește cererile clienților, răspunde la întrebări, sortează emailuri, scrie texte și face rapoarte. Nimic magic — doar un asistent inteligent care nu obosește și costă o nimica toată.",
          },
          {
            heading: "Chatbot GPT — răspunde ca un manager real",
            body: "Botul GPT înțelege limbajul la fel ca un om: clientul scrie întrebarea cu cuvintele lui ('aveți același produs, dar albastru și sub 500 lei?'), iar botul răspunde din baza ta de cunoștințe — preț, servicii, FAQ. Pentru saloane, centre medicale și școli online din Chișinău, asta acoperă 80% din întrebări înainte să ajungă la manager. Clientul primește răspuns în 2 secunde la orice oră, iar tu eliberezi un angajat.",
          },
          {
            heading: "Automatizare: cereri, mailing, analitică",
            body: "AI procesează cererile primite și le distribuie singur managerilor. Scrie mailing personalizat pentru diferite segmente de clienți din Tiraspol și Bender. Analizează vânzările și îți spune ce produs e pe terminate. Traduce documente, face descrieri de produse pentru site și unifică rapoarte Excel. Contabilul sau managerul nu mai pierde timpul cu copy-paste și se ocupă de ce aduce bani.",
          },
          {
            heading: "Cât timp și bani economisește AI",
            body: "Cifre reale din proiecte în Moldova: un bot AI pentru un serviciu de livrare a economisit 40 de ore de operator pe lună (~300 €). Procesarea automată a cererilor la o școală de engleză — minus un post de administrator (~500 €). Un asistent GPT de copywriting la o agenție de marketing — de 3× mai multe texte în același timp. O implementare AI tipică costă 300–800 € și se amortizează în 1–2 luni.",
          },
        ],
        outro:
          "AI nu e viitorul, ci un instrument deja funcțional. Cu cât îl implementezi mai devreme, cu atât te detașezi mai mult de concurența din Transnistria și Moldova. Scrie-mi — în 20 de minute vedem ce sarcini din afacerea ta pot fi date AI-ului chiar acum.",
      },
    },
  },
  {
    slug: "lending-dlya-biznesa-moldova",
    emoji: "🚀",
    date: "2026-05-27",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Лендинг для бизнеса: что это и почему он лучше обычного сайта",
        excerpt:
          "Как одностраничный лендинг приводит клиентов в Кишинёве, Тирасполе и ПМР лучше, чем многостраничный сайт — и когда именно он нужен.",
        readTime: "5 мин",
        ctaLabel: "Заказать лендинг",
        intro:
          "Лендинг — это не 'дешёвый сайт'. Это целевая страница с одной задачей: превратить посетителя в клиента. Пока многостраничный сайт рассказывает обо всём, лендинг бьёт в одну точку — и конвертирует в 2–3 раза лучше. Для бизнеса в Молдове и ПМР это часто самый быстрый способ начать получать заявки из интернета.",
        sections: [
          {
            heading: "Что такое лендинг и чем он отличается от сайта",
            body: "Обычный сайт — это несколько страниц: главная, о нас, услуги, контакты. Клиент блуждает между ними и часто уходит, так ничего и не сделав. Лендинг — одна страница, один оффер, одна кнопка. Всё на нём выстроено так, чтобы посетитель либо оставил заявку, либо позвонил, либо купил. Никаких лишних ссылок, никаких отвлечений. Именно поэтому лендинги показывают конверсию 5–15% против 1–3% у обычных сайтов.",
          },
          {
            heading: "Когда лендинг нужен бизнесу в Молдове и ПМР",
            body: "Лендинг — правильный выбор в четырёх случаях. 1) Вы запускаете рекламу в Google или Instagram и хотите максимум заявок с каждого вложенного евро — лендинг конвертирует трафик лучше любого сайта. 2) У вас одна ключевая услуга: доставка, маникюр, юридическая консультация, курс — одна страница описывает её лучше, чем целый сайт. 3) Нужно проверить нишу за неделю, не тратя деньги на полноценный сайт. 4) Акция или сезонное предложение — лендинг делается быстро и под конкретный повод.",
          },
          {
            heading: "Из чего состоит лендинг, который продаёт",
            body: "Первый экран: цепляющий заголовок с конкретной выгодой ('Сайт под ключ за 7 дней — или возврат денег'), подзаголовок с уточнением и кнопка 'Заказать'. Блок с болью: 3–5 проблем, которые решает ваш продукт. Блок с решением: что конкретно получает клиент. Социальные доказательства: отзывы с фото, цифры, кейсы. Цена или диапазон цен — без цены 60% посетителей уходят. Форма заявки: имя + телефон, не больше. Гарантия или оффер снижения риска. Каждый блок работает на одно: убрать возражение и двинуть вниз к кнопке.",
          },
          {
            heading: "Сколько стоит лендинг и когда он окупается",
            body: "Лендинг для бизнеса в Молдове и ПМР — от 150 €, срок 3–5 рабочих дней. В цену входит дизайн, разработка, подключение формы в Telegram и базовая SEO-оптимизация. При запуске рекламы с бюджетом 50–100 € в месяц лендинг приносит 10–30 заявок. Одна закрытая сделка у мастера маникюра, юриста или доставки покрывает стоимость страницы целиком. Правильно сделанный лендинг окупается за первые 2–3 недели работы.",
          },
        ],
        outro:
          "Если у вас есть услуга, которую вы хотите продавать через интернет — лендинг это самый быстрый путь от нуля до первой заявки. Напишите мне, и за 15 минут разберём, что именно нужно именно вашему бизнесу в Молдове или ПМР.",
      },
      en: {
        title: "Landing page for business: what it is and why it beats a regular website",
        excerpt:
          "How a single-page landing brings in customers in Chișinău, Tiraspol and Transnistria better than a multi-page website — and when exactly you need one.",
        readTime: "5 min",
        ctaLabel: "Order a landing page",
        intro:
          "A landing page is not a 'cheap website'. It's a targeted page with one job: turn a visitor into a customer. While a multi-page site talks about everything, a landing page hits one point — and converts 2–3× better. For businesses in Moldova and Transnistria it's often the fastest way to start getting leads from the internet.",
        sections: [
          {
            heading: "What a landing page is and how it differs from a website",
            body: "A regular website has multiple pages: home, about, services, contacts. The visitor wanders between them and often leaves without doing anything. A landing page is one page, one offer, one button. Everything on it is set up so the visitor either submits a request, calls, or buys. No extra links, no distractions. That's why landing pages show 5–15% conversion versus 1–3% for regular websites.",
          },
          {
            heading: "When a business in Moldova and Transnistria needs a landing page",
            body: "A landing page is the right choice in four cases. 1) You're running ads on Google or Instagram and want maximum leads from every euro — a landing converts traffic better than any website. 2) You have one key service: delivery, nail art, legal consultation, a course — one page describes it better than a whole site. 3) You want to test a niche in a week without spending money on a full website. 4) A promotion or seasonal offer — a landing is built quickly and for a specific occasion.",
          },
          {
            heading: "What a selling landing page is made of",
            body: "First screen: a hooky headline with a concrete benefit ('Website ready in 7 days — or your money back'), a sub-headline with details and a 'Order' button. Pain block: 3–5 problems your product solves. Solution block: what the customer gets specifically. Social proof: reviews with photos, numbers, case studies. Price or price range — without a price 60% of visitors leave. Lead form: name + phone, nothing more. A guarantee or risk-reduction offer. Every block has one job: remove an objection and move the visitor down to the button.",
          },
          {
            heading: "How much a landing page costs and when it pays back",
            body: "A landing page for a business in Moldova and Transnistria starts from €150, ready in 3–5 working days. The price includes design, development, form connected to Telegram and basic SEO. With ads running at a budget of €50–100 a month, a landing brings in 10–30 leads. One closed deal for a nail master, lawyer or delivery service covers the cost of the page in full. A well-built landing pays for itself within the first 2–3 weeks.",
          },
        ],
        outro:
          "If you have a service you want to sell online — a landing page is the fastest path from zero to your first lead. Drop me a message and in 15 minutes we'll figure out exactly what your business in Moldova or Transnistria needs.",
      },
      ro: {
        title: "Landing page pentru afaceri: ce este și de ce e mai bun decât un site obișnuit",
        excerpt:
          "Cum o pagină de destinație aduce clienți în Chișinău, Tiraspol și Transnistria mai bine decât un site cu mai multe pagini — și când ai nevoie de una.",
        readTime: "5 min",
        ctaLabel: "Comandă un landing",
        intro:
          "Un landing page nu este un 'site ieftin'. Este o pagină țintă cu un singur scop: să transforme vizitatorul în client. În timp ce un site cu mai multe pagini vorbește despre toate, landing-ul lovește într-un singur punct — și convertește de 2–3× mai bine. Pentru afacerile din Moldova și Transnistria, acesta este adesea cel mai rapid mod de a începe să primești cereri de pe internet.",
        sections: [
          {
            heading: "Ce este un landing page și cum diferă de un site",
            body: "Un site obișnuit are mai multe pagini: acasă, despre noi, servicii, contacte. Vizitatorul rătăcește între ele și pleacă adesea fără să facă nimic. Un landing page este o singură pagină, o singură ofertă, un singur buton. Totul este construit astfel încât vizitatorul fie lasă o cerere, fie sună, fie cumpără. Niciun link în plus, nicio distragere. De aceea landing-urile arată o conversie de 5–15% față de 1–3% la site-urile obișnuite.",
          },
          {
            heading: "Când are nevoie o afacere din Moldova de un landing page",
            body: "Un landing page este alegerea corectă în patru cazuri. 1) Rulezi reclame pe Google sau Instagram și vrei maximum de cereri la fiecare euro investit — un landing convertește traficul mai bine decât orice site. 2) Ai un serviciu-cheie: livrare, unghii, consultanță juridică, un curs — o pagină îl descrie mai bine decât un întreg site. 3) Vrei să testezi o nișă într-o săptămână fără să cheltui pe un site complet. 4) O promoție sau ofertă sezonieră — un landing se face rapid și pentru o ocazie specifică.",
          },
          {
            heading: "Din ce este format un landing page care vinde",
            body: "Primul ecran: titlu atrăgător cu un avantaj concret ('Site la cheie în 7 zile — sau banii înapoi'), subtitlu cu detalii și buton 'Comandă'. Bloc de durere: 3–5 probleme pe care le rezolvă produsul tău. Bloc de soluție: ce primește clientul concret. Dovezi sociale: recenzii cu poze, cifre, studii de caz. Prețul sau intervalul de prețuri — fără preț, 60% din vizitatori pleacă. Formular de cerere: nume + telefon, nimic mai mult. O garanție sau ofertă de reducere a riscului. Fiecare bloc are un singur scop: elimină o obiecție și mișcă vizitatorul spre buton.",
          },
          {
            heading: "Cât costă un landing și când se amortizează",
            body: "Un landing page pentru o afacere din Moldova și Transnistria pornește de la 150 €, gata în 3–5 zile lucrătoare. Prețul include design, dezvoltare, formular conectat la Telegram și optimizare SEO de bază. Cu reclame la un buget de 50–100 € pe lună, un landing aduce 10–30 de cereri. O singură afacere încheiată — manichiuristă, avocat sau livrare — acoperă costul paginii în totalitate. Un landing bine construit se amortizează în primele 2–3 săptămâni.",
          },
        ],
        outro:
          "Dacă ai un serviciu pe care vrei să-l vinzi online — un landing page este calea cea mai rapidă de la zero la prima cerere. Scrie-mi și în 15 minute vedem exact ce are nevoie afacerea ta din Moldova sau Transnistria.",
      },
    },
  },
  {
    slug: "skolko-stoit-sayt-v-tiraspole-2026",
    emoji: "💰",
    date: "2026-06-03",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Сколько стоит сайт в Тирасполе и Молдове в 2026 году",
        excerpt:
          "Честные цены на создание сайта в Тирасполе, Кишинёве и по всей Молдове и ПМР: от лендинга до интернет-магазина. Без скрытых платежей.",
        readTime: "5 мин",
        ctaLabel: "Узнать цену",
        intro:
          "Первый вопрос, который задаёт каждый предприниматель в Тирасполе, Бендерах или Кишинёве: «Сколько будет стоить сайт?» Честный ответ — зависит от задач. Ниже разберу реальные цены 2026 года по типам сайтов, без воды и скрытых доплат, чтобы вы понимали за что платите.",
        sections: [
          {
            heading: "Лендинг (одностраничный сайт) — от 150 €",
            body: "Лендинг — это одна страница, которая продаёт один товар или услугу. Идеален для мастера маникюра, частного юриста, фитнес-тренера или запуска акции. Включает: цепляющий первый экран, блок выгод, отзывы, форму заявки и кнопку WhatsApp/Telegram. Срок — 3–5 дней. Это самый быстрый способ начать получать заявки из интернета в Тирасполе или Кишинёве.",
          },
          {
            heading: "Сайт-визитка и корпоративный сайт — от 250 €",
            body: "Многостраничный сайт для компании: главная, услуги, о нас, портфолио, контакты. Подходит салонам красоты, стоматологиям, строительным фирмам, автосервисам. Сюда входит адаптивность под телефон (большинство клиентов в ПМР заходят с мобильного), базовое SEO под локальные запросы и подключение домена. Срок — 5–10 дней.",
          },
          {
            heading: "Интернет-магазин — от 400 €",
            body: "Полноценный магазин с каталогом, корзиной, оформлением заказа, оплатой и админ-панелью для управления товарами. Реальный пример — магазин бытовой химии с доставкой по ПМР, который я сделал под ключ: более 1000 товаров, заказы падают менеджеру автоматически. Срок — от 2 недель. Цена зависит от количества товаров и нужной автоматизации.",
          },
          {
            heading: "Что входит в цену и от чего она зависит",
            body: "В стоимость всегда входят: дизайн, вёрстка, адаптив под мобильные, подключение домена и первый месяц поддержки. Цена растёт, если нужны: интеграция с CRM, онлайн-оплата, многоязычность (RU/RO/EN), AI-бот для заявок. Я работаю без скрытых платежей — фиксируем объём письменно, и итог не меняется. Поддержка и хостинг — от 15 €/мес, чтобы сайт всегда был онлайн и обновлялся.",
          },
        ],
        outro:
          "Цена сайта — это не расход, а инструмент, который приводит клиентов 24/7. Напишите мне, опишите свой бизнес в Тирасполе, Кишинёве или любом городе Молдовы — и я назову точную цену и срок за 15 минут, бесплатно.",
      },
      en: {
        title: "How much does a website cost in Tiraspol and Moldova in 2026",
        excerpt:
          "Honest pricing for website development in Tiraspol, Chișinău and across Moldova and Transnistria: from a landing page to an online store. No hidden fees.",
        readTime: "5 min",
        ctaLabel: "Get a quote",
        intro:
          "The first question every business owner in Tiraspol, Bender or Chișinău asks is: 'How much will a website cost?' The honest answer — it depends on the goals. Below are real 2026 prices by website type, with no fluff and no hidden charges, so you know exactly what you pay for.",
        sections: [
          {
            heading: "Landing page (one-page site) — from €150",
            body: "A landing page is a single page that sells one product or service. Perfect for a nail tech, a private lawyer, a fitness trainer or a promo launch. It includes a strong hero screen, a benefits block, reviews, a lead form and a WhatsApp/Telegram button. Timeline — 3–5 days. It's the fastest way to start getting leads online in Tiraspol or Chișinău.",
          },
          {
            heading: "Business card & corporate site — from €250",
            body: "A multi-page company site: home, services, about, portfolio, contacts. Great for beauty salons, dental clinics, construction firms, car services. Includes mobile responsiveness (most clients in Transnistria browse on phones), basic local SEO and domain setup. Timeline — 5–10 days.",
          },
          {
            heading: "Online store — from €400",
            body: "A full store with catalog, cart, checkout, payments and an admin panel to manage products. A real example — a household chemicals store with delivery across Transnistria that I built turnkey: 1000+ products, orders flow to the manager automatically. Timeline — from 2 weeks. Price depends on product count and required automation.",
          },
          {
            heading: "What's included and what affects the price",
            body: "The price always includes: design, build, mobile responsiveness, domain setup and the first month of support. It grows if you need CRM integration, online payments, multilingual (RU/RO/EN) or an AI lead bot. I work with no hidden fees — we fix the scope in writing and the total doesn't change. Support and hosting — from €15/mo to keep the site online and updated.",
          },
        ],
        outro:
          "A website's price isn't an expense — it's a tool that brings clients 24/7. Message me, describe your business in Tiraspol, Chișinău or any city in Moldova, and I'll give you an exact price and timeline in 15 minutes, free.",
      },
      ro: {
        title: "Cât costă un site în Tiraspol și Moldova în 2026",
        excerpt:
          "Prețuri corecte pentru crearea unui site în Tiraspol, Chișinău și în toată Moldova și Transnistria: de la landing page la magazin online. Fără costuri ascunse.",
        readTime: "5 min",
        ctaLabel: "Află prețul",
        intro:
          "Prima întrebare pe care o pune orice antreprenor din Tiraspol, Bender sau Chișinău este: «Cât va costa un site?» Răspunsul sincer — depinde de obiective. Mai jos sunt prețurile reale pentru 2026 pe tipuri de site, fără vorbe goale și fără costuri ascunse, ca să știi exact pentru ce plătești.",
        sections: [
          {
            heading: "Landing page (site de o pagină) — de la 150 €",
            body: "Un landing page este o singură pagină care vinde un produs sau serviciu. Ideal pentru un maestru de manichiură, un avocat privat, un antrenor de fitness sau lansarea unei promoții. Include un prim ecran atractiv, blocul de beneficii, recenzii, formular de contact și buton WhatsApp/Telegram. Termen — 3–5 zile. Este cel mai rapid mod de a primi cereri online în Tiraspol sau Chișinău.",
          },
          {
            heading: "Site de prezentare și corporativ — de la 250 €",
            body: "Un site cu mai multe pagini pentru companie: acasă, servicii, despre noi, portofoliu, contacte. Potrivit pentru saloane de înfrumusețare, clinici stomatologice, firme de construcții, service-uri auto. Include adaptare pentru telefon (majoritatea clienților din Transnistria intră de pe mobil), SEO local de bază și conectarea domeniului. Termen — 5–10 zile.",
          },
          {
            heading: "Magazin online — de la 400 €",
            body: "Un magazin complet cu catalog, coș, finalizarea comenzii, plăți și panou de administrare a produselor. Un exemplu real — un magazin de produse chimice de uz casnic cu livrare în toată Transnistria, realizat la cheie: peste 1000 de produse, comenzile ajung automat la manager. Termen — de la 2 săptămâni. Prețul depinde de numărul de produse și automatizarea necesară.",
          },
          {
            heading: "Ce este inclus și de ce depinde prețul",
            body: "În preț sunt mereu incluse: design, dezvoltare, adaptare mobilă, conectarea domeniului și prima lună de suport. Crește dacă ai nevoie de integrare CRM, plăți online, multilingv (RU/RO/EN) sau bot AI pentru cereri. Lucrez fără costuri ascunse — fixăm volumul în scris, iar totalul nu se schimbă. Suport și găzduire — de la 15 €/lună.",
          },
        ],
        outro:
          "Prețul unui site nu este o cheltuială, ci un instrument care aduce clienți 24/7. Scrie-mi, descrie afacerea ta din Tiraspol, Chișinău sau orice oraș din Moldova, și îți spun prețul și termenul exact în 15 minute, gratuit.",
      },
    },
  },
  {
    slug: "gde-zakazat-sayt-v-tiraspole-pmr",
    emoji: "📍",
    date: "2026-06-03",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Где заказать сайт в Тирасполе и ПМР: как выбрать разработчика",
        excerpt:
          "Студия, фрилансер или конструктор — где выгоднее заказать сайт в Тирасполе, Бендерах и Кишинёве и как не переплатить.",
        readTime: "5 мин",
        ctaLabel: "Обсудить проект",
        intro:
          "Решили сделать сайт для бизнеса в ПМР — и сразу вопрос: к кому обращаться? Веб-студия, частный разработчик или собрать самому на конструкторе? Разберу плюсы и минусы каждого варианта честно, чтобы вы выбрали то, что подходит именно вам и не выкинули деньги.",
        sections: [
          {
            heading: "Конструкторы (Tilda, Wix) — дёшево, но есть нюансы",
            body: "Собрать сайт самому на конструкторе можно за пару вечеров и почти бесплатно. Минусы: шаблонный вид «как у всех», ежемесячная плата за тариф, ограничения в дизайне и SEO, и вы сами тратите время вместо бизнеса. Подходит, если нужна простая визитка и совсем нет бюджета. Для магазина или серьёзного проекта конструктор быстро упирается в потолок.",
          },
          {
            heading: "Веб-студия — дорого и долго",
            body: "Студия даёт команду (дизайнер, разработчик, менеджер), но за это платите втридорога — наценка за офис и штат. В ПМР и Молдове студийный сайт часто стоит в 2–3 раза больше, чем у частного специалиста, а сроки растягиваются из-за согласований. Оправдано для крупной компании с большим бюджетом, для малого бизнеса — переплата.",
          },
          {
            heading: "Частный разработчик — баланс цены и качества",
            body: "Частный специалист делает то же самое, что студия, но дешевле и быстрее — вы общаетесь напрямую, без менеджеров-посредников. Главное — выбрать того, у кого есть реальные работы. Просите портфолио и контакты прошлых клиентов. Я, например, сделал калькулятор окон, интернет-магазин химии и другие проекты в ПМР — их можно посмотреть и позвонить владельцам.",
          },
          {
            heading: "На что смотреть при выборе",
            body: "1) Реальное портфолио — не картинки из интернета, а живые работающие сайты. 2) Отзывы и рекомендации — в маленьком городе репутация решает всё. 3) Прозрачная цена — фиксация объёма письменно, без «потом доплатите». 4) Поддержка после запуска — сайт нужно обновлять, важно чтобы было к кому обратиться. 5) Адаптив под телефон — обязательно, ведь большинство клиентов в ПМР с мобильных.",
          },
        ],
        outro:
          "Если хотите заказать сайт в Тирасполе, Бендерах или Кишинёве без переплат и с реальным результатом — напишите мне. Покажу работающие проекты, назову честную цену и срок. Работаю напрямую, поддерживаю после запуска.",
      },
      en: {
        title: "Where to order a website in Tiraspol and Transnistria: choosing a developer",
        excerpt:
          "Agency, freelancer or website builder — where it's smarter to order a website in Tiraspol, Bender and Chișinău without overpaying.",
        readTime: "5 min",
        ctaLabel: "Discuss a project",
        intro:
          "You've decided to build a website for your business in Transnistria — and instantly: who do you turn to? A web agency, a private developer, or build it yourself on a website builder? Here's an honest breakdown of each option so you pick what fits you and don't waste money.",
        sections: [
          {
            heading: "Website builders (Tilda, Wix) — cheap, but with caveats",
            body: "You can build a site yourself on a builder in a couple of evenings, almost for free. Downsides: a template look 'like everyone else', a monthly subscription fee, limits in design and SEO, and you spend your own time instead of running the business. Fine for a simple business card with zero budget. For a store or a serious project a builder hits its ceiling fast.",
          },
          {
            heading: "Web agency — expensive and slow",
            body: "An agency gives you a team (designer, developer, manager), but you pay a premium for the office and staff. In Transnistria and Moldova an agency site often costs 2–3× more than a private specialist, and timelines stretch due to approvals. Justified for a large company with a big budget; for small business it's overpaying.",
          },
          {
            heading: "Private developer — the price-quality balance",
            body: "A private specialist does the same as an agency, but cheaper and faster — you talk directly, with no middle managers. The key is choosing someone with real work. Ask for a portfolio and past clients' contacts. For example, I built a windows calculator, a household chemicals store and other projects in Transnistria — you can view them and call the owners.",
          },
          {
            heading: "What to look at when choosing",
            body: "1) Real portfolio — not internet pictures, but live working sites. 2) Reviews and referrals — in a small town reputation is everything. 3) Transparent price — scope fixed in writing, no 'pay extra later'. 4) Post-launch support — a site needs updates, so you want someone to turn to. 5) Mobile responsiveness — a must, since most clients in Transnistria are on phones.",
          },
        ],
        outro:
          "If you want to order a website in Tiraspol, Bender or Chișinău without overpaying and with a real result — message me. I'll show working projects, quote an honest price and timeline. I work directly and support after launch.",
      },
      ro: {
        title: "Unde să comanzi un site în Tiraspol și Transnistria: cum alegi un dezvoltator",
        excerpt:
          "Agenție, freelancer sau constructor de site-uri — unde e mai avantajos să comanzi un site în Tiraspol, Bender și Chișinău fără să plătești în plus.",
        readTime: "5 min",
        ctaLabel: "Discută un proiect",
        intro:
          "Ai decis să faci un site pentru afacerea ta din Transnistria — și imediat apare întrebarea: la cine apelezi? O agenție web, un dezvoltator privat sau îl faci singur pe un constructor? Iată o analiză sinceră a fiecărei opțiuni, ca să alegi ce ți se potrivește și să nu arunci banii.",
        sections: [
          {
            heading: "Constructoarele (Tilda, Wix) — ieftin, dar cu nuanțe",
            body: "Poți face singur un site pe un constructor în câteva seri, aproape gratuit. Minusuri: aspect de șablon «ca la toți», abonament lunar, limitări în design și SEO, și îți consumi timpul în loc să faci afaceri. Bun pentru o carte de vizită simplă, fără buget. Pentru un magazin sau un proiect serios, constructorul atinge rapid limita.",
          },
          {
            heading: "Agenția web — scump și lent",
            body: "O agenție îți oferă o echipă (designer, dezvoltator, manager), dar plătești scump — adaosul pentru birou și personal. În Transnistria și Moldova un site de agenție costă adesea de 2–3 ori mai mult decât la un specialist privat, iar termenele se prelungesc din cauza aprobărilor. Justificat pentru o companie mare cu buget; pentru afaceri mici e o supraplată.",
          },
          {
            heading: "Dezvoltatorul privat — echilibrul preț-calitate",
            body: "Un specialist privat face același lucru ca o agenție, dar mai ieftin și mai rapid — comunici direct, fără manageri intermediari. Important e să alegi pe cineva cu lucrări reale. Cere portofoliu și contactele clienților anteriori. De exemplu, am făcut un calculator de ferestre, un magazin de produse chimice și alte proiecte în Transnistria — le poți vedea și suna proprietarii.",
          },
          {
            heading: "La ce să te uiți când alegi",
            body: "1) Portofoliu real — nu poze de pe internet, ci site-uri vii care funcționează. 2) Recenzii și recomandări — într-un oraș mic reputația contează enorm. 3) Preț transparent — volum fixat în scris, fără «plătești în plus mai târziu». 4) Suport după lansare — un site are nevoie de actualizări. 5) Adaptare mobilă — obligatoriu, majoritatea clienților din Transnistria sunt pe telefon.",
          },
        ],
        outro:
          "Dacă vrei să comanzi un site în Tiraspol, Bender sau Chișinău fără supraplată și cu rezultat real — scrie-mi. Îți arăt proiecte care funcționează, îți spun un preț și un termen corect. Lucrez direct și ofer suport după lansare.",
      },
    },
  },
  {
    slug: "sayt-ili-instagram-dlya-biznesa",
    emoji: "⚖️",
    date: "2026-06-03",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Сайт или Instagram для бизнеса: что выбрать в 2026",
        excerpt:
          "Нужен ли сайт, если есть Instagram? Разбираем для малого бизнеса в Тирасполе, Кишинёве и по Молдове — что приводит больше клиентов.",
        readTime: "5 мин",
        ctaLabel: "Получить консультацию",
        intro:
          "«У меня есть Instagram, зачем мне сайт?» — частый вопрос предпринимателей в ПМР и Молдове. Соцсети и сайт решают разные задачи, и лучший результат даёт связка. Разберу честно, когда хватит Instagram, а когда без сайта вы теряете клиентов и деньги.",
        sections: [
          {
            heading: "Что Instagram делает хорошо",
            body: "Instagram отлично подходит для визуального контента и тёплой аудитории: показать товар, выложить процесс работы, собрать подписчиков, которые уже вас знают. Это витрина и способ напоминать о себе. Для мастера маникюра, кондитера или фотографа на старте этого может хватать, чтобы получать первые заказы от знакомых и их друзей.",
          },
          {
            heading: "Где Instagram проигрывает сайту",
            body: "1) Поиск — когда человек гуглит «купить окна Тирасполь» или «стоматолог Кишинёв», он находит сайты, а не Instagram. 2) Доверие — у компании с сайтом солиднее имидж, особенно для дорогих услуг. 3) Вы не владеете аккаунтом — Instagram может заблокировать профиль, и вся база подписчиков исчезнет за секунду. Сайт принадлежит вам навсегда. 4) Каталог и оплата — продавать 1000 товаров в ленте неудобно, а на сайте это каталог с корзиной.",
          },
          {
            heading: "Идеальная связка: сайт + соцсети",
            body: "Сильнее всего работает связка: сайт — это база (каталог, цены, заявки, оплата, SEO для Google), а Instagram — канал привлечения тёплой аудитории и витрина. В постах вы ведёте людей на сайт, где они спокойно изучают и заказывают. Так вы и собираете аудиторию в соцсети, и не теряете тех, кто ищет вас через поиск.",
          },
          {
            heading: "Что выбрать малому бизнесу в Молдове и ПМР",
            body: "Если только начинаете и бюджет нулевой — стартуйте с Instagram. Но как только пошли первые продажи и вы хотите расти — сайт обязателен: он ловит клиентов из Google круглосуточно, повышает доверие и не зависит от блокировок. Минимум — лендинг за 150 €, который окупится с первых заявок. Это не «или-или», а «сначала Instagram, потом обязательно сайт».",
          },
        ],
        outro:
          "Не уверены, что нужно именно вашему бизнесу в Тирасполе или Кишинёве — сайт, лендинг или связка с Instagram? Напишите мне, расскажу честно, без впаривания, и предложу решение под ваш бюджет.",
      },
      en: {
        title: "Website or Instagram for business: what to choose in 2026",
        excerpt:
          "Do you need a website if you have Instagram? A breakdown for small business in Tiraspol, Chișinău and across Moldova — what brings more clients.",
        readTime: "5 min",
        ctaLabel: "Get a consultation",
        intro:
          "'I have Instagram, why would I need a website?' — a common question among entrepreneurs in Transnistria and Moldova. Social media and a website solve different tasks, and the best result comes from combining them. Here's an honest take on when Instagram is enough and when, without a website, you lose clients and money.",
        sections: [
          {
            heading: "What Instagram does well",
            body: "Instagram is great for visual content and a warm audience: showing your product, posting your work process, building followers who already know you. It's a showcase and a way to stay top of mind. For a nail tech, a pastry chef or a photographer starting out, this can be enough to get first orders from friends and their friends.",
          },
          {
            heading: "Where Instagram loses to a website",
            body: "1) Search — when someone googles 'buy windows Tiraspol' or 'dentist Chișinău', they find websites, not Instagram. 2) Trust — a company with a website has a more solid image, especially for premium services. 3) You don't own the account — Instagram can block your profile and your whole follower base vanishes in a second. A website is yours forever. 4) Catalog and payment — selling 1000 products in a feed is awkward; on a website it's a catalog with a cart.",
          },
          {
            heading: "The perfect combo: website + social media",
            body: "The strongest setup is a combo: the website is the base (catalog, prices, leads, payments, Google SEO), and Instagram is the channel for attracting a warm audience and a showcase. In posts you drive people to the website, where they calmly explore and order. That way you build an audience on social and don't lose those searching for you on Google.",
          },
          {
            heading: "What small business in Moldova and Transnistria should choose",
            body: "If you're just starting with zero budget — begin with Instagram. But once first sales come in and you want to grow, a website is a must: it captures Google clients 24/7, builds trust and doesn't depend on blocks. Minimum — a €150 landing page that pays off from the first leads. It's not 'either-or', it's 'Instagram first, then a website for sure'.",
          },
        ],
        outro:
          "Not sure what your business in Tiraspol or Chișinău needs — a website, a landing page or a combo with Instagram? Message me, I'll be honest, no hard selling, and suggest a solution for your budget.",
      },
      ro: {
        title: "Site sau Instagram pentru afaceri: ce să alegi în 2026",
        excerpt:
          "Ai nevoie de un site dacă ai Instagram? O analiză pentru afaceri mici din Tiraspol, Chișinău și din toată Moldova — ce aduce mai mulți clienți.",
        readTime: "5 min",
        ctaLabel: "Primește o consultație",
        intro:
          "«Am Instagram, de ce aș avea nevoie de un site?» — o întrebare frecventă a antreprenorilor din Transnistria și Moldova. Rețelele sociale și un site rezolvă sarcini diferite, iar cel mai bun rezultat vine din combinarea lor. Iată o părere sinceră despre când e suficient Instagram și când, fără un site, pierzi clienți și bani.",
        sections: [
          {
            heading: "Ce face bine Instagram",
            body: "Instagram e excelent pentru conținut vizual și un public cald: să arăți produsul, să postezi procesul de lucru, să aduni urmăritori care deja te cunosc. Este o vitrină și un mod de a-ți aminti de tine. Pentru un maestru de manichiură, un cofetar sau un fotograf la început, poate fi suficient pentru primele comenzi de la cunoscuți și prietenii lor.",
          },
          {
            heading: "Unde Instagram pierde în fața unui site",
            body: "1) Căutarea — când cineva caută pe Google «cumpără ferestre Tiraspol» sau «stomatolog Chișinău», găsește site-uri, nu Instagram. 2) Încrederea — o companie cu site are o imagine mai solidă, mai ales pentru servicii scumpe. 3) Nu deții contul — Instagram îți poate bloca profilul și toată baza de urmăritori dispare într-o secundă. Un site este al tău pentru totdeauna. 4) Catalog și plată — a vinde 1000 de produse într-un feed este incomod; pe un site este un catalog cu coș.",
          },
          {
            heading: "Combinația ideală: site + rețele sociale",
            body: "Cel mai puternic funcționează combinația: site-ul este baza (catalog, prețuri, cereri, plăți, SEO pentru Google), iar Instagram este canalul de atragere a unui public cald și o vitrină. În postări duci oamenii pe site, unde studiază și comandă liniștiți. Astfel aduni public pe rețele și nu pierzi pe cei care te caută prin Google.",
          },
          {
            heading: "Ce să aleagă o afacere mică din Moldova și Transnistria",
            body: "Dacă abia începi și bugetul e zero — pornește cu Instagram. Dar imediat ce apar primele vânzări și vrei să crești, un site este obligatoriu: prinde clienți din Google non-stop, crește încrederea și nu depinde de blocări. Minim — un landing page de 150 € care se amortizează din primele cereri. Nu e «ori-ori», ci «mai întâi Instagram, apoi neapărat un site».",
          },
        ],
        outro:
          "Nu ești sigur de ce are nevoie afacerea ta din Tiraspol sau Chișinău — un site, un landing page sau o combinație cu Instagram? Scrie-mi, îți spun sincer, fără să-ți vând ceva forțat, și îți propun o soluție pentru bugetul tău.",
      },
    },
  },
  {
    slug: "prodvizhenie-sayta-v-google-moldova",
    emoji: "🔍",
    date: "2026-06-17",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Продвижение сайта в Google и Яндексе: как попасть в топ в Молдове и ПМР",
        excerpt:
          "Что реально влияет на позиции сайта в поиске и как вывести бизнес в топ Google по запросам в Кишинёве, Тирасполе и Бендерах.",
        readTime: "6 мин",
        ctaLabel: "Продвинуть сайт",
        intro:
          "Сделать сайт — это половина дела. Если его нет в Google и Яндексе по нужным запросам, клиенты вас просто не находят. Хорошая новость: вывести сайт в топ по локальным запросам в Молдове и ПМР реально и без больших бюджетов — нужно понимать, что важно поисковикам.",
        sections: [
          {
            heading: "Почему новый сайт сначала не виден в поиске",
            body: "Это нормально: свежий домен Google и Яндекс индексируют от нескольких дней до 2–3 недель. Но сначала поисковику нужно вообще узнать о сайте — для этого его добавляют в Google Search Console и Яндекс.Вебмастер и отправляют карту сайта (sitemap). Без этого шага сайт может месяцами оставаться невидимым. Это первое, что нужно сделать после запуска.",
          },
          {
            heading: "Что влияет на позиции в Google и Яндексе",
            body: "Поисковик оценивает сайт по десяткам факторов, но для малого бизнеса важнее всего базовые: релевантный текст с ключевыми словами, правильные title, H1 и мета-описания, скорость загрузки, адаптивность под телефон и понятная структура страниц. Для локального бизнеса критично указывать гео прямо в текстах — «окна в Тирасполе», «доставка по Бендерам», «услуги в Кишинёве». Так сайт отвечает на конкретные запросы людей.",
          },
          {
            heading: "Локальное SEO: карты и бизнес-карточки",
            body: "Половина успеха в локальном поиске — это карточка в Google Business Profile и Яндекс.Бизнес. Карточка с адресом, телефоном, часами работы, фото и отзывами выводит бизнес в блок с картой вверху выдачи — туда, куда смотрят первым делом. Для компаний в ПМР и Молдове по запросам «рядом» и «в Тирасполе» карта часто приводит больше клиентов, чем сам сайт.",
          },
          {
            heading: "Контент и блог двигают сайт вверх",
            body: "Чем больше полезных страниц под реальные запросы клиентов — тем выше трафик и доверие поисковика. Один товар или услуга = отдельная страница под свой запрос. Блог отвечает на вопросы, которые люди гуглят («сколько стоит», «как выбрать», «что лучше»), и приводит тёплых клиентов из поиска бесплатно. Регулярные статьи показывают Google, что сайт живой, и он поднимает его выше.",
          },
        ],
        outro:
          "Продвижение — это не разовая магия, а система: настройка индексации, контент и карты. Хотите, чтобы ваш сайт в Тирасполе, Бендерах или Кишинёве находили в Google и Яндексе? Напишите мне — проведу аудит и составлю понятный план продвижения.",
      },
      en: {
        title: "Website promotion in Google and Yandex: how to reach the top in Moldova and Transnistria",
        excerpt:
          "What really affects your site's search rankings and how to get your business to the top of Google for queries in Chișinău, Tiraspol and Bender.",
        readTime: "6 min",
        ctaLabel: "Promote my site",
        intro:
          "Building a website is only half the job. If it's not in Google and Yandex for the right queries, customers simply don't find you. The good news: getting to the top for local queries in Moldova and Transnistria is realistic and without big budgets — you just need to understand what matters to search engines.",
        sections: [
          {
            heading: "Why a new site isn't visible in search at first",
            body: "It's normal: a fresh domain takes anywhere from a few days to 2–3 weeks for Google and Yandex to index. But first the search engine has to learn about the site at all — that's why you add it to Google Search Console and Yandex Webmaster and submit a sitemap. Without this step a site can stay invisible for months. It's the first thing to do after launch.",
          },
          {
            heading: "What affects rankings in Google and Yandex",
            body: "Search engines weigh dozens of factors, but for small business the basics matter most: relevant text with keywords, proper title, H1 and meta descriptions, load speed, mobile responsiveness and a clear page structure. For local business it's critical to put geo right in the text — 'windows in Tiraspol', 'delivery in Bender', 'services in Chișinău'. That way the site answers people's specific queries.",
          },
          {
            heading: "Local SEO: maps and business profiles",
            body: "Half of local search success is a Google Business Profile and a Yandex Business listing. A profile with address, phone, hours, photos and reviews puts the business into the map block at the top of results — the first place people look. For companies in Transnistria and Moldova, for 'near me' and 'in Tiraspol' queries the map often brings more clients than the website itself.",
          },
          {
            heading: "Content and a blog push the site up",
            body: "The more useful pages targeting real customer queries, the higher the traffic and search-engine trust. One product or service = its own page for its query. A blog answers the questions people google ('how much', 'how to choose', 'which is better') and brings warm leads from search for free. Regular articles show Google the site is alive, and it ranks it higher.",
          },
        ],
        outro:
          "Promotion isn't one-time magic, it's a system: indexing setup, content and maps. Want your site in Tiraspol, Bender or Chișinău to be found on Google and Yandex? Message me — I'll run an audit and lay out a clear promotion plan.",
      },
      ro: {
        title: "Promovarea site-ului în Google și Yandex: cum ajungi în top în Moldova și Transnistria",
        excerpt:
          "Ce influențează cu adevărat pozițiile site-ului în căutări și cum îți duci afacerea în topul Google pentru căutări din Chișinău, Tiraspol și Bender.",
        readTime: "6 min",
        ctaLabel: "Promovează site-ul",
        intro:
          "Crearea unui site este doar jumătate din muncă. Dacă nu apare în Google și Yandex pentru căutările potrivite, clienții pur și simplu nu te găsesc. Vestea bună: să ajungi în top pentru căutări locale în Moldova și Transnistria este realist și fără bugete mari — trebuie doar să înțelegi ce contează pentru motoarele de căutare.",
        sections: [
          {
            heading: "De ce un site nou nu e vizibil la început în căutări",
            body: "Este normal: un domeniu nou este indexat de Google și Yandex în câteva zile până la 2–3 săptămâni. Dar mai întâi motorul de căutare trebuie să afle despre site — de aceea îl adaugi în Google Search Console și Yandex Webmaster și trimiți harta site-ului (sitemap). Fără acest pas, un site poate rămâne invizibil luni de zile. Este primul lucru de făcut după lansare.",
          },
          {
            heading: "Ce influențează pozițiile în Google și Yandex",
            body: "Motoarele evaluează zeci de factori, dar pentru afaceri mici contează cel mai mult cele de bază: text relevant cu cuvinte cheie, title, H1 și meta-descrieri corecte, viteza de încărcare, adaptarea pentru telefon și o structură clară a paginilor. Pentru afacerile locale e critic să pui geo direct în text — «ferestre în Tiraspol», «livrare în Bender», «servicii în Chișinău». Astfel site-ul răspunde la căutările concrete ale oamenilor.",
          },
          {
            heading: "SEO local: hărți și profiluri de business",
            body: "Jumătate din succesul în căutarea locală este o fișă Google Business Profile și Yandex Business. O fișă cu adresă, telefon, program, poze și recenzii duce afacerea în blocul cu harta din partea de sus a rezultatelor — primul loc unde se uită oamenii. Pentru companiile din Transnistria și Moldova, la căutări de tip «în apropiere» și «în Tiraspol», harta aduce adesea mai mulți clienți decât site-ul în sine.",
          },
          {
            heading: "Conținutul și blogul ridică site-ul",
            body: "Cu cât mai multe pagini utile pentru căutările reale ale clienților, cu atât mai mult trafic și încredere din partea motorului. Un produs sau serviciu = pagina lui pentru căutarea sa. Blogul răspunde la întrebările pe care oamenii le caută pe Google («cât costă», «cum aleg», «ce e mai bun») și aduce clienți calzi din căutări gratuit. Articolele regulate arată Google că site-ul e viu și îl clasează mai sus.",
          },
        ],
        outro:
          "Promovarea nu e magie de o singură dată, ci un sistem: configurarea indexării, conținut și hărți. Vrei ca site-ul tău din Tiraspol, Bender sau Chișinău să fie găsit în Google și Yandex? Scrie-mi — fac un audit și pregătesc un plan clar de promovare.",
      },
    },
  },
  {
    slug: "internet-magazin-pod-klyuch-moldova",
    emoji: "🛒",
    date: "2026-06-17",
    ctaHref: "/#contact",
    i18n: {
      ru: {
        title: "Интернет-магазин под ключ в Молдове: как запустить продажи онлайн",
        excerpt:
          "Что входит в интернет-магазин под ключ, сколько он стоит и как начать продавать онлайн в Кишинёве, Тирасполе и по всей Молдове и ПМР.",
        readTime: "6 мин",
        ctaLabel: "Заказать магазин",
        intro:
          "Продавать только офлайн или через директ в Instagram — значит терять клиентов, которые ищут товары в интернете. Интернет-магазин под ключ позволяет принимать заказы 24/7: с каталогом, корзиной и оплатой. Разберу, из чего он состоит и как запустить его для бизнеса в Молдове и ПМР.",
        sections: [
          {
            heading: "Что значит «под ключ»",
            body: "«Под ключ» — значит вы получаете готовый рабочий магазин, в котором ничего не нужно доделывать. Внутри: дизайн под ваш бренд, каталог с категориями, фото и описаниями, корзина, оформление заказа, админ-панель для управления товарами и приём заявок. Вы просто добавляете товары и принимаете заказы, а вся техническая часть уже настроена и работает.",
          },
          {
            heading: "Каталог, корзина, оплата и доставка",
            body: "Сердце магазина — удобный каталог: товары с фото, ценами и описаниями, фильтры и поиск, чтобы клиент быстро находил нужное. Дальше — корзина и оформление с адресом доставки, а заявка автоматически падает менеджеру в Telegram. Реальный пример из моих работ — магазин бытовой химии с доставкой по ПМР: более 1000 товаров, заказы обрабатываются без ручной возни.",
          },
          {
            heading: "Сколько стоит и сроки запуска",
            body: "Интернет-магазин под ключ в Молдове и ПМР — от 400 €, срок от 2 недель. Цена зависит от количества товаров и нужной автоматизации (онлайн-оплата, интеграция с CRM, многоязычность RU/RO/EN). В стоимость входят дизайн, разработка, подключение домена и первый месяц поддержки. Дальше — хостинг и поддержка от 15–25 €/мес.",
          },
          {
            heading: "Как магазин приводит клиентов",
            body: "Магазин — это не просто витрина, а инструмент привлечения. Каждый товар становится отдельной страницей в Google под свой запрос, карточка в Google Картах приводит клиентов «рядом», а связка с Instagram превращает подписчиков в покупателей. Магазин работает 24/7, без выходных, и легко масштабируется, когда ассортимент растёт.",
          },
        ],
        outro:
          "Хотите запустить интернет-магазин в Молдове или ПМР и начать продавать онлайн — напишите мне. За 15 минут обсудим ассортимент, нужную автоматизацию, сроки и точную цену. Покажу реальные работающие магазины из портфолио.",
      },
      en: {
        title: "Turnkey online store in Moldova: how to launch online sales",
        excerpt:
          "What a turnkey online store includes, how much it costs and how to start selling online in Chișinău, Tiraspol and across Moldova and Transnistria.",
        readTime: "6 min",
        ctaLabel: "Order a store",
        intro:
          "Selling only offline or through Instagram DMs means losing customers who search for products online. A turnkey online store lets you take orders 24/7: with a catalog, cart and payments. Here's what it consists of and how to launch one for a business in Moldova and Transnistria.",
        sections: [
          {
            heading: "What 'turnkey' means",
            body: "'Turnkey' means you get a finished, working store with nothing left to build. Inside: a design matching your brand, a catalog with categories, photos and descriptions, a cart, checkout, an admin panel to manage products and lead capture. You just add products and take orders, while the entire technical side is already set up and running.",
          },
          {
            heading: "Catalog, cart, payment and delivery",
            body: "The heart of a store is a convenient catalog: products with photos, prices and descriptions, filters and search so the customer quickly finds what they need. Then a cart and checkout with a delivery address, and the order automatically lands with the manager in Telegram. A real example from my work — a household chemicals store with delivery across Transnistria: 1000+ products, orders processed with no manual hassle.",
          },
          {
            heading: "Cost and launch timeline",
            body: "A turnkey online store in Moldova and Transnistria starts from €400, ready in 2 weeks or more. The price depends on the number of products and the automation needed (online payments, CRM integration, multilingual RU/RO/EN). It includes design, development, domain setup and the first month of support. After that — hosting and support from €15–25/mo.",
          },
          {
            heading: "How a store brings in customers",
            body: "A store isn't just a showcase, it's an acquisition tool. Each product becomes its own page in Google for its query, a Google Maps profile brings 'near me' customers, and a combo with Instagram turns followers into buyers. The store works 24/7 with no days off and scales easily as your range grows.",
          },
        ],
        outro:
          "Want to launch an online store in Moldova or Transnistria and start selling online — message me. In 15 minutes we'll discuss your range, the automation you need, timeline and an exact price. I'll show real working stores from my portfolio.",
      },
      ro: {
        title: "Magazin online la cheie în Moldova: cum lansezi vânzările online",
        excerpt:
          "Ce include un magazin online la cheie, cât costă și cum începi să vinzi online în Chișinău, Tiraspol și în toată Moldova și Transnistria.",
        readTime: "6 min",
        ctaLabel: "Comandă un magazin",
        intro:
          "Să vinzi doar offline sau prin mesaje pe Instagram înseamnă să pierzi clienții care caută produse online. Un magazin online la cheie îți permite să primești comenzi 24/7: cu catalog, coș și plăți. Iată din ce este format și cum îl lansezi pentru o afacere din Moldova și Transnistria.",
        sections: [
          {
            heading: "Ce înseamnă «la cheie»",
            body: "«La cheie» înseamnă că primești un magazin gata, funcțional, la care nu mai trebuie făcut nimic. Înăuntru: design pentru brandul tău, catalog cu categorii, poze și descrieri, coș, finalizarea comenzii, panou de administrare a produselor și preluarea cererilor. Tu doar adaugi produse și primești comenzi, iar toată partea tehnică este deja configurată și funcționează.",
          },
          {
            heading: "Catalog, coș, plată și livrare",
            body: "Inima magazinului este un catalog comod: produse cu poze, prețuri și descrieri, filtre și căutare, ca să găsească clientul repede ce-i trebuie. Apoi coș și finalizare cu adresa de livrare, iar comanda ajunge automat la manager în Telegram. Un exemplu real din lucrările mele — un magazin de produse chimice de uz casnic cu livrare în toată Transnistria: peste 1000 de produse, comenzi procesate fără bătăi de cap.",
          },
          {
            heading: "Cât costă și termenul de lansare",
            body: "Un magazin online la cheie în Moldova și Transnistria pornește de la 400 €, gata în 2 săptămâni sau mai mult. Prețul depinde de numărul de produse și de automatizarea necesară (plăți online, integrare CRM, multilingv RU/RO/EN). Include design, dezvoltare, conectarea domeniului și prima lună de suport. Apoi — găzduire și suport de la 15–25 €/lună.",
          },
          {
            heading: "Cum aduce un magazin clienți",
            body: "Un magazin nu e doar o vitrină, ci un instrument de atragere. Fiecare produs devine o pagină în Google pentru căutarea sa, o fișă Google Maps aduce clienți «din apropiere», iar combinația cu Instagram transformă urmăritorii în cumpărători. Magazinul lucrează 24/7, fără zile libere, și se scalează ușor pe măsură ce gama crește.",
          },
        ],
        outro:
          "Vrei să lansezi un magazin online în Moldova sau Transnistria și să începi să vinzi online — scrie-mi. În 15 minute discutăm gama, automatizarea necesară, termenul și prețul exact. Îți arăt magazine reale care funcționează din portofoliu.",
      },
    },
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function localize(post: BlogPost, lang: Lang): LocalizedPost {
  const c = post.i18n[lang] ?? post.i18n.ru;
  return {
    slug: post.slug,
    emoji: post.emoji,
    date: post.date,
    title: c.title,
    excerpt: c.excerpt,
    readTime: c.readTime,
    intro: c.intro,
    sections: c.sections,
    outro: c.outro,
    cta: { label: c.ctaLabel, href: post.ctaHref },
  };
}

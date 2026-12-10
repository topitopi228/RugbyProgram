// @ts-nocheck
import React from 'react';
import { useLanguage } from '../../components/LanguageUtils';
import HeroSection from './components/HeroSection';
import NewsSection from './components/NewsSection';
import ContactPartnersSection from '../../components/ContactPartnersSection';

const NewsPage = () => {
    const { language } = useLanguage();

    const translations = {
        UA: {
            title: 'Новини',
            news: [
                {
                    id: 2,
                    date: '16 Червня 2025',
                    title: 'Відбір найкращих кандидатів',
                    description: 'У м. Хмельницький пройшов відбірковий етап, де було відібрано найперспективніших гравців з усієї України для участі у збірній команді.',
                    expense: '300'
                },
                {
                    id: 1,
                    date: '7 Квітня 2025',
                    title: 'Перша перемога в Турнірі',
                    description: 'Наша команда здобула першу перемогу на міжнародному турнірі в м. Гдиня, Польща. Це історична подія для нашої збірної!',
                    expense: '10500'
                },
                {
                    id: 3,
                    date: '10 Липня 2025',
                    title: 'Друге міжнародне НТЗ',
                    description: 'Команда відвідала міжнародний тренувальний табір, де мала можливість змагатися з командами з-за кордону та покращити свою майстерність.',
                    expense: '8000'
                },
                {
                    id: 4,
                    date: '26 липня 2025',
                    title: 'Збірники взяли участь у НТЗ в Закарпатті',
                    description: 'Наші гравці взяли участь у спільних тренувальних зборах з командами Закарпаття. Було проведено низку товариських матчів та спільних тренувань.',
                    expense: '1500'
                },
                {
                    id: 5,
                    date: '19 Серпня 2025',
                    title: 'Завершення НТЗ на Драгобраті',
                    description: 'Успішно завершилися навчально-тренувальні збори на гірському курорті Драгобрат. Команда провела інтенсивні тренування на висоті, що дозволило значно покращити фізичну підготовку гравців.',
                    expense: '5800'
                },
                {
                    id: 6,
                    date: '13 Жовтня 2025',
                    title: 'Відбірковий етап у Хмельницькому',
                    description: 'У Хмельницькому відбувся відбірковий етап для формування юнацької збірної України з регбі-7 серед гравців 2010-2011 р.н. Під час одноденного турніру було виявлено найперспективніших гравців з різних регіонів України через серію ігрових тестів та оцінювання технічних показників.',
                    expense: '300',
                    image: '/news1.webp'
                },

                {
                    id: 7,
                    date: '8 Листопада 2025',
                    title: 'Кандидати в збірну України з регбі-7 U16 завершили чемпіонат України з регбі-15',
                    description: 'Команда Хмельницького посіла 1 місце на чемпіонаті України з регбі-15 серед юнацьких команд. Збірна Київської області виборола срібні нагороди, а команда зі Львова замкнула трійку призерів. Цей турнір став важливим етапом у підготовці до міжнародних змагань.',
                    expense: '0',
                    image: '/news7.webp'
                },
                {
                    id: 8,
                    date: '19-25 Листопада 2025',
                    title: 'Найважливіше НТЗ у Грузії',
                    description: 'Збірна України U16 з регбі-7 успішно завершила інтенсивний навчально-тренувальний збір у м. Батумі, Грузія. За участю провідних іноземних тренерів команда провела тренування з техніки, тактики, фізичної підготовки та психологічного тренінгу.',
                    expense: '15700',
                    image: '/news8.webp'
                },
                {
                    id: 9,
                    date: '22-23 Грудня 2025',
                    title: 'Тренувальні збори у Хмельницькому',
                    description: 'У Хмельницькому відбулися навчально-тренувальні збори, під час яких збірна України U16 провела серію тренувальних матчів проти команди U17. Ці товариські ігри стали важливим етапом підготовки молодших гравців, дозволивши їм отримати цінний досвід гри проти старших та досвідченіших суперників. Інтенсивні тренування та практичні матчі допомогли команді покращити тактичну взаємодію та підвищити рівень майстерності.',
                    expense: '300',
                    image: '/news9.webp'
                },
                {
                    id: 10,
                    date: '30 Січня - 9 Лютого 2026',
                    title: 'Успішна подорож тренерів до Нової Зеландії',
                    description: 'Тренери збірної України U16 проводять навчальний збір на базі NZCIS та IRANZ в Новій Зеландії для підвищення тренерської кваліфікації. Дякуємо NZCIS та IRANZ за підтримку і можливість професійного розвитку.',
                    expense: '8100',
                    image: '/newzealand.webp'
                },
                {
                    id: 11,
                    date: '12-16 Лютого 2026',
                    title: 'Участь у міжнародному турнірі Lisbon 7s',
                    description: 'Збірна України U16 з регбі-7 успішно взяла участь у престижному міжнародному турнірі Lisbon 7s у Португалії. Наші гравці отримали цінний досвід змагань з найсильнішими командами Європи, показали високий рівень підготовки та командної взаємодії.',
                    expense: '9700',
                    image: '/news11.webp'
                },
                {
                    id: 12,
                    date: '5-6 Березня 2026',
                    title: 'Тест-матч збірних U-16 проти U-18',
                    description: 'З 5 по 6 березня у місті Хмельницький були проведені тест-матчі юнацьких збірних України з Регбі-7 між командами U-16 та U-18. Збірні команди проводять підготовку до участі в міжнародних змаганнях, зокрема до етапів Чемпіонату Європи з регбі-7 серед юнацьких команд. За підсумками тестових матчів команди показали хороші результати. Після ігор тренерські штаби провели детальний розбір матчів, зробили необхідні висновки та продовжують працювати над покращенням індивідуальних і командних навичок гравців перед майбутніми турнірами.',
                    expense: '300',
                    image: '/news12.webp'
                },
                {
                    id: 13,
                    date: '20-23 Березня 2026',
                    title: 'Збори гравців сутички в Ужгороді',
                    description: 'Семеро гравців сутички юнацької збірної України з регбі провели чотириденні навчально-тренувальні збори в місті Ужгород. Упродовж зборів відпрацьовували ліфт, гру в повітрі, командну взаємодію та комунікацію. Команда суттєво додала в зіграності й стала ще більш згуртованою. Збори пройшли під керівництвом тренера Максима Дулі, менеджера Марцела Цитряка та лікаря Олександра Ткаченка. Усі учасники відпрацювали на максимум — потужно, дисципліновано та з повною віддачею.',
                    expense: '750',
                    image: '/media28.webp'
                },
                {
                    id: 14,
                    date: '21-23 Квітня 2026',
                    title: 'Завершено тренувальні збори в Сутички',
                    description: 'Успішно завершилися навчально-тренувальні збори гравців сутички збірної України U16 з регбі-7. Упродовж трьох днів команда працювала над покращенням техніки виконання стандартних положень, зокрема схватів та коридорів. Особлива увага приділялася синхронізації дій гравців  та відпрацюванню тактичних схем. Збори пройшли в інтенсивному режимі з повною віддачею від кожного учасника.',
                    expense: '750',
                    image: '/news14.webp'
                },
                {
                    id: 15,
                    date: '4-9 Квітня 2026',
                    title: 'Навчально-тренувальні збори гравців віяла у Гдині',
                    description: 'З 4 по 9 квітня відбулись навчально-тренувальні збори у 4 гравців віяла юнацької національної збірної команди України з регбі-7 Ю-16. Збори проходили у місті Гдиня (Республіка Польща) та були зосереджені на індивідуальному розвитку гравців: відпрацюванні техніки передачі м\'яча, початкового удару, а також розвитку індивідуальних здібностей. Кожен із гравців максимально використав цю можливість - усі залишились задоволені, зробили для себе важливі висновки, покращили свої навички та піднялись на новий рівень. Це ще один крок вперед і важливий досвід, який наближає нас до великих досягнень.',
                    expense: '1600',
                    image: '/news15.webp'
                },
                {
                    id: 17,
                    date: '26 Травня - 3 Червня 2026',
                    title: 'Перемога в Кремі (Італія)',
                    description: 'Збірна України U16 з регбі-7 тріумфально виступила на міжнародному турнірі в Кремі (Італія). Наша команда посіла 1 місце серед 5 команд-учасниць турніру, не зазнавши жодної поразки протягом усього змагання, продемонструвавши високий рівень гри, дисципліну та командну взаємодію. Протягом перебування в Італії хлопці здобули безцінний міжнародний досвід, зіграли з сильними європейськими командами та показали характер і майстерність.\n' +
                        '\n' +
                        'Окрім матчів, під час перебування в Італії було проведено декілька спільних тренувань з італійськими командами, зокрема Crema Rugby. Під час цих занять тренери та гравці обох сторін обмінялися досвідом, методиками підготовки та підходами до розвитку молодих спортсменів. \n' +
                        '\n' +
                        'Поїздка стала важливим кроком не лише у спортивному розвитку команди, а й у зміцненні міжнародних зв’язків. Турнір у Кремі став яскравим прикладом того, як спорт об’єднує молодь різних країн та сприяє розвитку дружніх відносин між спортивними спільнотами.',
                    expense: '9325',
                    image: '/news17.webp'
                },
                {
                    id: 16,
                    date: '1-7 Травня 2026',
                    title: 'Завершено НТЗ у Гдині - команда готова до Кремони',
                    description: 'У місті Гдиня завершилися дуже продуктивні навчально-тренувальні збори, які стали важливим етапом підготовки нашої команди до майбутнього турніру в місті Кремона. Протягом зборів команда активно працювала над захисними діями, реалізацією простору, технічними аспектами гри та розвитком нейрошвидкості. Хлопці отримали багато нових знань, підняли рівень індивідуальної майстерності та почали значно краще бачити й читати ігрові ситуації на полі. Особливо цінним став досвід роботи зі шотландським тренером, який поділився важливими тонкощами регбі та допоміг команді дивитися на гру під іншим кутом. Щиро дякуємо йому за професіоналізм і внесок у розвиток команди. Також у межах збору ми провели спаринги проти Arka Gdynia U18 та здобули впевнені перемоги у всіх трьох матчах. Дякуємо всім тренерам, організаторам, партнерам і кожному, хто долучився до цього збору. Попереду нові виклики, нові емоції та нові перемоги!',
                    expense: '9500',
                    image: '/news16.webp'
                },
                {
                    id: 18,
                    date: '15-17 червня 2026',
                    title: 'збір-перегляд кандидатів у збірну',
                    description: 'Проводиться відбір гравців для збірної України на виїзд у Клагенфурт.\n' +
                        'Відбір кандидатів до збірної здійснюється серед спортсменів 2010–2011 р.н. зі всіх клубів України.\n' +
                        'Метою відбору є формування розширеного списку гравців, які розглядаються до складу збірної та подальшого залучення до роботи з національною командою.\n' +
                        'У рамках відбору буде оцінюватися рівень підготовки спортсменів та їх готовність до участі у міжнародному виїзді.\n' +
                        'Це можливість для гравців з усієї країни проявити себе та претендувати на місце у складі збірної України.',
                    expense: '300',
                    image: '/news16.webp'
                },{
                    id: 19,
                    date: '18-21 червня 2026',
                    title: 'Перемога на United World Games ',
                    description: 'Збірна команда України U-16 з регбі-7 стала переможцем міжнародного турніру United World Games 2026, який відбувся у місті Клагенфурт (Австрія).\n' +
                        '\n' +
                        'United World Games є одним із найбільших молодіжних спортивних турнірів Європи та щороку об’єднує тисячі спортсменів із десятків країн світу. У 2026 році турнір зібрав понад 8 000 учасників, які змагалися у різних видах спорту на спортивних аренах федеральної землі Каринтія.\n' +
                        '\n' +
                        'Українська делегація, представлена збірними командами України U-16 та U-18 з регбі-7, стала єдиним представником України на цих змаганнях.\n' +
                        '\n' +
                        'Збірна України U-16 впевнено пройшла турнірну дистанцію без жодної поразки. На груповому етапі українські регбісти здобули перемоги над командами Wassenaar (Нідерланди) — 63:0, Zagrebacki Ragbi Savez (Хорватія) — 53:3, Sporto Gimnazija «Vairas» (Литва) — 26:0 та Vienna Celtic (Австрія) — 33:0.\n' +
                        '\n' +
                        'У півфіналі українська команда перемогла AS Rugby Morges (Швейцарія) з рахунком 56:0, а у фінальному матчі здолала Westcoast Warriors (Нідерланди) — 47:0 та стала володарем золотих нагород турніру.\n' +
                        '\n' +
                        'За підсумками шести матчів збірна України U-16 набрала 278 очок та пропустила лише 3, продемонструвавши високий рівень підготовки та командної взаємодії.\n' +
                        '\n' +
                        'Участь у United World Games стала важливим етапом міжнародної змагальної практики для українських спортсменів, сприяла розвитку спортивних та культурних зв’язків із представниками інших країн, а також стала черговою нагодою гідно представити Україну на міжнародній спортивній арені.',
                    expense: '14 100',
                    image: '/news19.webp'
                },
                {
                    id: 20,
                    date: '3-7 Серпня 2026',
                    title: 'Завершено НТЗ гравців віяла у Гдині',
                    description: 'Успішно завершилися індивідуальні навчально-тренувальні збори 7 гравців віяла юнацької збірної України U-17 з регбі-7 у місті Гдиня, Польща. Протягом п\'яти днів гравці активно працювали над розвитком індивідуальних навичок: техніки передачі м\'яча, початкових ударів, швидкості прийняття рішень та реалізації простору. Кожен гравець показав значний прогрес та підняв свою гру на новий рівень. Ці збори стали важливим етапом підготовки до майбутніх змагань.',
                    expense: '6200',
                    image: '/news20.webp'
                },

                {
                    id: 22,
                    date: '17-21 Вересня 2026',
                    title: 'Завершено НТЗ гравців сутички в Ужгороді',
                    description: 'Успішно завершилися навчально-тренувальні збори гравців сутички юнацької збірної України з регбі-7 у місті Ужгород. Склад збору — 14 кандидатів. Протягом п\'яти днів спортсмени активно працювали над удосконаленням техніки виконання стандартних положень, зокрема схватів та коридорів. Основна увага була приділена індивідуальній технічній підготовці, синхронізації дій гравців сутички та відпрацюванню тактичних схем.',
                    expense: '1300',
                    image: '/news29.webp'
                },
                {
                    id: 23,
                    date: '12-21 Жовтня 2026',
                    title: 'Завершено міжнародні навчально-тренувальні збори в Батумі',
                    description: 'У Батумі завершилися навчально-тренувальні збори збірної U18, які стали важливим етапом підготовки до майбутнього чемпіоншипу. Протягом зборів гравці працювали над удосконаленням технічних і тактичних навичок, командною взаємодією та підвищенням ігрової майстерності. Особливо важливим стало залучення до тренувального процесу гравців 2009 року народження, які отримали можливість проявити себе та здобути цінний досвід у складі команди.\n\nВажливою частиною підготовки стала участь у міжнародному турнірі в місті Поті, де наша команда зустрілася з місцевими колективами та за підсумками змагань виборола перше місце! Ця перемога стала результатом наполегливої роботи гравців, злагоджених командних дій і прагнення досягати найвищих результатів.\n\nЗавершення зборів у Грузії ознаменувало початок нового етапу підготовки — до чемпіонату Європи-2027 з регбі-7, який відбудеться в місті Прага. Попереду багато роботи, нові виклики та відповідальні матчі, до яких команда готуватиметься з максимальною віддачею.\n\nДякуємо всім тренерам, організаторам, партнерам і кожному, хто долучився до проведення зборів та підтримує розвиток українського регбі. Продовжуємо працювати, ставити перед собою амбітні цілі та гідно представляти Україну на міжнародній арені!',
                    expense: '12900',
                    image: '/news30.webp'
                },
                {
                    id: 24,
                    date: '29 Листопада - 9 Грудня 2026',
                    title: 'Завершено міжнародні навчально-тренувальні збори в Баку',
                    description: 'У місті Баку (Азербайджан) завершилися міжнародні навчально-тренувальні збори юнацької національної збірної команди України з регбі-7 U16. Цей етап став одним із ключових у підготовці команди до міжнародного сезону 2027 року. Упродовж семи днів спортсмени працювали за насиченою програмою: техніка, тактика, фізична та психологічна підготовка. Було заплановано контрольні матчі та спільні тренування з грузинськими командами. Дякуємо всім, хто долучився до організації зборів і підтримує розвиток українського регбі!',
                    expense: '16 900',
                    image: '/baku.webp'
                }

            ]
        },
        EN: {
            title: 'News',
            news: [
    {
        id: 2,
        date: 'June 16, 2025',
        title: 'Selection of the Best Candidates',
        description: 'A selection stage was held in Khmelnytskyi where the most promising players from all over Ukraine were selected to join the national team.',
        expense: '300'
    },
    {
        id: 1,
        date: 'April 7, 2025',
        title: 'First Tournament Victory',
        description: 'Our team achieved its first victory at the international tournament in Gdynia, Poland. This is a historic event for our national team!',
        expense: '10500'
    },
    {
        id: 3,
        date: 'July 10, 2025',
        title: 'Second International Training Camp',
        description: 'The team attended an international training camp where they had the opportunity to compete with teams from abroad and improve their skills.',
        expense: '8000'
    },
    {
        id: 4,
        date: 'July 26, 2025',
        title: 'Team Participated in Training Camp in Zakarpattia',
        description: 'Our players participated in joint training sessions with Zakarpattia teams, including friendly matches and combined training sessions.',
        expense: '1500'
    },
    {
        id: 5,
        date: 'August 19, 2025',
        title: 'Completion of Training Camp in Drahobrat',
        description: 'The training camp at the Drahobrat mountain resort was successfully completed. The team conducted intensive high-altitude training, which significantly improved the players\' physical condition.',
        expense: '5800'
    },
    {
        id: 6,
        date: 'October 13, 2025',
        title: 'Selection Stage in Khmelnytskyi',
        description: 'A selection stage was held in Khmelnytskyi to form the Ukrainian U16 rugby-7 national team for players born in 2010-2011. During the one-day tournament, the most promising players from different regions of Ukraine were identified through a series of game tests and technical assessments.',
        expense: '300',
        image: '/news1.webp'
    },
    {
        id: 7,
        date: 'November 8, 2025',
        title: 'Candidates for the Ukrainian Rugby-7 U16 Team Completed the Ukrainian Rugby-15 Championship',
        description: 'The Khmelnytskyi team took 1st place at the Ukrainian Rugby-15 Championship among youth teams. The Kyiv region team won silver medals, and the Lviv team finished third. This tournament was an important stage in preparation for international competitions.',
        expense: '300',
        image: '/news7.webp'
    },
    {
        id: 8,
        date: 'November 19-25, 2025',
        title: 'Key Training Camp in Georgia',
        description: 'The Ukrainian U16 rugby-7 national team successfully completed an intensive training camp in Batumi, Georgia. With leading foreign coaches, the team conducted training sessions on technique, tactics, physical conditioning, and psychological preparation.',
        expense: '15700',
        image: '/news8.webp'
    },
    {
        id: 9,
        date: 'December 22-23, 2025',
        title: 'Training Camp in Khmelnytskyi',
        description: 'A training camp was held in Khmelnytskyi where the Ukrainian U16 national team played a series of practice matches against the U17 team. These friendly games became an important stage in the preparation of younger players, allowing them to gain valuable experience playing against older and more experienced opponents. Intensive training and practice matches helped the team improve tactical coordination and enhance their skill level.',
        expense: '300',
        image: '/news9.webp'
    },
    {
        id: 10,
        date: 'January 30 - February 9, 2026',
        title: 'Successful Coaches\' Trip to New Zealand',
        description: 'Ukrainian U16 national team coaches are conducting a training camp at NZCIS and IRANZ base in New Zealand for coaching qualification enhancement. We thank NZCIS and IRANZ for their support and opportunity for professional development.',
        expense: '8100',
        image: '/newzealand.webp'
    },
    {
        id: 11,
        date: 'February 12-16, 2026',
        title: 'Participation in Lisbon 7s International Tournament',
        description: 'Ukraine U16 rugby-7 national team successfully participated in the prestigious Lisbon 7s international tournament in Portugal. Our players gained valuable experience competing with the strongest teams in Europe, demonstrating high level of preparation and team coordination.',
        expense: '9700',
        image: '/news11.webp'
    },
    {
        id: 12,
        date: 'March 5-6, 2026',
        title: 'U-16 vs U-18 Test Match',
        description: 'From March 5 to 6, test matches of Ukrainian youth Rugby-7 national teams between U-16 and U-18 teams were held in Khmelnytskyi. The national teams are preparing for international competitions, particularly for the European Rugby-7 Championship stages among youth teams. Based on the test match results, the teams showed good performance. After the games, the coaching staff conducted a detailed match analysis, drew necessary conclusions, and continue to work on improving individual and team skills of players before upcoming tournaments.',
        expense: '300',
        image: '/news12.webp'
    },
    {
        id: 13,
        date: 'March 20-23, 2026',
        title: 'Forward Players Training Camp in Uzhhorod',
        description: 'Seven forward players of the Ukrainian youth rugby national team completed a four-day training camp in Uzhhorod. During the camp, they practiced lineouts, aerial play, team coordination, and communication. The team significantly improved their cohesion and became even more united. The camp was conducted under the leadership of coach Maksym Dulia, manager Martsel Tsytriak, and team doctor Oleksandr Tkachenko. All participants worked to the maximum — powerfully, disciplined, and with complete dedication.',
        expense: '750',
        image: '/media28.webp'
    },
    {
        id: 14,
        date: 'April 21-23, 2026',
        title: 'Forward Training Camp Completed',
        description: 'The forward players training camp of Ukraine U16 rugby-7 national team has been successfully completed. For three days, the team worked on improving the technique of set pieces, particularly scrums and lineouts. Special attention was paid to synchronizing the actions of front row players and practicing tactical schemes. The camp was held in intensive mode with full dedication from each participant.',
        expense: '750',
        image: '/news14.webp'
    },
    {
        id: 15,
        date: 'April 4-9, 2026',
        title: 'Back Line Players Training Camp in Gdynia',
        description: 'From April 4 to 9, a training camp was held for 4 back line players of the Ukrainian youth rugby-7 U-16 national team. The camp took place in Gdynia (Republic of Poland) and focused on individual player development: practicing ball passing technique, kick-off, and developing individual abilities. Each player made the most of this opportunity - everyone was satisfied, drew important conclusions, improved their skills and reached a new level. This is another step forward and important experience that brings us closer to great achievements.',
        expense: '1600',
        image: '/news15.webp'
    },
                {
                    id: 17,
                    date: 'May 26 - June 3, 2026',
                    title: 'Victory in Crema (Italy)',
                    description: 'The Ukrainian U16 rugby-7 national team performed triumphantly at the international tournament in Crema, Italy. Our team took 1st place, demonstrating a high level of play and team coordination. During the week of the tournament, the boys gained invaluable international experience, played against strong European teams, and showed character and skill.',
                    expense: '9325',
                    image: '/news17.webp'
                },
    {
        id: 16,
        date: 'May 1-7, 2026',
        title: 'Training Camp in Gdynia Completed - Team Ready for Cremona',
        description: 'A highly productive training camp concluded in Gdynia, which became an important stage in our team\'s preparation for the upcoming tournament in Cremona. Throughout the camp, the team actively worked on defensive actions, space utilization, technical aspects of the game, and neurocognitive speed development. The players gained a lot of new knowledge, raised their individual skill level, and started to see and read game situations on the field much better. Particularly valuable was the experience of working with a Scottish coach who shared important rugby nuances and helped the team look at the game from a different angle. We sincerely thank him for his professionalism and contribution to the team\'s development. Also, during the camp, we played friendly matches against Arka Gdynia U18 and secured confident victories in all three matches. We thank all the coaches, organizers, partners, and everyone who contributed to this camp. New challenges, new emotions, and new victories are ahead!',
        expense: '9500',
        image: '/news16.webp'
    },{
                    id: 18,
                    date: '15-17 june 2026',
                    title: 'Selection of players for the Ukraine national team for the trip to Klagenfurt is underway.',
                    description: 'The selection of candidates for the national team is being carried out among athletes born in 2010–2011 from all clubs across Ukraine.\n' +
                        'The purpose of the selection is to form an extended list of players who will be considered for the national team squad and for further involvement in the work with the national team.\n' +
                        'As part of the selection process, the level of athletes’ preparation and their readiness to participate in the international trip will be evaluated.\n' +
                        'This is an opportunity for players from all over the country to show themselves and compete for a place in the Ukraine national team.',
                    expense: '300',
                    image: '/news16.webp'
                },{
                    id: 19,
                    date: '18-21 june 2026',
                    title: 'Victory at the United World Games',
                    description: 'The Ukraine U-16 rugby-7 national team became the winner of the United World Games 2026 international tournament, held in Klagenfurt, Austria.\n' +
                        'The United World Games is one of the largest youth sports tournaments in Europe and brings together thousands of athletes from dozens of countries every year. In 2026, the tournament gathered over 8,000 participants who competed in various sports at venues across the federal state of Carinthia.\n' +
                        'The Ukrainian delegation, represented by the U-16 and U-18 national rugby-7 teams, was the only representative of Ukraine at these competitions.\n' +
                        'The Ukraine U-16 team confidently went through the entire tournament without a single defeat. In the group stage, the Ukrainian rugby players secured victories over Wassenaar (Netherlands) — 63:0, Zagrebacki Ragbi Savez (Croatia) — 53:3, Sporto Gimnazija «Vairas» (Lithuania) — 26:0, and Vienna Celtic (Austria) — 33:0.\n' +
                        'In the semi-final, the Ukrainian team defeated AS Rugby Morges (Switzerland) with a score of 56:0, and in the final match, they beat Westcoast Warriors (Netherlands) — 47:0, becoming the champions of the tournament.\n' +
                        'Over six matches, the Ukraine U-16 team scored 278 points and conceded only 3, demonstrating a high level of preparation and team coordination.\n' +
                        'Participation in the United World Games became an important stage of international competitive practice for Ukrainian athletes, contributed to the development of sports and cultural ties with representatives of other countries, and was another opportunity to proudly represent Ukraine on the international sports arena.',
                    expense: '14 100',
                    image: '/news19.webp'
                },
                {
                    id: 20,
                    date: 'August 3-7, 2026',
                    title: 'Back Line Players Training Camp in Gdynia Completed',
                    description: 'Individual training camp for 7 back line players of the Ukrainian U-17 rugby-7 national team successfully concluded in Gdynia, Poland. Over five days, players actively worked on developing individual skills: ball passing technique, kick-offs, decision-making speed, and space utilization. Each player showed significant progress and raised their game to a new level. This training camp became an important stage in preparation for future competitions.',
                    expense: '6200',
                    image: '/news20.webp'
                },
                {
                    id: 22,
                    date: 'September 17-21, 2026',
                    title: 'Forwards Training Camp in Uzhhorod Completed',
                    description: 'The forwards training camp of the Ukrainian youth rugby-7 national team successfully concluded in Uzhhorod, with a squad of 14 candidates. Over five days, athletes actively worked on improving set-piece technique, particularly scrums and lineouts. Main focus was on individual technical preparation, synchronization of forward pack actions, and practicing tactical schemes.',
                    expense: '1300',
                    image: '/news29.webp'
                },
                {
                    id: 23,
                    date: 'October 12-21, 2026',
                    title: 'International Training Camp in Batumi Completed',
                    description: 'In Batumi, our team\'s training camp has concluded, which became an important stage of preparation for future international competitions. During the camp, players worked on improving technical and tactical skills, team interaction, and enhancing game mastery. Particularly important was the inclusion of players born in 2009 in the training process, who had the opportunity to prove themselves and gain valuable experience as part of the team.\n\nAn important part of the preparation was participation in an international tournament in Poti, where our team met local teams and won first place in the competition! This victory was the result of the players\' hard work, coordinated team actions, and the drive to achieve the highest results.\n\nThe completion of the camp in Georgia marked the beginning of a new stage of preparation — for the European Championship 2027 in rugby-7, which will take place in Prague. Ahead is a lot of work, new challenges, and responsible matches for which the team will prepare with maximum dedication.\n\nWe thank all the coaches, organizers, partners, and everyone who contributed to the camp and supports the development of Ukrainian rugby. We continue to work, set ambitious goals, and represent Ukraine worthily on the international stage!',
                    expense: '12900',
                    image: '/news30.webp'
                },
                {
                    id: 24,
                    date: 'November 29 - December 9, 2026',
                    title: 'International Training Camp in Baku Completed',
                    description: 'The international training camp of the Ukraine U16 Rugby-7 National Team has concluded in Baku, Azerbaijan. This stage became one of the key steps in the team\'s preparation for the 2027 international season. Over seven days, the athletes followed an intensive programme covering technique, tactics, physical and psychological preparation. Test matches and joint training sessions with Georgian teams were planned. We thank everyone who contributed to the organisation of the camp and supports the development of Ukrainian rugby!',
                    expense: '16 900',
                    image: '/baku.webp'
                }
]
        },
        HUN: {
            title: 'Hírek',
            news: [
    {
        id: 2,
        date: '2025. június 16.',
        title: 'A legjobb játékosok kiválasztása',
        description: 'Kijevben lezajlott a válogató, ahol Ukrajna legígéretesebb játékosait válogatták be a válogatottba.',
        expense: '300'
    },
    {
        id: 1,
        date: '2025. április 7.',
        title: 'Első győzelem a versenyen',
        description: 'Csapatunk megszerezte első győzelmét a lengyelországi Gdyniában megrendezett nemzetközi versenyen. Történelmi pillanat a válogatottunk számára!',
        expense: '10500'
    },
    {
        id: 3,
        date: '2025. július 10.',
        title: 'Második nemzetközi edzőtábor',
        description: 'A csapat nemzetközi edzőtáborban vett részt, ahol külföldi csapatok ellen versenyezhettek, és fejleszthették tudásukat.',
        expense: '8000'
    },
    {
        id: 4,
        date: '2025. július 26.',
        title: 'Edzőtábor részvétel Kárpátalján',
        description: 'Játékosaink részt vettek közös edzéseken a Kárpátaljai csapatokkal, barátságos mérkőzéseket és közös edzéseket tartva.',
        expense: '1500'
    },
    {
        id: 5,
        date: '2025. augusztus 19.',
        title: 'Sikeres edzőtábor a Drahobrat hegyen',
        description: 'Sikeresen befejeződött a kiemelkedő edzőtábor a Drahobrat hegyi üdülőhelyen, ahol a csapat intenzív magassági edzéseket folytatott.',
        expense: '5800'
    },
    {
        id: 6,
        date: '2025. október 13.',
        title: 'Válogatás Hmelnickijben',
        description: 'Hmelnickijben megtartották a válogatási szakaszt az ukrán U16-os rögbi-7 válogatott összeállítására a 2010-2011-ben született játékosok számára. Az egynapos torna során azonosították Ukrajna különböző régióiból a legtehetségesebb játékosokat játéktesztek és technikai értékelések révén.',
        expense: '300',
        image: '/news1.webp'
    },
    {
        id: 7,
        date: '2025. november 8.',
        title: 'Az ukrán U16-os rögbi-7 válogatott jelöltjei befejezték az ukrán rögbi-15 bajnokságot',
        description: 'A Hmelnickij csapat az első helyen végzett az ukrán U16-os rögbi-15 bajnokságon. A Kijevi terület csapata ezüstérmet szerzett, a Lvivi csapat pedig a harmadik helyen végzett. Ez a verseny fontos lépés volt a nemzetközi versenyekre való felkészülésben.',
        expense: '300',
        image: '/news7.webp'
    },
    {
        id: 8,
        date: '2025. november 19-25.',
        title: 'Legfontosabb edzőtábor Grúziában',
        description: 'Az ukrán U16-os rögbi-7 válogatott sikeresen befejezte az intenzív edzőtábort Batumiban, Grúziában. Vezető külföldi edzők irányításával a csapat technikai, taktikai, fizikai felkészítési és pszichológiai edzéseket tartott.',
        expense: '15700',
        image: '/news8.webp'
    },
    {
        id: 9,
        date: '2025. december 22-23.',
        title: 'Edzőtábor Hmelnickijben',
        description: 'Hmelnickijben edzőtábort tartottak, ahol az ukrán U16-os válogatott edzőmérkőzéseket játszott az U17-es csapat ellen. Ezek a barátságos játékok fontos szakaszt jelentettek a fiatalabb játékosok felkészítésében, lehetővé téve számukra, hogy értékes tapasztalatot szerezzenek idősebb és tapasztaltabb ellenfelek ellen játszva. Az intenzív edzések és gyakorló mérkőzések segítették a csapatot a taktikai koordináció javításában és a képességek szintjének emelésében.',
        expense: '300',
        image: '/news9.webp'
    },
    {
        id: 10,
        date: '2026. január 30. - február 9.',
        title: 'Sikeres edzői utazás Új-Zélandra',
        description: 'Az ukrán U16-os válogatott edzői oktatási tábort tartanak az NZCIS és IRANZ bázisán Új-Zélandon az edzői képességek fejlesztésére. Köszönjük az NZCIS és IRANZ-nak a támogatást és a szakmai fejlődés lehetőségét.',
        expense: '8100',
        image: '/newzealand.webp'
    },
    {
        id: 11,
        date: '2026. február 12-16.',
        title: 'Részvétel a Lisbon 7s nemzetközi tornán',
        description: 'Az ukrán U16-os rögbi-7 válogatott sikeresen részt vett a rangos Lisbon 7s nemzetközi tornán Portugáliában. Játékosaink értékes tapasztalatot szereztek Európa legerősebb csapataival való versengésben, magas szintű felkészültséget és csapatkoordinációt mutatva.',
        expense: '9700',
        image: '/news11.webp'
    },
    {
        id: 12,
        date: '2026. március 5-6.',
        title: 'U-16 vs U-18 tesztmérkőzés',
        description: 'Március 5-6 között tesztmérkőzéseket tartottak az ukrán ifjúsági rögbi-7 válogatottak között U-16 és U-18 csapatok között Hmelnickijben. A válogatottak nemzetközi versenyekre készülnek, különösen az ifjúsági csapatok közötti Európa rögbi-7 bajnokság szakaszaira. A tesztmérkőzések eredményei alapján a csapatok jó teljesítményt mutattak. A játékok után az edzői stáb részletes mérkőzéselemzést végzett, levonta a szükséges következtetéseket, és folytatja a játékosok egyéni és csapatképességeinek fejlesztését a közelgő tornák előtt.',
        expense: '300',
        image: '/news12.webp'
    },
    {
        id: 13,
        date: '2026. március 20-23.',
        title: 'Csatárjátékosok edzőtábora Ungvárott',
        description: 'Az ukrán ifjúsági rögbi válogatott hét csatárjátékosa négynapos edzőtábort teljesített Ungvárott. A tábor során gyakorolták a bedobásokat, a levegőben való játékot, a csapatkoordinációt és a kommunikációt. A csapat jelentősen javította az összhangjukat és még egységesebbé vált. Az edzőtábort Maksym Dulia edző, Martsel Tsytriak menedzser és Olekszandr Tkachenko csapatorvos irányításával tartották. Minden résztvevő maximálisan dolgozott — erőteljesen, fegyelmezetten és teljes elkötelezettséggel.',
        expense: '750',
        image: '/media28.webp'
    },
    {
        id: 14,
        date: '2026. április 21-23.',
        title: 'Csatár edzőtábor befejezve',
        description: 'Sikeresen befejeződött az ukrán U16-os rögbi-7 válogatott csatárjátékosainak edzőtábora. Három napig a csapat a standard helyzetek technikájának javításán dolgozott, különösen a scrumok és bedobások terén. Különös figyelmet fordítottak az első sor játékosainak szinkronizálására és a taktikai sémák gyakorlására. Az edzőtábor intenzív üzemmódban zajlott, minden résztvevő teljes elkötelezettségével.',
        expense: '750',
        image: '/news14.webp'
    },
    {
        id: 15,
        date: '2026. április 4-9.',
        title: 'Hátvédjátékosok edzőtábora Gdyniában',
        description: 'Április 4-9 között edzőtábort tartottak az ukrán ifjúsági rögbi-7 U-16 válogatott 4 hátvédjátékosa számára. Az edzőtábor Gdyniában (Lengyel Köztársaság) zajlott, és a játékosok egyéni fejlesztésére összpontosított: a labdaátadás technikájának gyakorlására, a kezdőrúgásra, valamint az egyéni képességek fejlesztésére. Minden játékos maximálisan kihasználta ezt a lehetőséget - mindenki elégedett volt, fontos következtetéseket vont le, javította készségeit és új szintre lépett. Ez újabb előrelépés és fontos tapasztalat, amely közelebb visz minket a nagy eredményekhez.',
        expense: '1600',
        image: '/news15.webp'
    },
                {
                    id: 17,
                    date: '2026. május 26. - június 3.',
                    title: 'Győzelem Crema (Olaszország)',
                    description: 'Az ukrán U16-os rögbi-7 válogatott diadalmasan szerepelt a cremonai nemzetközi tornán Olaszországban. Csapatunk az 1. helyen végzett, magas szintű játékot és csapatkoordinációt mutatva. A torna hetében a fiúk felbecsülhetetlen nemzetközi tapasztalatot szereztek, erős európai csapatok ellen játszottak, és jellemet és képességet mutattak.',
                    expense: '9325',
                    image: '/news17.webp'
                },
    {
        id: 16,
        date: '2026. május 1-7.',
        title: 'Gdyniai edzőtábor befejezve - csapat készen áll Cremonára',
        description: 'Gdyniában befejeződött egy rendkívül produktív edzőtábor, amely fontos szakasz volt csapatunk felkészítésében a közelgő cremonai tornára. A tábor során a csapat aktívan dolgozott a védekező akciókon, a tér kihasználásán, a játék technikai szempontjain és a neuro-sebesség fejlesztésén. A játékosok rengeteg új tudást szereztek, megemelték egyéni képességeik szintjét, és sokkal jobban kezdték látni és olvasni a játékhelyzeteket a pályán. Különösen értékes volt a skót edzővel való munka tapasztalata, aki fontos rögbi finomságokat osztott meg, és segített a csapatnak más szemszögből nézni a játékot. Őszintén köszönjük neki a professzionalizmust és a csapat fejlődéséhez való hozzájárulást. A tábor keretében barátságos mérkőzéseket játszottunk az Arka Gdynia U18 ellen, és mindhárom meccsen magabiztos győzelmet arattunk. Köszönjük minden edzőnek, szervezőnek, partnernek és mindenkinek, aki hozzájárult ehhez a táborhoz. Új kihívások, új érzelmek és új győzelmek várnak ránk!',
        expense: '9500',
        image: '/news16.webp'
    },{
                    id: 18,
                    date: '15-17 june 2026',
                    title: 'Folyamatban van a játékosok kiválasztása az ukrán válogatottba a klagenfurti útra.',
                    description: 'A válogatott jelöltjeinek kiválasztása 2010–2011-ben született sportolók közül zajlik Ukrajna összes klubjából.\n' +
                        'A kiválasztás célja egy bővebb játékoslista összeállítása, akik bekerülhetnek a válogatott keretébe, és később bekapcsolódhatnak a nemzeti csapat munkájába.\n' +
                        'A kiválasztás során értékelik a sportolók felkészültségi szintjét és felkészültségüket a nemzetközi útra való részvételre.\n' +
                        'Ez lehetőség a játékosoknak az egész országból, hogy megmutassák magukat és pályázzanak a helyre az ukrán válogatottban.',
                    expense: '300',
                    image: '/news16.webp'
                }
                ,{
                    id: 19,
                    date: '18-21 june 2026',
                    title: 'Győzelem a United World Gamesen',
                    description: 'Az ukrán U-16-os rögbi-7 válogatott a United World Games 2026 nemzetközi torna győztese lett, amelyet Klagenfurtban (Ausztria) rendeztek meg.\n' +
                        'A United World Games Európa egyik legnagyobb ifjúsági sporteseménye, amely minden évben több ezer sportolót vonz több tucat országból. 2026-ban a torna több mint 8000 résztvevőt gyűjtött össze, akik különböző sportágakban versenyeztek Karintia szövetségi tartomány sportlétesítményeiben.\n' +
                        'Az ukrán delegáció, amelyet az U-16-os és U-18-as rögbi-7 válogatottak képviseltek, Ukrajna egyetlen képviselője volt a versenyen.\n' +
                        'Az ukrán U-16-os csapat magabiztosan teljesítette a tornát egyetlen vereség nélkül. A csoportkörben az ukrán rögbisek győzelmet arattak a Wassenaar (Hollandia) — 63:0, Zagrebacki Ragbi Savez (Horvátország) — 53:3, Sporto Gimnazija «Vairas» (Litvánia) — 26:0 és Vienna Celtic (Ausztria) — 33:0 csapatok ellen.\n' +
                        'Az elődöntőben az ukrán csapat 56:0-ra győzte le az AS Rugby Morges (Svájc) csapatát, a döntőben pedig 47:0-ra győzte le a Westcoast Warriors (Hollandia) csapatát, így a torna bajnoka lett.\n' +
                        'Hat mérkőzés során az ukrán U-16-os válogatott 278 pontot szerzett és mindössze 3-at kapott, magas szintű felkészültséget és csapatmunkát mutatva.\n' +
                        'A United World Gamesen való részvétel fontos állomás volt az ukrán sportolók nemzetközi versenyszakmai gyakorlatában, hozzájárult a sport- és kulturális kapcsolatok fejlesztéséhez más országok képviselőivel, valamint újabb lehetőség volt arra, hogy méltó módon képviseljék Ukrajnát a nemzetközi sportarénán.',
                    expense: '14 100',
                    image: '/news19.webp'
                },
                {
                    id: 20,
                    date: '2026. augusztus 3-7.',
                    title: 'Hátvédjátékosok edzőtábora Gdyniában befejezve',
                    description: 'Sikeresen befejeződött az egyedi edzőtábor 7 hátvédjátékos számára az ukrán U-17-es rögbi-7 válogatottból Gdyniában, Lengyelországban. Öt nap alatt a játékosok aktívan dolgoztak az egyedi képességek fejlesztésén: labdaátadási technika, kezdőrúgások, döntéshozatal sebessége és a tér kihasználása. Minden játékos jelentős fejlődést mutatott és új szintre emelte játékát. Ez az edzőtábor fontos szakasz volt a jövőbeli versenyek előkészítésében.',
                    expense: '6200',
                    image: '/news20.webp'
                },

                {
                    id: 22,
                    date: '2026. szeptember 17-21.',
                    title: 'Előjátékosok edzőtábora Ungváron befejezve',
                    description: 'Sikeresen befejeződött az ukrán ifjúsági rögbi-7 válogatott előjátékosainak edzőtábora Ungváron, 14 jelölttel. Öt nap alatt a sportolók aktívan dolgoztak a standard helyzetek technikájának tökéletesítésén, különösen a scrumok és lineoutok terén. A fő hangsúly az egyéni technikai felkészítésen, az előjátékosok cselekvéseinek szinkronizálásán és a taktikai sémák gyakorlásán volt.',
                    expense: '1300',
                    image: 'news29.webp'
                },
                {
                    id: 23,
                    date: '2026. október 12-21.',
                    title: 'Nemzetközi edzőtábor Batumiban befejezve',
                    description: 'Batumban befejeződött csapatunk edzőtábora, amely fontos szakasz volt a jövőbeli nemzetközi versenyekre való felkészülésben. A tábor során a játékosok a technikai és taktikai készségek, a csapatmunka és a játéktudás javításán dolgoztak. Különösen fontos volt a 2009-ben született játékosok bevonása a edzési folyamatba, akik lehetőséget kaptak a bizonyításra és értékes tapasztalatot szereztek a csapat részeként.\n\nA felkészülés fontos része volt a részvétel egy nemzetközi tornán Potiban, ahol csapatunk találkozott a helyi csapatokkal és a verseny eredményeként első helyezést ért el! Ez a győzelem a játékosok kemény munkájának, a koordinált csapatmunkának és a legmagasabb eredmények elérésére való törekvésnek volt az eredménye.\n\nA grúziai tábor befejezése egy új felkészülési szakasz kezdetét jelölte — a 2027-es rögbi-7 Európa-bajnokságra, amely Prágában kerül megrendezésre. Előttünk sok munka, új kihívások és felelős mérkőzések állnak, amelyekre a csapat maximális elkötelezettséggel készül.\n\nKöszönjük minden edzőnek, szervezőnek, partnernek és mindenkinek, aki hozzájárult a tábor megszervezéséhez és támogatja az ukrán rögbi fejlődését. Folytatjuk a munkát, ambiciózus célokat tűzünk ki és méltóképpen képviseljük Ukrajnát a nemzetközi színpadon!',
                    expense: '12900',
                    image: '/news30.webp'
                },
                {
                    id: 24,
                    date: '2026. november 29. - december 9.',
                    title: 'Befejeződött a nemzetközi edzőtábor Bakuban',
                    description: 'Bakuban (Azerbajdzsán) befejeződött az ukrán U16-os rögbi-7-es válogatott nemzetközi edzőtábora. Ez a szakasz a 2027-es nemzetközi szezonra való felkészülés egyik kulcsfontosságú lépése volt. Hét nap alatt a sportolók intenzív programot teljesítettek: technika, taktika, fizikai és pszichológiai felkészítés. Ellenőrző mérkőzéseket és közös edzéseket terveztek grúz csapatokkal. Köszönjük mindenkinek, aki hozzájárult a tábor megszervezéséhez és támogatja az ukrán rögbi fejlődését!',
                    expense: '16 900',
                    image: '/baku.webp'
                }
]
        }
    };

    const t = translations[language];

    return (
        <div className="min-h-screen bg-black text-white">
            <HeroSection language={language} title={t.title} />
            <NewsSection news={t.news} language={language} />
            <ContactPartnersSection language={language} />
        </div>
    );
};

export default NewsPage;

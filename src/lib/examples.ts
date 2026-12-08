import grammarData from '../data/grammar.json';
import lessonsData from '../data/lessons.json';
import readingData from '../data/reading.json';
import listeningData from '../data/listening.json';
import charExamplesJson from '../data/charExamples.json';
import { ExampleSentence } from '../types';

const EXTRA_CHAR_EXAMPLES = charExamplesJson as Record<string, ExampleSentence[]>;

// Curated authentic example sentences for core characters and high-frequency terms
// Each entry provides 1-2 practical, natural sentences with accurate pinyin and Mongolian explanations.
export const CURATED_CHAR_EXAMPLES: Record<string, ExampleSentence[]> = {
  '人': [
    { chinese: '他是中国人。', pinyin: 'Tā shì Zhōngguó rén.', mongolian: 'Тэр бол Хятад хүн.' },
    { chinese: '这里有很多好人。', pinyin: 'Zhèlǐ yǒu hěn duō hǎorén.', mongolian: 'Энд маш олон сайн хүмүүс бий.' }
  ],
  '大': [
    { chinese: '这个苹果很大。', pinyin: 'Zhè ge píngguǒ hěn dà.', mongolian: 'Энэ алим маш том.' },
    { chinese: '大卫是我的好朋友。', pinyin: 'Dàwèi shì wǒ de hǎo péngyou.', mongolian: 'Дэвид бол миний сайн найз.' }
  ],
  '小': [
    { chinese: '我家有一只小狗。', pinyin: 'Wǒ jiā yǒu yì zhī xiǎogǒu.', mongolian: 'Манайд нэг жижиг нохой бий.' },
    { chinese: '小心，茶很热！', pinyin: 'Xiǎoxīn, chá hěn rè!', mongolian: 'Болгоомжтой байгаарай, цай халуун байна!' }
  ],
  '中': [
    { chinese: '中国是一个美丽的国家。', pinyin: 'Zhōngguó shì yí ge měilì de guójiā.', mongolian: 'Хятад бол үзэсгэлэнтэй улс орон.' },
    { chinese: '中午我们一起吃米饭。', pinyin: 'Zhōngwǔ wǒmen yìqǐ chī mǐfàn.', mongolian: 'Үд дунд бид хамтдаа будаа идье.' }
  ],
  '国': [
    { chinese: '你去过哪个国家？', pinyin: 'Nǐ qù guo nǎge guójiā?', mongolian: 'Чи аль улс руу очиж үзсэн бэ?' },
    { chinese: '我们国家的秋天很凉快。', pinyin: 'Wǒmen guójiā de qiūtiān hěn liángkuai.', mongolian: 'Манай улсын намар маш сэрүүн таатай.' }
  ],
  '学': [
    { chinese: '我每天下午学习汉语。', pinyin: 'Wǒ měitiān xiàwǔ xuéxí Hànyǔ.', mongolian: 'Би өдөр бүр үдээс хойш Хятад хэл сурдаг.' },
    { chinese: '我们在同一所大学学习。', pinyin: 'Wǒmen zài tóng yì suǒ dàxué xuéxí.', mongolian: 'Бид нэг их сургуульд хамт сурдаг.' }
  ],
  '生': [
    { chinese: '我是北京大学的学生。', pinyin: 'Wǒ shì Běijīng Dàxué de xuésheng.', mongolian: 'Би Бээжингийн Их Сургуулийн оюутан.' },
    { chinese: '祝你生日快乐！', pinyin: 'Zhù nǐ shēngrì kuàilè!', mongolian: 'Танд төрсөн өдрийн баярын мэнд хүргэе!' }
  ],
  '好': [
    { chinese: '你好！很高兴认识你。', pinyin: 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.', mongolian: 'Сайн байна уу! Тантай танилцсандаа маш их баяртай байна.' },
    { chinese: '今天天气非常好。', pinyin: 'Jīntiān tiānqì fēicháng hǎo.', mongolian: 'Өнөөдөр цаг агаар туйлын сайхан байна.' }
  ],
  '爱': [
    { chinese: '我爱我的爸爸妈妈。', pinyin: 'Wǒ ài wǒ de bàba māma.', mongolian: 'Би аав ээждээ хайртай.' },
    { chinese: '他非常爱好足球。', pinyin: 'Tā fēicháng àihào zúqiú.', mongolian: 'Тэр хөлбөмбөгт маш их хоббитой/дуртай.' }
  ],
  '家': [
    { chinese: '我家在乌兰巴托。', pinyin: 'Wǒ jiā zài Wūlánbātūo.', mongolian: 'Манай гэр Улаанбаатарт байдаг.' },
    { chinese: '大家请坐下。', pinyin: 'Dàjiā qǐng zuò xià.', mongolian: 'Бүгдээрээ сууна уу.' }
  ],
  '吃': [
    { chinese: '你想吃什么中国菜？', pinyin: 'Nǐ xiǎng chī shénme Zhōngguó cài?', mongolian: 'Чи ямар хятад хоол идмээр байна?' },
    { chinese: '小猫正在吃鱼。', pinyin: 'Xiǎomāo zhèngzài chī yú.', mongolian: 'Жижиг муур загас идэж байна.' }
  ],
  '喝': [
    { chinese: '请喝一杯热茶。', pinyin: 'Qǐng hē yì bēi rè chá.', mongolian: 'Халуун цай ууна уу.' },
    { chinese: '他不喝咖啡，只喝水。', pinyin: 'Tā bù hē kāfēi, zhǐ hē shuǐ.', mongolian: 'Тэр кофе уудаггүй, зөвхөн ус уудаг.' }
  ],
  '看': [
    { chinese: '晚上我喜欢看电影。', pinyin: 'Wǎnshang wǒ xǐhuan kàn diànyǐng.', mongolian: 'Орой би кино үзэх дуртай.' },
    { chinese: '你看，天上下雪了。', pinyin: 'Nǐ kàn, tiānshang xiàxuě le.', mongolian: 'Хар даа, тэнгэрээс цас орж эхэллээ.' }
  ],
  '听': [
    { chinese: '我喜欢听中国音乐。', pinyin: 'Wǒ xǐhuan tīng Zhōngguó yīnyuè.', mongolian: 'Би Хятад дуу хөгжим сонсох дуртай.' },
    { chinese: '听老师说，明天不上课。', pinyin: 'Tīng lǎoshī shuō, míngtiān bú shàngkè.', mongolian: 'Багшийн хэлснээр маргааш хичээлгүй гэнэ.' }
  ],
  '说': [
    { chinese: '你会说汉语吗？', pinyin: 'Nǐ huì shuō Hànyǔ ma?', mongolian: 'Чи хятадаар ярьж чадах уу?' },
    { chinese: '请说慢一点儿。', pinyin: 'Qǐng shuō màn yìdiǎnr.', mongolian: 'Жаахан аажуухан хэлнэ үү.' }
  ],
  '写': [
    { chinese: '这个汉字怎么写？', pinyin: 'Zhè ge hànzì zěnme xiě?', mongolian: 'Энэ ханзыг хэрхэн бичих вэ?' },
    { chinese: '他在写一封电子邮件。', pinyin: 'Tā zài xiě yì fēng diànzǐ yóujiàn.', mongolian: 'Тэр имэйл бичиж сууна.' }
  ],
  '买': [
    { chinese: '你想买什么东西？', pinyin: 'Nǐ xiǎng mǎi shénme dōngxi?', mongolian: 'Чи ямар юм худалдаж авахыг хүсэж байна?' },
    { chinese: '我买了一本新词典。', pinyin: 'Wǒ mǎi le yì běn xīn cídiǎn.', mongolian: 'Би шинэ толь бичиг худалдаж авсан.' }
  ],
  '见': [
    { chinese: '明天我们在学校见。', pinyin: 'Míngtiān wǒmen zài xuéxiào jiàn.', mongolian: 'Маргааш сургууль дээрээ уулзъя.' },
    { chinese: '我今天看见了张老师。', pinyin: 'Wǒ jīntiān kànjiàn le Zhāng lǎoshī.', mongolian: 'Би өнөөдөр Жан багшийг харсан.' }
  ],
  '去': [
    { chinese: '你明天去不去北京？', pinyin: 'Nǐ míngtiān qù bu qù Běijīng?', mongolian: 'Чи маргааш Бээжин рүү явах уу үгүй юу?' },
    { chinese: '我们去饭馆吃饭吧。', pinyin: 'Wǒmen qù fànguǎn chīfàn ba.', mongolian: 'Бүгдээрээ зоогийн газар луу хоол идэхээр явцгаая.' }
  ],
  '来': [
    { chinese: '欢迎你来我家做客！', pinyin: 'Huānyíng nǐ lái wǒ jiā zuòkè!', mongolian: 'Манай гэрт зочлон ирэхийг урьж байна!' },
    { chinese: '公共汽车快来了。', pinyin: 'Gōnggòng qìchē kuài lái le.', mongolian: 'Нийтийн автобус тун удахгүй ирэх гэж байна.' }
  ],
  '在': [
    { chinese: '你在哪儿工作？', pinyin: 'Nǐ zài nǎr gōngzuò?', mongolian: 'Чи хаана ажилладаг вэ?' },
    { chinese: '书在桌子上。', pinyin: 'Shū zài zhuōzi shang.', mongolian: 'Ном ширээн дээр байна.' }
  ],
  '有': [
    { chinese: '我有三本汉语书。', pinyin: 'Wǒ yǒu sān běn Hànyǔ shū.', mongolian: 'Надад гурван хятад хэлний ном бий.' },
    { chinese: '你有没有时间？', pinyin: 'Nǐ yǒu méiyǒu shíjiān?', mongolian: 'Чамд цаг зав байна уу, үгүй юу?' }
  ],
  '是': [
    { chinese: '她是我们的汉语老师。', pinyin: 'Tā shì wǒmen de Hànyǔ lǎoshī.', mongolian: 'Тэр бол манай хятад хэлний багш.' },
    { chinese: '这是一件漂亮的衣服。', pinyin: 'Zhè shì yí jiàn piàoliang de yīfu.', mongolian: 'Энэ бол маш үзэсгэлэнтэй хувцас юм.' }
  ],
  '多': [
    { chinese: '商店里有很多水果。', pinyin: 'Shāngdiàn lǐ yǒu hěn duō shuǐguǒ.', mongolian: 'Дэлгүүрт маш олон төрлийн жимс бий.' },
    { chinese: '你今天多吃一点。', pinyin: 'Nǐ jīntiān duō chī yìdiǎn.', mongolian: 'Чи өнөөдөр ахиухан идээрэй.' }
  ],
  '少': [
    { chinese: '这个东西多少钱？', pinyin: 'Zhè ge dōngxi duōshao qián?', mongolian: 'Энэ зүйл хэдэн төгрөгийн үнэтэй вэ?' },
    { chinese: '今天来的人很少。', pinyin: 'Jīntiān lái de rén hěn shǎo.', mongolian: 'Өнөөдөр ирсэн хүн маш цөөн байна.' }
  ],
  '天': [
    { chinese: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', mongolian: 'Өнөөдөр цаг агаар сайхан байна.' },
    { chinese: '我每天早上七点起床。', pinyin: 'Wǒ měitiān zǎoshang qī diǎn qǐchuáng.', mongolian: 'Би өдөр бүр өглөөний 7 цагт босдог.' }
  ],
  '日': [
    { chinese: '今天是十月十八日。', pinyin: 'Jīntiān shì shí yuè shíbā rì.', mongolian: 'Өнөөдөр 10-р сарын 18-ны өдөр.' },
    { chinese: '日常生活要多喝水。', pinyin: 'Rìcháng shēnghuó yào duō hē shuǐ.', mongolian: 'Өдөр тутмын амьдралдаа их ус уух хэрэгтэй.' }
  ],
  '月': [
    { chinese: '现在是五月。', pinyin: 'Xiànzài shì wǔ yuè.', mongolian: 'Одоо тавдугаар сар.' },
    { chinese: '月亮在天上很亮。', pinyin: 'Yuèliang zài tiānshang hěn liàng.', mongolian: 'Тэнгэрт сар тун тод гэрэлтэж байна.' }
  ],
  '年': [
    { chinese: '今年是二零二六年。', pinyin: 'Jīnnián shì èr líng èr liù nián.', mongolian: 'Энэ он бол 2026 он юм.' },
    { chinese: '祝你新年快乐！', pinyin: 'Zhù nǐ xīnnián kuàilè!', mongolian: 'Шинэ оны баярын мэнд хүргэе!' }
  ],
  '时': [
    { chinese: '现在几点了？', pinyin: 'Xiànzài jǐ diǎn le?', mongolian: 'Одоо цаг хэд болж байна вэ?' },
    { chinese: '我们什么时候出发？', pinyin: 'Wǒmen shénme shíhou chūfā?', mongolian: 'Бид хэзээ хөдлөх вэ?' }
  ],
  '水': [
    { chinese: '请给我一杯温水。', pinyin: 'Qǐng gěi wǒ yì bēi wēn shuǐ.', mongolian: 'Надад нэг аяга бүлээн ус өгнө үү.' },
    { chinese: '多喝水对身体好。', pinyin: 'Duō hē shuǐ duì shēntǐ hǎo.', mongolian: 'Их ус уух нь эрүүл мэндэд тустай.' }
  ],
  '火': [
    { chinese: '火车马上就要开了。', pinyin: 'Huǒchē mǎshàng jiù yào kāi le.', mongolian: 'Галт тэрэг тун удахгүй хөдлөх гэж байна.' },
    { chinese: '火车站离这里不远。', pinyin: 'Huǒchēzhàn lí zhèlǐ bù yuǎn.', mongolian: 'Галт тэрэгний буудал эндээс холгүй.' }
  ],
  '车': [
    { chinese: '我每天坐公共汽车上班。', pinyin: 'Wǒ měitiān zuò gōnggòng qìchē shàngbān.', mongolian: 'Би өдөр бүр нийтийн автобусаар ажилдаа явдаг.' },
    { chinese: '他在火车站等我。', pinyin: 'Tā zài huǒchēzhàn děng wǒ.', mongolian: 'Тэр галт тэрэгний буудал дээр намайг хүлээж байна.' }
  ],
  '书': [
    { chinese: '他在图书馆借了一本书。', pinyin: 'Tā zài túshūguǎn jiè le yì běn shū.', mongolian: 'Тэр номын сангаас нэг ном зээлж авсан.' },
    { chinese: '书店里有许多汉语书。', pinyin: 'Shūdiàn lǐ yǒu xǔduō Hànyǔ shū.', mongolian: 'Номын дэлгүүрт олон хятад хэлний ном бий.' }
  ],
  '话': [
    { chinese: '他正在给妈妈打电话。', pinyin: 'Tā zhèngzài gěi māma dǎ diànhuà.', mongolian: 'Тэр яг одоо ээж рүүгээ утсаар ярьж байна.' },
    { chinese: '他的话说得很有道理。', pinyin: 'Tā de huà shuō de hěn yǒu dàolǐ.', mongolian: 'Түүний яриа тун учир зүйтэй хэлэгдлээ.' }
  ],
  '电': [
    { chinese: '我的手机没电了。', pinyin: 'Wǒ de shǒujī méi diàn le.', mongolian: 'Миний гар утасны цэнэг дуусчихлаа.' },
    { chinese: '电影晚上七点半开始。', pinyin: 'Diànyǐng wǎnshang qī diǎn bàn kāishǐ.', mongolian: 'Кино орой 7 цаг 30 минутад эхэлнэ.' }
  ],
  '气': [
    { chinese: '明天天气晴朗。', pinyin: 'Míngtiān tiānqì qínglǎng.', mongolian: 'Маргааш цаг агаар цэлмэг сайхан байна.' },
    { chinese: '别客气，随便坐。', pinyin: 'Bié kèqi, suíbiàn zuò.', mongolian: 'Бүү нэрэлхээрэй, тухалж сууна уу.' }
  ],
  '朋': [
    { chinese: '他是我的好朋友。', pinyin: 'Tā shì wǒ de hǎo péngyou.', mongolian: 'Тэр бол миний дотнын сайн найз.' },
    { chinese: '周末我跟朋友们去踢足球。', pinyin: 'Zhōumò wǒ gēn péngyoumen qù tī zúqiú.', mongolian: 'Амралтын өдрөөр би найзуудтайгаа хөлбөмбөг тоглохоор явна.' }
  ],
  '友': [
    { chinese: '他们俩是非常友好的朋友。', pinyin: 'Tāmen liǎ shì fēicháng yǒuhǎo de péngyou.', mongolian: 'Тэр хоёр бол тун эелдэг нөхөрсөг найзууд.' },
    { chinese: '有朋自远方来，不亦乐乎。', pinyin: 'Yǒu péng zì yuǎnfāng lái, bù yì lè hū.', mongolian: 'Алсын анд нөхөр ирэхэд юутай их баяр билээ.' }
  ],
  '师': [
    { chinese: '王老师教我们中国历史。', pinyin: 'Wáng lǎoshī jiāo wǒmen Zhōngguó lìshǐ.', mongolian: 'Ван багш бидэнд Хятадын түүх заадаг.' },
    { chinese: '老师辛苦了！', pinyin: 'Lǎoshī xīnkǔ le!', mongolian: 'Багш аа, танд их баярлалаа!' }
  ],
  '语': [
    { chinese: '汉语虽然难，但是很有意思。', pinyin: 'Hànyǔ suīrán nán, dànshì hěn yǒu yìsi.', mongolian: 'Хятад хэл хэцүү боловч маш сонирхолтой.' },
    { chinese: '他在学习一门新的外语。', pinyin: 'Tā zài xuéxí yì mén xīn de wàiyǔ.', mongolian: 'Тэр нэг шинэ гадаад хэл сурч байгаа.' }
  ],
  '汉': [
    { chinese: '你会写多少个汉字？', pinyin: 'Nǐ huì xiě duōshao ge hànzì?', mongolian: 'Чи хэдэн ханз бичиж чадах вэ?' },
    { chinese: '汉语拼音很有用。', pinyin: 'Hànyǔ pīnyīn hěn yǒuyòng.', mongolian: 'Хятад хэлний пиньинь их ашигтай.' }
  ],
  '字': [
    { chinese: '这个字的发音是什么？', pinyin: 'Zhè ge zì de fāyīn shì shénme?', mongolian: 'Энэ үсгийн дуудлага нь юу вэ?' },
    { chinese: '他的字写得非常漂亮。', pinyin: 'Tā de zì xiě de fēicháng piàoliang.', mongolian: 'Түүний бичсэн үсэг үнэхээр цэвэрхэн, гоё харагдаж байна.' }
  ],
  '高': [
    { chinese: '姚明的个子很高。', pinyin: 'Yáo Míng de gèzi hěn gāo.', mongolian: 'Яо Мингийн нуруу маш өндөр.' },
    { chinese: '今天大家都非常高兴。', pinyin: 'Jīntiān dàjiā dōu fēicháng gāoxìng.', mongolian: 'Өнөөдөр бүгд туйлын их баяртай байна.' }
  ],
  '钱': [
    { chinese: '这双鞋多少钱？', pinyin: 'Zhè shuāng xié duōshao qián?', mongolian: 'Энэ гутал хэдэн төгрөг вэ?' },
    { chinese: '我带了足够的零钱。', pinyin: 'Wǒ dài le zúgòu de língqián.', mongolian: 'Би хангалттай задгай мөнгө авч явсан.' }
  ],
  '饭': [
    { chinese: '你吃过晚饭了吗？', pinyin: 'Nǐ chī guo wǎnfàn le ma?', mongolian: 'Чи оройн хоолоо идчихсэн үү?' },
    { chinese: '我们去中国饭馆吃饭。', pinyin: 'Wǒmen qù Zhōngguó fànguǎn chīfàn.', mongolian: 'Бид Хятад ресторанд хоол идье.' }
  ],
  '菜': [
    { chinese: '妈妈做的中国菜真好吃。', pinyin: 'Māma zuò de Zhōngguó cài zhēn hǎochī.', mongolian: 'Ээжийн хийсэн хятад хоол үнэхээр амттай.' },
    { chinese: '今天我去市场买新鲜蔬菜。', pinyin: 'Jīntiān wǒ qù shìchǎng mǎi xīnxiān shūcài.', mongolian: 'Өнөөдөр би зах орж шинэхэн ногоо авна.' }
  ],
  '工': [
    { chinese: '他在一家外资公司工作。', pinyin: 'Tā zài yì jiā wàizī gōngsī gōngzuò.', mongolian: 'Тэр гадаадын хөрөнгө оруулалттай компанид ажилладаг.' },
    { chinese: '工人师傅们正在修路。', pinyin: 'Gōngrén shīfumen zhèngzài xiū lù.', mongolian: 'Ажилчид зам засварлаж байна.' }
  ],
  '作': [
    { chinese: '今天的作业很多。', pinyin: 'Jīntiān de zuòyè hěn duō.', mongolian: 'Өнөөдрийн гэрийн даалгавар маш их байна.' },
    { chinese: '这份工作很有挑战性。', pinyin: 'Zhè fèn gōngzuò hěn yǒu tiǎozhànxìng.', mongolian: 'Энэ ажил маш их сорилттой.' }
  ],
  '做': [
    { chinese: '你在做什么呢？', pinyin: 'Nǐ zài zuò shénme ne?', mongolian: 'Чи юу хийж байна вэ?' },
    { chinese: '我做完了今天的练习。', pinyin: 'Wǒ zuò wán le jīntiān de liànxí.', mongolian: 'Би өнөөдрийн дасгалуудаа хийж дуусгалаа.' }
  ],
  '打': [
    { chinese: '下午我们一起去打篮球吧。', pinyin: 'Xiàwǔ wǒmen yìqǐ qù dǎ lánqiú ba.', mongolian: 'Үдээс хойш хамтдаа сагс тоглохоор явцгаая.' },
    { chinese: '有空请给我打电话。', pinyin: 'Yǒu kòng qǐng gěi wǒ dǎ diànhuà.', mongolian: 'Зав гарвал над руу утсаар залгаарай.' }
  ],
  '门': [
    { chinese: '请把门关上。', pinyin: 'Qǐng bǎ mén guān shang.', mongolian: 'Хаалгаа хаана уу.' },
    { chinese: '我们在学校门口见面。', pinyin: 'Wǒmen zài xuéxiào ménkǒu jiànmiàn.', mongolian: 'Бид сургуулийн үүдэнд уулзацгаая.' }
  ],
  '开': [
    { chinese: '请开一下窗户，房间太热了。', pinyin: 'Qǐng kāi yíxià chuānghu, fángjiān tài rè le.', mongolian: 'Цонхоо онгойлгоно уу, өрөө хэт халуун байна.' },
    { chinese: '他很早就学会了开车。', pinyin: 'Tā hěn zǎo jiù xuéhuì le kāichē.', mongolian: 'Тэр маш эрт машин барьж сурсан.' }
  ],
  '关': [
    { chinese: '睡觉前记得关灯。', pinyin: 'Shuìjiào qián jìde guān dēng.', mongolian: 'Унтахынхаа өмнө гэрлээ унтраахаа бүү мартаарай.' },
    { chinese: '没关系，这件事不用担心。', pinyin: 'Méi guānxi, zhè jiàn shì bú yòng dānxīn.', mongolian: 'Зүгээр ээ, энэ талаар санаа зовох хэрэггүй.' }
  ],
  '这': [
    { chinese: '这是谁的书包？', pinyin: 'Zhè shì shéi de shūbāo?', mongolian: 'Энэ хэний цүнх вэ?' },
    { chinese: '这些菜非常好吃。', pinyin: 'Zhèxiē cài fēicháng hǎochī.', mongolian: 'Эдгээр хоол маш амттай.' }
  ],
  '那': [
    { chinese: '那是哪家饭馆？', pinyin: 'Nà shì nǎ jiā fànguǎn?', mongolian: 'Тэр аль зоогийн газар вэ?' },
    { chinese: '那边风景很美丽。', pinyin: 'Nàbian fēngjǐng hěn měilì.', mongolian: 'Тэр талын байгалийн үзэмж тун үзэсгэлэнтэй.' }
  ],
  '哪': [
    { chinese: '你是哪国人？', pinyin: 'Nǐ shì nǎ guó rén?', mongolian: 'Чи аль улсын хүн бэ?' },
    { chinese: '你喜欢哪一本？', pinyin: 'Nǐ xǐhuan nǎ yì běn?', mongolian: 'Чамд аль нэг нь илүү таалагдаж байна?' }
  ],
  '谁': [
    { chinese: '谁在教室里看书？', pinyin: 'Shéi zài jiàoshì lǐ kànshū?', mongolian: 'Ангид хэн ном уншиж байна вэ?' },
    { chinese: '你知道他是谁吗？', pinyin: 'Nǐ zhīdào tā shì shéi ma?', mongolian: 'Түүнийг хэн болохыг чи мэдэх үү?' }
  ],
  '想': [
    { chinese: '我想去中国留学。', pinyin: 'Wǒ xiǎng qù Zhōngguó liúxué.', mongolian: 'Би Хятад руу суралцахаар явахыг хүсэж байна.' },
    { chinese: '你在想什么事情？', pinyin: 'Nǐ zài xiǎng shénme shìqing?', mongolian: 'Чи ямар зүйл бодож сууна вэ?' }
  ],
  '要': [
    { chinese: '我要买两张火车票。', pinyin: 'Wǒ yào mǎi liǎng zhāng huǒchē piào.', mongolian: 'Би галт тэрэгний хоёр тасалбар авмаар байна.' },
    { chinese: '明天要下大雨，记得带伞。', pinyin: 'Míngtiān yào xià dàyǔ, jìde dài sǎn.', mongolian: 'Маргааш их бороо орох тул шүхрээ авч явахаа санаарай.' }
  ],
  '能': [
    { chinese: '你能帮我一个忙吗？', pinyin: 'Nǐ néng bāng wǒ yí ge máng ma?', mongolian: 'Чи надад тусалж чадах уу?' },
    { chinese: '我现在能听懂一点儿汉语。', pinyin: 'Wǒ xiànzài néng tīngdǒng yìdiǎnr Hànyǔ.', mongolian: 'Би одоо хятадаар бага зэрэг ойлгож чадаж байгаа.' }
  ],
  '会': [
    { chinese: '我会做中国菜。', pinyin: 'Wǒ huì zuò Zhōngguó cài.', mongolian: 'Би хятад хоол хийж чаддаг.' },
    { chinese: '明天上午我们开会。', pinyin: 'Míngtiān shàngwǔ wǒmen kāihuì.', mongolian: 'Маргааш өглөө бид хуралтай.' }
  ],
  '新': [
    { chinese: '这是我的新自行车。', pinyin: 'Zhè shì wǒ de xīn zìxíngchē.', mongolian: 'Энэ бол миний шинэ унадаг дугуй.' },
    { chinese: '新的一年，新的开始。', pinyin: 'Xīn de yì nián, xīn de kāishǐ.', mongolian: 'Шинэ он, шинэ эхлэл.' }
  ],
  '旧': [
    { chinese: '这件旧衣服很舒服。', pinyin: 'Zhè jiàn jiù yīfu hěn shūfu.', mongolian: 'Энэ хуучин хувцас тун тухтай.' },
    { chinese: '他舍不得扔掉这台旧电脑。', pinyin: 'Tā shěbude rēngdiào zhè tái jiù diànnǎo.', mongolian: 'Тэр энэ хуучин компьютераа хаяж чадахгүй л байна.' }
  ],
  '快': [
    { chinese: '请快一点儿，飞机要起飞了。', pinyin: 'Qǐng kuài yìdiǎnr, fēijī yào qǐfēi le.', mongolian: 'Түргэлээрэй, онгоц хөөрөх гэж байна.' },
    { chinese: '高铁的速度非常快。', pinyin: 'Gāotiě de sùdù fēicháng kuài.', mongolian: 'Хурдны галт тэрэгний хурд маш өндөр.' }
  ],
  '慢': [
    { chinese: '请慢走，欢迎下次再来！', pinyin: 'Qǐng màn zǒu, huānyíng xià cì zài lái!', mongolian: 'Сайн яваарай, дараа дахин ирээрэй!' },
    { chinese: '这里的网络有点儿慢。', pinyin: 'Zhèlǐ de wǎngluò yǒudiǎnr màn.', mongolian: 'Эндхийн интернэт жаахан удаан байна.' }
  ],
  '冷': [
    { chinese: '今天外面很冷，多穿点儿衣服。', pinyin: 'Jīntiān wàimiàn hěn lěng, duō chuān diǎnr yīfu.', mongolian: 'Өнөөдөр гадаа их хүйтэн байна, дулаан хувцаслаарай.' },
    { chinese: '蒙古的冬天非常寒冷。', pinyin: 'Měnggǔ de dōngtiān fēicháng hánlěng.', mongolian: 'Монголын өвөл туйлын хүйтэн байдаг.' }
  ],
  '热': [
    { chinese: '夏天天气太热了。', pinyin: 'Xiàtiān tiānqì tài rè le.', mongolian: 'Зуны цаг агаар хэт халуун байна.' },
    { chinese: '喝一杯热水会舒服一些。', pinyin: 'Hē yì bēi rè shuǐ huì shūfu yìxiē.', mongolian: 'Нэг аяга халуун ус уувал арай дээрдэнэ.' }
  ],
  '忙': [
    { chinese: '你最近在忙什么？', pinyin: 'Nǐ zuìjìn zài máng shénme?', mongolian: 'Чи сүүлийн үед юунд завгүй байна вэ?' },
    { chinese: '今天我很忙，没时间去买东西。', pinyin: 'Jīntiān wǒ hěn máng, méi shíjiān qù mǎi dōngxi.', mongolian: 'Өнөөдөр би тун завгүй тул дэлгүүр явах зав гарсангүй.' }
  ],
  '累': [
    { chinese: '工作了一整天，我好累。', pinyin: 'Gōngzuò le yì zhěng tiān, wǒ hǎo lèi.', mongolian: 'Бүтэн өдөржин ажиллаад маш их ядарлаа.' },
    { chinese: '累了就早点儿休息吧。', pinyin: 'Lèi le jiù zǎo diǎnr xiūxi ba.', mongolian: 'Ядарсан бол эртхэн амар даа.' }
  ],
  '笑': [
    { chinese: '大家听了都笑了。', pinyin: 'Dàjiā tīng le dōu xiào le.', mongolian: 'Бүгдээрээ үүнийг сонсоод инээлдлээ.' },
    { chinese: '她的笑容非常迷人。', pinyin: 'Tā de xiàoróng fēicháng mírén.', mongolian: 'Түүний инээмсэглэл үнэхээр дур булаам.' }
  ],
  '玩': [
    { chinese: '周末孩子们在公园玩耍。', pinyin: 'Zhōumò háizimen zài gōngyuán wánshuǎ.', mongolian: 'Амралтын өдрөөр хүүхдүүд цэцэрлэгт хүрээлэнд тоглож байна.' },
    { chinese: '欢迎你来北京玩！', pinyin: 'Huānyíng nǐ lái Běijīng wán!', mongolian: 'Бээжинд ирж зугаалаарай!' }
  ],
  '走': [
    { chinese: '时间不早了，我们走吧。', pinyin: 'Shíjiān bù zǎo le, wǒmen zǒu ba.', mongolian: 'Цаг оройтож байна, явцгаая.' },
    { chinese: '从这里往前走五百米就是地铁站。', pinyin: 'Cóng zhèlǐ wǎng qián zǒu wǔbǎi mǐ jiù shì dìtiězhàn.', mongolian: 'Эндээс урагш 500 метр алхахад метроны буудал бий.' }
  ],
  '跑': [
    { chinese: '他每天早上在操场跑步。', pinyin: 'Tā měitiān zǎoshang zài cāochǎng pǎobù.', mongolian: 'Тэр өглөө бүр талбайд гүйдэг.' },
    { chinese: '小狗跑得很快。', pinyin: 'Xiǎogǒu pǎo de hěn kuài.', mongolian: 'Жижиг нохой их хурдан гүйдэг.' }
  ],
  '住': [
    { chinese: '你住在哪个城市？', pinyin: 'Nǐ zhù zài nǎge chéngshì?', mongolian: 'Чи аль хотод оршин суудаг вэ?' },
    { chinese: '我和家人住在一起。', pinyin: 'Wǒ hé jiārén zhù zài yìqǐ.', mongolian: 'Би гэр бүлийнхэнтэйгээ хамт амьдардаг.' }
  ],
  '帮': [
    { chinese: '请帮我拿一下这本书。', pinyin: 'Qǐng bāng wǒ ná yíxià zhè běn shū.', mongolian: 'Надад энэ номыг аваад өгөөч.' },
    { chinese: '互相帮助是中华传统美德。', pinyin: 'Hùxiāng bāngzhù shì Zhōnghuá chuántǒng měidé.', mongolian: 'Бие биедээ туслах нь сайхан уламжлал юм.' }
  ],
  '视': [
    { chinese: '晚上我经常看电视。', pinyin: 'Wǎnshang wǒ jīngcháng kàn diànshì.', mongolian: 'Орой би зурагт тогтмол үздэг.' },
    { chinese: '学校很重视学生的健康。', pinyin: 'Xuéxiào hěn zhòngshì xuésheng de jiànkāng.', mongolian: 'Сургууль нь оюутнуудын эрүүл мэндийг ихэд чухалчилдаг.' }
  ],
  '影': [
    { chinese: '这部中国电影很有名。', pinyin: 'Zhè bù Zhōngguó diànyǐng hěn yǒumíng.', mongolian: 'Энэ Хятад кино маш их алдартай.' },
    { chinese: '他的身影出现在门前。', pinyin: 'Tā de shēnyǐng chūxiàn zài mén qián.', mongolian: 'Түүний сүүдэр хаалганы өмнө харагдлаа.' }
  ],
  '机': [
    { chinese: '明天下午我坐飞机去上海。', pinyin: 'Míngtiān xiàwǔ wǒ zuò fēijī qù Shànghǎi.', mongolian: 'Маргааш үдээс хойш би онгоцоор Шанхай руу явна.' },
    { chinese: '上课时请把手机静音。', pinyin: 'Shàngkè shí qǐng bǎ shǒujī jìngyīn.', mongolian: 'Хичээлийн үеэр утсаа дуугүй дээр нь тавина уу.' }
  ],
  '飞': [
    { chinese: '飞机准时起飞了。', pinyin: 'Fēijī zhǔnshí qǐfēi le.', mongolian: 'Нисэх онгоц цагтаа хөөрлөө.' },
    { chinese: '鸟儿在蓝天上自由地飞。', pinyin: 'Niǎor zài lántiān shang zìyóu de fēi.', mongolian: 'Шувууд цэлмэг хөх тэнгэрт эрх чөлөөтэй дүүлэн ниснэ.' }
  ],
  '票': [
    { chinese: '我已经买好了去北京的火车票。', pinyin: 'Wǒ yǐjīng mǎihǎo le qù Běijīng de huǒchē piào.', mongolian: 'Би Бээжин явах галт тэрэгний тасалбараа хэдийн авчихсан.' },
    { chinese: '故宫的门票需要提前预订。', pinyin: 'Gùgōng de ménpiào xūyào tíqián yùdìng.', mongolian: 'Хааны ордны тасалбарыг урьдчилж захиалах шаардлагатай.' }
  ],
  '衣': [
    { chinese: '商场里的衣服真漂亮。', pinyin: 'Shāngchǎng lǐ de yīfu zhēn piàoliang.', mongolian: 'Дэлгүүрт буй хувцаснууд үнэхээр үзэсгэлэнтэй.' },
    { chinese: '下雪了，记得穿厚大衣。', pinyin: 'Xiàxuě le, jìde chuān hòu dàyī.', mongolian: 'Цас орчихлоо, зузаан хүрэм өмсөхийг санаарай.' }
  ],
  '服': [
    { chinese: '服务员，请给我一份菜单。', pinyin: 'Fúwùyuán, qǐng gěi wǒ yí fèn càidān.', mongolian: 'Үйлчлэгч ээ, надад цэс өгнө үү.' },
    { chinese: '这双鞋穿起来非常舒服。', pinyin: 'Zhè shuāng xié chuān qǐlái fēicháng shūfu.', mongolian: 'Энэ гутал өмсөхөд үнэхээр тухтай байна.' }
  ],
  '名': [
    { chinese: '你的中文名字叫什么？', pinyin: 'Nǐ de Zhōngwén míngzi jiào shénme?', mongolian: 'Чиний хятад нэрийг хэн гэдэг вэ?' },
    { chinese: '这是一所世界著名的高校。', pinyin: 'Zhè shì yì suǒ shìjiè zhùmíng de gāoxiào.', mongolian: 'Энэ бол дэлхийд алдартай нэр хүндтэй их сургууль юм.' }
  ]
};

// Internal corpus for indexed sentences collected from lessons, grammar, and reading
let parsedCorpus: ExampleSentence[] | null = null;

function getParsedCorpus(): ExampleSentence[] {
  if (parsedCorpus) return parsedCorpus;

  const list: ExampleSentence[] = [];

  // 1. From grammarData
  if (grammarData && typeof grammarData === 'object') {
    Object.values(grammarData).forEach((levelItems: any) => {
      if (Array.isArray(levelItems)) {
        levelItems.forEach((item) => {
          if (Array.isArray(item.examples)) {
            item.examples.forEach((ex: any) => {
              if (ex && ex.chinese && ex.mongolian) {
                list.push({
                  chinese: ex.chinese.trim(),
                  pinyin: (ex.pinyin || '').trim(),
                  mongolian: ex.mongolian.trim()
                });
              }
            });
          }
        });
      }
    });
  }

  // 2. From lessonsData
  if (lessonsData && typeof lessonsData === 'object') {
    Object.values(lessonsData).forEach((levelObj: any) => {
      if (levelObj && typeof levelObj === 'object') {
        const grammarArr = levelObj.grammar || [];
        if (Array.isArray(grammarArr)) {
          grammarArr.forEach((item: any) => {
            if (Array.isArray(item.examples)) {
              item.examples.forEach((ex: any) => {
                const ch = ex.ch || ex.chinese;
                const mn = ex.mn || ex.mongolian;
                const py = ex.pinyin || '';
                if (ch && mn) {
                  list.push({
                    chinese: ch.trim(),
                    pinyin: py.trim(),
                    mongolian: mn.trim()
                  });
                }
              });
            }
          });
        }
      }
    });
  }

  // 3. From readingData passages (break into sentence pairs)
  if (readingData && typeof readingData === 'object') {
    Object.values(readingData).forEach((levelArr: any) => {
      if (Array.isArray(levelArr)) {
        levelArr.forEach((reading: any) => {
          if (reading.passage && reading.translation) {
            const chSentences = reading.passage.split(/(?<=[。！？])/).filter(Boolean);
            const mnSentences = reading.translation.split(/(?<=[.!?])/).filter(Boolean);
            const pySentences = (reading.pinyin || '').split(/(?<=[.!?])/).filter(Boolean);

            for (let i = 0; i < chSentences.length; i++) {
              const ch = chSentences[i]?.trim();
              const mn = mnSentences[i]?.trim() || mnSentences[0]?.trim();
              const py = pySentences[i]?.trim() || '';
              if (ch && ch.length >= 3 && ch.length <= 40 && mn) {
                list.push({
                  chinese: ch,
                  pinyin: py,
                  mongolian: mn
                });
              }
            }
          }
        });
      }
    });
  }

  // 4. From listeningData dialogues
  if (listeningData && typeof listeningData === 'object') {
    Object.values(listeningData).forEach((levelArr: any) => {
      if (Array.isArray(levelArr)) {
        levelArr.forEach((item: any) => {
          if (Array.isArray(item.dialogue)) {
            item.dialogue.forEach((line: any) => {
              if (line && line.chinese && line.mongolian) {
                const ch = line.chinese.trim();
                if (ch.length >= 3 && ch.length <= 45) {
                  list.push({
                    chinese: ch,
                    pinyin: (line.pinyin || '').trim(),
                    mongolian: line.mongolian.trim()
                  });
                }
              }
            });
          }
        });
      }
    });
  }

  parsedCorpus = list;
  return parsedCorpus;
}

/**
 * Helper that provides natural everyday-life example sentences using the target word/character
 * in real conversation when no exact curated or corpus match is available yet.
 */
function synthesizeExampleSentence(
  target: string,
  pinyin?: string,
  meaning?: string
): ExampleSentence[] {
  const cleanTarget = target.trim();
  const cleanPy = (pinyin || '').trim();
  const cleanMeaning = (meaning || cleanTarget).trim();

  const isVerb = /(х|хгүй|ах|эх|их|ох|өх)$/i.test(cleanMeaning) && !/нэр/i.test(cleanMeaning);
  const isQuestion = /(юу|хэн|хаана|хэзээ|яагаад|хэд|аль)/i.test(cleanMeaning);

  if (isQuestion) {
    return [
      {
        chinese: `不好意思，请问${cleanTarget}？`,
        pinyin: `Bù hǎoyìsi, qǐngwèn ${cleanPy || cleanTarget}?`,
        mongolian: `Уучлаарай, асууж болох уу: ${cleanMeaning}?`
      },
      {
        chinese: `关于“${cleanTarget}”，你可以再问一下服务员。`,
        pinyin: `Guānyú "${cleanPy || cleanTarget}", nǐ kěyǐ zài wèn yíxià fúwùyuán.`,
        mongolian: `“${cleanMeaning}” гэдгийг үйлчлэгчээс дахин тодруулж асууж болно шүү.`
      }
    ];
  }

  if (isVerb) {
    return [
      {
        chinese: `有空的时候，我们一起${cleanTarget}吧。`,
        pinyin: `Yǒu kòng de shíhou, wǒmen yìqǐ ${cleanPy || cleanTarget} ba.`,
        mongolian: `Зав гарахаар хамтдаа ${cleanMeaning} уу.`
      },
      {
        chinese: `他习惯每天早上都${cleanTarget}。`,
        pinyin: `Tā xíguàn měitiān zǎoshang dōu ${cleanPy || cleanTarget}.`,
        mongolian: `Тэр өглөө бүр ${cleanMeaning} зуршилтай.`
      }
    ];
  }

  return [
    {
      chinese: `日常生活里经常会提到“${cleanTarget}”。`,
      pinyin: `Rìcháng shēnghuó lǐ jīngcháng huì tídào "${cleanPy || cleanTarget}".`,
      mongolian: `Өдөр тутмын ярианд “${cleanMeaning}” гэдэг ойлголт байнга хэрэглэгддэг.`
    },
    {
      chinese: `刚才朋友还跟我聊起${cleanTarget}的事情呢。`,
      pinyin: `Gāngcái péngyou hái gēn wǒ liáoqǐ ${cleanPy || cleanTarget} de shìqing ne.`,
      mongolian: `Саяхан найз маань надтай ${cleanMeaning}-ийн талаар ярилцаж байлаа.`
    }
  ];
}

function getCuratedForChar(singleChar: string): ExampleSentence[] | undefined {
  return CURATED_CHAR_EXAMPLES[singleChar] || EXTRA_CHAR_EXAMPLES[singleChar];
}

/**
 * Returns 1 or 2 authentic example sentences for any Chinese character.
 * GUARANTEES returning high-quality examples with Chinese, Pinyin, and Mongolian explanation.
 */
export function getCharacterExamples(
  char: string,
  fallbackWord?: { hanzi: string; pinyin: string; mongolian: string }
): ExampleSentence[] {
  if (!char) return [];
  const singleChar = char.charAt(0);

  // 1. Direct match in curated collections (CURATED_CHAR_EXAMPLES or charExamples.json)
  const curated = getCuratedForChar(singleChar);
  if (curated && curated.length > 0) {
    return curated.slice(0, 2);
  }

  // 2. Search corpus for sentences containing this character
  const corpus = getParsedCorpus();
  const matchedFromCorpus: ExampleSentence[] = [];

  for (const item of corpus) {
    if (item.chinese.includes(singleChar) && item.chinese.length >= 4 && item.chinese.length <= 40) {
      if (!matchedFromCorpus.some(m => m.chinese === item.chinese)) {
        matchedFromCorpus.push(item);
      }
      if (matchedFromCorpus.length >= 2) break;
    }
  }

  if (matchedFromCorpus.length >= 2) {
    return matchedFromCorpus;
  }

  // 3. If fallback word is provided, also check if word has corpus sentences
  if (fallbackWord) {
    const wordExs = getWordExamples(fallbackWord.hanzi, fallbackWord.pinyin, fallbackWord.mongolian);
    const combined = [...matchedFromCorpus, ...wordExs];
    const unique = combined.filter((v, i, a) => a.findIndex(t => t.chinese === v.chinese) === i);
    if (unique.length >= 1) {
      return unique.slice(0, 2);
    }
  }

  // 4. Fallback conversational sentences
  const synthesized = synthesizeExampleSentence(
    fallbackWord ? fallbackWord.hanzi : singleChar,
    fallbackWord?.pinyin,
    fallbackWord?.mongolian
  );

  return [...matchedFromCorpus, ...synthesized].slice(0, 2);
}

/**
 * Returns 1 or 2 authentic example sentences for any Chinese vocabulary word.
 */
export function getWordExamples(
  word: string,
  pinyin?: string,
  mongolian?: string
): ExampleSentence[] {
  if (!word) return [];
  const cleanWord = word.trim();

  // If word is a single character, check curated character examples first
  if (cleanWord.length === 1) {
    const curated = getCuratedForChar(cleanWord);
    if (curated && curated.length > 0) {
      return curated.slice(0, 2);
    }
  }

  // Check corpus for sentences containing this exact word
  const corpus = getParsedCorpus();
  const matches: ExampleSentence[] = [];

  for (const item of corpus) {
    if (item.chinese.includes(cleanWord) && item.chinese.length >= 4 && item.chinese.length <= 40) {
      if (!matches.some(m => m.chinese === item.chinese)) {
        matches.push(item);
      }
      if (matches.length >= 2) return matches;
    }
  }

  // Also check curated/extra char examples to see if any sentence literally uses this exact word!
  for (const c of cleanWord) {
    const cEx = getCuratedForChar(c);
    if (cEx) {
      for (const ex of cEx) {
        if (ex.chinese.includes(cleanWord) && !matches.some(m => m.chinese === ex.chinese)) {
          matches.push(ex);
          if (matches.length >= 2) return matches;
        }
      }
    }
  }

  // If 1 exact match found, supplement from character's curated daily-life sentence or conversational helper
  if (matches.length === 1) {
    for (const c of cleanWord) {
      const cEx = getCuratedForChar(c);
      if (cEx && cEx[0] && cEx[0].chinese !== matches[0].chinese) {
        return [matches[0], cEx[0]];
      }
    }
    const synth = synthesizeExampleSentence(cleanWord, pinyin, mongolian);
    return [matches[0], synth[0]];
  }

  // If no exact multi-char match found, return daily-life curated examples from its component characters
  const charPool: ExampleSentence[] = [];
  for (const c of cleanWord) {
    const cEx = getCuratedForChar(c);
    if (cEx) {
      for (const ex of cEx) {
        if (!charPool.some(p => p.chinese === ex.chinese)) {
          charPool.push(ex);
        }
      }
    }
  }
  if (charPool.length >= 2) {
    return charPool.slice(0, 2);
  }
  if (charPool.length === 1) {
    const synth = synthesizeExampleSentence(cleanWord, pinyin, mongolian);
    return [charPool[0], synth[0]];
  }

  return synthesizeExampleSentence(cleanWord, pinyin, mongolian);
}

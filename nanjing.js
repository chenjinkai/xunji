/* ============ 南京目的地景点文物知识库 ============ */
window.DESTINATION_DATA = window.DESTINATION_DATA || {};
window.DESTINATION_DATA.nanjing = {
  id: "nanjing",
  name: "南京",
  pinyin: "nanjing",
  spots: [
  {
    id: "njmuseum",
    isMuseum: true,
    name: "南京博物院",
    aliases: ["南博", "南京博物馆", "中央博物院", "南京博物院历史馆"],
    location: "南京市玄武区中山东路",
    image: "https://pics1.baidu.com/feed/3b87e950352ac65c26cddde5622db10091138a48.jpeg@f_auto?token=5a75f7d9306aef29dc8bdb64b70eac5c",
    images: ["https://pics1.baidu.com/feed/3b87e950352ac65c26cddde5622db10091138a48.jpeg@f_auto?token=5a75f7d9306aef29dc8bdb64b70eac5c"],
    level: "国家一级博物馆 · 中国三大博物馆之一",
    era: "1933年筹建，1936年开放",
    intro: "南京博物院前身是1933年由蔡元培等学者倡议筹建的中央博物院，是中国最早创建的国立博物馆之一，与故宫博物院、上海博物馆并称『中国三大博物馆』。馆藏文物43万余件（套），珍贵文物37万余件，数量仅次于故宫博物院。历史馆、特展馆、民国馆、数字馆与艺术馆系统呈现江苏与南京的文明脉络。",
    subspots: [
      {
        name: "历史馆",
        type: "spot",
        tags: ["小景点", "南京博物院"],
        desc: "历史馆是南京博物院内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京博物院的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Nanjing_Museum_big.jpg/960px-Nanjing_Museum_big.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "民国馆",
        type: "spot",
        tags: ["小景点", "南京博物院"],
        desc: "民国馆是南京博物院内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京博物院的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/1947_in_Nanjing%2C01.jpg/960px-1947_in_Nanjing%2C01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "特展馆",
        type: "spot",
        tags: ["小景点", "南京博物院"],
        desc: "特展馆是南京博物院内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京博物院的文化脉络。",
    images: ["https://pics2.baidu.com/feed/b3b7d0a20cf431ad9b9b633bd5d4c3a02fdd985c.jpeg@f_auto?token=d5e7869b651267611d3ebcc3b24ba027"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["馆藏43万余件", "中国三大博物馆之一", "中央博物院旧址"],
    relics: [
      {
        name: "竹林七贤与荣启期砖画",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Seven_Sages_of_the_Bamboo_Grove_1.Nanjing_Museum.jpg/960px-Seven_Sages_of_the_Bamboo_Grove_1.Nanjing_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["南朝", "砖画", "禁止出境文物"],
        desc: "1960年出土于南京西善桥宫山南朝墓，由648块长方形青砖拼镶而成，分为两幅。嵇康、阮籍、山涛、王戎与向秀、刘伶、阮咸、荣启期八人席地而坐，或抚琴、或饮酒、或长啸，以不同姿态展现魏晋名士的精神风貌。它是我国发现最早、保存最好的砖画，2002年列入首批禁止出国（境）展览文物名单。",
        figures: [
          { name: "嵇康", role: "竹林七贤之一，文学家、音乐家", note: "善弹《广陵散》，画中他席地抚琴，被视为魏晋风度的象征。" },
          { name: "荣启期", role: "春秋时期隐士", note: "与竹林七贤并列入画，寓意超越时代的隐逸理想与精神自由。" }
        ],
        stories: [
          { title: "几百块砖拼成的名士图", detail: "古人先烧造数百块带有不同图案的墓砖并逐一编号，再像拼图一样镶砌在墓室两壁，工程浩大，反映出南朝高超的制砖与画像工艺。" },
          { title: "为什么是竹林七贤", detail: "墓主人以七贤与荣启期随葬，寄托了墓主人对玄学清谈与旷达人生的向往，也让千年后的我们得以窥见六朝士人的精神世界。" }
        ]
      },
      {
        name: "西汉金兽",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Gold_Beast%2C_Nanjing_Museum.jpg/960px-Gold_Beast%2C_Nanjing_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["西汉", "金器", "镇院之宝"],
        desc: "1982年出土于江苏盱眙南窑庄窖藏，重9100克，含金量约99%，是迄今我国出土文物中最大、最重的金器。金兽形似蜷伏的豹，通体锤击出斑点状兽毛纹，颈部有项圈与环纽，采用铸造与锤击相结合的工艺，被誉为南博『镇护之宝』。",
        figures: [],
        stories: [
          { title: "窖藏里的惊世发现", detail: "南窑庄窖藏中，金兽原本压在铜壶之上，壶内还藏有大量黄金与马蹄金。一个偶然的发现，让汉代黄金工艺的巅峰之作重见天日。" },
          { title: "它究竟是什么动物", detail: "金兽兼具虎、豹、狮的形态特征，专家至今对其原型争论不休。无论为何种瑞兽，它都代表着汉代匠人写实与夸张并重的造型能力。" }
        ]
      },
      {
        name: "明洪武釉里红岁寒三友纹梅瓶",
    images: ["https://pics1.baidu.com/feed/83025aafa40f4bfb530f36d917d1e1e0f536188a.jpeg@f_auto?token=0efd852a76e12142906be7f993f723ba"],
        tags: ["明代", "瓷器", "孤品"],
        desc: "全国现存唯一一件保存完好的带盖明洪武釉里红梅瓶。瓶身以釉里红绘松、竹、梅『岁寒三友』，辅以芭蕉、山石与灵芝纹，发色纯正、纹饰层次分明。釉里红以铜红料在高温下烧成，成品率极低，这件带盖完整器尤为珍贵。",
        figures: [],
        stories: [
          { title: "为什么没有第二件", detail: "明初景德镇窑工很难控制铜红料的呈色，稍有偏差便发黑或晕散。存世洪武釉里红本就稀少，带盖且保存完好的更是孤例。" },
          { title: "岁寒三友的寓意", detail: "松竹梅凌寒不凋，被文人视为高洁人格的象征。帝王宫廷用器采用这一题材，也表明中原文化审美与景德镇制瓷工艺的高度融合。" }
        ]
      }
    ]
  },
  {
    id: "mingxiaoling",
    name: "明孝陵",
    aliases: ["孝陵", "钟山明孝陵", "朱元璋陵", "神道石象路"],
    location: "南京市玄武区钟山南麓",
    image: "https://pics5.baidu.com/feed/91ef76c6a7efce1b19977877f0ccd6cfb58f6579.jpeg@f_auto?token=ac35dbae4240eb75f06fe9aa963c2102",
    images: ["https://pics5.baidu.com/feed/91ef76c6a7efce1b19977877f0ccd6cfb58f6579.jpeg@f_auto?token=ac35dbae4240eb75f06fe9aa963c2102"],
    level: "世界文化遗产 · 全国重点文物保护单位",
    era: "明洪武十四年（1381）始建",
    intro: "明孝陵坐落于钟山南麓独龙阜玩珠峰下，是明朝开国皇帝朱元璋与皇后马氏的合葬陵寝。始建于1381年，至1413年『大明孝陵神功圣德碑』建成，前后营建32年。它开创了明清皇家陵寝制度的先河，2003年作为『明清皇家陵寝』扩展项目列入《世界遗产名录》。",
    subspots: [
      {
        name: "神道石象路",
        type: "spot",
        tags: ["小景点", "明孝陵"],
        desc: "神道石象路是明孝陵内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解明孝陵的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/%E6%98%8E%E5%AD%9D%E9%99%B5%E7%9F%B3%E8%B1%A1%E8%B7%AF%E7%A5%9E%E9%81%93.jpg/960px-%E6%98%8E%E5%AD%9D%E9%99%B5%E7%9F%B3%E8%B1%A1%E8%B7%AF%E7%A5%9E%E9%81%93.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "方城明楼",
        type: "spot",
        tags: ["小景点", "明孝陵"],
        desc: "方城明楼是明孝陵内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解明孝陵的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/%E5%8D%97%E4%BA%AC%E6%98%8E%E5%AD%9D%E9%99%B5%E6%99%AF%E5%8C%BA%E6%96%B9%E5%9F%8E%E6%98%8E%E6%A5%BC_-_panoramio.jpg/960px-%E5%8D%97%E4%BA%AC%E6%98%8E%E5%AD%9D%E9%99%B5%E6%99%AF%E5%8C%BA%E6%96%B9%E5%9F%8E%E6%98%8E%E6%A5%BC_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "梅花山",
        type: "spot",
        tags: ["小景点", "明孝陵"],
        desc: "梅花山是明孝陵内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解明孝陵的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/%E6%98%8E%E5%AD%9D%E9%99%B5-%E6%A2%85%E8%8A%B1%E5%B1%B1.jpg/960px-%E6%98%8E%E5%AD%9D%E9%99%B5-%E6%A2%85%E8%8A%B1%E5%B1%B1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["世界文化遗产", "明清皇家陵寝制度开创者", "神道石象路"],
    relics: [
      {
        name: "神道石象路",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/%E6%98%8E%E5%AD%9D%E9%99%B5%E7%9F%B3%E8%B1%A1%E8%B7%AF%E7%A5%9E%E9%81%93.jpg/960px-%E6%98%8E%E5%AD%9D%E9%99%B5%E7%9F%B3%E8%B1%A1%E8%B7%AF%E7%A5%9E%E9%81%93.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["明代", "石雕", "神道"],
        desc: "明孝陵神道全长约2.6公里，石象路一段依次排列狮子、獬豸、骆驼、大象、麒麟、骏马六种石兽，共十二对，均采用整块巨石雕成。石兽形体巨大却神态温驯，秋日银杏金黄，红枫夹道，被称作『南京最美600米』。",
        figures: [],
        stories: [
          { title: "神道为什么是弯的", detail: "与后代笔直的神道不同，明孝陵神道顺应钟山地形蜿蜒曲折，还传说为避开孙权墓而绕行，体现『因山为陵、天人合一』的造陵思想。" },
          { title: "六种石兽的寓意", detail: "狮子象征威武，獬豸代表公正，骆驼寓意远行，大象象征太平，麒麟为祥瑞，骏马则呼应帝王鞍马巡视，六种瑞兽共同护卫陵寝。" }
        ]
      },
      {
        name: "大明孝陵神功圣德碑",
    images: ["https://upload.wikimedia.org/wikipedia/commons/0/0c/Stone_Sifangcheng.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"],
        tags: ["明代", "碑刻", "四方城"],
        desc: "位于四方城内，龟趺驮负的碑体通高约8.78米，是南京现存最大的古代碑刻之一。碑文由明成祖朱棣亲撰，追述朱元璋生平功德，碑额篆书『大明孝陵神功圣德碑』，气势恢宏。",
        figures: [
          { name: "朱棣", role: "明成祖，朱元璋第四子", note: "亲撰碑文并立石于孝陵，使这座巨碑成为明初皇家叙事的重要实物。" }
        ],
        stories: [
          { title: "龟趺驮起巨碑", detail: "巨碑以赑屃（龟趺）为座，传说龙生九子中的赑屃喜负重，因此常用于驮碑。六百年来，它默默承载着明初最重量级的『官方传记』。" },
          { title: "碑阴为何留白", detail: "碑背面未刻文字，历来有『留待后人评说』等多种解释，也为这座巨碑增添了耐人寻味的历史余韵。" }
        ]
      },
      {
        name: "方城明楼与宝顶",
    images: ["https://pics6.baidu.com/feed/95eef01f3a292df5d6c523e74c68eb6f35a873a3.jpeg@f_auto?token=b9a39c37bcf6a9ec8a4b379e1302e33c"],
        tags: ["明代", "陵寝建筑", "世界遗产"],
        desc: "方城是一座高大的砖石城台，台上建重檐歇山顶明楼，是明孝陵最具标志性的建筑。明楼之后为直径约400米的宝顶，封土之下即为墓室。方城两侧设有排水沟渠与隧道券，六百余年来陵寝核心区始终保存完好。",
        figures: [],
        stories: [
          { title: "登上方城看什么", detail: "从方城明楼北望，宝顶山林苍翠；南望则神道、石象路隐没于林间，明清皇家陵寝『前朝后寝、依山为陵』的格局一目了然。" },
          { title: "地下玄宫之谜", detail: "明孝陵墓室至今未正式发掘，地宫形制、陪葬情况仍是考古谜题。正因如此，这座陵寝保留了最完整的神秘感。" }
        ]
      }
    ]
  },
  {
    id: "fuzimiao",
    name: "夫子庙秦淮风光带",
    aliases: ["夫子庙", "秦淮河", "秦淮风光带", "天下文枢"],
    location: "南京市秦淮区秦淮河北岸",
    image: "https://pic.rmb.bdstatic.com/bjh/news/2ac48ef99eb747ce58b606106295b9f6.jpeg",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/2ac48ef99eb747ce58b606106295b9f6.jpeg"],
    level: "国家5A级旅游景区",
    era: "始建于东晋咸康三年（337）",
    intro: "南京夫子庙始建于东晋咸康三年，是中国四大文庙之一。孔庙、学宫与江南贡院共同构成『前庙后学』的文教格局。秦淮河穿境而过，画舫灯影、老街小吃与科举文化交织，素有『天下文枢』『秦淮风雅』之誉。",
    subspots: [
      {
        name: "大成殿",
        type: "spot",
        tags: ["小景点", "夫子庙秦淮风光带"],
        desc: "大成殿是夫子庙秦淮风光带内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解夫子庙秦淮风光带的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/260209/40d45af0aeb46f3606e4523ae6cac94e.jpeg"],
        figures: [],
        stories: []
      },
      {
        name: "天下文枢牌坊",
        type: "spot",
        tags: ["小景点", "夫子庙秦淮风光带"],
        desc: "天下文枢牌坊是夫子庙秦淮风光带内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解夫子庙秦淮风光带的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/down/ZYckgWbDK-k8X9s0UYcD4Q56066eee21691eb9007e5b485e0a5666.jpg"],
        figures: [],
        stories: []
      },
      {
        name: "明远楼",
        type: "spot",
        tags: ["小景点", "夫子庙秦淮风光带"],
        desc: "明远楼是夫子庙秦淮风光带内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解夫子庙秦淮风光带的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/d0a98cd16efaf75a5f7d74da3bdf471b.png"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["中国四大文庙之一", "以天然活水为泮池", "秦淮灯会"],
    relics: [
      {
        name: "大成殿",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/2ac48ef99eb747ce58b606106295b9f6.jpeg"],
        tags: ["清代形制", "文庙", "孔子"],
        desc: "夫子庙主体建筑，现存为1984年后按明清形制复建。殿面阔七间，重檐歇山顶，殿内供奉孔子塑像，四壁彩绘展现孔子生平与教育思想。大成殿前的月台与泮池构成传统文庙礼仪空间。",
        figures: [
          { name: "孔子", role: "春秋思想家、教育家", note: "被后世尊为『至圣先师』，历代文庙均以祭祀孔子为核心，南京夫子庙亦不例外。" }
        ],
        stories: [
          { title: "四毁五建", detail: "夫子庙历经兵燹，多次毁建，最后一次严重破坏在20世纪战火中。1984年后逐步复建，才有了今日秦淮河畔的恢宏街景。" },
          { title: "活水泮池", detail: "一般文庙的泮池为人工水塘，而南京夫子庙以天然秦淮河为泮池，形成全世界罕见的『活水泮池』景观。" }
        ]
      },
      {
        name: "天下文枢牌坊与照壁",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/260209/40d45af0aeb46f3606e4523ae6cac94e.jpeg"],
        tags: ["明清", "牌坊", "照壁"],
        desc: "秦淮河北岸的照壁全长110米、高10米，有『天下第一壁』之称，壁上双龙戏珠浮雕。照壁之下即为泮池，北岸『天下文枢』石坊点明南京作为江南文教中心的地位。",
        figures: [],
        stories: [
          { title: "为什么叫天下文枢", detail: "『枢』指枢纽。明清时期江南科举人才辈出，南京作为区域文教中心，牌坊四字正是这一历史地位的写照。" },
          { title: "秦淮灯会的起点", detail: "每逢春节至元宵，夫子庙秦淮河畔花灯如海，画舫穿行，延续六百余年的秦淮灯会已成为国家级非物质文化遗产。" }
        ]
      },
      {
        name: "江南贡院明远楼",
    images: ["https://pic.rmb.bdstatic.com/bjh/down/ZYckgWbDK-k8X9s0UYcD4Q56066eee21691eb9007e5b485e0a5666.jpg"],
        tags: ["明代", "科举", "贡院"],
        desc: "明远楼始建于明嘉靖年间，是江南贡院的中心建筑，用于瞭望考场、发布号令。江南贡院曾是中国规模最大的科举考场，号舍数以万计，现为中国科举博物馆所在地。",
        figures: [],
        stories: [
          { title: "号舍里的三天两夜", detail: "考生被分配到狭窄号舍，在其中答题、吃饭、过夜。明代江南贡院号舍鳞次栉比，堪称古代『考场建筑群』的极致。" },
          { title: "从贡院到博物馆", detail: "如今明远楼周围建起下沉式中国科举博物馆，将地下号舍遗址、试卷与考场制度完好呈现，让古代选官制度变得可触摸。" }
        ]
      }
    ]
  },
  {
    id: "citywall",
    name: "南京城墙·中华门",
    aliases: ["南京明城墙", "中华门瓮城", "台城", "聚宝门"],
    location: "南京市秦淮区中华路、玄武区台城段",
    image: "https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/260125/c8f3afbf8408d1b4adda1f874b1f2299.jpeg",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/260125/c8f3afbf8408d1b4adda1f874b1f2299.jpeg"],
    level: "全国重点文物保护单位 · 世界文化遗产预备名单",
    era: "明洪武年间（1366—1393）营建",
    intro: "南京明城墙始筑于1366年，历时约28年建成，原有京城城墙周长35.267公里，现存约25.1公里，是世界现存最长、保存原真性最好的砖石古城垣。中华门古称聚宝门，设三道瓮城、四道券门、千斤闸与藏兵洞，是古代军事防御建筑的杰作。",
    subspots: [
      {
        name: "中华门瓮城",
        type: "spot",
        tags: ["小景点", "南京城墙·中华门"],
        desc: "中华门瓮城是南京城墙·中华门内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京城墙·中华门的文化脉络。",
    images: ["https://b0.bdstatic.com/0b6b204e0f218604d2ddc3b4ff511b8f.jpeg"],
        figures: [],
        stories: []
      },
      {
        name: "台城段",
        type: "spot",
        tags: ["小景点", "南京城墙·中华门"],
        desc: "台城段是南京城墙·中华门内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京城墙·中华门的文化脉络。",
    images: ["https://gips1.baidu.com/it/u=1093888062,4109557393&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      },
      {
        name: "玄武门",
        type: "spot",
        tags: ["小景点", "南京城墙·中华门"],
        desc: "玄武门是南京城墙·中华门内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京城墙·中华门的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/260125/c8f3afbf8408d1b4adda1f874b1f2299.jpeg"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["现存最长砖石古城垣", "中华门三道瓮城", "物勒工名城砖"],
    relics: [
      {
        name: "中华门瓮城",
    images: ["https://b0.bdstatic.com/0b6b204e0f218604d2ddc3b4ff511b8f.jpeg"],
        tags: ["明代", "城门", "军事建筑"],
        desc: "中华门是中国现存规模最大的古城门瓮城之一，三道瓮城、四道券门层层套叠，27个藏兵洞可藏兵三千，门洞内设有千斤闸。城墙以巨大条石为基，特制城砖砌筑，砖缝用石灰、糯米汁与桐油调浆灌筑，坚固异常。",
        figures: [],
        stories: [
          { title: "聚宝门与聚宝盆", detail: "民间传说朱元璋向沈万三借『聚宝盆』埋于城门下镇水，故名聚宝门。传说虽不可考，却让这座城门多了几分市井传奇。" },
          { title: "瓮城如何困敌", detail: "敌军攻入第一道门后，千斤闸落下，两侧藏兵洞伏兵齐出，形成『瓮中捉鳖』之势，是冷兵器时代城防智慧的集中体现。" }
        ]
      },
      {
        name: "明城砖与『物勒工名』",
    images: ["https://gips1.baidu.com/it/u=1093888062,4109557393&fm=3074&app=3074&f=JPEG"],
        tags: ["明代", "城砖", "质量档案"],
        desc: "南京明城砖产地涉及长江中下游30多个府州的170多个县，数量估计达3.5亿块。砖侧刻有府、州、县、总甲、窑匠、甲首等责任人姓名，多至九级，形成严格的『物勒工名』质量追溯制度。",
        figures: [],
        stories: [
          { title: "一块砖的身份证", detail: "城砖上的姓名几乎涵盖百家姓。一旦砖体碎裂不合格，便可依铭文追责到具体窑匠与监造官，堪称明代的『工程责任制』。" },
          { title: "糯米灰浆的秘密", detail: "古人以石灰混合糯米汁、桐油作为黏结材料，强度远超普通灰浆，历经六百多年风雨与炮火，城墙主体依然屹立。" }
        ]
      },
      {
        name: "台城段与后湖城墙",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/260125/c8f3afbf8408d1b4adda1f874b1f2299.jpeg"],
        tags: ["六朝至明代", "城墙", "玄武湖"],
        desc: "台城位于玄武湖西南岸，原名应与六朝宫城有关，明代城墙在此与湖山相依。登临台城段城墙，可将玄武湖、紫金山与城市天际线尽收眼底，是体会南京『山水城林』格局的最佳地点之一。",
        figures: [],
        stories: [
          { title: "『台城』名称之谜", detail: "后世常将台城与六朝皇宫禁城联系起来，但其确切范围与城墙遗存关系历来众说纷纭，成为南京城史的一桩公案。" },
          { title: "城墙与玄武湖", detail: "明城墙依玄武湖而筑，湖面成为天然屏障。站在城墙上俯瞰湖水与洲岛，能直观理解古代都城『因水为防、因山为势』的选址智慧。" }
        ]
      }
    ]
  },
  {
    id: "niushoushan",
    name: "牛首山文化旅游区",
    aliases: ["牛首山", "牛头山", "佛顶山", "佛顶宫"],
    location: "南京市江宁区宁丹大道18号",
    image: "https://gips0.baidu.com/it/u=1942367484,3428767662&fm=3074&app=3074&f=JPEG",
    images: ["https://gips0.baidu.com/it/u=1942367484,3428767662&fm=3074&app=3074&f=JPEG"],
    level: "国家4A级旅游景区 · 佛教文化圣地",
    era: "佛顶宫2015年落成",
    intro: "牛首山因东西双峰对峙形似牛角而得名，自南朝起便是金陵名山，弘觉寺在明代位列八大国寺之一。2015年，建在废弃矿坑之上的佛顶宫落成，供奉当世仅存、世间唯一的释迦牟尼佛顶骨舍利，成为当代南京最重要的佛教文化地标。",
    subspots: [
      {
        name: "佛顶宫",
        type: "spot",
        tags: ["小景点", "牛首山文化旅游区"],
        desc: "佛顶宫是牛首山文化旅游区内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解牛首山文化旅游区的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/566f435a86c8b8e5d374939093f9db35.jpg"],
        figures: [],
        stories: []
      },
      {
        name: "弘觉寺塔",
        type: "spot",
        tags: ["小景点", "牛首山文化旅游区"],
        desc: "弘觉寺塔是牛首山文化旅游区内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解牛首山文化旅游区的文化脉络。",
    images: ["https://gips0.baidu.com/it/u=1942367484,3428767662&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      },
      {
        name: "禅境大观",
        type: "spot",
        tags: ["小景点", "牛首山文化旅游区"],
        desc: "禅境大观是牛首山文化旅游区内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解牛首山文化旅游区的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/566f435a86c8b8e5d374939093f9db35.jpg"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["佛顶骨舍利", "佛顶宫大穹顶", "弘觉寺塔"],
    relics: [
      {
        name: "释迦牟尼佛顶骨舍利",
    images: ["https://gips0.baidu.com/it/u=1942367484,3428767662&fm=3074&app=3074&f=JPEG"],
        tags: ["佛教圣物", "国家一级文物", "世间唯一"],
        desc: "2008年出土于南京长干寺（今大报恩寺遗址）地宫的七宝阿育王塔内，2015年10月移供牛首山佛顶宫。它被佛教界认为是当世仅存、世间唯一的释迦牟尼佛顶骨舍利，是佛教信仰与南京考古发现交汇的至高圣物。",
        figures: [],
        stories: [
          { title: "阿育王塔中的发现", detail: "考古人员开启地宫铁函时，七宝阿育王塔内发现舍利函，佛顶骨舍利由此重现世间，轰动海内外佛教界与考古界。" },
          { title: "为什么供奉牛首山", detail: "牛首山自古为文殊菩萨道场之一，与五台山并称。将佛顶骨舍利安奉于此，既有宗教渊源，也延续了金陵千年佛都的法脉。" }
        ]
      },
      {
        name: "佛顶宫",
    images: ["https://pic.rmb.bdstatic.com/566f435a86c8b8e5d374939093f9db35.jpg"],
        tags: ["当代建筑", "舍利供奉", "矿坑再生"],
        desc: "佛顶宫坐落于牛首山西峰，建基于历史遗留矿坑之上，总建筑面积约13.6万平方米，地上三层、地下六层，由禅境大观、舍利大殿与舍利藏宫三大空间构成。大穹顶形如佛祖袈裟，覆盖莲花宝座般的小穹顶，寓意『莲花托珍宝』。",
        figures: [],
        stories: [
          { title: "废弃矿坑变成圣境", detail: "建筑师将采矿留下的巨大矿坑转化为宗教空间，既修复了山体创伤，也创造出震撼人心的地下宫殿，是生态修复与文化建筑结合的范例。" },
          { title: "卧佛与穹顶光影", detail: "禅境大观中央供奉全铜释迦牟尼卧像，全长约7米。顶部娑罗穹顶以透光膜模拟晨曦、正午、晚霞与月光，营造四季流转的禅意。" }
        ]
      },
      {
        name: "弘觉寺塔",
    images: ["https://gips0.baidu.com/it/u=1942367484,3428767662&fm=3074&app=3074&f=JPEG"],
        tags: ["明代", "砖塔", "金陵古刹"],
        desc: "弘觉寺塔始建于唐代，现存为明初重建的八角七层砖塔，高约45米，是牛首山现存最古老的地面建筑之一。弘觉寺在明代与灵谷寺、栖霞寺、鸡鸣寺等并称『明朝八大国寺』。",
        figures: [],
        stories: [
          { title: "七层塔与双峰", detail: "弘觉寺塔立于牛首山东峰，与西峰佛顶塔遥相呼应，再现了牛首山『双峰双阙』的古代表象，成为山巅最醒目的历史坐标。" },
          { title: "从佛窟寺到弘觉寺", detail: "寺院最初为南朝司空徐度所建的佛窟寺，南唐时改名弘觉寺，清代为避乾隆帝名讳又改称宏觉寺，一塔见证千年寺名变迁。" }
        ]
      }
    ]
  },
  {
    id: "qixiashan",
    name: "栖霞山",
    aliases: ["栖霞寺", "摄山", "千佛岩", "千佛岭"],
    location: "南京市栖霞区栖霞街88号",
    image: "https://pic.rmb.bdstatic.com/bjh/news/f2264139c3688c1e58073062db4d9784.jpeg",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/f2264139c3688c1e58073062db4d9784.jpeg"],
    level: "国家4A级旅游景区 · 全国重点文物保护单位",
    era: "栖霞寺始建于南齐永明七年（489）",
    intro: "栖霞山又名摄山，因南朝隐士明僧绍捐宅为寺而得名，素有『金陵第一明秀山』之誉。栖霞寺与千佛岩、舍利塔、明徵君碑并称『佛门三宝』，是中国佛教四大丛林之一。深秋时节，漫山枫叶层林尽染，栖霞山也是南京最负盛名的赏秋胜地。",
    subspots: [
      {
        name: "栖霞寺",
        type: "spot",
        tags: ["小景点", "栖霞山"],
        desc: "栖霞寺是栖霞山内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解栖霞山的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/%E6%94%9D%E5%B1%B1%E6%A0%96%E9%9C%9E%E5%AF%BA.jpg/960px-%E6%94%9D%E5%B1%B1%E6%A0%96%E9%9C%9E%E5%AF%BA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "千佛岩",
        type: "spot",
        tags: ["小景点", "栖霞山"],
        desc: "千佛岩是栖霞山内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解栖霞山的文化脉络。",
    images: ["https://gips3.baidu.com/it/u=750328531,1621455060&fm=3074&app=3074&f=JPEG?w=1679&h=1050&type=normal&func="],
        figures: [],
        stories: []
      },
      {
        name: "舍利塔",
        type: "spot",
        tags: ["小景点", "栖霞山"],
        desc: "舍利塔是栖霞山内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解栖霞山的文化脉络。",
    images: ["https://pics3.baidu.com/feed/d043ad4bd11373f0eb2561c7e7f24ceafaed0459.jpeg@f_auto?token=363f5c356aab56c120e258a5ab4496bd"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["中国佛教四大丛林", "千佛岩六朝石刻", "栖霞红枫"],
    relics: [
      {
        name: "栖霞寺舍利塔",
    images: ["https://q8.itc.cn/q_70/images01/20251210/7013fead39a64d25af7946e2879f845e.jpeg"],
        tags: ["五代南唐", "石塔", "全国重点文物"],
        desc: "舍利塔始建于隋仁寿元年（601），现存八角五层密檐式石塔为南唐高越、林仁肇重建，高18.04米。第一层浮雕释迦牟尼本行故事，第二层雕四天王、释迦骑象与石门，并刻《金刚经》与工匠题名，雕刻细腻，被称为江南石塔之冠。",
        figures: [],
        stories: [
          { title: "刘敦桢主持修复", detail: "20世纪30年代，建筑学家刘敦桢主持对残损严重的舍利塔进行修复，大体恢复旧观，使这座五代石塔得以延续至今。" },
          { title: "塔上的工匠签名", detail: "塔身刻有『作石人王文载』『匠人徐知谦』等题名。千年前工匠把名字留在石上，让后人记住了他们的技艺与付出。" }
        ]
      },
      {
        name: "千佛岩造像",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/f2264139c3688c1e58073062db4d9784.jpeg"],
        tags: ["南朝至唐代", "石窟", "佛教石刻"],
        desc: "千佛岩开凿于南齐永明二年（484），现存大小佛龛200余个、造像500余尊。无量殿内阿弥陀佛高逾12米，两侧菩萨头戴宝冠、身披璎珞，风格融合犍陀罗、马图拉与中原审美，是江南地区规模最大的佛教石窟造像群之一。",
        figures: [
          { name: "明僧绍", role: "南朝隐士，栖霞寺创始人", note: "号『栖霞』，捐宅为寺。他未及完成造像心愿，其子明仲璋继承其志，在西峰石壁开凿无量寿佛。" }
        ],
        stories: [
          { title: "佛光传说", detail: "相传无量殿佛像落成时，石窟顶上出现佛光，金陵城中王公贵族纷纷前来开窟造像，逐渐形成千佛岩的壮观景象。" },
          { title: "秀骨清像", detail: "千佛岩多数造像身姿纤细、面容清癯，体现南朝士族审美中的『秀骨清像』风格，与北方云冈石窟的雄浑风格相映成趣。" }
        ]
      },
      {
        name: "明徵君碑",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Gongshou_Pan_-_036460cb6e_%282%29.jpg/960px-Gongshou_Pan_-_036460cb6e_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["唐代", "碑刻", "书法珍品"],
        desc: "立于唐上元三年（676），为纪念隐士明僧绍而立。碑文由唐高宗李治亲自撰写，书法家高正臣书丹，碑额篆书出自王知敬之手，碑阴『栖霞』二字相传亦为御笔。它是江南现存唐碑中的珍品，碑石本身还含有古代植物化石。",
        figures: [
          { name: "高正臣", role: "唐代书法家", note: "以行书书写碑文，笔法流畅温润，使此碑成为研究唐代行书的重要实物。" }
        ],
        stories: [
          { title: "一块碑，三重价值", detail: "明徵君碑集历史纪念、书法艺术与地质标本于一体。碑石上的古植物化石，让这块唐碑在人文之外又多了一重自然史意义。" },
          { title: "征君的称号", detail: "『征君』是朝廷征召而不就者的尊称。明僧绍屡拒征辟、隐居摄山，碑文正是赞扬他高洁的隐逸品格。" }
        ]
      }
    ]
  },
  {
    id: "baoensi",
    isMuseum: true,
    name: "大报恩寺遗址景区",
    aliases: ["大报恩寺", "报恩寺", "琉璃塔", "长干寺"],
    location: "南京市秦淮区雨花路1号",
    image: "https://gips2.baidu.com/it/u=3881683185,1951322999&fm=3074&app=3074&f=JPEG?w=1080&h=1589&type=normal&func=",
    images: ["https://gips2.baidu.com/it/u=3881683185,1951322999&fm=3074&app=3074&f=JPEG?w=1080&h=1589&type=normal&func="],
    level: "国家一级博物馆 · 国家4A级旅游景区",
    era: "始建于东吴，明永乐十年（1412）重建",
    intro: "大报恩寺遗址地处古长干里。东吴时期康僧会在此感得舍利，孙权建塔供奉；北宋敕建圣感舍利塔；明永乐十年，明成祖朱棣以宫阙规制在天禧寺故址重建大报恩寺与九级琉璃塔。琉璃塔曾被誉为『中古世界七大奇观』之一，19世纪中叶毁于战火，遗址地宫至今仍珍藏着佛教圣物。",
    subspots: [
      {
        name: "琉璃塔遗址",
        type: "spot",
        tags: ["小景点", "大报恩寺遗址景区"],
        desc: "琉璃塔遗址是大报恩寺遗址景区内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解大报恩寺遗址景区的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/251122/88643a84fdfe2c51b40cb963afe4f197.jpeg"],
        figures: [],
        stories: []
      },
      {
        name: "地宫圣物",
        type: "spot",
        tags: ["小景点", "大报恩寺遗址景区"],
        desc: "地宫圣物是大报恩寺遗址景区内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解大报恩寺遗址景区的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/fca0f288f7755fb855208c3bd3b78195.png"],
        figures: [],
        stories: []
      },
      {
        name: "长干寺故址",
        type: "spot",
        tags: ["小景点", "大报恩寺遗址景区"],
        desc: "长干寺故址是大报恩寺遗址景区内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解大报恩寺遗址景区的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/7bc96341a91a31fd8f986071edddde55.png"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["琉璃塔遗址", "七宝阿育王塔", "佛顶骨舍利出土地"],
    relics: [
      {
        name: "七宝阿育王塔",
    images: ["https://gips2.baidu.com/it/u=17323454,1699727023&fm=3074&app=3074&f=JPEG?w=997&h=1299&type=normal&func="],
        tags: ["北宋", "金塔", "舍利容器"],
        desc: "2008年出土于大报恩寺遗址地宫，高1.17米，以檀香木为胎，外裹银皮并鎏金，镶嵌水晶、玛瑙、珊瑚、珍珠等七宝。塔身四周浮雕大量佛本生故事，是迄今发现规模最大、制作最精美的阿育王塔。",
        figures: [],
        stories: [
          { title: "地宫开启的一刻", detail: "考古人员依次开启石函、铁函，才发现层层包裹的七宝阿育王塔。塔内又置金棺银椁，结构之复杂、保护之严密令人叹为观止。" },
          { title: "阿育王塔的信仰", detail: "传说印度阿育王曾造八万四千座塔分藏佛舍利。中国历代模仿其形制制作阿育王塔，这座北宋金塔是信仰与工艺结合的巅峰。" }
        ]
      },
      {
        name: "佛顶骨舍利与感应舍利",
    images: ["https://gips2.baidu.com/it/u=3881683185,1951322999&fm=3074&app=3074&f=JPEG?w=1080&h=1589&type=normal&func="],
        tags: ["六朝至北宋", "佛教圣物", "地宫出土"],
        desc: "大报恩寺地宫出土了一整套宋代瘗藏容器，包括石函、铁函、七宝阿育王塔、漆函、金棺、银椁及大小银函，内奉佛顶骨舍利与感应舍利。感应舍利信仰可追溯至东吴康僧会在长干里感得舍利的传说。",
        figures: [
          { name: "康僧会", role: "东吴高僧", note: "相传他远赴江南弘扬佛法，在长干里感得舍利，孙权为此建塔供奉，金陵舍利信仰由此发端。" }
        ],
        stories: [
          { title: "千年地宫为何深埋", detail: "地宫为竖井式结构，深达6.74米，是中国发现最深的佛塔地宫。层层封藏既表达虔诚，也让圣物躲过千年战火与岁月。" },
          { title: "从长干寺到牛首山", detail: "佛顶骨舍利在此出土，2015年移供牛首山佛顶宫。两处南京佛教地标，因一枚舍利结下跨越千年的法缘。" }
        ]
      },
      {
        name: "琉璃塔构件与遗址",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/251122/88643a84fdfe2c51b40cb963afe4f197.jpeg"],
        tags: ["明代", "建筑构件", "世界奇观"],
        desc: "原大报恩寺琉璃塔高约78米，九级八面，通体以各色琉璃构件砌成，塔角悬风铃，夜间燃灯144盏。荷兰人尼霍夫的游记与版画使琉璃塔名扬欧洲，被誉为中古世界七大奇观之一。如今遗址与新建的轻质琉璃塔共同构成南京城南的天际线。",
        figures: [],
        stories: [
          { title: "尼霍夫笔下的中国塔", detail: "17世纪荷兰旅行者尼霍夫参观琉璃塔后写下游记并配版画，欧洲读者由此想象出一座金光闪烁的东方宝塔，甚至影响了凡尔赛宫的『瓷宫』想象。" },
          { title: "塔影归来", detail: "原塔虽已不存，地宫与塔基犹在。新塔以现代材料再现九级八面的轮廓，夜色中灯光亮起，六百年前的『世界塔』重新照临秦淮。" }
        ]
      }
    ]
  },
  {
    id: "chaotiangong",
    isMuseum: true,
    name: "朝天宫·南京市博物馆",
    aliases: ["朝天宫", "南京市博物馆", "冶山", "江宁府学"],
    location: "南京市秦淮区朝天宫",
    image: "https://gips1.baidu.com/it/u=3677552818,233952291&fm=3074&app=3074&f=JPEG",
    images: ["https://gips1.baidu.com/it/u=3677552818,233952291&fm=3074&app=3074&f=JPEG"],
    level: "全国重点文物保护单位 · 国家一级博物馆",
    era: "始建于春秋，明代重建",
    intro: "朝天宫所在地相传为春秋吴王夫差铸剑的冶山，明代建为皇家道观与朝廷礼仪场所，有『金陵第一胜概』之称。南京市博物馆坐落其中，馆藏文物十万余件，上溯远古、下迄民国，镇馆之宝『萧何月下追韩信』青花梅瓶享誉海内外。",
    subspots: [
      {
        name: "朝天宫大成殿",
        type: "spot",
        tags: ["小景点", "朝天宫·南京市博物馆"],
        desc: "朝天宫大成殿是朝天宫·南京市博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解朝天宫·南京市博物馆的文化脉络。",
    images: ["https://pics6.baidu.com/feed/ca1349540923dd54adebc16e9522a3cf9d8248dc.jpeg@f_auto?token=2b30d8ed9c5a064ef040f53bc14c57d8"],
        figures: [],
        stories: []
      },
      {
        name: "棂星门",
        type: "spot",
        tags: ["小景点", "朝天宫·南京市博物馆"],
        desc: "棂星门是朝天宫·南京市博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解朝天宫·南京市博物馆的文化脉络。",
    images: ["https://gips3.baidu.com/it/u=2153652693,129833591&fm=3074&app=3074&f=JPEG?w=1920&h=1410&type=normal&func="],
        figures: [],
        stories: []
      },
      {
        name: "江宁府学",
        type: "spot",
        tags: ["小景点", "朝天宫·南京市博物馆"],
        desc: "江宁府学是朝天宫·南京市博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解朝天宫·南京市博物馆的文化脉络。",
    images: ["https://gips1.baidu.com/it/u=3677552818,233952291&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["江南大型古建筑群", "南京市博物馆所在地", "冶山铸剑传说"],
    relics: [
      {
        name: "元青花萧何月下追韩信图梅瓶",
    images: ["https://pics6.baidu.com/feed/ca1349540923dd54adebc16e9522a3cf9d8248dc.jpeg@f_auto?token=2b30d8ed9c5a064ef040f53bc14c57d8"],
        tags: ["元代", "瓷器", "镇馆之宝"],
        desc: "高44.1厘米，20世纪50年代出土于江宁将军山明黔宁王沐英墓。瓶身腹部绘『萧何月下追韩信』历史故事，青花发色苍翠浓艳，六层纹样主次分明，繁而不乱，代表了元代青花瓷器的最高艺术成就，2013年列入禁止出境展览文物。",
        figures: [
          { name: "萧何", role: "西汉开国功臣", note: "相传他月下追赶韩信，劝其归来，成为识才用才的千古佳话，也成为元代青花匠人笔下的经典场景。" },
          { name: "韩信", role: "西汉军事家", note: "由落魄少年到拜将封侯，其起伏人生与萧何的知遇之恩共同构成了画面最具戏剧性的一幕。" }
        ],
        stories: [
          { title: "出自明代功臣墓", detail: "梅瓶随葬于明初名将沐英墓中，说明元青花在明代已被视为珍品。它出土时保存完好，成为南京市博物馆当之无愧的镇馆之宝。" },
          { title: "『十亿不卖』的国宝", detail: "这件梅瓶曾被海外收藏家高价求购而未易主。其艺术价值与历史价值早已超越价格，成为中国陶瓷史上的标志性器物。" }
        ]
      },
      {
        name: "镶金托云龙纹玉带板",
    images: ["https://gips3.baidu.com/it/u=2153652693,129833591&fm=3074&app=3074&f=JPEG?w=1920&h=1410&type=normal&func="],
        tags: ["明代", "玉器", "功臣墓出土"],
        desc: "1970年出土于南京中央门外明初功臣汪兴祖墓，共14块，以纯洁滋润的和田白玉雕成，底部镶金托。带板采用钻孔镂雕技法，以重叠层次表现云龙盘绕，龙首雕琢精致，周围辅以灵芝状祥云纹，是明代玉带制作的精品。",
        figures: [],
        stories: [
          { title: "玉带与明代官服", detail: "玉带是明代高等级官员身份的象征。十四块带板联缀成带，佩戴时围绕腰间，既实用又显示品级，是礼制与工艺的结合。" },
          { title: "镂雕里的云龙", detail: "工匠先在玉板上钻孔，再以线锯镂空雕出龙身与祥云，层次繁复而边缘流畅，展现出明代玉作『粗中有细』的功力。" }
        ]
      },
      {
        name: "青瓷莲花尊",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/%E9%9D%92%E7%93%B7%E8%8E%B2%E8%8A%B1%E5%B0%8A%EF%BC%8C1972-1973%E5%8D%97%E4%BA%AC%E6%A0%96%E9%9C%9E%E5%8C%BA%E9%BA%92%E9%BA%9F%E9%97%A8%E5%A4%96%E7%81%B5%E5%B1%B1%E5%8D%97%E6%9C%9D%E5%A4%A7%E5%A2%93%E5%87%BA%E5%9C%9F.jpg/960px-%E9%9D%92%E7%93%B7%E8%8E%B2%E8%8A%B1%E5%B0%8A%EF%BC%8C1972-1973%E5%8D%97%E4%BA%AC%E6%A0%96%E9%9C%9E%E5%8C%BA%E9%BA%92%E9%BA%9F%E9%97%A8%E5%A4%96%E7%81%B5%E5%B1%B1%E5%8D%97%E6%9C%9D%E5%A4%A7%E5%A2%93%E5%87%BA%E5%9C%9F.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["南朝", "青瓷", "六朝文物"],
        desc: "南京地区六朝墓葬出土的大型青瓷器，器身堆贴多层莲瓣、飞天、菩提叶与忍冬纹，釉色青碧莹润，造型庄重华美。它将佛教艺术元素与南方青瓷工艺融为一体，是南朝青瓷的代表性作品。",
        figures: [],
        stories: [
          { title: "莲花与佛教东传", detail: "南朝佛教兴盛，莲花作为佛国象征广泛出现在器物上。青瓷莲花尊以立体莲瓣装饰全器，是宗教审美渗入日常与随葬器物的见证。" },
          { title: "六朝青瓷的高度", detail: "南京是六朝都城，青瓷胎釉均匀、器形高大，说明当时窑工已掌握成熟的高温烧造与复杂堆贴技法。" }
        ]
      }
    ]
  },
  {
    id: "ganxi",
    isMuseum: true,
    name: "甘熙故居·南京民俗博物馆",
    aliases: ["甘熙故居", "甘家大院", "九十九间半", "南京民俗博物馆", "南京市民俗博物馆"],
    location: "南京市秦淮区南捕厅15、17、19号",
    image: "https://gips3.baidu.com/it/u=3055246367,1695841158&fm=3074&app=3074&f=JPEG",
    images: ["https://gips3.baidu.com/it/u=3055246367,1695841158&fm=3074&app=3074&f=JPEG"],
    level: "全国重点文物保护单位 · 南京市非物质文化遗产馆",
    era: "清嘉庆年间始建",
    intro: "甘熙宅第俗称『九十九间半』，始建于清嘉庆年间，是清代文人、方志学家甘熙的故居，也是南京现存规模最大、保存较完整的晚清私人住宅群。实有房间162间，既有江南民居『青砖小瓦马头墙』的秀雅，又有北方『跑马楼』的浑厚，现为全国首家民俗、非遗『双博馆』。",
    subspots: [
      {
        name: "友恭堂",
        type: "spot",
        tags: ["小景点", "甘熙故居·南京民俗博物馆"],
        desc: "友恭堂是甘熙故居·南京民俗博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解甘熙故居·南京民俗博物馆的文化脉络。",
    images: ["https://gips3.baidu.com/it/u=1418194325,3709563812&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      },
      {
        name: "津逮楼",
        type: "spot",
        tags: ["小景点", "甘熙故居·南京民俗博物馆"],
        desc: "津逮楼是甘熙故居·南京民俗博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解甘熙故居·南京民俗博物馆的文化脉络。",
    images: ["https://b0.bdstatic.com/ugc/bjhapp_drainage/HwXClp3PP5dCpqWXm8Fs9g8a24b8428ddcbdc319afc135ca0f9785.jpg"],
        figures: [],
        stories: []
      },
      {
        name: "民俗非遗展厅",
        type: "spot",
        tags: ["小景点", "甘熙故居·南京民俗博物馆"],
        desc: "民俗非遗展厅是甘熙故居·南京民俗博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解甘熙故居·南京民俗博物馆的文化脉络。",
    images: ["https://gips3.baidu.com/it/u=3055246367,1695841158&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["九十九间半", "南京最大清代民居", "民俗非遗双博馆"],
    relics: [
      {
        name: "甘熙宅第建筑群",
    images: ["https://gips3.baidu.com/it/u=1418194325,3709563812&fm=3074&app=3074&f=JPEG"],
        tags: ["清代", "古建筑", "全国重点文物"],
        desc: "宅第由南捕厅15、17、19号和大板巷42号四组多进穿堂式建筑组成，东路、中路、西路主次分明，各组建筑之间以背弄与腰门相通。背弄又称『火巷』，兼具防火与交通功能，体现古代民居的周密营造智慧。",
        figures: [
          { name: "甘熙", role: "清代文人、方志学家、藏书家", note: "字石安，号二如居士，著有《白下琐言》《栖霞寺志》等，是晚清南京最重要的地方文献学者之一。" }
        ],
        stories: [
          { title: "九十九间半的寓意", detail: "民间以『九十九间半』形容宅第规模宏大而留有余地，传说皇家建筑方能称百间，民居须减半间以示礼制。实际房间却有162间，更显名不虚传。" },
          { title: "建筑本身就是镇馆之宝", detail: "建筑学家吴良镛曾赞其为『民俗瑰宝』。不同于展柜中的器物，这座大院本身就是最大的一件文物，青砖、木窗、天井皆可细读。" }
        ]
      },
      {
        name: "津逮楼藏书与《白下琐言》",
    images: ["https://b0.bdstatic.com/ugc/bjhapp_drainage/HwXClp3PP5dCpqWXm8Fs9g8a24b8428ddcbdc319afc135ca0f9785.jpg"],
        tags: ["清代", "文献", "地方志"],
        desc: "甘熙家族藏书丰富，宅内原有藏书楼『津逮楼』。甘熙所著《白下琐言》《建康实录》《栖霞寺志》等，记录南京街巷、掌故、风俗与山水，是研究老南京城市生活的重要文献。",
        figures: [],
        stories: [
          { title: "一座城的私人记忆", detail: "《白下琐言》以笔记体记录南京城内外的见闻，从街巷名称到岁时习俗，细腻保存了19世纪金陵的城市肌理。" },
          { title: "藏书家的理想", detail: "『津逮』意为由津梁而达彼岸。甘氏藏书不仅供家族研读，也为后世保存了一座城市的文化记忆。" }
        ]
      },
      {
        name: "秦淮灯彩与南京绒花",
    images: ["https://gips3.baidu.com/it/u=3055246367,1695841158&fm=3074&app=3074&f=JPEG"],
        tags: ["非物质文化遗产", "民俗", "活态展示"],
        desc: "南京市民俗博物馆内常设秦淮灯彩、南京剪纸、绒花、绳结、南京白局等十多个市级以上非遗项目。老艺人的现场展演，让静默的文物与鲜活的市井记忆在百年老宅中重新相遇。",
        figures: [],
        stories: [
          { title: "灯彩照亮的秦淮", detail: "秦淮灯会已有六百余年历史，扎灯、糊灯、绘灯代代相传。灯彩不只是节庆装饰，更是南京人关于团圆与春天的集体记忆。" },
          { title: "绒花与金陵女子", detail: "南京绒花以蚕丝染色后勾条、打尖、传花而成，色泽柔和、造型生动，曾是小巷深处女子鬓边最温柔的点缀。" }
        ]
      }
    ]
  },
  {
    id: "observatory",
    isMuseum: true,
    name: "紫金山天文台",
    aliases: ["中科院紫金山天文台", "紫台", "天文台", "紫金山"],
    location: "南京市玄武区紫金山第三峰",
    image: "https://pics0.baidu.com/feed/72f082025aafa40f07af48f1c79a854079f019ba.jpeg@f_auto?token=ac6f60f889223025d1e2eb273bc4091e",
    images: ["https://pics0.baidu.com/feed/72f082025aafa40f07af48f1c79a854079f019ba.jpeg@f_auto?token=ac6f60f889223025d1e2eb273bc4091e"],
    level: "全国重点文物保护单位 · 中国现代天文学摇篮",
    era: "1934年建成",
    intro: "紫金山天文台是中国自己建立的第一个现代天文学研究机构，前身是1928年成立的中央研究院天文研究所，1934年在紫金山第三峰建成。这里既保存明清两代青铜天文仪器，也留有民国科研建筑与早期望远镜，被誉为『中国现代天文学的摇篮』。",
    subspots: [
      {
        name: "古代天文仪器",
        type: "spot",
        tags: ["小景点", "紫金山天文台"],
        desc: "古代天文仪器是紫金山天文台内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解紫金山天文台的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/547ef29ab1eee0fb9785445d7616aa31.png"],
        figures: [],
        stories: []
      },
      {
        name: "天球仪",
        type: "spot",
        tags: ["小景点", "紫金山天文台"],
        desc: "天球仪是紫金山天文台内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解紫金山天文台的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Celestial_Globe_in_Purple_Mountain_Observatory_2011-04.JPG/960px-Celestial_Globe_in_Purple_Mountain_Observatory_2011-04.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "陨石展厅",
        type: "spot",
        tags: ["小景点", "紫金山天文台"],
        desc: "陨石展厅是紫金山天文台内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解紫金山天文台的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/547ef29ab1eee0fb9785445d7616aa31.png"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["中国首座现代天文台", "明清古天文仪器", "陨石博物馆"],
    relics: [
      {
        name: "明制浑仪",
    images: ["https://pics0.baidu.com/feed/72f082025aafa40f07af48f1c79a854079f019ba.jpeg@f_auto?token=ac6f60f889223025d1e2eb273bc4091e"],
        tags: ["明代", "天文仪器", "青铜"],
        desc: "明正统年间铸造，高约2.75米，由三层同心圆环构成：外层『六合仪』、中层『三辰仪』、内层『四游仪』。四游双环间夹装方形窥管，可绕圆心转动观测天体。仪器以四条盘龙柱支撑，兼具科学性与艺术性。",
        figures: [],
        stories: [
          { title: "从北京到南京", detail: "这套浑仪原置于北京古观象台，20世纪30年代为避战火南迁南京，此后一直保存在紫金山上，见证了中国天文学中心的转移。" },
          { title: "环环相套的宇宙模型", detail: "浑仪以同心圆环模拟天球坐标，既是观测工具，也是古人宇宙观的立体模型。龙柱与云纹装饰，让科学与艺术在青铜上共存。" }
        ]
      },
      {
        name: "明制简仪",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/547ef29ab1eee0fb9785445d7616aa31.png"],
        tags: ["明代", "天文仪器", "青铜"],
        desc: "同为明正统年间铸造，高约2.5米、长约4.4米。简仪由两组支柱支撑双环，将浑仪中多重圆环拆分简化，减少对星空的遮挡，结构更接近现代望远镜支架，其设计源自元代郭守敬的创造。",
        figures: [
          { name: "郭守敬", role: "元代天文学家", note: "他首创简仪，将复杂浑仪化繁为简，领先世界数百年。紫金山所藏为明制仿铸品，延续其科学思想。" }
        ],
        stories: [
          { title: "一次伟大的简化", detail: "浑仪圆环越加越多，既遮挡天区又产生偏心误差。简仪大胆拆分结构，让观测更开阔精准，是天文仪器史上的革命性设计。" },
          { title: "龙柱上的审美", detail: "简仪支架饰以腾龙，既承担结构功能又象征观测天象的庄严。科学仪器被赋予礼器般的气象，是古代工艺的独特之处。" }
        ]
      },
      {
        name: "1903年天球仪",
    images: ["https://pics0.baidu.com/feed/72f082025aafa40f07af48f1c79a854079f019ba.jpeg@f_auto?token=ac6f60f889223025d1e2eb273bc4091e"],
        tags: ["清代", "天文仪器", "星官"],
        desc: "天球仪建于1903年，球面嵌有1449个铜钉代表恒星，铜钉大小反映星辰明暗，并以短线连接构成280多个星官。球面还标注黄道、黄经、天赤道与二十四节气，是中西天文学体系交汇的珍贵实物。",
        figures: [],
        stories: [
          { title: "把星空刻在铜球上", detail: "在没有电子星图的年代，天球仪是认识星空的重要工具。转动铜球，便可模拟不同时间、地点的星空，堪称古代『天文APP』。" },
          { title: "星官与星座", detail: "中国古人将恒星分为三垣二十八宿与众多星官，与西方星座体系不同。这台天球仪同时标注两套体系，记录了中西天文交流的历史。" }
        ]
      }
    ]
  },
  {
    id: "jimingsi",
    name: "鸡鸣寺",
    aliases: ["古鸡鸣寺", "同泰寺", "鸡笼山寺", "鸡鸣寺路"],
    location: "南京市玄武区鸡鸣寺路1号",
    image: "https://gips3.baidu.com/it/u=3733290478,2976327269&fm=3074&app=3074&f=JPEG",
    images: ["https://gips3.baidu.com/it/u=3733290478,2976327269&fm=3074&app=3074&f=JPEG"],
    level: "南京市文物保护单位 · 南京最古老梵刹之一",
    era: "始建于西晋，南朝梁扩建",
    intro: "鸡鸣寺位于玄武湖南岸鸡笼山东麓，始建于西晋，距今1700余年。南朝梁时称同泰寺，被誉为『南朝四百八十寺之首』；明洪武二十年（1387年）重建并赐名『鸡鸣寺』。黄墙青瓦依山而上，春日樱花与古寺相映，是南京最具人气的千年古刹。",
    subspots: [
      {
        name: "药师佛塔",
        type: "spot",
        tags: ["小景点", "鸡鸣寺"],
        desc: "药师佛塔是鸡鸣寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解鸡鸣寺的文化脉络。",
    images: ["https://gips3.baidu.com/it/u=3649884270,2182984247&fm=3074&app=3074&f=JPEG?w=1280&h=823&type=normal&func="],
        figures: [],
        stories: []
      },
      {
        name: "胭脂井",
        type: "spot",
        tags: ["小景点", "鸡鸣寺"],
        desc: "胭脂井是鸡鸣寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解鸡鸣寺的文化脉络。",
    images: ["https://gips3.baidu.com/it/u=3733290478,2976327269&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      },
      {
        name: "豁蒙楼",
        type: "spot",
        tags: ["小景点", "鸡鸣寺"],
        desc: "豁蒙楼是鸡鸣寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解鸡鸣寺的文化脉络。",
    images: ["https://gips3.baidu.com/it/u=3649884270,2182984247&fm=3074&app=3074&f=JPEG?w=1280&h=823&type=normal&func="],
        figures: [],
        stories: []
      }
    ],
    highlights: ["南朝四百八十寺之首", "千年皇家寺院", "鸡鸣寺樱花"],
    relics: [
      {
        name: "药师佛塔",
    images: ["https://gips3.baidu.com/it/u=3733290478,2976327269&fm=3074&app=3074&f=JPEG"],
        tags: ["1990年建成", "佛塔", "明代铜佛"],
        desc: "鸡鸣寺历史上第五座宝塔，1990年落成，七层八面，高44.8米。塔内供奉一尊明代铜鎏金药师佛坐像，原藏北京雍和宫，1972年经特批移供南京。塔名『消灾延寿药师佛塔』，由赵朴初题写正门额。",
        figures: [],
        stories: [
          { title: "电视剧里的雷峰塔", detail: "赵雅芝版《新白娘子传奇》中，雷峰塔正是取景于鸡鸣寺药师佛塔。剧集热播后，这座塔成为无数观众心中的『白娘子记忆』。" },
          { title: "从雍和宫到鸡鸣寺", detail: "明代药师佛铜像原供北京雍和宫，后经特别批准移供南京灵谷寺，最终迎奉于鸡鸣寺，一尊佛像串联起两座城市与两座名刹。" }
        ]
      },
      {
        name: "胭脂井",
    images: ["https://gips3.baidu.com/it/u=3649884270,2182984247&fm=3074&app=3074&f=JPEG?w=1280&h=823&type=normal&func="],
        tags: ["六朝", "古井", "景阳井"],
        desc: "胭脂井又名景阳井，位于鸡鸣寺内。相传南朝陈后主与张丽华、孔贵嫔曾避乱藏身井中，后人为纪念这段往事，称井栏石上有胭脂痕迹，使之成为金陵怀古最有名的古迹之一。",
        figures: [],
        stories: [
          { title: "井栏上的胭脂痕", detail: "传说宫人在井石上留下胭脂印记，故称胭脂井。文人的反复题咏，让一口普通古井成为六朝兴亡的象征。" },
          { title: "台城怀古", detail: "鸡鸣寺紧邻六朝台城遗址，登临寺后高台可远眺玄武湖与明城墙。六朝繁华与后世烟雨，在此折叠成一条短短的游线。" }
        ]
      },
      {
        name: "豁蒙楼",
    images: ["https://gips3.baidu.com/it/u=3733290478,2976327269&fm=3074&app=3074&f=JPEG"],
        tags: ["清末", "楼阁", "纪念建筑"],
        desc: "清末两江总督张之洞为纪念学生杨锐而建，取杜甫诗句『忧来豁蒙蔽』命名。楼位于鸡鸣寺最高处，凭窗远望，明城墙与玄武湖尽收眼底，是近代南京最有名的登临之处之一。",
        figures: [
          { name: "张之洞", role: "清末重臣、洋务派代表人物", note: "多次与学生杨锐登临鸡鸣寺，后倡建此楼以寄追思，并将杜甫诗意嵌入楼名。" }
        ],
        stories: [
          { title: "『豁蒙』二字从何来", detail: "杜甫诗『忧来豁蒙蔽』意为忧愁之中顿感豁然开朗。张之洞以此名楼，既寄寓对时局的感慨，也留下一段师生情谊。" },
          { title: "登楼看见玄武湖", detail: "豁蒙楼位置极佳，向北可俯瞰玄武湖与紫金山，向南可望见明城墙。古人所谓的『金陵形胜』，在此一窗之间。" }
        ]
      }
    ]
  },
  {
    id: "yunjin",
    isMuseum: true,
    name: "南京云锦博物馆",
    aliases: ["云锦博物馆", "南京云锦", "江宁织造", "云锦"],
    location: "南京市建邺区江东中路3号（新馆）",
    image: "https://gips0.baidu.com/it/u=2832006574,295947820&fm=3074&app=3074&f=JPEG?w=1920&h=1890&type=normal&func=",
    images: ["https://gips0.baidu.com/it/u=2832006574,295947820&fm=3074&app=3074&f=JPEG?w=1920&h=1890&type=normal&func="],
    level: "全国唯一云锦专题博物馆 · 人类非遗传承单位",
    era: "东晋设斗场锦署，新馆2026年开放",
    intro: "南京云锦是中国传统丝制工艺品，因绚丽如云、寸锦寸金而得名，其木机妆花手工织造技艺于2009年列入人类非物质文化遗产代表作名录。南京云锦博物馆新馆于2026年11月开放，以『锦缎·天章』为设计概念，系统展示1600多年的云锦织造史。",
    subspots: [
      {
        name: "大花楼织机",
        type: "spot",
        tags: ["小景点", "南京云锦博物馆"],
        desc: "大花楼织机是南京云锦博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京云锦博物馆的文化脉络。",
    images: ["https://gips3.baidu.com/it/u=3475151186,1393935647&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      },
      {
        name: "龙袍料展厅",
        type: "spot",
        tags: ["小景点", "南京云锦博物馆"],
        desc: "龙袍料展厅是南京云锦博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京云锦博物馆的文化脉络。",
    images: ["https://gips0.baidu.com/it/u=702344036,2252352946&fm=3074&app=3074&f=JPEG?w=1440&h=3170&type=normal&func="],
        figures: [],
        stories: []
      },
      {
        name: "意匠画稿",
        type: "spot",
        tags: ["小景点", "南京云锦博物馆"],
        desc: "意匠画稿是南京云锦博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解南京云锦博物馆的文化脉络。",
    images: ["https://gips2.baidu.com/it/u=340927747,1394957553&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["人类非物质文化遗产", "17米龙袍料", "大花楼织机"],
    relics: [
      {
        name: "明万历织金孔雀羽妆花纱龙袍料",
    images: ["https://gips0.baidu.com/it/u=2832006574,295947820&fm=3074&app=3074&f=JPEG?w=1920&h=1890&type=normal&func="],
        tags: ["明代", "织物", "镇馆之宝"],
        desc: "全长17米，以薄如蝉翼的绛红纱罗为地，用真金线、孔雀羽线与五彩丝绒线织出17条龙。孔雀羽随观赏角度闪烁七彩光泽，花纹层次丰富、立体生动，是现存云锦织造技艺的巅峰之作。",
        figures: [],
        stories: [
          { title: "不是龙袍，却胜似龙袍", detail: "它并非成衣，而是一整幅专供制作龙袍的面料。新馆以弧形墙全景铺展，让观众第一次看到它完整的17米长度与通透暗纹。" },
          { title: "孔雀羽织进经纬", detail: "匠人将孔雀羽绒捻成线织入织物，不同角度呈现宝石般变幻光泽。这种『逐花异色』的技艺，正是云锦最令人惊叹的绝活。" }
        ]
      },
      {
        name: "大花楼木织机",
    images: ["https://gips3.baidu.com/it/u=3475151186,1393935647&fm=3074&app=3074&f=JPEG"],
        tags: ["传统技艺", "织机", "活态展示"],
        desc: "大花楼织机长5.6米、宽1.4米、高4米，由1924个零部件组成。织造时需两人上下配合：一人坐在花楼上提花，一人在机下织造，一天仅能织出5至6厘米，生动诠释了『寸锦寸金』的含义。",
        figures: [],
        stories: [
          { title: "两人一台机", detail: "挽花工与织工靠口诀与节奏默契配合，仿佛一场双人舞蹈。任何一步错位，都可能毁掉数日心血。" },
          { title: "1924个零件的搬家", detail: "云锦博物馆新馆搬迁时，整台织机被拆解成1924个零件再重新组装，每根丝、每个榫位都不能乱，其复杂程度不亚于文物修复。" }
        ]
      },
      {
        name: "云锦纹样画稿与织造工具",
    images: ["https://gips0.baidu.com/it/u=702344036,2252352946&fm=3074&app=3074&f=JPEG?w=1440&h=3170&type=normal&func="],
        tags: ["非遗", "设计画稿", "传统工具"],
        desc: "馆内陈列历代老艺人的设计画稿原稿，以及扁金线、圆金线、银线、孔雀羽线等特种材料，还有络丝架、摇纬车、牵经架等前纺工具，完整呈现云锦从意匠设计到上机织造的全过程。",
        figures: [],
        stories: [
          { title: "意匠图：云锦的设计蓝图", detail: "工匠先将图案按经纬格点绘制成意匠图，再据此编制提花程序。一张画稿，就是一部织机的『代码』。" },
          { title: "从斗场锦署到太空", detail: "东晋南京已设斗场锦署管理织锦，千年之后，云锦技艺仍被用于航天器装饰等现代场景，传统工艺以新的方式延续生命。" }
        ]
      }
    ]
  },
  {
    id: "liuchao",
    isMuseum: true,
    name: "六朝博物馆",
    aliases: ["六朝博物馆", "六朝文化", "东方大都会"],
    location: "南京市玄武区长江路",
    image: "https://gips3.baidu.com/it/u=4134042230,2887740420&fm=3074&app=3074&f=JPEG?w=1716&h=3784&type=normal&func=",
    images: ["https://gips3.baidu.com/it/u=4134042230,2887740420&fm=3074&app=3074&f=JPEG?w=1716&h=3784&type=normal&func="],
    level: "国家一级博物馆 · 建康城遗址原址博物馆",
    era: "2014年开放",
    intro: "六朝博物馆坐落于长江路，建在建康城遗址之上，由贝聿铭建筑团队担纲设计。场馆以『东方大都会』为主题，用通透的灰空间与光影讲述公元3至6世纪建康城的繁华，呈现六朝在文学、书法、青瓷与城市建设上的高度成就。",
    subspots: [
      {
        name: "建康城遗址",
        type: "spot",
        tags: ["小景点", "六朝博物馆"],
        desc: "建康城遗址是六朝博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解六朝博物馆的文化脉络。",
    images: ["https://gips0.baidu.com/it/u=3909705721,3817552056&fm=3074&app=3074&f=JPEG?w=1080&h=1210&type=normal&func="],
        figures: [],
        stories: []
      },
      {
        name: "六朝风采展厅",
        type: "spot",
        tags: ["小景点", "六朝博物馆"],
        desc: "六朝风采展厅是六朝博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解六朝博物馆的文化脉络。",
    images: ["https://b0.bdstatic.com/ugc/Lb5mbKbUFKghpxomZWym6we5d3a0f9636bfed52445d0dec1113555.jpg"],
        figures: [],
        stories: []
      },
      {
        name: "青瓷展区",
        type: "spot",
        tags: ["小景点", "六朝博物馆"],
        desc: "青瓷展区是六朝博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解六朝博物馆的文化脉络。",
    images: ["https://gips0.baidu.com/it/u=2905225572,756168068&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["建康城遗址原址展示", "六朝青瓷与瓦当", "贝氏建筑光影"],
    relics: [
      {
        name: "青瓷莲花尊",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/%E9%9D%92%E7%93%B7%E8%8E%B2%E8%8A%B1%E5%B0%8A%EF%BC%8C1972-1973%E5%8D%97%E4%BA%AC%E6%A0%96%E9%9C%9E%E5%8C%BA%E9%BA%92%E9%BA%9F%E9%97%A8%E5%A4%96%E7%81%B5%E5%B1%B1%E5%8D%97%E6%9C%9D%E5%A4%A7%E5%A2%93%E5%87%BA%E5%9C%9F.jpg/960px-%E9%9D%92%E7%93%B7%E8%8E%B2%E8%8A%B1%E5%B0%8A%EF%BC%8C1972-1973%E5%8D%97%E4%BA%AC%E6%A0%96%E9%9C%9E%E5%8C%BA%E9%BA%92%E9%BA%9F%E9%97%A8%E5%A4%96%E7%81%B5%E5%B1%B1%E5%8D%97%E6%9C%9D%E5%A4%A7%E5%A2%93%E5%87%BA%E5%9C%9F.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["南朝", "青瓷", "青瓷之王"],
        desc: "通高85厘米，腹部凸雕多层莲瓣，底部两层莲瓣莲尖微翘，与腹部莲花相呼应。胎釉结合牢固，埋藏千年而未脱落，被誉为『青瓷之王』，是南朝青瓷工艺与佛教审美融合的代表。",
        figures: [
          { name: "无名六朝窑工", role: "南朝窑匠", note: "在高温下控制釉色与堆贴纹样，让莲花在青瓷上层层绽放，技艺令人惊叹。" }
        ],
        stories: [
          { title: "莲花为何成为主角", detail: "六朝佛教兴盛，莲花是佛国净土的象征。窑工把莲瓣从器身堆贴到足部，使整件器物宛如一朵盛开的青莲。" },
          { title: "千年不脱的胎釉", detail: "青瓷莲花尊胎釉结合极为牢固，历经埋藏仍完好如初，反映出南朝窑工对胎料与烧成温度的精准掌握。" }
        ]
      },
      {
        name: "人面纹瓦当",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/%E5%AE%81%E6%B3%A2%E5%8D%9A%E7%89%A9%E9%A6%86%E8%97%8F%E5%85%AD%E6%9C%9D%E4%BA%BA%E9%9D%A2%E7%BA%B9%E7%93%A6%E5%BD%93.jpg/960px-%E5%AE%81%E6%B3%A2%E5%8D%9A%E7%89%A9%E9%A6%86%E8%97%8F%E5%85%AD%E6%9C%9D%E4%BA%BA%E9%9D%A2%E7%BA%B9%E7%93%A6%E5%BD%93.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["六朝", "建筑构件", "表情瓦当"],
        desc: "六朝时期的人面纹瓦当多为圆形，直径约13至15厘米。匠人在瓦当上以浅浮雕塑造人面，表情或笑或嗔，生动夸张，是南京地区极具地域特色的建筑构件。",
        figures: [],
        stories: [
          { title: "屋檐上的表情包", detail: "瓦当原本用于保护檐头，六朝工匠却把人的面孔刻上去，让冰冷的建筑构件有了喜怒哀乐，被今天的观众亲切称为『古代表情包』。" },
          { title: "只属于建康的趣味", detail: "人面纹瓦当地域特色鲜明、流行时间较短，几乎成为六朝建康城的专属符号，也从侧面反映当时城市建筑的讲究与生活的闲适。" }
        ]
      },
      {
        name: "建康城夯土与排水遗存",
    images: ["https://gips0.baidu.com/it/u=3909705721,3817552056&fm=3074&app=3074&f=JPEG?w=1080&h=1210&type=normal&func="],
        tags: ["六朝", "城市遗址", "原址展示"],
        desc: "博物馆地下保留了建康城时期的夯土台基、砖砌沟渠与道路遗迹。透过玻璃地面，观众可以直接看到一千六百年前都城的土层与排水系统。",
        figures: [],
        stories: [
          { title: "把遗址留在原地", detail: "博物馆没有把遗迹搬走，而是围绕遗址建馆，让观众站在历史上方俯瞰，形成『今人不见古时月，今月曾经照古人』的体验。" },
          { title: "六朝都会的地下骨架", detail: "夯土与沟渠看似寻常，却揭示了建康城的城市规划、建筑技术与生活秩序，是文献之外最直接的都城证据。" }
        ]
      }
    ]
  },
  {
    id: "jiangningzhizao",
    isMuseum: true,
    name: "江宁织造博物馆",
    aliases: ["江宁织造", "织造博物馆", "曹雪芹纪念馆"],
    location: "南京市玄武区长江路123号",
    image: "https://gips3.baidu.com/it/u=1951695900,3240476254&fm=3074&app=3074&f=JPEG",
    images: ["https://gips3.baidu.com/it/u=1951695900,3240476254&fm=3074&app=3074&f=JPEG"],
    level: "国家二级博物馆 · 江宁织造遗址",
    era: "清代织造署，2013年博物馆开放",
    intro: "江宁织造博物馆建在清代江宁织造署旧址上，由建筑学家吴良镛设计，占地1.87万平方米。『江宁织造』是清代专司御用缎匹的官办机构，历经260余年，也见证了文学家曹雪芹家族的兴衰与《红楼梦》的诞生背景。",
    subspots: [
      {
        name: "织造署遗址",
        type: "spot",
        tags: ["小景点", "江宁织造博物馆"],
        desc: "织造署遗址是江宁织造博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解江宁织造博物馆的文化脉络。",
    images: ["https://gips1.baidu.com/it/u=1430933231,1287559477&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      },
      {
        name: "云锦天衣",
        type: "spot",
        tags: ["小景点", "江宁织造博物馆"],
        desc: "云锦天衣是江宁织造博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解江宁织造博物馆的文化脉络。",
    images: ["https://gips2.baidu.com/it/u=2004340153,4125142005&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      },
      {
        name: "红楼梦展厅",
        type: "spot",
        tags: ["小景点", "江宁织造博物馆"],
        desc: "红楼梦展厅是江宁织造博物馆内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解江宁织造博物馆的文化脉络。",
    images: ["https://gips2.baidu.com/it/u=1117596182,335775468&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["清代织造署遗址", "云锦天衣", "《红楼梦》文化"],
    relics: [
      {
        name: "江宁织造衙署遗址",
    images: ["https://gips3.baidu.com/it/u=1951695900,3240476254&fm=3074&app=3074&f=JPEG"],
        tags: ["清代", "官署遗址", "织造"],
        desc: "遗址位于今长江路一带，康熙、乾隆南巡时曾在此设行宫。馆内以现代建筑语言复现当年衙署格局，让观众在园林与展厅之间理解织造机构的运作。",
        figures: [
          { name: "曹雪芹", role: "清代文学家，《红楼梦》作者", note: "曹家数代担任江宁织造，童年在南京的生活成为《红楼梦》中江南繁华与家族兴衰的重要原型。" }
        ],
        stories: [
          { title: "一座衙署，半部红楼", detail: "江宁织造不仅是织造机构，更是曹氏家族的官邸。曹雪芹在此度过的少年岁月，后来化作大观园里的亭台与人事。" },
          { title: "南巡行宫", detail: "清代皇帝南巡多次以江宁织造署为行宫，织造与接驾的花费也成为曹家由盛转衰的重要原因之一。" }
        ]
      },
      {
        name: "云锦天衣与织机",
    images: ["https://gips1.baidu.com/it/u=1430933231,1287559477&fm=3074&app=3074&f=JPEG"],
        tags: ["清代", "织物", "御用缎匹"],
        desc: "展厅陈列云锦匹料、织机模型与织造流程，再现『寸锦寸金』的御用织物如何以真金线、孔雀羽线和彩色丝线织成。江宁织造正是这类华美织物最重要的官方生产机构。",
        figures: [],
        stories: [
          { title: "织造署的使命", detail: "江宁织造负责为宫廷织造龙袍、官服与赏赐缎匹，产品质量与花色都代表当时丝织工艺的最高水平。" },
          { title: "从织机到文学", detail: "织造署的繁华与精致生活被写进《红楼梦》，云锦的色彩、纹样与衣饰描写，都能在这里找到现实原型。" }
        ]
      },
      {
        name: "《红楼梦》文化陈列",
    images: ["https://gips2.baidu.com/it/u=2004340153,4125142005&fm=3074&app=3074&f=JPEG"],
        tags: ["文学", "清代", "南京记忆"],
        desc: "博物馆围绕《红楼梦》设置专题陈列，以曹雪芹家世、金陵十二钗、大观园原型等主题，展示小说与南京城市文化之间的深层联系。",
        figures: [
          { name: "曹雪芹", role: "文学家", note: "以家族记忆与金陵风物为底色，写出中国古典小说的高峰。" }
        ],
        stories: [
          { title: "大观园在哪里", detail: "学界对大观园原型众说纷纭，但南京的园林、织造署与曹家旧居，无疑为小说提供了最重要的生活底色。" },
          { title: "从江宁到北京", detail: "曹家被抄后迁回北京，曹雪芹在北方写下金陵旧梦。江宁织造博物馆把这段跨越南北的记忆重新连在一起。" }
        ]
      }
    ]
  },
  {
    id: "minggugong",
    name: "明故宫遗址",
    aliases: ["明故宫", "南京明故宫", "明皇宫"],
    location: "南京市秦淮区中山东路",
    image: "https://gips3.baidu.com/it/u=227117060,1618939370&fm=3074&app=3074&f=JPEG",
    images: ["https://gips3.baidu.com/it/u=227117060,1618939370&fm=3074&app=3074&f=JPEG"],
    level: "全国重点文物保护单位",
    era: "明洪武年间营建",
    intro: "明故宫是明朝初年的皇宫，始建于朱元璋称帝前后，占地约百万平方米，曾是南京城的核心。虽历经战火与城市变迁，地面建筑大多不存，但奉天殿基址、午门、金水桥与城砖遗存仍勾勒出当年宫城的宏大规模。",
    subspots: [
      {
        name: "奉天殿基址",
        type: "spot",
        tags: ["小景点", "明故宫遗址"],
        desc: "奉天殿基址是明故宫遗址内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解明故宫遗址的文化脉络。",
    images: ["https://q7.itc.cn/q_70/images01/20250809/69a8174d6f934332963c461576d5b1f0.jpeg"],
        figures: [],
        stories: []
      },
      {
        name: "午门遗存",
        type: "spot",
        tags: ["小景点", "明故宫遗址"],
        desc: "午门遗存是明故宫遗址内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解明故宫遗址的文化脉络。",
    images: ["https://bkimg.cdn.bcebos.com/pic/5366d0160924ab18972bd223f5acf1cd7b899e519dd3"],
        figures: [],
        stories: []
      },
      {
        name: "金水桥",
        type: "spot",
        tags: ["小景点", "明故宫遗址"],
        desc: "金水桥是明故宫遗址内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解明故宫遗址的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/349fff6dbbff95290ebf9fba4b2fa4f6.jpeg"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["明代皇宫遗址", "奉天殿基址", "北京故宫的蓝本"],
    relics: [
      {
        name: "奉天殿基址",
    images: ["https://gips1.baidu.com/it/u=3611590706,4113573286&fm=3074&app=3074&f=JPEG"],
        tags: ["明代", "宫殿遗址", "皇宫"],
        desc: "奉天殿是明故宫正殿，俗称金銮殿，基址巨大，高出地面数米。登临基址，可想象当年朝会大典的威仪，也能看清明清宫殿制度在南京的发端。",
        figures: [
          { name: "朱元璋", role: "明太祖", note: "定都南京后营建宫城，确立明代宫廷礼制与建筑格局。" }
        ],
        stories: [
          { title: "从奉天殿到太和殿", detail: "明成祖迁都北京后，北京故宫的宫殿形制大量沿用南京明故宫的经验。南京的基址，是理解北京故宫的一把钥匙。" },
          { title: "基址上的城市记忆", detail: "如今明故宫遗址公园绿草如茵，巨大的柱础与台基散落其间，昔日皇宫成为市民散步的开放空间。" }
        ]
      },
      {
        name: "午门与金水桥遗存",
    images: ["https://gips3.baidu.com/it/u=227117060,1618939370&fm=3074&app=3074&f=JPEG"],
        tags: ["明代", "宫门", "石桥"],
        desc: "明故宫午门与五龙桥（金水桥）遗存至今，石材与桥券线条仍可辨识。它们与奉天殿基址共同构成宫城中轴，显示出严谨的礼制秩序。",
        figures: [],
        stories: [
          { title: "宫城的中轴线", detail: "午门、金水桥、奉天殿依次排列，形成一条庄严的礼仪轴线。古代国家的权力秩序，被写进了建筑的空间序列。" },
          { title: "桥名里的五行", detail: "金水桥之名与五行中『金生水』的观念相关，寓意宫城水源绵延、国祚长久。" }
        ]
      },
      {
        name: "明故宫城砖",
    images: ["https://q7.itc.cn/q_70/images01/20250809/69a8174d6f934332963c461576d5b1f0.jpeg"],
        tags: ["明代", "城砖", "物勒工名"],
        desc: "遗址周边散布的城砖与南京城墙砖同源，砖侧常见府县、窑匠与监造官员铭文，是研究明代营建制度与工程管理的重要实物。",
        figures: [],
        stories: [
          { title: "砖上的责任链", detail: "一块砖刻着多级责任人姓名，一旦质量问题出现便可追溯，这种严苛制度也应用在皇宫营造之中。" },
          { title: "散落的宫城碎片", detail: "明故宫地面建筑虽毁，城砖、柱础与石雕仍散落在公园各处，像一部被拆散又留待拼读的史书。" }
        ]
      }
    ]
  },
  {
    id: "linggusi",
    name: "灵谷寺",
    aliases: ["灵谷景区", "灵谷禅寺", "无梁殿"],
    location: "南京市玄武区钟山东麓",
    image: "https://gips1.baidu.com/it/u=1901873877,3805737848&fm=3074&app=3074&f=JPEG?w=1440&h=1967&type=normal&func=",
    images: ["https://gips1.baidu.com/it/u=1901873877,3805737848&fm=3074&app=3074&f=JPEG?w=1440&h=1967&type=normal&func="],
    level: "全国重点文物保护单位 · 钟山风景区",
    era: "始建于南朝，明代重建",
    intro: "灵谷寺位于钟山东麓，原名开善寺，南朝时为名刹，明代迁建后规模宏大，与栖霞寺、鸡鸣寺等并称金陵名寺。今天的灵谷景区以无梁殿、灵谷塔与幽深林道著称，是钟山最具山林禅意的一隅。",
    subspots: [
      {
        name: "无梁殿",
        type: "spot",
        tags: ["小景点", "灵谷寺"],
        desc: "无梁殿是灵谷寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解灵谷寺的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/%E8%8B%8F%E5%B7%9E%E5%BC%80%E5%85%83%E5%AF%BA%E6%97%A0%E6%A2%81%E6%AE%BF%EF%BC%88%E6%98%8E%E4%BB%A3%EF%BC%89.jpg/960px-%E8%8B%8F%E5%B7%9E%E5%BC%80%E5%85%83%E5%AF%BA%E6%97%A0%E6%A2%81%E6%AE%BF%EF%BC%88%E6%98%8E%E4%BB%A3%EF%BC%89.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "灵谷塔",
        type: "spot",
        tags: ["小景点", "灵谷寺"],
        desc: "灵谷塔是灵谷寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解灵谷寺的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/%E7%81%B5%E8%B0%B7%E5%A1%94.jpg/960px-%E7%81%B5%E8%B0%B7%E5%A1%94.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "石龟",
        type: "spot",
        tags: ["小景点", "灵谷寺"],
        desc: "石龟是灵谷寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解灵谷寺的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/%E7%81%B5%E8%B0%B7%E5%AF%BA%E6%97%A0%E9%87%8F%E6%AE%BF%E4%BE%A7%E7%9F%B3%E9%BE%9F.jpg/960px-%E7%81%B5%E8%B0%B7%E5%AF%BA%E6%97%A0%E9%87%8F%E6%AE%BF%E4%BE%A7%E7%9F%B3%E9%BE%9F.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["明代无梁殿", "灵谷塔", "钟山深林"],
    relics: [
      {
        name: "无梁殿",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/%E8%8B%8F%E5%B7%9E%E5%BC%80%E5%85%83%E5%AF%BA%E6%97%A0%E6%A2%81%E6%AE%BF%EF%BC%88%E6%98%8E%E4%BB%A3%EF%BC%89.jpg/960px-%E8%8B%8F%E5%B7%9E%E5%BC%80%E5%85%83%E5%AF%BA%E6%97%A0%E6%A2%81%E6%AE%BF%EF%BC%88%E6%98%8E%E4%BB%A3%EF%BC%89.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["明代", "砖拱建筑", "无梁殿"],
        desc: "无梁殿始建于明洪武年间，全部以砖石拱券砌成，不用一根木梁，是中国现存规模最大的明代无梁殿之一。殿内冬暖夏凉，墙体厚实，体现出极高的砖拱营造技艺。",
        figures: [],
        stories: [
          { title: "没有梁的房子", detail: "工匠以层层砖拱替代木梁，既防火又耐久，六百多年后仍稳稳矗立，堪称古代『混凝土建筑』。" },
          { title: "林中的巨大穹顶", detail: "走进殿内，抬头可见连续拱券形成的穹顶，空间肃穆而开阔，与外面的深林形成鲜明对照。" }
        ]
      },
      {
        name: "灵谷塔",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/%E7%81%B5%E8%B0%B7%E5%A1%94.jpg/960px-%E7%81%B5%E8%B0%B7%E5%A1%94.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["近代", "砖塔", "登高远眺"],
        desc: "灵谷塔高约66米，九层八角，塔内有螺旋楼梯可登顶。塔身掩映在钟山林木之中，登塔远望，钟山与南京城景尽收眼底。",
        figures: [],
        stories: [
          { title: "森林里的灯塔", detail: "灵谷塔掩映在绿叶深处，远看如林海中竖起的一支笔，是灵谷景区最具辨识度的天际线。" },
          { title: "九层望金陵", detail: "沿螺旋梯逐层而上，窗外的山色逐渐展开。古人登塔抒怀的传统，在今天变成了俯瞰城市的绝佳视角。" }
        ]
      },
      {
        name: "灵谷寺石龟",
    images: ["https://gips0.baidu.com/it/u=1335450870,2959865377&fm=3074&app=3074&f=JPEG?w=1080&h=1410&type=normal&func="],
        tags: ["明代", "石刻", "赑屃"],
        desc: "灵谷寺林中存有一巨大石龟（赑屃），相传与明代灵谷寺碑刻有关。其体型厚重、雕工朴拙，静卧于林木之间，成为景区最富神秘感的古迹之一。",
        figures: [],
        stories: [
          { title: "没有碑的龟趺", detail: "多数石龟背负巨碑，而灵谷寺石龟却空空如也。碑去了哪里，至今仍是南京古迹中的一段悬念。" },
          { title: "林深处的石兽", detail: "巨大石龟与参天古树相伴，营造出深邃幽静的氛围，是灵谷寺『深林藏古』气质的最佳注脚。" }
        ]
      }
    ]
  },
  {
    id: "xuanwuhu",
    name: "玄武湖",
    aliases: ["玄武湖公园", "后湖", "北湖"],
    location: "南京市玄武区玄武门",
    image: "https://pic.rmb.bdstatic.com/bjh/bb912f9e29b7/250529/a1839814e8543d701d8eb86503bd8691.jpeg",
    images: ["https://pic.rmb.bdstatic.com/bjh/bb912f9e29b7/250529/a1839814e8543d701d8eb86503bd8691.jpeg"],
    level: "国家4A级旅游景区 · 江南最大的城内公园",
    era: "六朝时期辟为皇家园林",
    intro: "玄武湖位于南京城北，紫金山脚下，古称桑泊、后湖，六朝时成为皇家园林与训练水军之地。湖中有环洲、樱洲、菱洲、梁洲、翠洲五洲，湖光山色与明城墙相依，是南京『山水城林』城市格局最温柔的一笔。",
    subspots: [
      {
        name: "环洲",
        type: "spot",
        tags: ["小景点", "玄武湖"],
        desc: "环洲是玄武湖内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解玄武湖的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/%E7%8E%84%E6%AD%A6%E6%B9%96%E9%A3%8E%E5%85%89-%E7%8E%AF%E6%B4%B2%E5%B2%9B%E4%B8%8E%E6%A8%B1%E6%B4%B2%E5%B2%9B%E4%B9%8B%E9%97%B4%E7%9A%84%E5%B0%8F%E6%A1%A5_-_panoramio.jpg/960px-%E7%8E%84%E6%AD%A6%E6%B9%96%E9%A3%8E%E5%85%89-%E7%8E%AF%E6%B4%B2%E5%B2%9B%E4%B8%8E%E6%A8%B1%E6%B4%B2%E5%B2%9B%E4%B9%8B%E9%97%B4%E7%9A%84%E5%B0%8F%E6%A1%A5_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "梁洲",
        type: "spot",
        tags: ["小景点", "玄武湖"],
        desc: "梁洲是玄武湖内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解玄武湖的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/%E7%8E%84%E6%AD%A6%E6%B9%96%E9%A3%8E%E5%85%89-%E6%A2%81%E6%B4%B2%E5%B2%9B%E4%B8%8A_-_panoramio.jpg/960px-%E7%8E%84%E6%AD%A6%E6%B9%96%E9%A3%8E%E5%85%89-%E6%A2%81%E6%B4%B2%E5%B2%9B%E4%B8%8A_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "玄武湖玄武门",
        type: "spot",
        tags: ["小景点", "玄武湖"],
        desc: "玄武湖玄武门是玄武湖内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解玄武湖的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/20120731%E5%8D%97%E4%BA%AC%E7%8E%84%E6%AD%A6%E9%97%A8%E8%BE%B9%E7%8E%84%E6%AD%A6%E6%B9%96%E5%B2%B8%E5%A4%9C%E6%99%AF_-_panoramio.jpg/960px-20120731%E5%8D%97%E4%BA%AC%E7%8E%84%E6%AD%A6%E9%97%A8%E8%BE%B9%E7%8E%84%E6%AD%A6%E6%B9%96%E5%B2%B8%E5%A4%9C%E6%99%AF_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["江南最大城内公园", "湖中五洲", "明城墙环湖"],
    relics: [
      {
        name: "玄武湖与后湖水域",
    images: ["https://pics3.baidu.com/feed/7af40ad162d9f2d3b6afbf314e723a1c6127cce5.jpeg"],
        tags: ["六朝", "皇家园林", "湖泊"],
        desc: "玄武湖水域广阔，历史上既是皇家游赏之地，也承担过水利与军事功能。宋代以后逐渐开放为公共游览胜地，今天的环湖步道延续着千年湖上风气。",
        figures: [],
        stories: [
          { title: "从练兵场到公园", detail: "六朝时期这里曾是水军操练之所，后来才转为皇家园林。湖面的开阔与城墙的厚重，记录着功能的一次次转变。" },
          { title: "五洲如翡翠", detail: "环洲、樱洲、菱洲、梁洲、翠洲如五块翡翠浮在水上，四季景致各异，构成南京最经典的湖上画卷。" }
        ]
      },
      {
        name: "梁洲与昭明读书台",
    images: ["https://copyright.bdstatic.com/vcg/edit/821ba723f6f18cc8f4c68163f792d7e1.jpg"],
        tags: ["六朝", "文学", "高台"],
        desc: "梁洲是玄武湖五洲之一，相传南朝梁昭明太子萧统曾在此读书，后人筑台纪念。萧统主持编纂《文选》，对中国文学影响深远。",
        figures: [
          { name: "萧统", role: "南朝梁文学家，昭明太子", note: "主持编纂《文选》，选录先秦至南朝诗文精华，是六朝文学最重要的选本之一。" }
        ],
        stories: [
          { title: "湖心读书处", detail: "在湖洲上读书，既有水声相伴，又远离宫城喧嚣。文人传统与湖山胜景在此结合，成为金陵佳话。" },
          { title: "《文选》的六朝眼光", detail: "《文选》保存了大量六朝以前的作品，也体现了当时对文学审美与辞章之美的高度自觉。" }
        ]
      },
      {
        name: "玄武门与明城墙水关",
    images: ["https://pic.rmb.bdstatic.com/bjh/bb912f9e29b7/250529/a1839814e8543d701d8eb86503bd8691.jpeg"],
        tags: ["明代", "城门", "水关"],
        desc: "玄武门是通往玄武湖的重要通道，附近城墙段与水关遗迹展示出南京城『依山傍水』筑城的智慧。湖水与城垣相接，形成独特的城市景观。",
        figures: [],
        stories: [
          { title: "城墙与水的关系", detail: "明代城墙沿湖而筑，既借湖水为屏障，又通过水关调节水系。古代城市建设中的水利智慧在此清晰可见。" },
          { title: "从玄武门看紫金山", detail: "站在玄武门城台上，湖面、洲岛与紫金山层层展开，南京『山水城林』四个字几乎可以一眼读懂。" }
        ]
      }
    ]
  },
  {
    id: "laomendong",
    name: "老门东",
    aliases: ["门东", "老门东街区", "箍桶巷"],
    location: "南京市秦淮区老门东",
    image: "https://gips1.baidu.com/it/u=3124426790,3670049107&fm=3074&app=3074&f=JPEG",
    images: ["https://gips1.baidu.com/it/u=3124426790,3670049107&fm=3074&app=3074&f=JPEG"],
    level: "南京历史文化街区",
    era: "明清街巷格局",
    intro: "老门东位于南京古城南门以东，因地处中华门（聚宝门）东侧而得名。这里保留着青砖小瓦、马头墙与曲折巷弄，是老南京城南生活肌理最完整的片区之一，如今也是体验金陵民俗与小吃的的热门街区。",
    subspots: [
      {
        name: "箍桶巷",
        type: "spot",
        tags: ["小景点", "老门东"],
        desc: "箍桶巷是老门东内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解老门东的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/260529/2dd775bd9c4bdbef50e4749e61b7cac6.jpeg"],
        figures: [],
        stories: []
      },
      {
        name: "骏惠书屋",
        type: "spot",
        tags: ["小景点", "老门东"],
        desc: "骏惠书屋是老门东内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解老门东的文化脉络。",
    images: ["https://gips1.baidu.com/it/u=2015141617,3171985406&fm=3074&app=3074&f=JPEG?w=1200&h=1570&type=normal&func="],
        figures: [],
        stories: []
      },
      {
        name: "老门东牌坊",
        type: "spot",
        tags: ["小景点", "老门东"],
        desc: "老门东牌坊是老门东内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解老门东的文化脉络。",
    images: ["https://gips2.baidu.com/it/u=1918233259,4168942681&fm=3074&app=3074&f=JPEG"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["老城南街巷肌理", "明清民居", "金陵市井烟火"],
    relics: [
      {
        name: "箍桶巷与明清民居",
    images: ["https://gips1.baidu.com/it/u=3124426790,3670049107&fm=3074&app=3074&f=JPEG"],
        tags: ["明清", "街巷", "民居"],
        desc: "箍桶巷是老门东最具代表性的巷道之一，两侧保留传统民居院落与青砖墙面。街巷尺度亲切，展现了老南京居民日常生活与手艺行当的历史。",
        figures: [],
        stories: [
          { title: "一条巷子的名字", detail: "箍桶巷因旧时箍桶匠聚集而得名。老南京的巷名常常记录着手艺、行当或家族，是城市记忆的活地图。" },
          { title: "青砖小瓦马头墙", detail: "老门东建筑延续江南民居风貌，又带有南京本地的厚重气质，街巷转折之间保留着旧城的尺度感。" }
        ]
      },
      {
        name: "骏惠书屋",
    images: ["https://pic.rmb.bdstatic.com/bjh/3f17b1430ce/260529/2dd775bd9c4bdbef50e4749e61b7cac6.jpeg"],
        tags: ["清代", "书屋", "雕版印书"],
        desc: "骏惠书屋原为清代南京书坊，老门东复建后作为文化空间开放，展示金陵刻书、雕版印刷与江南读书风气。",
        figures: [],
        stories: [
          { title: "书坊里的金陵文脉", detail: "南京刻书业历史悠久，书坊不仅是卖书之地，也是文人交游、版本流传的重要节点。" },
          { title: "从雕版到书店", detail: "在骏惠书屋，古籍刻本与现代书店并置，老城南的书香气质以新的方式延续。" }
        ]
      },
      {
        name: "老门东牌坊与街巷格局",
    images: ["https://gips1.baidu.com/it/u=2015141617,3171985406&fm=3074&app=3074&f=JPEG?w=1200&h=1570&type=normal&func="],
        tags: ["当代", "牌坊", "历史街区"],
        desc: "老门东入口牌坊以传统形制点明街区身份，街巷整体遵循原有肌理修复，使游客能从空间格局上理解南京城南的历史层次。",
        figures: [],
        stories: [
          { title: "修旧如旧", detail: "街区更新尽量保留老墙、老树与巷道走向，让新业态嵌入旧肌理，而不是用全新仿古街区取代记忆。" },
          { title: "门东与门西", detail: "老城南以中华门为界，东为门东、西为门西。两条片区共同构成南京最富生活气息的历史城区。" }
        ]
      }
    ]
  },
  {
    id: "zhanyuan",
    name: "瞻园",
    aliases: ["瞻园", "金陵第一园", "江南四大名园"],
    location: "南京市秦淮区瞻园路128号",
    image: "https://gips2.baidu.com/it/u=756986178,1678105978&fm=3074&app=3074&f=JPEG?w=1080&h=1410&type=normal&func=",
    images: ["https://gips2.baidu.com/it/u=756986178,1678105978&fm=3074&app=3074&f=JPEG?w=1080&h=1410&type=normal&func="],
    level: "全国重点文物保护单位 · 江南四大名园",
    era: "始建于明嘉靖年间",
    intro: "瞻园始建于明嘉靖年间，是南京保存最完整的明清古典园林之一，与苏州拙政园、留园、无锡寄畅园并称『江南四大名园』。园名取欧阳修『瞻望玉堂，如在天上』之意，乾隆南巡时曾驻跸于此并题写匾额。",
    subspots: [
      {
        name: "静妙堂",
        type: "spot",
        tags: ["小景点", "瞻园"],
        desc: "静妙堂是瞻园内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解瞻园的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/%E7%9E%BB%E5%9B%AD%E9%9D%99%E5%A6%99%E5%A0%822019.jpg/960px-%E7%9E%BB%E5%9B%AD%E9%9D%99%E5%A6%99%E5%A0%822019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "扇亭",
        type: "spot",
        tags: ["小景点", "瞻园"],
        desc: "扇亭是瞻园内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解瞻园的文化脉络。",
    images: ["https://pics2.baidu.com/feed/a9d3fd1f4134970a555f5e4ecfbfaad8a7865d2c.jpeg@f_auto?token=5bf66418e5376b610cb92cf8613a9df5"],
        figures: [],
        stories: []
      },
      {
        name: "历史陈列",
        type: "spot",
        tags: ["小景点", "瞻园"],
        desc: "历史陈列是瞻园内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解瞻园的文化脉络。",
    images: ["https://pics0.baidu.com/feed/6a63f6246b600c3330aa66da1e5f501ed8f9a1f1.jpeg@f_auto?token=b3dbfb059da283aea7b3f27ab74c8734"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["江南四大名园", "明清山石池沼", "六百年紫藤"],
    relics: [
      {
        name: "瞻园山水与静妙堂",
    images: ["https://gips2.baidu.com/it/u=756986178,1678105978&fm=3074&app=3074&f=JPEG?w=1080&h=1410&type=normal&func="],
        tags: ["明清", "园林", "假山"],
        desc: "瞻园以水石取胜，静妙堂居中，四周假山起伏、池水回环。园中湖石堆叠讲究『瘦、皱、漏、透』，在有限空间中营造层叠深远的山水意境。",
        figures: [],
        stories: [
          { title: "江南园林的鼻祖气度", detail: "南京明代园林多达130余处，瞻园是保存最完整的一座。它以更开阔的格局，展现出与苏州园林不同的金陵气象。" },
          { title: "六百年紫藤", detail: "园中古紫藤传为明代所植，春日花垂如瀑，成为瞻园最动人的活文物。" }
        ]
      },
      {
        name: "扇亭与铜亭遗址",
    images: ["https://club2.autoimg.cn/album/g34/M07/D8/EB/userphotos/2025/12/16/09/ChxpWGlAuWKAGCPTAAxWNubWgag219.jpg"],
        tags: ["明代", "亭榭", "建筑巧思"],
        desc: "瞻园西山的扇亭形如折扇，相传建在明代铜亭遗址之上。记载中的铜亭以空心铜柱导热，山下设火房，冬日可使亭内温暖如春。",
        figures: [],
        stories: [
          { title: "六百年前的『空调房』", detail: "铜柱导热、火房供暖的设计让古人在冬日也能于亭中赏景，这种巧思被戏称为明代『空调』。" },
          { title: "一亭两形", detail: "今日扇亭与昔日铜亭相互叠印，园林中的一处小建筑，承载了两套不同的时代想象。" }
        ]
      },
      {
        name: "瞻园历史陈列",
    images: ["https://pics2.baidu.com/feed/a9d3fd1f4134970a555f5e4ecfbfaad8a7865d2c.jpeg@f_auto?token=5bf66418e5376b610cb92cf8613a9df5"],
        tags: ["历史", "文献", "园林记忆"],
        desc: "园内设有历史陈列，梳理瞻园从明代私家园林到近代公共文化空间的变迁，并展出相关园林图、碑刻拓片与修缮档案。",
        figures: [
          { name: "徐达", role: "明初名将，相传为瞻园旧主人", note: "民间传说瞻园所在曾为徐达府邸后园，为这座名园增添了将门与文园交织的色彩。" }
        ],
        stories: [
          { title: "园主的更迭", detail: "数百年间，瞻园几易其主，山水却始终留存。园林比家族更长久，是南京城市记忆最温柔的容器。" },
          { title: "三度整修", detail: "20世纪50年代以来，瞻园经历多次恢复整建，才让今天的山石、池沼与古建重新连成完整画卷。" }
        ]
      }
    ]
  },
  {
    id: "baochuanchang",
    name: "宝船厂遗址公园",
    aliases: ["宝船厂", "龙江船厂", "郑和宝船厂", "龙江宝船厂遗址"],
    location: "南京市鼓楼区漓江路57号",
    image: "https://b0.bdstatic.com/ugc/personal_page_creator/jRqsQFj4IJ2rS6mba5DgFwa309d99487af08e325528ffee53900ce.jpg",
    images: ["https://b0.bdstatic.com/ugc/personal_page_creator/jRqsQFj4IJ2rS6mba5DgFwa309d99487af08e325528ffee53900ce.jpg"],
    level: "省级文物保护单位 · 国家3A级旅游景区",
    era: "明代永乐年间",
    intro: "明代宝船厂位于南京城西北龙江一带，占地千余亩，开作塘七条，是当时世界上规模最大的皇家造船厂，史载大型宝船『悉数建造于宝船厂』。今天遗址仍存三条古船坞，静静诉说着郑和七下西洋的航海壮举。",
    subspots: [
      {
        name: "作塘遗址",
        type: "spot",
        tags: ["小景点", "宝船厂遗址公园"],
        desc: "作塘遗址是宝船厂遗址公园内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解宝船厂遗址公园的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/f5dc8b2cdaa1d57af855ea7d904acd94.png"],
        figures: [],
        stories: []
      },
      {
        name: "宝船模型",
        type: "spot",
        tags: ["小景点", "宝船厂遗址公园"],
        desc: "宝船模型是宝船厂遗址公园内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解宝船厂遗址公园的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/301b66df3c9d93b73fc1c050563838b0.png"],
        figures: [],
        stories: []
      },
      {
        name: "青铜碑廊",
        type: "spot",
        tags: ["小景点", "宝船厂遗址公园"],
        desc: "青铜碑廊是宝船厂遗址公园内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解宝船厂遗址公园的文化脉络。",
    images: ["https://gips0.baidu.com/it/u=2473847642,563107623&fm=3074&app=3074&f=JPEG?w=1987&h=3037&type=normal&func=B?x-bce-process=image/auto-orient,o_1"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["世界最大皇家造船厂", "三条古船坞", "郑和航海记忆"],
    relics: [
      {
        name: "古船坞作塘遗址",
    images: ["https://b0.bdstatic.com/ugc/personal_page_creator/jRqsQFj4IJ2rS6mba5DgFwa309d99487af08e325528ffee53900ce.jpg"],
        tags: ["明代", "船坞", "水下考古"],
        desc: "宝船厂遗址现存四、五、六号作塘，均为600年前的船坞遗存。塘内出土过船体构件、舵杆、木锚与造船工具，是研究明代造船技术的第一手资料。",
        figures: [],
        stories: [
          { title: "七条作塘的规模", detail: "史料记载宝船厂开作塘七条，大型宝船在此建造。今天的遗址公园保留三条水塘，让人得以想象当年的繁忙景象。" },
          { title: "江汊纵横的选址", detail: "这里地势开阔、直通长江，既有充足水面，又便于巨船下水，是天然的理想造船场。" }
        ]
      },
      {
        name: "大舵杆与船用构件",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/f5dc8b2cdaa1d57af855ea7d904acd94.png"],
        tags: ["明代", "木构件", "航海技术"],
        desc: "遗址出土的巨型舵杆与船板、桅座等构件，显示宝船尺度惊人。木材种类、榫卯结构与加工痕迹，为复原明代远洋船型提供了关键证据。",
        figures: [
          { name: "郑和", role: "明代航海家", note: "七次率船队远航西太平洋与印度洋，宝船厂正是其庞大舰队的重要建造基地。" }
        ],
        stories: [
          { title: "巨舵背后的远航", detail: "没有坚固巨大的船舵，便难以横渡大洋。出土的舵杆让人理解明代航海者如何以木与铆接结构征服风浪。" },
          { title: "宝船有多大", detail: "关于郑和宝船的具体尺度学界仍有讨论，但遗址出土的超大构件证明，当时的造船能力确实达到了惊人水平。" }
        ]
      },
      {
        name: "郑和宝船模型",
    images: ["https://pic.rmb.bdstatic.com/bjh/news/301b66df3c9d93b73fc1c050563838b0.png"],
        tags: ["明代", "船模", "航海文化"],
        desc: "园内陈列多艘宝船模型，依据文献与考古发现复原船体形制。多桅多帆的庞大船身，直观呈现明代海上丝路的恢宏想象。",
        figures: [
          { name: "郑和", role: "三保太监，航海家", note: "从南京出发，七下西洋，把中国的丝瓷与造船技术带到辽阔海域。" }
        ],
        stories: [
          { title: "从龙江出发", detail: "宝船建成后沿长江驶入大海，南京因此成为明代远洋航海的重要起点，开启了世界航海史上的壮丽篇章。" },
          { title: "模型与想象", detail: "每一种宝船模型都凝结着学者对文献的不同理解。模型之间的细微差异，正是历史研究的迷人之处。" }
        ]
      }
    ]
  },
  {
    id: "fangshan",
    name: "方山定林寺",
    aliases: ["定林寺", "方山", "上定林寺", "定林寺塔"],
    location: "南京市江宁区方山北麓",
    image: "https://gips1.baidu.com/it/u=2351141469,3671427307&fm=3074&app=3074&f=JPEG?w=1920&h=2530&type=normal&func=",
    images: ["https://gips1.baidu.com/it/u=2351141469,3671427307&fm=3074&app=3074&f=JPEG?w=1920&h=2530&type=normal&func="],
    level: "南京市文物保护单位 · 金陵名刹",
    era: "南朝始建，南宋乾道九年（1173）建塔",
    intro: "方山定林寺位于江宁方山北麓，距今已有1500多年历史。上定林寺原在钟山，南宋乾道年间由僧善鉴迁建方山并筑塔。佛教界有『南定林、北少林』之说，这里也是《文心雕龙》成书地的重要文化坐标。",
    subspots: [
      {
        name: "定林寺塔",
        type: "spot",
        tags: ["小景点", "方山定林寺"],
        desc: "定林寺塔是方山定林寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解方山定林寺的文化脉络。",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/%E6%96%B9%E5%B1%B1%E5%AE%9A%E6%9E%97%E5%AF%BA%E5%A1%94.jpeg/960px-%E6%96%B9%E5%B1%B1%E5%AE%9A%E6%9E%97%E5%AF%BA%E5%A1%94.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        figures: [],
        stories: []
      },
      {
        name: "文心院",
        type: "spot",
        tags: ["小景点", "方山定林寺"],
        desc: "文心院是方山定林寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解方山定林寺的文化脉络。",
    images: ["https://gips0.baidu.com/it/u=3414901891,604417814&fm=3074&app=3074&f=JPEG?w=1440&h=1890&type=normal&func="],
        figures: [],
        stories: []
      },
      {
        name: "陆游题刻",
        type: "spot",
        tags: ["小景点", "方山定林寺"],
        desc: "陆游题刻是方山定林寺内最值得细看的组成部分之一，承载着这片古迹鲜活的历史细节。游览时不妨放慢脚步，结合现场格局理解方山定林寺的文化脉络。",
    images: ["https://pic.rmb.bdstatic.com/bjh/down/OPZksiMdWmynlXZ_Dk4uqgcceb4853a145f10f51461405822e6b4f.jpg"],
        figures: [],
        stories: []
      }
    ],
    highlights: ["南定林北少林", "宋代斜塔", "《文心雕龙》文化"],
    relics: [
      {
        name: "定林寺塔",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/%E6%96%B9%E5%B1%B1%E5%AE%9A%E6%9E%97%E5%AF%BA%E5%A1%94.jpeg/960px-%E6%96%B9%E5%B1%B1%E5%AE%9A%E6%9E%97%E5%AF%BA%E5%A1%94.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
        tags: ["南宋", "砖塔", "斜塔"],
        desc: "定林寺塔建于南宋乾道九年（1173年），八面七层，高约13米，为仿木结构楼阁式砖塔。塔身因地基与材料原因向北倾斜，2003年经纠偏加固后仍保留倾斜姿态，被称为南京版『斜塔』。",
        figures: [],
        stories: [
          { title: "斜而不倒", detail: "塔角梁采用当地火山石，石质轻而耐久。历经八百余年风雨，塔身微倾却依然挺立，是古代建筑技术的生动见证。" },
          { title: "塔随寺名", detail: "钟山上定林寺废弃后，僧善鉴请额于方山重建，塔随寺名，也把一段六朝佛寺历史延续到了新的山麓。" }
        ]
      },
      {
        name: "上定林寺遗址与《文心雕龙》",
    images: ["https://gips1.baidu.com/it/u=2351141469,3671427307&fm=3074&app=3074&f=JPEG?w=1920&h=2530&type=normal&func="],
        tags: ["南朝", "佛寺遗址", "文学"],
        desc: "上定林寺原在钟山，南朝刘宋元嘉十六年（439年）由竺法秀创建，被誉为当时庄严宏丽的佛寺。学界认为刘勰曾在定林寺生活并写成《文心雕龙》。",
        figures: [
          { name: "刘勰", role: "南朝文学理论家", note: "在定林寺期间写成《文心雕龙》，系统论述文学创作与批评，成为中国文论经典。" },
          { name: "善鉴", role: "南宋僧人", note: "因钟山上定林寺荒废，募资在方山重建寺院并建塔，延续了定林法脉。" }
        ],
        stories: [
          { title: "佛寺里的文学经典", detail: "《文心雕龙》诞生于佛寺环境，说明六朝佛学、文学与士人交往之密切。山林清修，反而成就了一部文学理论巨著。" },
          { title: "南定林，北少林", detail: "定林寺在佛教史上地位崇高，民间以『南定林、北少林』概括其声望，可见金陵佛脉之盛。" }
        ]
      },
      {
        name: "陆游题刻与文人游踪",
    images: ["https://gips1.baidu.com/it/u=2345493659,643615257&fm=3074&app=3074&f=JPEG"],
        tags: ["南宋", "石刻", "题咏"],
        desc: "方山一带留有陆游游定林寺的题刻记载，『乾道乙酉七月四日，笠泽陆务观冒大雨独游定林』一句，为古寺增添了文人雨中寻幽的画面。",
        figures: [
          { name: "陆游", role: "南宋诗人", note: "冒雨独游定林，留下题刻，让一座山寺与一位诗人结下跨越千年的缘分。" }
        ],
        stories: [
          { title: "雨中访古", detail: "大雨没有挡住陆游的脚步，反而让这次独游更具诗意。文人的题刻，让古寺的幽静被后世反复想象。" },
          { title: "从钟山到方山", detail: "题刻也证明下定林寺旧址在钟山一带，而后人对方山定林寺的认定，正是依靠这些文献与石刻相互印证。" }
        ]
      }
    ]
  }
  ]
};

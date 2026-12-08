/* ============ 西安目的地景点文物知识库 ============ */
window.DESTINATION_DATA = window.DESTINATION_DATA || {};
window.DESTINATION_DATA.xian = {
  id: "xian",
  name: "西安",
  pinyin: "xian",
  spots: [
    {
      id: "bingmayong",
      name: "秦始皇帝陵博物院",
      aliases: ["兵马俑", "秦始皇兵马俑", "秦陵", "西安兵马俑"],
      location: "陕西省西安市临潼区",
      level: "世界文化遗产 · 5A景区",
      era: "秦代（公元前221—前206年）",
      intro: "秦始皇帝陵博物院建立在秦始皇陵兵马俑坑遗址之上。1974年春，临潼农民打井时意外发现陶俑残片，震惊世界的『第八大奇迹』由此重见天日。已发掘的一、二、三号俑坑总面积两万余平方米，出土陶俑陶马八千余件，皆按秦军编组排列，千人千面、栩栩如生，再现了大秦帝国的军阵雄姿。1987年被列入《世界遗产名录》。",
      highlights: ["『世界第八大奇迹』", "出土陶俑八千余件", "千人千面无一雷同"],
      relics: [
        {
          name: "跪射俑",
          tags: ["秦代", "陶俑", "镇馆之宝"],
          desc: "二号坑出土的跪射俑是兵马俑中保存最完整的一尊：单膝跪地、双手作持弩状，发髻偏右、铠甲纹路清晰，连鞋底的针脚都刻画分明。因其低姿态、重重心，出土时几乎未经修复，被誉为兵马俑的『镇馆之宝』。",
          figures: [
            { name: "秦始皇", role: "秦始皇帝嬴政", note: "13岁即位即开始营建陵墓，动用刑徒七十余万人，兵马俑正是其地下军团。" }
          ],
          stories: [
            { title: "打井打出世界奇迹", detail: "1974年3月，西杨村农民杨志发等人抗旱打井，挖出陶俑头颅，吓得以为挖到了『瓦爷庙』，考古队进驻后揭开千古之谜。" },
            { title: "秦俑彩绘消失之谜", detail: "秦俑原本通体彩绘，朱红、粉绿、紫蓝鲜艳夺目，出土后彩绘因失水卷曲脱落，如今用聚乙二醇保护技术才抢救下部分色彩。" }
          ]
        },
        {
          name: "铜车马",
          tags: ["秦代", "青铜", "青铜之冠"],
          desc: "1980年出土于秦始皇陵西侧，两乘大型彩绘铜车马按真实车马二分之一比例制作，由三千多个零件组成，工艺极其精湛：伞盖厚度仅2毫米，马络头上的铜丝直径不足0.5毫米，被称为『青铜之冠』。一号车为『立车』（警卫车），二号车为『安车』（卧车）。",
          figures: [
            { name: "秦始皇帝", role: "嬴政", note: "生前巡游天下『五次出巡』，铜车马再现了皇帝车驾的仪制。" }
          ],
          stories: [
            { title: "『青铜之冠』的修复", detail: "铜车马出土时碎成千余块，考古与文物修复专家历时数年、绘图千余张才将其复原，堪称文物修复史上的壮举。" },
            { title: "两毫米的伞盖", detail: "二号车伞盖一次浇铸成型，厚度仅两毫米且处处均匀，两千二百年前的铸造水平至今令冶金专家叹服。" }
          ]
        },
        {
          name: "秦陵铜剑",
          tags: ["秦代", "兵器", "铬盐防锈"],
          desc: "兵马俑坑出土的青铜剑长逾90厘米，剑身修长挺拔，历经两千多年出土时依然光亮锋利，可一次划破十余张纸。检测发现剑表面有一层含铬的氧化层，具防锈功能，引发关于古代表面处理工艺的广泛讨论。",
          figures: [
            { name: "秦军将士", role: "秦国锐士", note: "《战国策》载秦军『虎贲之士跿跔科头』，长剑与长矛正是秦军横扫六国的利器。" }
          ],
          stories: [
            { title: "被压弯两千年的剑", detail: "一柄铜剑被陶俑压弯了两千年，移开陶俑的瞬间竟在众目睽睽之下弹回笔直，古人记忆合金般的谜题至今仍是话题。" },
            { title: "标准化军工", detail: "秦俑坑兵器上刻有工匠名（物勒工名），形制误差极小，显示秦代已有类似流水线的标准化军工制度。" }
          ]
        }
      ]
    },
    {
      id: "dayanta",
      name: "大雁塔",
      aliases: ["大慈恩寺", "西安大雁塔", "慈恩寺塔"],
      location: "陕西省西安市南郊",
      level: "全国重点文物保护单位 · 世界遗产丝绸之路段",
      era: "唐永徽三年（652）始建",
      intro: "大雁塔位于大慈恩寺内，为保存玄奘法师自天竺取回的经卷佛像而建，是现存最早、规模最大的唐代四方楼阁式砖塔，塔高64.5米，七层方形。唐代中举进士有『雁塔题名』之俗，塔下曾存褚遂良所书《圣教序》碑。大雁塔是古都西安的标志，也是丝绸之路佛教东传的历史见证。",
      highlights: ["玄奘译经藏经之所", "唐雁塔题名遗俗", "丝路世界遗产点"],
      relics: [
        {
          name: "《大唐三藏圣教序》碑",
          tags: ["唐代", "碑刻", "褚遂良书"],
          desc: "大雁塔下现存两通名碑：唐太宗撰《大唐三藏圣教序》与唐高宗《述圣记》，均由褚遂良书丹，世称『雁塔圣教序』。褚书清丽刚劲，是初唐楷书的巅峰之作，碑身至今保存完好，历代拓本无数。",
          figures: [
            { name: "玄奘", role: "唐代高僧、译经家", note: "西行五万里取经回国，主持大慈恩寺译场，译经七十五部千余卷，并设计建塔以藏经像。" },
            { name: "褚遂良", role: "初唐书法大家", note: "与欧阳询、虞世南、薛稷并称『初唐四家』，『雁塔圣教序』为其晚年代表作，一碑而立千年楷法范式。" }
          ],
          stories: [
            { title: "雁塔题名", detail: "唐中宗神龙以后，新科进士曲江宴罢，齐登大雁塔题名塔壁，白居易一句『慈恩塔下题名处，十七人中最少年』道尽春风得意。" },
            { title: "玄奘的『选址』", detail: "玄奘担心取回的经像散失，奏请建塔；最初拟用石料，因工期庞大改为砖塔，仿西域窣堵波形制，历经七次修葺定型为今日七层。" }
          ]
        },
        {
          name: "释迦牟尼佛舍利",
          tags: ["唐代", "舍利", "佛教圣物"],
          desc: "大雁塔顶层塔室存有舍利，塔内还供奉玄奘从天竺携归的佛像、经卷。2000年前后塔身维修时曾发现唐代地宫遗迹与文物线索。舍利与佛经是玄奘西行带回的最珍贵遗产，见证了中印文化交流的辉煌篇章。",
          figures: [
            { name: "玄奘", role: "三藏法师", note: "在那烂陀寺师从戒贤法师，带归经像舍利六百余部类，其《大唐西域记》成为研究中亚南亚历史的第一手资料。" }
          ],
          stories: [
            { title: "『雁塔』之名的由来", detail: "一说取自印度『雁塔』传说——僧人断食、群雁投崖以身布施，玄奘感其诚建塔纪念；一说唐代举子喻塔如雁行序进。" },
            { title: "塔身微倾的守护战", detail: "因地下水开采，大雁塔曾倾斜逾一米，西安封井回灌地下水数十年后，塔体倾斜逐年回正，成为古城守护文物的佳话。" }
          ]
        }
      ]
    },
    {
      id: "chengqiang",
      name: "西安城墙",
      aliases: ["西安古城墙", "明城墙", "长安城墙", "永宁门"],
      location: "陕西省西安市",
      level: "全国重点文物保护单位 · 5A景区（含钟鼓楼）",
      era: "明洪武三年（1370）扩建",
      intro: "西安城墙是在唐长安皇城基础上于明代扩建而成的古城垣，周长约13.74公里，是中国现存规模最大、保存最完整的古代城垣。城垣设有四门（长乐、安定、永宁、安远）、瓮城、敌台、角楼等完整防御体系。城内钟楼、鼓楼遥相呼应，构成古都『城-楼-街』的空间格局，如今是西安的城市客厅与文化地标。",
      highlights: ["现存最完整古代城垣", "周长13.74公里", "完整明式防御体系"],
      relics: [
        {
          name: "永宁门城楼",
          tags: ["明代", "城楼", "南门"],
          desc: "永宁门为西安城墙正南门，寓意『永保安宁』，是恢复最完整、规格最高的城门，拥有闸楼、箭楼、正楼（城楼）三重门楼和两道瓮城。其城楼为明代重檐歇山顶建筑，气势雄浑，是今日西安接待国宾、举行入城仪式的『国门』。",
          figures: [
            { name: "朱元璋", role: "明太祖", note: "洪武三年命长兴侯耿炳文扩建西安府城，将唐皇城包入其中，奠定今日城墙的规模。" }
          ],
          stories: [
            { title: "『永宁』的门禁咒", detail: "民间相传西安城墙四门只有南门不开正门洞，因传说若直通朱雀门会『动了龙脉』，虽为传说，南门瓮城格局确实与诸门不同。" },
            { title: "城门里的迎宾礼", detail: "『大唐迎宾盛礼』在永宁门瓮城上演，各国来宾均曾在此接受仿古入城式，古城门成了新时代的城市名片。" }
          ]
        },
        {
          name: "西安钟楼",
          tags: ["明代", "楼阁", "地标"],
          desc: "西安钟楼建于明洪武十七年（1384年），万历十年整体迁移至今址，是我国现存规模最大、保存最完整的钟楼。楼高36米，三重檐四角攒尖顶，基座为正方形砖石城台，楼内原有唐景云钟（原件藏碑林，今悬仿制品），晨钟暮鼓报时全城。",
          figures: [
            { name: "景云钟", role: "唐睿宗李旦景云年间铸钟", note: "唐睿宗亲撰铭文的青铜大钟，钟声『洪钟震响』，被誉为『天下第一名钟』，原件现藏西安碑林博物馆。" }
          ],
          stories: [
            { title: "整体搬家三百年前", detail: "1582年因城市中轴变迁，钟楼被整体拆卸、原样迁移约1000米，木构榫卯编号复原，误差毫厘——明代工程技术的奇迹。" },
            { title: "晨钟暮鼓的城市节律", detail: "钟楼报晨、鼓楼报暮，『晨钟暮鼓』由此成为长安城一天的呼吸；1997年景云钟仿制品重悬，断响数十年的钟声再度唤醒古城。" }
          ]
        }
      ]
    },
    {
      id: "华山",
      name: "华山",
      aliases: [
        "西岳华山",
        "太华山",
        "西岳"
      ],
      location: "陕西省渭南市华阴市，东距西安约120公里",
      image: "https://ts2.mm.bing.net/th?id=OIP.WkfU_wmgWWip8hOU-8fG0QHaLG&pid=15.1&w=1024&h=768",
      images: [
        "https://ts2.mm.bing.net/th?id=OIP.WkfU_wmgWWip8hOU-8fG0QHaLG&pid=15.1&w=1024&h=768",
        "https://youimg1.c-ctrip.com/target/fd/tg/g4/M02/29/8B/CggYHFaPLDCAZfVKACiZyybu7Dw641_C_640_10000.jpg",
        "https://pic.nximg.cn/file/20221115/21319742_132854594129_2.jpg"
      ],
      level: "国家5A级旅游景区 · 国家重点风景名胜区 · 世界地质遗产",
      era: "古称西岳；1982年列入第一批国家重点风景名胜区",
      intro: "华山位于陕西省渭南市华阴市，东距西安约120公里，是五岳中的西岳，素有『奇险天下第一山』之称，亦称『华夏之根』。山体由一整块硕大的花岗岩构成，四面如削、壁立千仞，东、西、南、北、中五峰环峙，主峰南峰海拔2154.9米，为五岳最高峰。华山是道教主流全真派的圣地，被列为『第四洞天』，现存七十二处半悬空洞与二十余座道观。苍龙岭、千尺幢、长空栈道等险道与云海、日出齐名，秦皇汉武等历代帝王曾在此祭祀。华山现为国家5A级旅游景区、国家重点风景名胜区与世界地质遗产。",
      subspots: [],
      highlights: [
        "五岳最高峰南峰2154.9米",
        "长空栈道悬空第一天险",
        "全真派圣地第四洞天"
      ],
      relics: [
        {
          name: "长空栈道",
          images: [
            "https://ts1.mm.bing.net/th?id=OIP.iRQghqeLaVLYuXypTKgPCQHaHa&pid=15.1&w=1024&h=768",
            "https://pic2.zhimg.com/v2-6a3feb9ee907ae6e27c81c0ee81be614_r.jpg",
            "https://n.sinaimg.cn/front/189/w600h389/20190114/qZpl-hrpcmqw7594688.jpg"
          ],
          tags: [
            "南峰",
            "栈道",
            "华山第一天险"
          ],
          desc: "长空栈道筑在南峰东侧的绝壁山腰，以石孔嵌入铁椽、上铺木板的形制凌空而建，游人须挽紧铁索、面壁侧足，一段段挪步前行，脚下即是万丈深渊。栈道全程悬于垂直崖壁之上，仅容一人通行，被誉为『华山第一天险』，是华山『奇险天下第一山』品格最极致的体现。多数游客行至栈道口便望而却步，走完全程者回头俯瞰云雾在脚下翻涌，方知这四个字的分量。",
          figures: [],
          stories: [
            {
              title: "凌空百尺第一天险",
              detail: "长空栈道嵌在南峰东侧的垂直崖壁上，木板与铁索悬于万丈深渊之上，行走时须面壁挽索、侧足挪步。许多游客在栈道口便却步转身，而走完全程的人回头俯瞰云雾在脚下翻涌，方知『奇险天下第一山』五字的分量。"
            }
          ]
        },
        {
          name: "鹞子翻身",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP.NGtW0StTVWcwAYmGz-TE0wHaHa&pid=15.1&w=1024&h=768",
            "https://ss2.baidu.com/6ONYsjip0QIZ8tyhnq/it/u=1373955169,1325499550&fm=199&app=68&f=JPEG?w=750&h=750&s=D92000D7C06F86EF120CF9B403005001",
            "https://b2b-material.cdn.bcebos.com/qNA5XIClwfnvtgs2mdFgOhAFQos.jpg?x-bce-process=image%2Fresize%2Cw_750%2Fformat%2Cf_auto%2Fquality%2Cq_90"
          ],
          tags: [
            "东峰",
            "险道",
            "下棋亭"
          ],
          desc: "鹞子翻身是东峰崖壁上的一处险道，游人须面向崖壁、挽住铁索，以脚尖试探石窝，如鹞子翻身一般倒转身体缓缓垂降，故名。它是华山仅次于长空栈道的著名险境，通道尽头连接崖下孤悬的下棋亭，登亭者需由此上下。与长空栈道的水平悬行不同，鹞子翻身考验的是向下的胆量与手脚配合，是华山险道体验的另一番滋味。",
          figures: [],
          stories: []
        },
        {
          name: "五峰",
          images: [
            "https://ts1.mm.bing.net/th?id=OIP.FvYOvP_zVMhq1xHVsRF0xAHaEK&pid=15.1&w=1024&h=768",
            "https://so1.360tres.com/t0165456518292505f7.jpg",
            "https://bkimg.cdn.bcebos.com/pic/d058ccbf6c81800afc737ae4b13533fa838b4742?x-bce-process=image/format,f_auto/resize,m_lfit,limit_1,h_336"
          ],
          tags: [
            "自然景观",
            "主峰群",
            "五岳之巅"
          ],
          desc: "华山由五座主峰组成：东峰朝阳海拔2096米，峰顶朝阳台是观日出的最佳位置；西峰莲花海拔2082米，峰顶巨石形如莲花瓣；南峰落雁海拔2154.9米，为五岳最高峰，峰顶有仰天池；北峰云台海拔1614米，三面绝壁，是登山枢纽，峰顶立有金庸题写的『华山论剑』碑；中峰玉女相传为秦穆公之女弄玉与萧史隐居之地，峰顶有玉女祠。五峰之间苍龙岭等险道相连，峰峰有典。",
          figures: [],
          stories: [
            {
              title: "沉香劈山救母",
              detail: "西峰峰顶有一块中裂的巨石『斧劈石』，相传正是神话《宝莲灯》中沉香劈山救母之处——沉香为救被压在西峰之下的母亲三圣母，持神斧劈开山岩，巨石应声而裂。传说未必可考，斧劈石的裂缝至今仍在峰顶，成为西峰最有人气的景点。"
            }
          ]
        }
      ]
    },
    {
      id: "黄河壶口瀑布",
      name: "黄河壶口瀑布",
      aliases: [
        "壶口瀑布",
        "壶口"
      ],
      location: "陕西省延安市宜川县壶口镇，与山西省临汾市吉县共有，地处秦晋大峡谷",
      image: "https://ts2.mm.bing.net/th?id=OIP.IRgpscNE8E3y4PyVNlIw9wHaEX&pid=15.1&w=1024&h=768",
      images: [
        "https://ts2.mm.bing.net/th?id=OIP.IRgpscNE8E3y4PyVNlIw9wHaEX&pid=15.1&w=1024&h=768",
        "https://r1.visitbeijing.com.cn/vbj-s/2018/0920/20180920014215531.jpg",
        "https://bkimg.cdn.bcebos.com/pic/562c11dfa9ec8a1347a661f8f403918fa0ecc06d?x-bce-process=image/format,f_auto/resize,m_lfit,limit_1,h_960"
      ],
      level: "国家5A级旅游景区 · 国家级风景名胜区 · 世界上最大的黄色瀑布",
      era: "黄河中游秦晋大峡谷河段，『千里黄河一壶收』",
      intro: "黄河壶口瀑布位于黄河中游的秦晋大峡谷，为陕西省延安市宜川县与山西省临汾市吉县两省共有。黄河上游河面宽三四百米，流至此地骤然收束至二三十米，河水被挤进石槽、从二十多米高的陡崖上倾注而泻，如灌入一把巨壶，『千里黄河一壶收』与『壶口』之名即由此而来。它是世界上最大的黄色瀑布、中国第二大瀑布，水雾腾空、轰鸣如雷。抗日战争时期，词作者光未然在此目睹瀑布壮景，写下《黄河大合唱》的歌词，『风在吼，马在叫，黄河在咆哮』自此与这道黄色瀑布一起成为民族精神的象征。壶口斗鼓、黄河号子等民俗已列入国家级非物质文化遗产。",
      subspots: [],
      highlights: [
        "世界最大黄色瀑布",
        "千里黄河一壶收",
        "黄河大合唱诞生地"
      ],
      relics: [
        {
          name: "壶口四大奇观",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP.dC7SkCse_fqQL5XF332raAHaRh&pid=15.1&w=1024&h=768",
            "https://n.sinaimg.cn/sinacn23/299/w564h1335/20180903/17da-hiqtcan6880257.jpg",
            "https://pic.ibaotu.com/02/06/58/31Y888piCtN7.jpg-0.jpg!ww7006"
          ],
          tags: [
            "自然奇观",
            "水雾",
            "彩虹"
          ],
          desc: "壶口瀑布素以『四大奇观』闻名：飞瀑激起的水雾腾空而起，如袅袅烟云在上空盘旋，仿佛给瀑布披上薄如蝉翼的衣裳，古人诗云『收来一壶水，放出半天云』；阳光斜照时，彩虹横跨水雾之上，上接长空、下临水帘，随日光角度变换位置；再加雷霆般的瀑声与奔腾翻卷的金色洪流，水、雾、虹、声交织成黄河上最震撼的一幕。",
          figures: [
            {
              name: "光未然",
              role: "《黄河大合唱》词作者",
              note: "抗战时期在壶口目睹瀑布壮景后创作歌词，与冼星海合作完成《黄河大合唱》，成为激励民族斗志的精神旗帜。"
            }
          ],
          stories: [
            {
              title: "《黄河大合唱》在壶口",
              detail: "抗日战争时期，诗人光未然随抗敌演剧队在壶口东渡黄河，亲眼看见三四百米宽的洪流被收进石槽、雷霆万钧的场面，写下长诗《黄河吟》，后经冼星海谱曲成为《黄河大合唱》。『风在吼，马在叫，黄河在咆哮』从此与这道黄色瀑布一起，镌进民族的记忆。"
            }
          ]
        },
        {
          name: "孟门山",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP.C-ISJS0zIiEc5oieMSn8YwAAAA&pid=15.1&w=1024&h=768",
            "https://cmsimg01.71360.com/data/u22737/public/201803/20180302/2018030209045183668.png",
            "https://img2020.cnblogs.com/blog/1895108/202102/1895108-20210218103826287-986031947.png"
          ],
          tags: [
            "地质奇观",
            "河心石岛",
            "观瀑胜地"
          ],
          desc: "孟门山是壶口下游河道中的石岛，距瀑布约数里之遥。从这里回望壶口，景色别有层次：缤纷的彩虹上接长空、下临水帘，瀑布全景尽收眼底，古人记载『在孟门观其壶口景色，缤纷的彩虹，上接长空，下临壶口水帘，更加美丽异常』。上瀑下岛遥相呼应，孟门山因此被视为观壶口的第一胜地，也是研究黄河河道变迁的天然标本。",
          figures: [],
          stories: []
        },
        {
          name: "观瀑亭",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP._yBpEbH6AR9xo_Jntl9oUQHaJ3&pid=15.1&w=1024&h=768",
            "https://pic.nximg.cn/file/20221106/24754837_163951271106_2.jpg"
          ],
          tags: [
            "观景建筑",
            "瀑布公园",
            "最佳视角"
          ],
          desc: "观瀑亭建于壶口瀑布公园内的高处，是俯瞰瀑布主流的最佳位置。凭栏望去，三百余米宽的黄河洪流在此收束成一道金色瀑柱，水雾扑面、涛声震谷。地质观测显示，壶口瀑布是一条『移动式』的瀑布，以每年约一米的速度向上游后退，两千七百余年间累计上移了可观距离——今日亭中所见的河道形态，与古人所见已不相同。",
          figures: [],
          stories: [
            {
              title: "会移动的瀑布",
              detail: "壶口瀑布是一条金黄色干流大瀑布，也是罕见的『移动式、潜伏式』瀑布。据陕西省水利厅记载，瀑布以每年约一米的速度向上游推移，两千七百余年间已上移出很远的距离。所谓『三十年河东、三十年河西』，在壶口有了最直观的注脚。"
            }
          ]
        }
      ]
    },
    {
      id: "法门寺",
      name: "法门寺",
      aliases: [
        "法门寺文化景区",
        "法门寺真身宝塔",
        "法门寺珍宝馆"
      ],
      location: "陕西省宝鸡市扶风县法门镇，距西安约120公里",
      image: "https://ts2.mm.bing.net/th?id=OIP.DsvL5jzX3d43OvNdJuM0eAHaE8&pid=15.1&w=1024&h=768",
      images: [
        "https://ts2.mm.bing.net/th?id=OIP.DsvL5jzX3d43OvNdJuM0eAHaE8&pid=15.1&w=1024&h=768",
        "https://pic3.zhimg.com/v2-59199f319dda1dbfb9e8f21cdf9e459a_r.jpg",
        "https://pic1.zhimg.com/v2-f3b09df23b1f46adca4fa3213ea0f7d0_b.jpg"
      ],
      level: "国家5A级旅游景区",
      era: "始建于东汉末年，距今约1700年",
      intro: "法门寺位于陕西省宝鸡市扶风县法门镇，始建于东汉末年，距今约1700年历史，因安置佛祖释迦牟尼指骨舍利而成为唐代皇家寺庙，有『关中塔庙始祖』之称。1981年明代真身宝塔半边坍塌，1987年重修清理塔基时唐代地宫意外现世，出土佛指舍利与两千余件大唐皇室供奉珍宝，轰动世界。今日的法门文化景区由古寺院、法门寺博物馆与合十舍利塔三大区域组成：佛光大道绵延1230米、宽48米，148米高的合十舍利塔成为景区地标，农历初一、十五及节假日期间佛指舍利开放瞻礼。景区现为国家5A级旅游景区，被誉为读懂大唐文化的宝藏去处。",
      subspots: [],
      highlights: [
        "供奉佛指舍利的皇家寺庙",
        "1987年地宫珍宝现世",
        "148米合十舍利塔地标"
      ],
      relics: [
        {
          name: "真身宝塔",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP.W3l-QyspKyBl__b0Hb8sUgHaFk&pid=15.1&w=1024&h=768",
            "https://imagepphcloud.thepaper.cn/pph/image/261/541/197.jpg",
            "https://www.jxxyy.com.cn/UploadFile/upload/20220127014.jpg"
          ],
          tags: [
            "明代",
            "佛塔",
            "关中塔庙始祖"
          ],
          desc: "真身宝塔是法门寺的千年地标、古寺院区域的核心。今塔为明代重修的形制，1981年8月24日塔身半边坍塌，另一半屹立不倒，成为轰动一时的奇观；塔下即是深埋的唐代地宫。法门寺因塔建寺、因塔藏舍利，自东汉创寺以来历代修缮不绝，红墙与古柏环绕之间，仍保留着延续千年的古寺风貌，故有『关中塔庙始祖』之誉。",
          figures: [],
          stories: [
            {
              title: "半壁塔倒出的千年地宫",
              detail: "1981年8月24日，法门寺明代真身宝塔半边坍塌，另一半却屹立不倒。1987年重修清理塔基时，深埋塔下的唐代地宫意外现世，封闭千年的地宫里，佛指舍利与两千余件大唐皇室供奉珍宝重见天日，一举震动考古界与佛教界。"
            }
          ]
        },
        {
          name: "法门寺地宫",
          images: [
            "https://ts4.mm.bing.net/th?id=OIP.WoD8ULVFMWV3OVmnQ-9cdwHaCe&pid=15.1&w=1024&h=768",
            "https://iguopin-company.oss-cn-beijing.aliyuncs.com/134103185500409039/logo/20250211/134117221537417893.jpg",
            "https://uploadfile.ltdcdn.com/uploadfilev2/image/0/16/222/2023-05/16842187347364.png?imageView2/1/w/720/h/511"
          ],
          tags: [
            "唐代",
            "地宫",
            "佛指舍利"
          ],
          desc: "唐代地宫位于真身宝塔之下，为埋藏佛指舍利而建。1987年考古清理时，地宫出土各类唐代皇室供奉文物两千余件，从鎏金银捧真身菩萨到秘色瓷器物，等级之高、保存之完整世所罕见。地宫原址在塔下原状陈列，参观时可循甬道下探，隔玻璃细看千年前皇室礼佛的原貌；佛指舍利于农历初一、十五及节假日期间开放瞻仰，出发前宜查好瞻礼时间。",
          figures: [],
          stories: []
        },
        {
          name: "法门寺博物馆",
          images: [
            "https://ts2.mm.bing.net/th?id=OIP.fXgFyXIhgWoD_k3fiqF4BgHaE7&pid=15.1&w=1024&h=768",
            "https://pic.nximg.cn/file/20221113/12398452_110408758100_2.jpg"
          ],
          tags: [
            "唐代",
            "博物馆",
            "珍宝馆"
          ],
          desc: "法门寺博物馆（珍宝馆）与古寺院相邻，集中展出1987年地宫出土的唐代皇家文物，藏品逾两千件。秘色瓷、鎏金八重宝函、银花双轮十二环锡杖并称三大镇馆之宝：八重宝函层层相套、雕饰繁复，锡杖是唐代金银工艺的集大成之作，鎏金银捧真身菩萨亦为国宝级重器。一件件大唐宫廷珍宝在此直观呈现盛唐工艺的巅峰水准，文物背后的故事极为丰富，宜留足参观时间。",
          figures: [],
          stories: []
        },
        {
          name: "合十舍利塔",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP.W8rWpQIIxiibBzBawViM-wHaE7&pid=15.1&w=1024&h=768",
            "https://pic.pngsucai.com/00/96/30/99d608c8d42e6f1a.webp",
            "https://pic.pngsucai.com/01/16/48/ae808acadf832b63.webp"
          ],
          tags: [
            "现代",
            "佛塔",
            "景区地标"
          ],
          desc: "合十舍利塔高148米，以双手合十的造型矗立于景区中轴线东侧，是法门文化景区的标志性建筑，塔内安奉佛指舍利。塔前的佛光大道长1230米、宽48米，将山门与舍利塔连为一体，道路两侧雕塑庄严大气，步行需一小时左右，园区亦提供电瓶车接驳。每逢农历初一、十五及法定节假日，佛指舍利在塔内开放瞻礼，万人云集的场面是景区一大盛景。",
          figures: [],
          stories: []
        },
        {
          name: "佛光大道",
          images: [
            "https://ts1.mm.bing.net/th?id=OIP.jTY8hmw1FMu6hkEy-OIPuwHaFD&pid=15.1&w=1024&h=768",
            "https://x0.ifengimg.com/res/2022/1336285791521362913D5F2CFC0A099925F1440F_size3096_w2048_h1363.jpeg",
            "https://zsrbapp.zsnews.cn/api-v2/storage/upload/20250908/pldRL7g1SKygKW1hbFEMUGdRSr8MVas1kFQCf0dw.jpg"
          ],
          tags: [
            "现代",
            "中轴大道",
            "朝圣序列"
          ],
          desc: "佛光大道是贯通法门文化景区山门与合十舍利塔的中轴大道，长1230米、宽48米，道路两侧雕塑庄严大气。步行全程约需一小时，园区提供电瓶车接驳；大道尽头即是148米高的合十舍利塔，『山门—大道—宝塔』的序列一气呵成，是整个景区建筑格局的中枢。",
          figures: [],
          stories: []
        }
      ]
    },
    {
      id: "大唐芙蓉园",
      name: "大唐芙蓉园",
      aliases: [
        "芙蓉园",
        "大唐芙蓉园景区"
      ],
      location: "陕西省西安市曲江新区，大雁塔之侧",
      image: "https://ts1.mm.bing.net/th?id=OIP.AmN5fsVc8zVdL1PCnVhUpQHaE6&pid=15.1&w=1024&h=768",
      images: [
        "https://ts1.mm.bing.net/th?id=OIP.AmN5fsVc8zVdL1PCnVhUpQHaE6&pid=15.1&w=1024&h=768",
        "https://tr-osdcp.qunarzz.com/tr-osd-tr-mapi/img/200d61cccdc5fe220eabf6c8b4fc123e.jpg_r_720x480x95_cbb0f1eb.jpg",
        "https://tr-osdcp.qunarzz.com/tr-osd-tr-mapi/img/e776371f38f0bbdd581d577b1fc304b3.jpg_r_720x480x95_d76be368.jpg"
      ],
      level: "国家5A级旅游景区",
      era: "建于唐代芙蓉园遗址之上；2005年建成开放",
      intro: "大唐芙蓉园坐落于西安市曲江新区、大雁塔之侧，建于原唐代皇家御苑芙蓉园遗址之上，2005年建成开放。园区占地1000亩，由中国工程院院士张锦秋担纲总体规划与建筑设计，是中国第一个全方位展示盛唐风貌的大型皇家园林式文化主题公园，仿唐建筑群规模居全国之首。全园从皇室、诗歌、外交、歌舞等方面再现大唐盛世的灿烂文明，紫云楼、仕女馆、御宴宫、杏园、芳林苑、凤鸣九天剧院、唐市等仿古建筑沿湖错落。日落之后，全园古建轮廓灯、水面荷花灯与沿湖宫灯次第点亮，与大唐不夜城一动一静，同为曲江夜游的核心。",
      subspots: [],
      highlights: [
        "中国最大仿唐皇家建筑群",
        "张锦秋院士总体规划",
        "紫云楼夜景湖面倒影"
      ],
      relics: [
        {
          name: "紫云楼",
          images: [
            "https://ts1.mm.bing.net/th?id=OIP.UGg8li_zvCljA48l_WtWmwHaEq&pid=15.1&w=1024&h=768",
            "https://img.777ppt.com/mat_img/1471f8a8.jpg?x-oss-process=image/resize,w_1920,m_lfit/quality,q_80/interlace,1",
            "https://img.777ppt.com/mat_img/a44ef68e.jpg?x-oss-process=image/resize,w_1920,m_lfit/quality,q_80/interlace,1"
          ],
          tags: [
            "仿唐",
            "主楼",
            "园区地标"
          ],
          desc: "紫云楼是大唐芙蓉园体量最大、辨识度最高的标志性主楼，矗立于园区中轴的湖畔，重楼叠阁、气势恢宏。白日里楼影倒映湖面，入夜后楼体轮廓灯与湖畔宫灯、水面荷花灯次第点亮，倒影随波荡漾，『紫云楼夜景倒影』成为游客公认的必看画面。大唐芙蓉园的真正高潮始于日落之后，而紫云楼正是这场灯火盛宴的中心。",
          figures: [
            {
              name: "张锦秋",
              role: "中国工程院院士、建筑学家",
              note: "担纲大唐芙蓉园的总体规划与建筑设计，以『唐风』建筑语言重现皇家园林气象。"
            }
          ],
          stories: [
            {
              title: "皇家御苑的千年回响",
              detail: "芙蓉园自古贵为皇家御苑，兴起于秦汉、繁盛于隋唐，唐代曲江池畔的赐宴游赏盛极一时。今天的大唐芙蓉园在原唐代遗址之上复古兴建，把一段盛唐记忆重新安放进现代城市，园名与格局皆有所本。"
            }
          ]
        },
        {
          name: "凤鸣九天剧院",
          images: [
            "https://ts2.mm.bing.net/th?id=OIP.iXjPHkH5Szqs4qt02MOOLAHaEU&pid=15.1&w=1024&h=768",
            "https://p8.itc.cn/images01/20230605/e4e8ab754a7c4b86bc54745212fa6bc6.jpeg",
            "https://puui.qpic.cn/vpic_cover/q0036u81543/q0036u81543_hz.jpg/1280"
          ],
          tags: [
            "仿唐",
            "剧院",
            "演出场馆"
          ],
          desc: "凤鸣九天剧院是大唐芙蓉园的演出场馆，院名取『凤鸣九天』的盛唐意象，建筑隐于园区腹地、临水而设。剧院常年上演以盛唐为主题的仿唐乐舞演出，乐舞、灯光与水景交织，是芙蓉园夜游的重要一环。看一场演出再步出剧场，湖畔灯火与仿唐楼阁相接，从剧中盛唐走进园中盛唐，是这座文化主题公园独有的体验动线。",
          figures: [],
          stories: []
        },
        {
          name: "唐市",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP._UstWJJoqCHmGLVM5EJDpAHaFI&pid=15.1&w=1024&h=768",
            "https://pic1.zhimg.com/v2-6bbe8a7a6b3de16f8abcf6314c9be311_1440w.jpg?source=172ae18b",
            "https://bkimg.cdn.bcebos.com/pic/f11f3a292df5e0fe9925c896573823a85edf8db1d456?x-bce-process=image/format,f_auto/resize,m_lfit,limit_1,h_693"
          ],
          tags: [
            "仿唐",
            "市井街区",
            "小吃民俗"
          ],
          desc: "唐市是园区内的仿唐市井主题街区，青瓦店肆沿街排开，汇聚陕西特色小吃、手工艺与民俗表演，重现唐代长安『市』的烟火气象。与紫云楼所代表的皇家气象相对照，唐市补全了大唐生活史的市井一面：白天安静可闲逛，入夜灯笼亮起后人气最旺，适合边逛边吃，把『大唐』从宫殿延伸到街巷。",
          figures: [],
          stories: []
        },
        {
          name: "仕女馆",
          images: [
            "https://ts4.mm.bing.net/th?id=OIP.tH9BTmWjDkqWxKq0BGGC0AHaEK&pid=15.1&w=1024&h=768"
          ],
          tags: [
            "仿唐",
            "展馆",
            "唐代女性"
          ],
          desc: "仕女馆是大唐芙蓉园内以唐代女性风华为主题的仿唐建筑，与紫云楼隔湖相望，造型端庄秀丽。馆区从服饰、乐舞与生活意趣等方面呈现盛唐女性开放自信的风貌，与『典雅淑女』的主题相呼应；白日清雅、入夜灯影入湖，是环湖游览线上不可错过的一站。",
          figures: [],
          stories: []
        },
        {
          name: "杏园",
          images: [
            "https://ts1.mm.bing.net/th?id=OIP.RxS8XWRfeyPehKL1FIN8qAHaFS&pid=15.1&w=1024&h=768",
            "https://pic.nximg.cn/file/20241029/31514895_105559138109_2.jpg",
            "https://k.sinaimg.cn/n/sinakd20117/160/w1440h1920/20240701/316c-b1e08c835b01879daf619b28136ea1a9.jpg/w700d1q75cms.jpg"
          ],
          tags: [
            "仿唐",
            "园林",
            "科举文化"
          ],
          desc: "杏园是园内以唐代文人雅集与科举文化为主题的园区，庭院清幽、花木掩映，历史上曲江一带正是新科进士宴游庆贺的胜地，园名与之相承。杏园与仕女馆、芳林苑等同为临湖仿唐建筑群的一部分，穿行其间可感受盛唐文事的另一面，适合与湖畔夜灯景观连成一线游览。",
          figures: [],
          stories: []
        }
      ]
    },
    {
      id: "乾陵",
      name: "乾陵",
      aliases: [
        "唐乾陵",
        "乾县乾陵",
        "梁山乾陵"
      ],
      location: "陕西省咸阳市乾县城北的梁山",
      image: "https://ts2.mm.bing.net/th?id=OIP.XKDU-jDGWQ5PcwWYKoMWdQHaEY&pid=15.1&w=1024&h=768",
      images: [
        "https://ts2.mm.bing.net/th?id=OIP.XKDU-jDGWQ5PcwWYKoMWdQHaEY&pid=15.1&w=1024&h=768",
        "https://pica.zhimg.com/v2-96e1bdd09fb51dc97f6441c1f2eb7a2c_720w.jpg?source=172ae18b",
        "https://jg-app.obs.cn-north-4.myhuaweicloud.com/prod/upload/0/jpg/111744C2B139992D4A140C74916D608D.jpg"
      ],
      level: "全国重点文物保护单位",
      era: "唐代帝陵；无字碑刻立于神龙二年（706）",
      intro: "乾陵位于陕西省咸阳市乾县城北的梁山之上，是唐高宗李治与女皇武则天夫妇的合葬陵——一对夫妇、两朝皇帝合葬一室，且千余年间原封未动，这在中国历代帝陵中独一无二。据史书记载，乾陵原有内外两重城墙、四座城门及献殿阙楼等宏大建筑，今存司马道石刻与十七座陪葬墓；陵园石刻数目与位置自乾陵起形成定制，在中国陵寝制度史上具有坐标意义。整块巨石雕成的无字碑奇崛瑰丽、巍峨壮观，其『无字』之谜千古莫衷一是。有人称乾陵堪称『历代诸皇帝陵之冠』，其地面遗存之完整在唐十八陵中尤为突出。",
      subspots: [],
      highlights: [
        "夫妇皇帝合葬一室",
        "无字碑千年之谜",
        "帝陵石刻定制之始"
      ],
      relics: [
        {
          name: "无字碑",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP.NjGAftUUBifWfw7uN321sAHaEv&pid=15.1&w=1024&h=768",
            "https://so1.360tres.com/t011e34dc2d427341c9.jpg",
            "https://bkimg.cdn.bcebos.com/pic/962bd40735fae6cd6e8d5b9d06b30f2442a70f14?x-bce-process=image/format,f_auto/resize,m_lfit,limit_1,w_440"
          ],
          tags: [
            "唐代",
            "碑刻",
            "武则天"
          ],
          desc: "无字碑为武则天所立，用一块完整巨石雕成，通高7.53米、宽2.1米、厚1.49米，重约98.8吨，碑首九螭下垂，两侧刻升龙图，奇崛瑰丽、雕刻精美，被誉为历代群碑之冠。碑初立时未刻一字，用意千古莫衷一是；北宋以后文人渐在其上题诗刻文，碑阳还留有以契丹小字书写的《大金皇弟都统经略郎君行记》及汉字译文，成为研究契丹文字的珍贵实物。",
          figures: [
            {
              name: "武则天",
              role: "武周女皇",
              note: "乾陵的合葬者之一，无字碑由她所立，碑上不着一字，把千秋评说留给了后人。"
            }
          ],
          stories: [
            {
              title: "无字胜有字",
              detail: "帝王陵碑通常镌刻生平功业，武则天却为自己立下一块不着一字的巨碑。宋金以后游人开始在碑上题诗续字，其中金代皇弟的行记以罕见的契丹小字书写、旁附汉译——这块『无字』之碑，反倒刻满了故事。"
            }
          ]
        },
        {
          name: "司马道",
          images: [
            "https://ts1.mm.bing.net/th?id=OIP.U5mltTJg7e2NlFeZzcrOZAHaCA&pid=15.1&w=1024&h=768",
            "https://imgbdb3.bendibao.com/szbdb/jt/202510/11/20251011135920_48424.png",
            "https://imgbdb3.bendibao.com/szbdb/jt/202510/11/20251011173653_94656.png"
          ],
          tags: [
            "唐代",
            "石刻",
            "帝陵定制"
          ],
          desc: "司马道是乾陵陵园的中轴神道，自南面第一对土阙起向北排列华表、翼马、翁仲、石马等大型石刻，集中陈列于朱雀门外。乾陵的石刻数目与位置形成固定制度，中国帝陵的陈设制度自此确立，乾陵石刻因此被视为唐代陵寝制度的分水岭。石刻历经千年风雨仍威仪俨然，是唐代雕刻艺术与礼制序列共同造就的露天长廊。",
          figures: [],
          stories: []
        },
        {
          name: "述圣记碑",
          images: [
            "https://ts2.mm.bing.net/th?id=OIP.NpIkw6a8ZGXsxN604PaYJAHaKe&pid=15.1&w=1024&h=768",
            "https://public.fxbaogao.com/report-image/2023/01/24/3542740-1.png?x-oss-process=image/crop,x_0,y_0,w_1980,h_2800/resize,p_60",
            "https://blog-app-wt-smart-growth-release-1348738073.cos.ap-shanghai.myqcloud.com/landing-page-0d1822fe-8201-45b0-873c-f266340e7d1c.webp"
          ],
          tags: [
            "唐代",
            "碑刻",
            "纪功碑"
          ],
          desc: "述圣记碑立于朱雀门外、与无字碑比肩相对，碑身由七节巨石叠砌而成，故又称『七节碑』，挺拔壮观。碑文记述唐高宗的生平功业，与无字碑一『有字』一『无字』相对成趣，构成乾陵地面石刻的核心组合。两碑相距不过数十步，碑形、碑意各成一格，历来是乾陵游览的重点所在。",
          figures: [
            {
              name: "唐高宗李治",
              role: "唐第三代皇帝",
              note: "乾陵的合葬者之一，述圣记碑即为记述其功业而立。"
            }
          ],
          stories: []
        },
        {
          name: "陪葬墓群",
          images: [
            "https://ts2.mm.bing.net/th?id=OIP.ola0pFFtH1w2IGw5eQPmDAHaEb&pid=15.1&w=1024&h=768",
            "https://img03.71360.com/w3/3mng0d/20241216/5a95b30097c30dbd426a27c150d397e4.png",
            "https://cbu01.alicdn.com/img/ibank/2017/512/868/7595868215_1353046738.jpg"
          ],
          tags: [
            "唐代",
            "墓葬",
            "陵园附属"
          ],
          desc: "乾陵陵园内除主墓外，还分布着十七座小型陪葬墓，安葬其他皇室成员与功臣，构成帝陵的陪葬体系。一对夫妇、两朝皇帝合葬一室，加之成制的地面石刻与陪葬体系，使乾陵在中国历代帝陵中尤为特殊。这些陪葬墓与主陵同处梁山陵区，共同呈现唐代帝陵『以陵为城』的宏大规模。",
          figures: [],
          stories: []
        }
      ]
    },
    {
      id: "黄帝陵",
      name: "黄帝陵",
      aliases: [
        "桥山黄帝陵",
        "轩辕黄帝陵",
        "天下第一陵"
      ],
      location: "陕西省延安市黄陵县城北1公里的桥山之上",
      image: "https://ts4.mm.bing.net/th?id=OIP.EKl0ostWbLznrm8Hr0GhwwHaE8&pid=15.1&w=1024&h=768",
      images: [
        "https://ts4.mm.bing.net/th?id=OIP.EKl0ostWbLznrm8Hr0GhwwHaE8&pid=15.1&w=1024&h=768",
        "https://n.sinaimg.cn/sinakd20230405s/214/w2048h1366/20230405/6840-b33981aa7812bb07623089446bcdf94b.jpg",
        "https://zghdl.com.cn/imgs/index/newplatform.png"
      ],
      level: "『天下第一陵』· 中华民族人文初祖祭地",
      era: "《史记》载『黄帝崩，葬桥山』；历代祭祀相沿至今",
      intro: "黄帝陵位于延安市黄陵县城北1公里的桥山之上，是中华民族人文初祖轩辕黄帝的陵寝，《史记·五帝本纪》载『黄帝崩，葬桥山』。陵园古柏参天，黄帝陵冢高3.6米、周长48米，青砖黄土、外观古朴，保持着最原始的风貌；冢前祭亭内立郭沫若题写的『黄帝陵』碑。山下轩辕庙是历代供奉与祭祀黄帝的场所，庙内相传黄帝亲手所植的古柏历数千年苍翠依旧。每年清明公祭轩辕黄帝典礼在海内外中华儿女心中具有至高地位，黄帝陵因而被称为『天下第一陵』，是寻根祭祖的精神家园。",
      subspots: [],
      highlights: [
        "人文初祖轩辕黄帝陵寝",
        "桥山古柏与手植柏",
        "清明公祭黄帝典礼"
      ],
      relics: [
        {
          name: "黄帝陵冢",
          images: [
            "https://ts4.mm.bing.net/th?id=OIP.EKl0ostWbLznrm8Hr0GhwwHaE8&pid=15.1&w=1024&h=768",
            "https://n.sinaimg.cn/sinakd20230405s/214/w2048h1366/20230405/6840-b33981aa7812bb07623089446bcdf94b.jpg",
            "https://zghdl.com.cn/imgs/index/newplatform.png"
          ],
          tags: [
            "上古",
            "陵冢",
            "人文初祖"
          ],
          desc: "黄帝陵冢位于桥山之巅，高3.6米、周长48米，青砖黄土、外观古朴，保持着最原始的风貌。谒陵者沿神道过下马石、入棂星门，便见冢前祭亭与石碑；拜谒者逆时针绕陵一周以示敬仰，陵园内龙角柏、祈福台、龙驭阁等古迹环列四周，千年香火未断。",
          figures: [
            {
              name: "黄帝",
              role: "中华民族人文初祖",
              note: "轩辕氏肇启华夏文明，崩后葬于桥山，桥山之陵因得名黄帝陵。"
            }
          ],
          stories: []
        },
        {
          name: "轩辕庙",
          images: [
            "https://ts2.mm.bing.net/th?id=OIP.1Vep-o-dmHPwsZ_XsO066gHaJX&pid=15.1&w=1024&h=768",
            "https://so1.360tres.com/t01687ee15cc77cbe15.png",
            "https://pic.nximg.cn/file/20240530/25983393_024354670104_2.jpg"
          ],
          tags: [
            "祭祀",
            "庙宇",
            "公祭场所"
          ],
          desc: "轩辕庙俗称黄帝庙，坐落于桥山脚下，是供奉和祭祀轩辕黄帝的场所。庙区古柏参天，碑亭中历代祭黄帝的碑刻林立；每年清明的公祭轩辕黄帝典礼在此举行，海内外中华儿女循『祭祀广场—轩辕庙—登桥山谒陵』的路线寻根祭祖。庙与陵一山之隔，先庙后陵的谒陵次序延续千年，人文初祖的香火从未间断。",
          figures: [],
          stories: []
        },
        {
          name: "黄帝手植柏",
          images: [],
          tags: [
            "古柏",
            "传说",
            "活文物"
          ],
          desc: "黄帝手植柏矗立在轩辕庙内，相传为黄帝亲手所植，是桥山漫山古柏中最负盛名的一株。桥山之上古柏成林，郁郁葱葱地环护着陵冢，『桥山古柏』与手植柏的传说一起，被视为黄帝陵最古老的生命见证。这株古柏历经数千年风霜而苍翠依旧，被称作『世界柏树之父』，是每一位谒陵者驻足仰望的第一站。",
          figures: [],
          stories: []
        },
        {
          name: "祭亭",
          images: [
            "https://ts1.mm.bing.net/th?id=OIP.mxOfO8ffQJKcvz_xJLohkgHaC8&pid=15.1&w=1024&h=768",
            "https://res.klook.com/image/upload/fl_lossy.progressive,c_fill,f_auto,w_750,q_85/v1587553769/Hotel Voucher Vertical/hotel API/酒店默认.png",
            "https://qny.smzdm.com/202311/16/6555e3c2daaf78359.png_e600.jpg"
          ],
          tags: [
            "祭祀建筑",
            "郭沫若题字",
            "谒陵首站"
          ],
          desc: "祭亭位于黄帝陵冢前、棂星门之内，是谒陵者驻足行礼之处。亭中央石碑镌刻郭沫若题写的『黄帝陵』三个大字，雄浑大气、笔走龙蛇；亭柱两幅楹联气韵磅礴，道尽始祖开基立业的功业。祭亭与陵冢、汉武仙台共同构成陵园的核心祭祀空间。",
          figures: [
            {
              name: "郭沫若",
              role: "现代文学家、书法家",
              note: "所题『黄帝陵』三字碑立于祭亭中央，为今日谒陵最醒目的标志。"
            }
          ],
          stories: []
        },
        {
          name: "汉武仙台",
          images: [
            "https://ts2.mm.bing.net/th?id=OIP.hEy5Yw9v2B1kx_CaMUseDAHaE7&pid=15.1&w=1024&h=768",
            "https://pic.nximg.cn/file/20230519/30889681_161640896100_2.jpg"
          ],
          tags: [
            "遗址",
            "汉武帝",
            "祭黄见证"
          ],
          desc: "汉武仙台是黄帝陵园内左侧一座青砖黄土、风貌古朴的高台遗址，相传为汉武帝祭祀黄帝所筑。谒陵神道自台下经过，两千余年过去，土台仍立在道旁；它与龙角柏、祈福台、龙驭阁等古迹一同构成黄帝陵园的古迹群，是历代帝王祭黄传统绵延不绝的实物见证。",
          figures: [
            {
              name: "汉武帝",
              role: "西汉皇帝",
              note: "相传北巡归来曾在此筑台祭祀黄帝，『汉武仙台』由此得名。"
            }
          ],
          stories: []
        }
      ]
    },
    {
      id: "回民街",
      name: "回民街",
      aliases: [
        "回坊",
        "坊上",
        "北院门"
      ],
      location: "陕西省西安市莲湖区，鼓楼北侧以北院门为代表的多条街巷",
      image: "https://ts1.mm.bing.net/th?id=OIP.ZvDN4mj9HunIvQgvBvWtqgHaFj&pid=15.1&w=1024&h=768",
      images: [
        "https://ts1.mm.bing.net/th?id=OIP.ZvDN4mj9HunIvQgvBvWtqgHaFj&pid=15.1&w=1024&h=768",
        "https://youimg1.c-ctrip.com/target/100j1d000001eb4d9156C.jpg",
        "https://pic2.zhimg.com/v2-0865421dd926375dab4cba4877b1fe8b_r.jpg"
      ],
      level: "西安回坊历史文化街区",
      era: "回民聚居历史可上溯千年，沿丝绸之路而来的商旅定居于此",
      intro: "回民街是西安市中心回民聚集区内多条街道的统称，本地人称为『回坊』或『坊上』，由北院门、北广济街、西羊市、大皮院、洒金桥、庙后街等街巷组成，紧邻鼓楼与钟楼。自丝绸之路沿线而来的穆斯林商旅陆续在此定居，聚居历史可上溯千年，街区内化觉巷清真大寺、大学习巷清真寺等古寺与民居相互依存，数万回民依寺而居。这里是西安小吃的集中地，羊肉泡馍、灌汤包子、腊牛羊肉、酸汤水饺、胡辣汤一应俱全；北院门主街游人不绝，西羊市、大皮院等深巷则藏着本地人认可的老味道。",
      subspots: [],
      highlights: [
        "千年回坊丝路遗韵",
        "鼓楼脚下小吃集中地",
        "深巷老字号本地味道"
      ],
      relics: [
        {
          name: "北院门",
          images: [
            "https://ts1.mm.bing.net/th?id=OIP.0KUV40RTtCfQxfLWLYM08gAAAA&pid=15.1&w=1024&h=768",
            "https://cbu01.alicdn.com/img/ibank/O1CN01Wk9AX31Ulbw0o3Uj4_!!2916592558-0-cib.310x310.jpg",
            "https://cbu01.alicdn.com/img/ibank/O1CN01OoTwHj1dPvh3rA52I_!!2214234093729-0-cib.jpg"
          ],
          tags: [
            "明清",
            "街巷",
            "美食主街"
          ],
          desc: "北院门是回坊的主街，游客所说的『回民街』通常即指这条街。街道两侧小吃铺面连绵，烤肉、泡馍、糕点香气不断，入夜后灯火通明、人流如织。街巷深处还藏着高家大院等古宅院，与钟鼓楼、都城隍庙串联成片；逛主街看热闹只是回坊的第一层，真正懂行的食客会由这里转进西羊市、大皮院的深巷。",
          figures: [],
          stories: [
            {
              title: "掰馍里的讲究",
              detail: "羊肉泡馍是回坊的头号招牌，讲究『亲手掰馍』——把馍掰成黄豆大小的碎块，块越小越入味。老字号碗里的羊汤不膻不腻，一碗下肚，才算真正进了回坊。"
            }
          ]
        },
        {
          name: "化觉巷清真大寺",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP.53qDoT-ueEN1f8hnR46gGwHaE8&pid=15.1&w=1024&h=768",
            "https://p0.itc.cn/q_70/images01/20210928/382bf3d06ebe4f7f87dccded0b97019f.jpeg",
            "https://pica.zhimg.com/v2-574bccc16f3bcc47e243ed44efd078d7_r.jpg?source=172ae18b"
          ],
          tags: [
            "清真寺",
            "古建",
            "丝路遗存"
          ],
          desc: "化觉巷清真大寺深藏在化觉巷的院落深处，与北院门的喧闹仅一巷之隔，是回坊内规模与年代俱称的古寺。回坊街区内分布着化觉巷清真大寺、大学习巷清真寺、广济街清真小寺等多座年代不一的清真寺，数万回民依寺而居，延续着传统的宗教生活习俗。寺内殿宇与中式院落格局相融，是丝绸之路商贸定居史留在这座城市里的活遗存。",
          figures: [],
          stories: []
        },
        {
          name: "西羊市与大皮院",
          images: [
            "https://ts3.mm.bing.net/th?id=OIP.Etvn_f1uPZSETnGbetDuOQHaHa&pid=15.1&w=1024&h=768",
            "https://hanyu-word-gif.cdn.bcebos.com/b11c30e59f5774593bac8ae9445091f21.gif",
            "https://media.gzstv.com/images/2024/03/09/c3d7231ef152449a9c4d3cdf376a890a.png"
          ],
          tags: [
            "街巷",
            "老字号",
            "本地味道"
          ],
          desc: "西羊市、大皮院、洒金桥等深巷是本地人真正吃回坊的地方。相比北院门的主街人气，这些巷子里的老字号更接地气：盛志望麻酱酿皮厚实筋道、马二酸汤水饺汤酸油香、黄桂柿子饼趁热吃最地道，全盛斋糕点则是伴手礼的上选。懂行的食客往往绕开主街、往巷子深处去，『离霓虹越远，吃得越好』是坊上人自己的说法。",
          figures: [],
          stories: []
        }
      ]
    },
    {
      id: "永兴坊",
      name: "永兴坊",
      aliases: [
        "永兴坊非遗美食街区",
        "永兴坊美食街"
      ],
      location: "陕西省西安市新城区，西安城墙中山门内",
      image: "https://ts2.mm.bing.net/th?id=OIP.lpqfdDvaYGvkwwIr7Mc8lgAAAA&pid=15.1&w=1024&h=768",
      images: [
        "https://ts2.mm.bing.net/th?id=OIP.lpqfdDvaYGvkwwIr7Mc8lgAAAA&pid=15.1&w=1024&h=768",
        "https://cbu01.alicdn.com/img/ibank/O1CN01boWdoi1dEwROExdQ1_!!2208584953705-0-cib.310x310.jpg",
        "https://cbu01.alicdn.com/img/ibank/O1CN01Ctyzxv1NPRQsDoDZo_!!2214425351562-0-cib.jpg?__r__=1662358340632"
      ],
      level: "国内首个以非遗美食为主题的街区",
      era: "唐代名相魏征府邸旧址；2014年建成开放",
      intro: "永兴坊位于西安城墙中山门内，原为唐代名相魏征的府邸旧址，2014年在西安『皇城复兴计划』中重建开放，是国内首个以非物质文化遗产美食为主题的街区。园区以古汉文化为呈现主题，青砖素瓦的仿古坊肆分为关中巷、陕南街、陕北里、手工作坊街、非遗民俗街、非遗文创街等八个街区，把关中、陕南、陕北的特色小吃与华阴老腔、合阳提线木偶、陕北说书等非遗演出集中在一起。风靡全网的『摔碗酒』便发端于此，几元一碗、摔出豪爽，让这座与回民街遥相辉映的坊市成为体验三秦风物的打卡地。",
      subspots: [],
      highlights: [
        "魏征府邸旧址再造",
        "国内首个非遗美食街区",
        "摔碗酒发源地"
      ],
      relics: [
        {
          name: "摔碗酒",
          images: [
            "https://ts2.mm.bing.net/th?id=OIP.e1BAB494RLJlAY4xSsqZLwHaJ4&pid=15.1&w=1024&h=768",
            "https://pic.nximg.cn/file/20251013/26075126_164239367105_2.jpg",
            "https://pic.nximg.cn/file/20230729/29230347_145629218105_2.jpg"
          ],
          tags: [
            "民俗",
            "饮酒礼",
            "网红体验"
          ],
          desc: "摔碗酒是永兴坊的招牌民俗体验：花几元买一碗几乎不带度数的米酒，一饮而尽后反手将粗瓷碗摔碎在地，摔得越碎越是痛快。很少有游客真的为酒而来，大家享受的是这份豪放的气势——粗瓷碗摔碎的脆响此起彼伏，围观者的喝彩声也随之而起。入口右手边就是摔碗池，春节等节假日常常排起长龙。",
          figures: [],
          stories: [
            {
              title: "一条短视频摔红的碗",
              detail: "2018年春节期间，一条15秒的西安旅行视频在抖音上带火了永兴坊的摔碗酒，游客从此在摔碗池前排起长龙，『西安摔碗酒』一夜之间成为现象级的打卡项目，永兴坊也因此被更多人知道。"
            }
          ]
        },
        {
          name: "华阴老腔",
          images: [
            "https://ts2.mm.bing.net/th?id=OIP.wI2EGmrpjq_fbOnMhTzYZgHaHa&pid=15.1&w=1024&h=768",
            "https://img01.miaoshoucdn.com/product/watermark/b/79/b799dee8e20b57fe66c76853d3cbf67c.jpg",
            "https://img02.miaoshoucdn.com/product/watermark/5/3a/53a17ed039ef3d8ae050dfcf9dcff24f.jpg"
          ],
          tags: [
            "非遗",
            "表演",
            "关中"
          ],
          desc: "永兴坊每天在108坊广场与西广场固定时段安排非遗演出，华阴老腔是其中最提气的一出：几位老艺人一声吼起，板凳砸地、月琴铿锵，黄土高原的粗粝气息扑面而来。华阴老腔曾登上央视春晚舞台；与它轮番上演的还有合阳提线木偶、陕北说书、茶艺等，非遗剧场里另有秦腔、皮影戏、陕西快板等演出，演出免费，茶水服务可选。",
          figures: [],
          stories: []
        },
        {
          name: "镜鉴广场",
          images: [
            "https://ts4.mm.bing.net/th?id=OIP.EKaUoLtCIXa5NJL3LYqWCgHaE7&pid=15.1&w=1024&h=768",
            "https://pic.pngsucai.com/00/01/27/f9ecf332cd20eaf9.webp",
            "https://imagecloud.thepaper.cn/thepaper/image/228/793/55.png"
          ],
          tags: [
            "唐代",
            "纪念",
            "魏征"
          ],
          desc: "镜鉴广场位于永兴坊入口处，取唐太宗以魏征为『人镜』的典故，广场上立有一面大铜镜以作纪念。永兴坊所在的区域正是这位一代直臣的府邸故址，『安史之乱』以后长安城饱经战乱，魏征府邸荡然无存；如今以镜鉴广场为起点，青砖素瓦的仿古坊肆次第展开，历史与市井在一千多年后重新接续。",
          figures: [
            {
              name: "魏征",
              role: "唐初名相",
              note: "以直谏闻名、被唐太宗称为『人镜』，其府邸旧址即今永兴坊所在。"
            }
          ],
          stories: []
        }
      ]
    }
  ]
};

/* === feature-spots:auto:start === */
// 由 destination-spot-list skill 自动生成：网络爬取景点、看点与图片，请勿手工编辑
window.DESTINATION_DATA.xian.spots.push(
    {
      "id": "陕西历史博物馆",
      "name": "陕西历史博物馆",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "被誉为古都明珠，馆藏文物超170万件，需提前预约。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "唐兽首玛瑙杯",
          "tags": [],
          "desc": "唐代俏色玉雕珍品；1970年出土于何家村窖藏",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/7acb0a46f21fbe096b638a37db391b338744ebf807c4"
          ]
        },
        {
          "name": "唐三彩骆驼载乐俑",
          "tags": [],
          "desc": "盛唐三彩釉陶精品；表现骆驼载乐演奏场景",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/8d5494eef01f3a292df5dc67d87dab315c6034a8d658"
          ]
        },
        {
          "name": "战国杜虎符",
          "tags": [],
          "desc": "战国晚期秦国兵符；错金铭文反映古代调兵制度",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/8694a4c27d1ed21b048fa4eea76eddc451da3f72"
          ]
        },
        {
          "name": "唐代壁画珍品展",
          "tags": [],
          "desc": "展示唐墓壁画珍品；呈现唐代社会生活与绘画艺术",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
          ]
        },
        {
          "name": "大唐遗宝何家村窖藏展",
          "tags": [],
          "desc": "以何家村窖藏精品为核心；展示盛唐工艺与丝路交流",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
          ]
        },
        {
          "name": "陕西古代文明展",
          "tags": [],
          "desc": "馆内基本陈列；系统展示陕西自史前至明清的文明进程",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b",
        "https://bkimg.cdn.bcebos.com/pic/c75c10385343fbf2b2116c6dfb23dd8065380cd72175",
        "https://bkimg.cdn.bcebos.com/pic/377adab44aed2e732ccaec238d01a18b87d6fa9a"
      ]
    },
    {
      "id": "大唐不夜城",
      "name": "大唐不夜城",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "盛唐风情步行街，夜景灯光与表演氛围十足。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "贞观广场",
          "tags": [],
          "desc": "核心广场；由陕西大剧院与西安音乐厅等文化建筑组成",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
          ]
        },
        {
          "name": "开元广场",
          "tags": [],
          "desc": "中轴线景观高潮；设有开元盛世群雕和LED蟠龙柱",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/eaf81a4c510fd9f9d72ad2e9a677c32a2834359b0ea2"
          ]
        },
        {
          "name": "大雁塔南广场",
          "tags": [],
          "desc": "以佛文化为主题的城市公共空间；连接大慈恩寺与不夜城",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
          ]
        },
        {
          "name": "万国来朝雕塑",
          "tags": [],
          "desc": "表现大唐盛世万国来朝场景的群组雕塑",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
          ]
        },
        {
          "name": "贞观纪念碑",
          "tags": [],
          "desc": "地标性雕塑；以李世民骑马像和仪仗群像展现贞观气象",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
          ]
        },
        {
          "name": "不倒翁表演",
          "tags": [],
          "desc": "代表性行为艺术演出；以互动牵手成为网红打卡项目",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
          ]
        },
        {
          "name": "盛唐密盒",
          "tags": [],
          "desc": "唐文化主题互动演艺项目；以趣味问答吸引游客",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/738b4710b912c8fcc3ce4e3edf548545d688d53f8bb3"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11",
        "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b9db6c727892f070828385110",
        "https://bkimg.cdn.bcebos.com/pic/6f061d950a7b02087bf423b18281e5d3572c11df6210"
      ]
    },
    {
      "id": "华清宫",
      "name": "华清宫",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "唐代皇家温泉行宫，杨贵妃与唐玄宗故事发生地，西安事变旧址。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "御汤遗址博物馆",
          "tags": [],
          "desc": "国内唯一展示唐代皇家汤池的遗址博物馆",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
          ]
        },
        {
          "name": "莲花汤",
          "tags": [],
          "desc": "唐玄宗御用汤池；池底装有双莲花喷头",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
          ]
        },
        {
          "name": "海棠汤",
          "tags": [],
          "desc": "又称贵妃汤；呈海棠花形为杨贵妃专用浴池",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/e1fe9925bc315c6034a87241dbeddc1349540923d953"
          ]
        },
        {
          "name": "飞霜殿",
          "tags": [],
          "desc": "华清宫东区主体建筑之一；文献记载为寝殿",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
          ]
        },
        {
          "name": "朝元阁",
          "tags": [],
          "desc": "位于骊山西绣岭；现存唐代高台建筑遗存",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
          ]
        },
        {
          "name": "长生殿",
          "tags": [],
          "desc": "又名集灵台；与唐玄宗和杨贵妃传说相关",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/9825bc315c6034a8ebe16f46ce134954082376f2"
          ]
        },
        {
          "name": "梨园遗址",
          "tags": [],
          "desc": "唐玄宗与杨贵妃教习梨园弟子的场所",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb",
        "https://bkimg.cdn.bcebos.com/pic/e7cd7b899e510fb360173255de33c895d0430ce1",
        "https://bkimg.cdn.bcebos.com/pic/a8014c086e061d950a7be62a58ac1dd162d9f2d35cd2"
      ]
    },
    {
      "id": "西安博物院",
      "name": "西安博物院",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "馆藏丰富，与小雁塔相邻，清幽雅致。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "文物展馆",
          "tags": [],
          "desc": "主体建筑由张锦秋设计；以天圆地方为理念",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
          ]
        },
        {
          "name": "荐福寺古建筑群",
          "tags": [],
          "desc": "始建于唐文明元年；现存多为明清重修建筑",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
          ]
        },
        {
          "name": "古都西安基本陈列",
          "tags": [],
          "desc": "以十三朝古都历史为主线的常设展览",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
          ]
        },
        {
          "name": "宝相庄严造像展厅",
          "tags": [],
          "desc": "展示佛教石刻造像与金铜造像的专题展厅",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
          ]
        },
        {
          "name": "鎏金铜铺首",
          "tags": [],
          "desc": "唐代宫殿大门构件；出土于唐大明宫遗址",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/7a899e510fb30f2442a7d1e00ec2c643ad4bd013a583"
          ]
        },
        {
          "name": "三彩腾空马",
          "tags": [],
          "desc": "唐代三彩文物；塑造胡人少年策马腾跃形象",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/a71ea8d3fd1f4134970ab5f1334782cad1c8a686f0be"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8",
        "https://bkimg.cdn.bcebos.com/pic/4610b912c8fcc3cec3fd44be6b16c188d43f86948ab8",
        "https://bkimg.cdn.bcebos.com/pic/203fb80e7bec54e736d14190406b8c504fc2d4623cbb"
      ]
    },
    {
      "id": "小雁塔",
      "name": "小雁塔",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "唐代荐福寺塔，与大雁塔齐名的西安地标。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "荐福寺",
          "tags": [],
          "desc": "小雁塔所在寺院；唐文明元年为唐高宗祈福而建",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/e4dde71190ef76c6de1ec4899516fdfaae516747"
          ]
        },
        {
          "name": "雁塔晨钟",
          "tags": [],
          "desc": "关中八景之一；钟声与塔影构成古城佳景",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/55e736d12f2eb9384f23e2d3d7628535e5dd6f41"
          ]
        },
        {
          "name": "金代铁钟",
          "tags": [],
          "desc": "明昌三年铸造；重约8000千克悬于塔旁钟楼",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
          ]
        },
        {
          "name": "唐尊胜幢",
          "tags": [],
          "desc": "会昌二年刻成的八棱石经幢；底座浮雕伎乐图",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
          ]
        },
        {
          "name": "唐代石佛",
          "tags": [],
          "desc": "塔脚出土的最大一尊唐代无头石佛像",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242",
        "https://bkimg.cdn.bcebos.com/pic/509b9fcb0d3b27d253664f34",
        "https://bkimg.cdn.bcebos.com/pic/0823dd54564e92585a10a00e9a82d158ccbf4e2d"
      ]
    },
    {
      "id": "钟楼",
      "name": "钟楼",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "西安市中心明代地标建筑。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "方形基座",
          "tags": [],
          "desc": "青砖白灰砌成；四面券洞连接东西南北大街",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
          ]
        },
        {
          "name": "重檐三滴水攒尖顶",
          "tags": [],
          "desc": "三重四面攒尖顶；覆深绿色琉璃瓦",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
          ]
        },
        {
          "name": "景云钟",
          "tags": [],
          "desc": "唐代景云二年铸造的国宝级文物；原悬于钟楼",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/6609c93d70cf3bc79f3d37870959ada1cd11728bfc1c"
          ]
        },
        {
          "name": "仿制景云钟",
          "tags": [],
          "desc": "1996年仿唐景云钟制作；现悬挂于钟楼西北角",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
          ]
        },
        {
          "name": "钟楼碑刻",
          "tags": [],
          "desc": "一层西墙嵌有钟楼东迁歌等碑刻；记录迁建修缮史",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
          ]
        },
        {
          "name": "晨钟仿古表演",
          "tags": [],
          "desc": "每日由仿古武士登楼敲击仿唐景云钟24响",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d",
        "https://bkimg.cdn.bcebos.com/pic/78310a55b319ebc4113f13868426cffc1e17166d",
        "https://bkimg.cdn.bcebos.com/pic/4a36acaf2edda3cc5e89dd3f07e93901213f92bb"
      ]
    },
    {
      "id": "鼓楼",
      "name": "鼓楼",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "与钟楼晨钟暮鼓呼应的古城地标。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "鼓楼大鼓",
          "tags": [],
          "desc": "重制大鼓高1.8米；鼓面直径2.83米",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
          ]
        },
        {
          "name": "文武盛地匾",
          "tags": [],
          "desc": "南面匾额；相传为乾隆御笔风格",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/314e251f95cad1c815ecc827793e6709c93d515e"
          ]
        },
        {
          "name": "声闻于天匾",
          "tags": [],
          "desc": "北面匾额；为咸宁名儒李允宽所书",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/d53f8794a4c27d1e196c0fc41dd5ad6eddc43863"
          ]
        },
        {
          "name": "鼓楼字画",
          "tags": [],
          "desc": "收藏齐白石李可染等名家字画",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b03533fa828ba61e0d77fb254734970a304e591a"
          ]
        },
        {
          "name": "中国鼓文化展",
          "tags": [],
          "desc": "陈列陶鼓石鼓铜鼓等历代鼓类展品",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
          ]
        },
        {
          "name": "晨钟暮鼓表演",
          "tags": [],
          "desc": "仿古报时表演；傍晚击鼓鸣钟重现古制",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137",
        "https://bkimg.cdn.bcebos.com/pic/c83d70cf3bc79f3d972f9d4dbca1cd11738b2984",
        "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431ada8847f394d36acaf2edd985f"
      ]
    },
    {
      "id": "书院门",
      "name": "书院门",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "碑林旁文墨飘香的老街，书画集散地。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "关中书院",
          "tags": [],
          "desc": "明清陕西最高学府；西北四大书院之冠",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/d439b6003af33a870a1541ffc05c10385243b5df"
          ]
        },
        {
          "name": "于右任故居纪念馆",
          "tags": [],
          "desc": "书法家于右任旧居；现为纪念馆",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/86d6277f9e2f070800d9f7a4e124b899a801f2b2"
          ]
        },
        {
          "name": "宝庆寺华塔",
          "tags": [],
          "desc": "始建于隋代；书院门最古老的标志",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/960a304e251f95cad1c81452255b683e6709c83df488"
          ]
        },
        {
          "name": "书院门牌坊",
          "tags": [],
          "desc": "街口高大牌楼；题有书院门三字与楹联",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/61183b2dfacf276e359bf7e4"
          ]
        },
        {
          "name": "文房四宝街区",
          "tags": [],
          "desc": "聚集书画碑帖与文房四宝店铺的文化街",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/a0ca99d6d59d917506088b1a"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/86d6277f9e2f070800d9f7a4e124b899a801f2b2",
        "https://bkimg.cdn.bcebos.com/pic/61183b2dfacf276e359bf7e4",
        "https://bkimg.cdn.bcebos.com/pic/a0ca99d6d59d917506088b1a"
      ]
    },
    {
      "id": "碑林博物院",
      "name": "碑林博物院",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "石刻碑帖宝藏地，书法爱好者必去。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "开成石经",
          "tags": [],
          "desc": "唐开成二年刻成；包含十二部儒家经典",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/dbb44aed2e738bd4d99621afa08b87d6267ff9fd"
          ]
        },
        {
          "name": "石台孝经",
          "tags": [],
          "desc": "唐玄宗作序隶书书写；被誉为迎宾第一碑",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef2e244a63bbaf2edda3cc322b"
          ]
        },
        {
          "name": "大秦景教流行中国碑",
          "tags": [],
          "desc": "世界考古史上著名四大石碑之一",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b812c8fcc3cec3fdfc03818d49dec33f8794a5c289b7"
          ]
        },
        {
          "name": "颜勤礼碑",
          "tags": [],
          "desc": "颜真卿晚年楷书代表作；长期作为书法范本",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/9213b07eca8065380cd72afb0381b644ad345882249c"
          ]
        },
        {
          "name": "曹全碑",
          "tags": [],
          "desc": "汉代隶书名碑；明代出土后移置碑林",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/32fa828ba61ea8d3ce393150980a304e251f584e"
          ]
        },
        {
          "name": "昭陵六骏石刻",
          "tags": [],
          "desc": "唐太宗昭陵六骏石刻的重要藏品",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/c995d143ad4bd1134abf270555afa40f4bfb0592"
          ]
        },
        {
          "name": "孔庙建筑群",
          "tags": [],
          "desc": "现存照壁牌坊棂星门戟门碑亭等明清建筑",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef2e244a63bbaf2edda3cc322b"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef2e244a63bbaf2edda3cc322b",
        "https://bkimg.cdn.bcebos.com/pic/b3fb43166d224f4ae3fa329e0bf790529922d1d8"
      ]
    },
    {
      "id": "大明宫国家遗址公园",
      "name": "大明宫国家遗址公园",
      "aliases": [],
      "location": "西安",
      "level": "",
      "era": "",
      "intro": "唐代大明宫遗址上的国家遗址公园。",
      "highlights": [],
      "subspots": [],
      "relics": [
        {
          "name": "含元殿遗址",
          "tags": [],
          "desc": "大明宫前朝第一正殿；唐代重大庆典朝会场所",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
          ]
        },
        {
          "name": "麟德殿遗址",
          "tags": [],
          "desc": "皇帝召见亲信接见外国使臣与举行宴会的场所",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
          ]
        },
        {
          "name": "丹凤门",
          "tags": [],
          "desc": "大明宫正南门；遗址保护性展示的重要节点",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/b21c8701a18b87d6277ff8d0915f3f381f30e82457fe"
          ]
        },
        {
          "name": "玄武门",
          "tags": [],
          "desc": "大明宫北面正门；宫城宿卫重兵驻扎之处",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
          ]
        },
        {
          "name": "大明宫博物馆",
          "tags": [],
          "desc": "全地下建筑；展示盛唐建筑绘画服饰与礼制",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
          ]
        },
        {
          "name": "太液池",
          "tags": [],
          "desc": "又称蓬莱池；宫苑区核心水域景观",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/c8177f3e6709c93d70cf3b7b3a60efdcd100bba1feb0"
          ]
        },
        {
          "name": "三清殿遗址",
          "tags": [],
          "desc": "唐代宫廷供奉祭祀道教的建筑遗址",
          "images": [
            "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
          ]
        }
      ],
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef",
        "https://bkimg.cdn.bcebos.com/pic/9f2f070828381f30e924f25b1e495b086e061c955aa2"
      ]
    }
);

(function (d) {
  function pushRelics(spotName, items) {
    d.spots.forEach(function (spot) {
      var keys = [spot.name].concat(spot.aliases || []);
      var hit = keys.some(function (k) {
        return k === spotName || (k.length >= 2 && spotName.indexOf(k) !== -1) || (spotName.length >= 2 && k.indexOf(spotName) !== -1);
      });
      if (!hit) return;
      items.forEach(function (item) {
        if (!spot.relics) spot.relics = [];
        var dup = spot.relics.some(function (r) { return r.name === item.name; })
          || (spot.subspots || []).some(function (r) { return r.name === item.name; });
        if (!dup) spot.relics.push(item);
      });
    });
  }
  pushRelics("秦始皇帝陵博物院", [
    {
      "name": "兵马俑一号坑",
      "tags": [],
      "desc": "秦始皇帝陵东侧最大俑坑；约埋藏陶俑陶马6000件",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/91ef76c6a7efce1b9d162b8d3109e4deb48f8c54cf79"
      ]
    },
    {
      "name": "兵马俑二号坑",
      "tags": [],
      "desc": "平面呈曲尺形；兵种更齐全被誉为俑坑精华",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/38dbb6fd5266d0160924cd3fc970c30735fae6cd9f2b"
      ]
    },
    {
      "name": "兵马俑三号坑",
      "tags": [],
      "desc": "平面呈凹字形；被认为是军阵指挥部",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/71cf3bc79f3df8dc2c14042eca11728b47102860"
      ]
    },
    {
      "name": "秦始皇帝陵封土",
      "tags": [],
      "desc": "秦陵核心标志；以封土为中心展示陵园格局",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ac6eddc451da81cbe3d04eb35566d0160924319e"
      ]
    },
    {
      "name": "文官俑坑",
      "tags": [],
      "desc": "K0006陪葬坑；出土袖手俑御手俑和马骨",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ac6eddc451da81cbe3d04eb35566d0160924319e"
      ]
    },
    {
      "name": "百戏俑坑",
      "tags": [],
      "desc": "K9901陪葬坑；出土姿态各异的百戏俑和青铜鼎",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ac6eddc451da81cbe3d04eb35566d0160924319e"
      ]
    }
  ]);
  pushRelics("大雁塔", [
    {
      "name": "大慈恩寺",
      "tags": [],
      "desc": "唐长安重要佛寺；玄奘译经和唯识宗活动场所",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/3801213fb80e7becd4eacf16292eb9389b506b11"
      ]
    },
    {
      "name": "雁塔题名碑",
      "tags": [],
      "desc": "唐代新科进士登塔题名形成的碑刻遗存",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/d043ad4bd11373f077eaa985a20f4bfbfaed04d7"
      ]
    },
    {
      "name": "二圣三绝碑",
      "tags": [],
      "desc": "褚遂良书写；包含大唐三藏圣教序等两碑",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/7e3e6709c93d70cf3bc78def6c80c600baa1cc11fd87"
      ]
    },
    {
      "name": "释迦牟尼佛像",
      "tags": [],
      "desc": "供奉于二层塔室；铜质鎏金被视为定塔之宝",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2fdda3cc7cd98d1011a15131233fb80e7bec90bc"
      ]
    },
    {
      "name": "贝叶经",
      "tags": [],
      "desc": "四层供奉的梵文经叶；相传与玄奘取经传统有关",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982c9eb21ca0ef431adcbef8401"
      ]
    },
    {
      "name": "大雁塔北广场",
      "tags": [],
      "desc": "以大雁塔为中心轴的文化休闲广场",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbefd7d5f36ebbaf2edda2cc329c"
      ]
    }
  ]);
  pushRelics("西安城墙", [
    {
      "name": "长乐门",
      "tags": [],
      "desc": "俗称东门；明城墙东城正门",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfbd9761d3d144f78f0f736b35d"
      ]
    },
    {
      "name": "安定门",
      "tags": [],
      "desc": "俗称西门；箭楼被称为中国保存最完整的古城堡",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b7003af33a87e950352a352842634443fbf2b2111e79"
      ]
    },
    {
      "name": "安远门",
      "tags": [],
      "desc": "俗称北门；明代构筑城墙时建造的北门",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8435e5dde71190efea4b443ac51b9d16fcfa60a7"
      ]
    },
    {
      "name": "瓮城",
      "tags": [],
      "desc": "位于箭楼与正楼之间；形成瓮中捉鳖的防御空间",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8435e5dde71190efea4b443ac51b9d16fcfa60a7"
      ]
    },
    {
      "name": "箭楼",
      "tags": [],
      "desc": "位于瓮城之前；墙体箭孔密布用于瞭望射击",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/279759ee3d6d55fb03bb3e7e6a224f4a20a4dd6d"
      ]
    },
    {
      "name": "敌台",
      "tags": [],
      "desc": "又称马面；每隔约120米设置用于侧面杀敌",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/728da9773912b31bb051d84a5640217adab44aed4b05"
      ]
    },
    {
      "name": "环城公园",
      "tags": [],
      "desc": "沿城墙外侧的景观带；包含护城河与园林",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dde711b7563e8cb0efce1b9c16c4aa"
      ]
    }
  ]);
  pushRelics("华山", [
    {
      "name": "南峰",
      "tags": [],
      "desc": "华山最高峰；五岳最高峰海拔约2154.9米",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/caef76094b36acafbb9479947bd98d1001e99c66"
      ]
    },
    {
      "name": "东峰",
      "tags": [],
      "desc": "峰顶朝阳台视野开阔；是观赏日出的著名地点",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/91529822720e0cf3d7ca2a88dc1ee51fbe096b637c35"
      ]
    },
    {
      "name": "西峰",
      "tags": [],
      "desc": "峰石形似莲瓣；又称莲花峰芙蓉峰",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/91529822720e0cf3d7ca2a88dc1ee51fbe096b637c35"
      ]
    },
    {
      "name": "北峰",
      "tags": [],
      "desc": "五峰中最低者；又称云台峰三面悬绝",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/63d9f2d3572c11dfe3425e93692762d0f603c2eb"
      ]
    },
    {
      "name": "千尺幢",
      "tags": [],
      "desc": "峭壁裂缝中凿出的陡险石阶；被称为太华咽喉",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/fd039245d688d43fb35232b3781ed21b0ff43bf3"
      ]
    },
    {
      "name": "金锁关",
      "tags": [],
      "desc": "又名通天门；通往中东西南四峰的咽喉要道",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/4afbfbedab64034f2e246d42aac379310b551d8c"
      ]
    }
  ]);
  pushRelics("黄河壶口瀑布", [
    {
      "name": "十里龙槽",
      "tags": [],
      "desc": "壶口至孟门约5千米深槽；瀑布溯源形成的狭长河槽",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/3b87e950352ac65c103896de79afa5119313b07e1c52"
      ]
    },
    {
      "name": "水底冒烟",
      "tags": [],
      "desc": "激流溅起大量水雾；远看如水底升腾浓烟",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfb637ceb3c144f78f0f736b340"
      ]
    },
    {
      "name": "霓虹戏水",
      "tags": [],
      "desc": "水雾在阳光折射下形成彩虹；常呈现长龙吸水景象",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfb637ceb3c144f78f0f736b340"
      ]
    },
    {
      "name": "旱地行船",
      "tags": [],
      "desc": "昔日船只过壶口需卸货上岸拖船越瀑的历史场景",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfb637ceb3c144f78f0f736b340"
      ]
    },
    {
      "name": "黄河冰桥",
      "tags": [],
      "desc": "隆冬黄河封冻；冰层连接两岸形成天然桥梁",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/faedab64034f78f0f7369185e67a1d55b319ebc4b638"
      ]
    }
  ]);
  pushRelics("法门寺", [
    {
      "name": "佛指舍利",
      "tags": [],
      "desc": "法门寺地宫供奉的释迦牟尼佛真身指骨舍利",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/5202e5f253ecfd2cb17ec51a"
      ]
    },
    {
      "name": "八重宝函",
      "tags": [],
      "desc": "地宫出土的供奉佛指舍利的八重套装宝函",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/5366d0160924ab18461ad8de37fae6cd7a890bce"
      ]
    },
    {
      "name": "捧真身菩萨",
      "tags": [],
      "desc": "地宫出土文物；呈现唐代皇家供奉佛教的仪制",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/024f78f0f736afc3adc91745b419ebc4b64512cc"
      ]
    },
    {
      "name": "法门寺文化景区",
      "tags": [],
      "desc": "以法门寺为核心扩建的佛教文化景区",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/503d269759ee3d6d55fb27a9c54c7a224f4a20a47004"
      ]
    }
  ]);
  pushRelics("大唐芙蓉园", [
    {
      "name": "御苑门",
      "tags": [],
      "desc": "大唐芙蓉园正门；采用一主二副三出阙建筑形式",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8b82b9014a90f60327a3070b3a12b31bb051ed6f"
      ]
    },
    {
      "name": "望春阁",
      "tags": [],
      "desc": "六角攒尖顶建筑；与紫云楼隔湖相望",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/bba1cd11728b471083af4288c0cec3fdfd0323f5"
      ]
    },
    {
      "name": "彩霞长廊",
      "tags": [],
      "desc": "金亭玉亭与长廊组合的文化故事长廊",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
      ]
    },
    {
      "name": "陆羽茶社",
      "tags": [],
      "desc": "以茶圣陆羽命名的庭院式建筑；集茶道表演与品茗",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
      ]
    },
    {
      "name": "曲江胡店",
      "tags": [],
      "desc": "展示唐代经济外交与陕西非遗的街区",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
      ]
    },
    {
      "name": "星宿墙",
      "tags": [],
      "desc": "镶嵌二十八颗星宿的墙体；呈现科举文化主题",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
      ]
    }
  ]);
  pushRelics("乾陵", [
    {
      "name": "六十一蕃臣像",
      "tags": [],
      "desc": "神道两侧石人群像；象征大唐属国与使臣朝贺",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/91ef76c6a7efce1b9d1620023809e4deb48f8d54cff8"
      ]
    },
    {
      "name": "乾陵博物馆",
      "tags": [],
      "desc": "建于永泰公主墓址；展示乾陵陪葬墓出土文物",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/d1571724f8f4e017d507420d"
      ]
    },
    {
      "name": "永泰公主墓",
      "tags": [],
      "desc": "乾陵陪葬墓之一；出土大量唐三彩与墓室壁画",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ae51f3deb48f8c54b4e59dd73c292df5e0fe7f17"
      ]
    },
    {
      "name": "章怀太子墓",
      "tags": [],
      "desc": "乾陵陪葬墓之一；墓室壁画艺术价值极高",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/09fa513d269759ee3d6da0cd97a354166d224f4a7126"
      ]
    },
    {
      "name": "懿德太子墓",
      "tags": [],
      "desc": "乾陵陪葬墓之一；以宏大墓制和壁画著称",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b3fb43166d224f4a20a4bbd62aaf87529822730e7be7"
      ]
    },
    {
      "name": "神道翁仲石马",
      "tags": [],
      "desc": "司马道两侧的石翁仲与石仗马雕刻群",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc9956f9afbf014a90f603eaab"
      ]
    }
  ]);
  pushRelics("黄帝陵", [
    {
      "name": "人文初祖大殿",
      "tags": [],
      "desc": "轩辕庙正殿；重建于明代是祭祀主体建筑",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/c995d143ad4bd113fb84dd385cafa40f4bfb056a"
      ]
    },
    {
      "name": "碑亭",
      "tags": [],
      "desc": "陈放孙中山祭文与毛泽东祭黄帝陵文等碑刻",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/dbb44aed2e738bd40c10c97ba58b87d6277ff943"
      ]
    },
    {
      "name": "轩辕殿",
      "tags": [],
      "desc": "祭祀广场北端标志性建筑；取天圆地方之意",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b219ebc4b74543a982268dd6bd439d82b9014a90bed7"
      ]
    },
    {
      "name": "黄帝脚印石",
      "tags": [],
      "desc": "西汉文物；刻有传说中的黄帝脚印",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8d5494eef01f3a292df5092e0d79ab315c6035a8d684"
      ]
    },
    {
      "name": "印池",
      "tags": [],
      "desc": "轩辕庙前区水域景观；桥山祭祖序列的重要节点",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/d0c8a786c9177f3e7a0d5d917bcf3bc79f3d5674"
      ]
    },
    {
      "name": "轩辕桥",
      "tags": [],
      "desc": "横跨印池通往轩辕庙的花岗岩石桥",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/024f78f0f736afc37931285f0e40fcc4b74543a9b4ca"
      ]
    },
    {
      "name": "龙尾道",
      "tags": [],
      "desc": "轩辕庙前95级石质台阶；寓意九五之尊",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0823dd54564e92586f846adf9182d158ccbf4e4b"
      ]
    },
    {
      "name": "诚心亭",
      "tags": [],
      "desc": "祭祖路径上的亭式建筑；供谒陵者整衣肃心",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/a583631eac824ea51ad5764f"
      ]
    }
  ]);
  pushRelics("回民街", [
    {
      "name": "化觉巷125号院落",
      "tags": [],
      "desc": "具有200多年历史的小四合院；曾获文化遗产保护奖",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/9358d109b3de9c82d1585fab97d9970a19d8bc3ee5c4"
      ]
    },
    {
      "name": "牛羊肉泡馍",
      "tags": [],
      "desc": "陕西一绝；以手工掰馍和老汤煮制为特色",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/3812b31bb051f8198618c10d21ed5ded2e738bd4497b"
      ]
    },
    {
      "name": "灌汤包子",
      "tags": [],
      "desc": "皮薄馅嫩含汤；以牛羊肉和羊骨汤制作",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/9358d109b3de9c82d1585fab97d9970a19d8bc3ee5c4"
      ]
    },
    {
      "name": "高家大院",
      "tags": [],
      "desc": "明清民居建筑；展现西安回族传统居住风貌",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/9e3df8dcd100baa1cd11be4b985eae12c8fcc2ce80a6"
      ]
    }
  ]);
  pushRelics("永兴坊", [
    {
      "name": "唐108坊微缩景观",
      "tags": [],
      "desc": "呈现唐长安城一百零八坊格局的微缩景观",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0b46f21fbe096b63f6245e5cf46b9044ebf81a4c063c"
      ]
    },
    {
      "name": "座山照壁",
      "tags": [],
      "desc": "融合家族兴旺与清廉寓意的砖雕照壁",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/5243fbf2b2119313b07e9ebc9d601bd7912397dd273c"
      ]
    },
    {
      "name": "百家缘石凳",
      "tags": [],
      "desc": "由45尊刻有百家姓的石凳组成；并设陕西最长石桌",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef1735b36ebbaf2edda3cc323c"
      ]
    },
    {
      "name": "biang字口诀",
      "tags": [],
      "desc": "以顺口溜书写biang字的民俗文化景观",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0824ab18972bd40735fa36f183d189510fb30f24a33c"
      ]
    },
    {
      "name": "108坊戏楼",
      "tags": [],
      "desc": "永兴坊传统戏曲演出场地；展现陕西戏曲文化",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/314e251f95cad1c8a786612b87667009c93d70cffb3c"
      ]
    },
    {
      "name": "魏征历史文化墙",
      "tags": [],
      "desc": "以魏征纳谏精神为主题的浮雕文化墙",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/fd039245d688d43f87941afc8546c51b0ef41bd58d3e"
      ]
    }
  ]);
  pushRelics("陕西历史博物馆", [
    {
      "name": "唐兽首玛瑙杯",
      "tags": [],
      "desc": "唐代俏色玉雕珍品；1970年出土于何家村窖藏",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/7acb0a46f21fbe096b638a37db391b338744ebf807c4"
      ]
    },
    {
      "name": "唐三彩骆驼载乐俑",
      "tags": [],
      "desc": "盛唐三彩釉陶精品；表现骆驼载乐演奏场景",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8d5494eef01f3a292df5dc67d87dab315c6034a8d658"
      ]
    },
    {
      "name": "战国杜虎符",
      "tags": [],
      "desc": "战国晚期秦国兵符；错金铭文反映古代调兵制度",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8694a4c27d1ed21b048fa4eea76eddc451da3f72"
      ]
    },
    {
      "name": "唐代壁画珍品展",
      "tags": [],
      "desc": "展示唐墓壁画珍品；呈现唐代社会生活与绘画艺术",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
      ]
    },
    {
      "name": "大唐遗宝何家村窖藏展",
      "tags": [],
      "desc": "以何家村窖藏精品为核心；展示盛唐工艺与丝路交流",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
      ]
    },
    {
      "name": "陕西古代文明展",
      "tags": [],
      "desc": "馆内基本陈列；系统展示陕西自史前至明清的文明进程",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
      ]
    }
  ]);
  pushRelics("大唐不夜城", [
    {
      "name": "贞观广场",
      "tags": [],
      "desc": "核心广场；由陕西大剧院与西安音乐厅等文化建筑组成",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
      ]
    },
    {
      "name": "开元广场",
      "tags": [],
      "desc": "中轴线景观高潮；设有开元盛世群雕和LED蟠龙柱",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/eaf81a4c510fd9f9d72ad2e9a677c32a2834359b0ea2"
      ]
    },
    {
      "name": "大雁塔南广场",
      "tags": [],
      "desc": "以佛文化为主题的城市公共空间；连接大慈恩寺与不夜城",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
      ]
    },
    {
      "name": "万国来朝雕塑",
      "tags": [],
      "desc": "表现大唐盛世万国来朝场景的群组雕塑",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
      ]
    },
    {
      "name": "贞观纪念碑",
      "tags": [],
      "desc": "地标性雕塑；以李世民骑马像和仪仗群像展现贞观气象",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
      ]
    },
    {
      "name": "不倒翁表演",
      "tags": [],
      "desc": "代表性行为艺术演出；以互动牵手成为网红打卡项目",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
      ]
    },
    {
      "name": "盛唐密盒",
      "tags": [],
      "desc": "唐文化主题互动演艺项目；以趣味问答吸引游客",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/738b4710b912c8fcc3ce4e3edf548545d688d53f8bb3"
      ]
    }
  ]);
  pushRelics("华清宫", [
    {
      "name": "御汤遗址博物馆",
      "tags": [],
      "desc": "国内唯一展示唐代皇家汤池的遗址博物馆",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
      ]
    },
    {
      "name": "莲花汤",
      "tags": [],
      "desc": "唐玄宗御用汤池；池底装有双莲花喷头",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
      ]
    },
    {
      "name": "海棠汤",
      "tags": [],
      "desc": "又称贵妃汤；呈海棠花形为杨贵妃专用浴池",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/e1fe9925bc315c6034a87241dbeddc1349540923d953"
      ]
    },
    {
      "name": "飞霜殿",
      "tags": [],
      "desc": "华清宫东区主体建筑之一；文献记载为寝殿",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
      ]
    },
    {
      "name": "朝元阁",
      "tags": [],
      "desc": "位于骊山西绣岭；现存唐代高台建筑遗存",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
      ]
    },
    {
      "name": "长生殿",
      "tags": [],
      "desc": "又名集灵台；与唐玄宗和杨贵妃传说相关",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/9825bc315c6034a8ebe16f46ce134954082376f2"
      ]
    },
    {
      "name": "梨园遗址",
      "tags": [],
      "desc": "唐玄宗与杨贵妃教习梨园弟子的场所",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/0823dd54564e9258107a66459282d158cdbf4ecb"
      ]
    }
  ]);
  pushRelics("西安博物院", [
    {
      "name": "文物展馆",
      "tags": [],
      "desc": "主体建筑由张锦秋设计；以天圆地方为理念",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
      ]
    },
    {
      "name": "荐福寺古建筑群",
      "tags": [],
      "desc": "始建于唐文明元年；现存多为明清重修建筑",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
      ]
    },
    {
      "name": "古都西安基本陈列",
      "tags": [],
      "desc": "以十三朝古都历史为主线的常设展览",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
      ]
    },
    {
      "name": "宝相庄严造像展厅",
      "tags": [],
      "desc": "展示佛教石刻造像与金铜造像的专题展厅",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
      ]
    },
    {
      "name": "鎏金铜铺首",
      "tags": [],
      "desc": "唐代宫殿大门构件；出土于唐大明宫遗址",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/7a899e510fb30f2442a7d1e00ec2c643ad4bd013a583"
      ]
    },
    {
      "name": "三彩腾空马",
      "tags": [],
      "desc": "唐代三彩文物；塑造胡人少年策马腾跃形象",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/a71ea8d3fd1f4134970ab5f1334782cad1c8a686f0be"
      ]
    }
  ]);
  pushRelics("小雁塔", [
    {
      "name": "荐福寺",
      "tags": [],
      "desc": "小雁塔所在寺院；唐文明元年为唐高宗祈福而建",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/e4dde71190ef76c6de1ec4899516fdfaae516747"
      ]
    },
    {
      "name": "雁塔晨钟",
      "tags": [],
      "desc": "关中八景之一；钟声与塔影构成古城佳景",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/55e736d12f2eb9384f23e2d3d7628535e5dd6f41"
      ]
    },
    {
      "name": "金代铁钟",
      "tags": [],
      "desc": "明昌三年铸造；重约8000千克悬于塔旁钟楼",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
      ]
    },
    {
      "name": "唐尊胜幢",
      "tags": [],
      "desc": "会昌二年刻成的八棱石经幢；底座浮雕伎乐图",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
      ]
    },
    {
      "name": "唐代石佛",
      "tags": [],
      "desc": "塔脚出土的最大一尊唐代无头石佛像",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
      ]
    }
  ]);
  pushRelics("钟楼", [
    {
      "name": "方形基座",
      "tags": [],
      "desc": "青砖白灰砌成；四面券洞连接东西南北大街",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
      ]
    },
    {
      "name": "重檐三滴水攒尖顶",
      "tags": [],
      "desc": "三重四面攒尖顶；覆深绿色琉璃瓦",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
      ]
    },
    {
      "name": "景云钟",
      "tags": [],
      "desc": "唐代景云二年铸造的国宝级文物；原悬于钟楼",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/6609c93d70cf3bc79f3d37870959ada1cd11728bfc1c"
      ]
    },
    {
      "name": "仿制景云钟",
      "tags": [],
      "desc": "1996年仿唐景云钟制作；现悬挂于钟楼西北角",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
      ]
    },
    {
      "name": "钟楼碑刻",
      "tags": [],
      "desc": "一层西墙嵌有钟楼东迁歌等碑刻；记录迁建修缮史",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
      ]
    },
    {
      "name": "晨钟仿古表演",
      "tags": [],
      "desc": "每日由仿古武士登楼敲击仿唐景云钟24响",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
      ]
    }
  ]);
  pushRelics("鼓楼", [
    {
      "name": "鼓楼大鼓",
      "tags": [],
      "desc": "重制大鼓高1.8米；鼓面直径2.83米",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
      ]
    },
    {
      "name": "文武盛地匾",
      "tags": [],
      "desc": "南面匾额；相传为乾隆御笔风格",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/314e251f95cad1c815ecc827793e6709c93d515e"
      ]
    },
    {
      "name": "声闻于天匾",
      "tags": [],
      "desc": "北面匾额；为咸宁名儒李允宽所书",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/d53f8794a4c27d1e196c0fc41dd5ad6eddc43863"
      ]
    },
    {
      "name": "鼓楼字画",
      "tags": [],
      "desc": "收藏齐白石李可染等名家字画",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b03533fa828ba61e0d77fb254734970a304e591a"
      ]
    },
    {
      "name": "中国鼓文化展",
      "tags": [],
      "desc": "陈列陶鼓石鼓铜鼓等历代鼓类展品",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
      ]
    },
    {
      "name": "晨钟暮鼓表演",
      "tags": [],
      "desc": "仿古报时表演；傍晚击鼓鸣钟重现古制",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
      ]
    }
  ]);
  pushRelics("书院门", [
    {
      "name": "关中书院",
      "tags": [],
      "desc": "明清陕西最高学府；西北四大书院之冠",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/d439b6003af33a870a1541ffc05c10385243b5df"
      ]
    },
    {
      "name": "于右任故居纪念馆",
      "tags": [],
      "desc": "书法家于右任旧居；现为纪念馆",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/86d6277f9e2f070800d9f7a4e124b899a801f2b2"
      ]
    },
    {
      "name": "宝庆寺华塔",
      "tags": [],
      "desc": "始建于隋代；书院门最古老的标志",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/960a304e251f95cad1c81452255b683e6709c83df488"
      ]
    },
    {
      "name": "书院门牌坊",
      "tags": [],
      "desc": "街口高大牌楼；题有书院门三字与楹联",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/61183b2dfacf276e359bf7e4"
      ]
    },
    {
      "name": "文房四宝街区",
      "tags": [],
      "desc": "聚集书画碑帖与文房四宝店铺的文化街",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/a0ca99d6d59d917506088b1a"
      ]
    }
  ]);
  pushRelics("碑林博物院", [
    {
      "name": "开成石经",
      "tags": [],
      "desc": "唐开成二年刻成；包含十二部儒家经典",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/dbb44aed2e738bd4d99621afa08b87d6267ff9fd"
      ]
    },
    {
      "name": "石台孝经",
      "tags": [],
      "desc": "唐玄宗作序隶书书写；被誉为迎宾第一碑",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef2e244a63bbaf2edda3cc322b"
      ]
    },
    {
      "name": "大秦景教流行中国碑",
      "tags": [],
      "desc": "世界考古史上著名四大石碑之一",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b812c8fcc3cec3fdfc03818d49dec33f8794a5c289b7"
      ]
    },
    {
      "name": "颜勤礼碑",
      "tags": [],
      "desc": "颜真卿晚年楷书代表作；长期作为书法范本",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/9213b07eca8065380cd72afb0381b644ad345882249c"
      ]
    },
    {
      "name": "曹全碑",
      "tags": [],
      "desc": "汉代隶书名碑；明代出土后移置碑林",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/32fa828ba61ea8d3ce393150980a304e251f584e"
      ]
    },
    {
      "name": "昭陵六骏石刻",
      "tags": [],
      "desc": "唐太宗昭陵六骏石刻的重要藏品",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/c995d143ad4bd1134abf270555afa40f4bfb0592"
      ]
    },
    {
      "name": "孔庙建筑群",
      "tags": [],
      "desc": "现存照壁牌坊棂星门戟门碑亭等明清建筑",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef2e244a63bbaf2edda3cc322b"
      ]
    }
  ]);
  pushRelics("大明宫国家遗址公园", [
    {
      "name": "含元殿遗址",
      "tags": [],
      "desc": "大明宫前朝第一正殿；唐代重大庆典朝会场所",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
      ]
    },
    {
      "name": "麟德殿遗址",
      "tags": [],
      "desc": "皇帝召见亲信接见外国使臣与举行宴会的场所",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
      ]
    },
    {
      "name": "丹凤门",
      "tags": [],
      "desc": "大明宫正南门；遗址保护性展示的重要节点",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/b21c8701a18b87d6277ff8d0915f3f381f30e82457fe"
      ]
    },
    {
      "name": "玄武门",
      "tags": [],
      "desc": "大明宫北面正门；宫城宿卫重兵驻扎之处",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
      ]
    },
    {
      "name": "大明宫博物馆",
      "tags": [],
      "desc": "全地下建筑；展示盛唐建筑绘画服饰与礼制",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
      ]
    },
    {
      "name": "太液池",
      "tags": [],
      "desc": "又称蓬莱池；宫苑区核心水域景观",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/c8177f3e6709c93d70cf3b7b3a60efdcd100bba1feb0"
      ]
    },
    {
      "name": "三清殿遗址",
      "tags": [],
      "desc": "唐代宫廷供奉祭祀道教的建筑遗址",
      "images": [
        "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
      ]
    }
  ]);
})(window.DESTINATION_DATA.xian);

window.DESTINATION_DATA.xian.spotImages = {
  "秦始皇帝陵博物院": [
    "https://bkimg.cdn.bcebos.com/pic/ac6eddc451da81cbe3d04eb35566d0160924319e",
    "https://bkimg.cdn.bcebos.com/pic/8601a18b87d6277f8970ff462f381f30e924fc6a",
    "https://bkimg.cdn.bcebos.com/pic/d833c895d143ad4b3c418bbe85025aafa40f0665"
  ],
  "跪射俑": [
    "https://bkimg.cdn.bcebos.com/pic/a71ea8d3fd1f41346da281512c1f95cad1c85e0c"
  ],
  "铜车马": [
    "https://bkimg.cdn.bcebos.com/pic/d439b6003af33a87ce841dd9c85c10385243b503"
  ],
  "秦陵铜剑": [
    "https://bkimg.cdn.bcebos.com/pic/aa64034f78f0f736afc37b0ed61da419ebc4b745b52e"
  ],
  "兵马俑一号坑": [
    "https://bkimg.cdn.bcebos.com/pic/91ef76c6a7efce1b9d162b8d3109e4deb48f8c54cf79"
  ],
  "兵马俑二号坑": [
    "https://bkimg.cdn.bcebos.com/pic/38dbb6fd5266d0160924cd3fc970c30735fae6cd9f2b"
  ],
  "兵马俑三号坑": [
    "https://bkimg.cdn.bcebos.com/pic/71cf3bc79f3df8dc2c14042eca11728b47102860"
  ],
  "秦始皇帝陵封土": [
    "https://bkimg.cdn.bcebos.com/pic/ac6eddc451da81cbe3d04eb35566d0160924319e"
  ],
  "文官俑坑": [
    "https://bkimg.cdn.bcebos.com/pic/ac6eddc451da81cbe3d04eb35566d0160924319e"
  ],
  "百戏俑坑": [
    "https://bkimg.cdn.bcebos.com/pic/ac6eddc451da81cbe3d04eb35566d0160924319e"
  ],
  "大雁塔": [
    "https://bkimg.cdn.bcebos.com/pic/d043ad4bd11373f077eaa985a20f4bfbfaed04d7",
    "https://bkimg.cdn.bcebos.com/pic/4bed2e738bd4b31cc86b1cca81d6277f9e2ff868",
    "https://bkimg.cdn.bcebos.com/pic/9213b07eca8065387d3c600991dda144ac3482d2"
  ],
  "《大唐三藏圣教序》碑": [
    "https://bkimg.cdn.bcebos.com/pic/8326cffc1e178a8270347caff503738da977e8b1"
  ],
  "释迦牟尼佛舍利": [
    "https://bkimg.cdn.bcebos.com/pic/61183b2dff343a6d349bf7dc"
  ],
  "大慈恩寺": [
    "https://bkimg.cdn.bcebos.com/pic/3801213fb80e7becd4eacf16292eb9389b506b11"
  ],
  "雁塔题名碑": [
    "https://bkimg.cdn.bcebos.com/pic/d043ad4bd11373f077eaa985a20f4bfbfaed04d7"
  ],
  "二圣三绝碑": [
    "https://bkimg.cdn.bcebos.com/pic/7e3e6709c93d70cf3bc78def6c80c600baa1cc11fd87"
  ],
  "释迦牟尼佛像": [
    "https://bkimg.cdn.bcebos.com/pic/2fdda3cc7cd98d1011a15131233fb80e7bec90bc"
  ],
  "贝叶经": [
    "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982c9eb21ca0ef431adcbef8401"
  ],
  "大雁塔北广场": [
    "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbefd7d5f36ebbaf2edda2cc329c"
  ],
  "西安城墙": [
    "https://bkimg.cdn.bcebos.com/pic/8435e5dde71190efea4b443ac51b9d16fcfa60a7",
    "https://bkimg.cdn.bcebos.com/pic/3c6d55fbb2fb4316596eb26726a4462309f7d3be",
    "https://bkimg.cdn.bcebos.com/pic/e7cd7b899e510fb3eecebd8adf33c895d0430cdc"
  ],
  "永宁门城楼": [
    "https://bkimg.cdn.bcebos.com/pic/a5c27d1ed21b0ef41bd5b8697b9246da81cb39db90f4"
  ],
  "西安钟楼": [
    "https://bkimg.cdn.bcebos.com/pic/359b033b5bb5c9ea15cea5a67e71a1003af33a871517"
  ],
  "长乐门": [
    "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfbd9761d3d144f78f0f736b35d"
  ],
  "安定门": [
    "https://bkimg.cdn.bcebos.com/pic/b7003af33a87e950352a352842634443fbf2b2111e79"
  ],
  "安远门": [
    "https://bkimg.cdn.bcebos.com/pic/8435e5dde71190efea4b443ac51b9d16fcfa60a7"
  ],
  "瓮城": [
    "https://bkimg.cdn.bcebos.com/pic/8435e5dde71190efea4b443ac51b9d16fcfa60a7"
  ],
  "箭楼": [
    "https://bkimg.cdn.bcebos.com/pic/279759ee3d6d55fb03bb3e7e6a224f4a20a4dd6d"
  ],
  "敌台": [
    "https://bkimg.cdn.bcebos.com/pic/728da9773912b31bb051d84a5640217adab44aed4b05"
  ],
  "环城公园": [
    "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dde711b7563e8cb0efce1b9c16c4aa"
  ],
  "华山": [
    "https://bkimg.cdn.bcebos.com/pic/91529822720e0cf3d7ca2a88dc1ee51fbe096b637c35"
  ],
  "长空栈道": [
    "https://bkimg.cdn.bcebos.com/pic/a8ec8a13632762d07a16084ba6ec08fa513dc61e"
  ],
  "鹞子翻身": [
    "https://bkimg.cdn.bcebos.com/pic/9825bc315c6034a8d0998576cd134954082376c9"
  ],
  "五峰": [
    "https://bkimg.cdn.bcebos.com/pic/91529822720e0cf3d7ca2a88dc1ee51fbe096b637c35"
  ],
  "南峰": [
    "https://bkimg.cdn.bcebos.com/pic/caef76094b36acafbb9479947bd98d1001e99c66"
  ],
  "东峰": [
    "https://bkimg.cdn.bcebos.com/pic/91529822720e0cf3d7ca2a88dc1ee51fbe096b637c35"
  ],
  "西峰": [
    "https://bkimg.cdn.bcebos.com/pic/91529822720e0cf3d7ca2a88dc1ee51fbe096b637c35"
  ],
  "北峰": [
    "https://bkimg.cdn.bcebos.com/pic/63d9f2d3572c11dfe3425e93692762d0f603c2eb"
  ],
  "千尺幢": [
    "https://bkimg.cdn.bcebos.com/pic/fd039245d688d43fb35232b3781ed21b0ff43bf3"
  ],
  "金锁关": [
    "https://bkimg.cdn.bcebos.com/pic/4afbfbedab64034f2e246d42aac379310b551d8c"
  ],
  "黄河壶口瀑布": [
    "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfb637ceb3c144f78f0f736b340",
    "https://bkimg.cdn.bcebos.com/pic/aa18972bd40735fa0a2d975494510fb30e24087a",
    "https://bkimg.cdn.bcebos.com/pic/562c11dfa9ec8a1347a661f8f403918fa0ecc06d"
  ],
  "壶口四大奇观": [
    "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfb637ceb3c144f78f0f736b340"
  ],
  "孟门山": [
    "https://bkimg.cdn.bcebos.com/pic/b21c8701a18b87d6277fffd99c553f381f30e82457fd"
  ],
  "观瀑亭": [
    "https://bkimg.cdn.bcebos.com/pic/21a4462309f79052f0dea6120df3d7ca7acbd5dd"
  ],
  "十里龙槽": [
    "https://bkimg.cdn.bcebos.com/pic/3b87e950352ac65c103896de79afa5119313b07e1c52"
  ],
  "水底冒烟": [
    "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfb637ceb3c144f78f0f736b340"
  ],
  "霓虹戏水": [
    "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfb637ceb3c144f78f0f736b340"
  ],
  "旱地行船": [
    "https://bkimg.cdn.bcebos.com/pic/72f082025aafa40f4bfb637ceb3c144f78f0f736b340"
  ],
  "黄河冰桥": [
    "https://bkimg.cdn.bcebos.com/pic/faedab64034f78f0f7369185e67a1d55b319ebc4b638"
  ],
  "法门寺": [
    "https://bkimg.cdn.bcebos.com/pic/8b82b9014a90f6038300ba6b3b12b31bb051ed6e",
    "https://bkimg.cdn.bcebos.com/pic/9f510fb30f2442a767b3d5b0dc43ad4bd1130261",
    "https://bkimg.cdn.bcebos.com/pic/8435e5dde71190ef759e22e7cc1b9d16fdfa60a4"
  ],
  "真身宝塔": [
    "https://bkimg.cdn.bcebos.com/pic/7c1ed21b0ef41bd5ad6e80110e8296cb39dbb7fd9784"
  ],
  "法门寺地宫": [
    "https://bkimg.cdn.bcebos.com/pic/6159252dd42a2834d2e964fd5db5c9ea14cebffd"
  ],
  "法门寺博物馆": [
    "https://bkimg.cdn.bcebos.com/pic/d788d43f8794a4c23a155a130cf41bd5ad6e39d7"
  ],
  "合十舍利塔": [
    "https://bkimg.cdn.bcebos.com/pic/b21bb051f8198618d4f1c79147ed2e738bd4e675"
  ],
  "佛光大道": [
    "https://bkimg.cdn.bcebos.com/pic/d1a20cf431adcbef9e88c23eaeaf2edda3cc9f4e"
  ],
  "佛指舍利": [
    "https://bkimg.cdn.bcebos.com/pic/5202e5f253ecfd2cb17ec51a"
  ],
  "八重宝函": [
    "https://bkimg.cdn.bcebos.com/pic/5366d0160924ab18461ad8de37fae6cd7a890bce"
  ],
  "捧真身菩萨": [
    "https://bkimg.cdn.bcebos.com/pic/024f78f0f736afc3adc91745b419ebc4b64512cc"
  ],
  "法门寺文化景区": [
    "https://bkimg.cdn.bcebos.com/pic/503d269759ee3d6d55fb27a9c54c7a224f4a20a47004"
  ],
  "大唐芙蓉园": [
    "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71",
    "https://bkimg.cdn.bcebos.com/pic/bba1cd11728b4710b912d76b4c96d4fdfc0392458546",
    "https://bkimg.cdn.bcebos.com/pic/b219ebc4b74543a98226a5b5654e9d82b9014a90be0b"
  ],
  "紫云楼": [
    "https://bkimg.cdn.bcebos.com/pic/bba1cd11728b47108c60426ecbcec3fdfd0323c0"
  ],
  "凤鸣九天剧院": [
    "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
  ],
  "唐市": [
    "https://bkimg.cdn.bcebos.com/pic/bba1cd11728b4710b912d76b4c96d4fdfc0392458546"
  ],
  "仕女馆": [
    "https://bkimg.cdn.bcebos.com/pic/359b033b5bb5c9ea43f2c54ddb39b6003af3b31f"
  ],
  "杏园": [
    "https://bkimg.cdn.bcebos.com/pic/a8014c086e061d954dffd7f87ff40ad163d9cab1"
  ],
  "御苑门": [
    "https://bkimg.cdn.bcebos.com/pic/8b82b9014a90f60327a3070b3a12b31bb051ed6f"
  ],
  "望春阁": [
    "https://bkimg.cdn.bcebos.com/pic/bba1cd11728b471083af4288c0cec3fdfd0323f5"
  ],
  "彩霞长廊": [
    "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
  ],
  "陆羽茶社": [
    "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
  ],
  "曲江胡店": [
    "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
  ],
  "星宿墙": [
    "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828ba61e7daf3f445634970a304eec71"
  ],
  "乾陵": [
    "https://bkimg.cdn.bcebos.com/pic/f7246b600c338744ebf835a35353cef9d72a61590ae2",
    "https://bkimg.cdn.bcebos.com/pic/0823dd54564e92588f7ef3919a82d158ccbf4e02"
  ],
  "无字碑": [
    "https://bkimg.cdn.bcebos.com/pic/b3f6cea2025a7fbecaefd066"
  ],
  "司马道": [
    "https://bkimg.cdn.bcebos.com/pic/f7246b600c338744ebf835a35353cef9d72a61590ae2"
  ],
  "述圣记碑": [
    "https://bkimg.cdn.bcebos.com/pic/30adcbef76094b36ad6140f0a5cc7cd98d109d3f"
  ],
  "陪葬墓群": [
    "https://bkimg.cdn.bcebos.com/pic/42a98226cffc1e1739dff81a4790f603738de9bd"
  ],
  "六十一蕃臣像": [
    "https://bkimg.cdn.bcebos.com/pic/91ef76c6a7efce1b9d1620023809e4deb48f8d54cff8"
  ],
  "乾陵博物馆": [
    "https://bkimg.cdn.bcebos.com/pic/d1571724f8f4e017d507420d"
  ],
  "永泰公主墓": [
    "https://bkimg.cdn.bcebos.com/pic/ae51f3deb48f8c54b4e59dd73c292df5e0fe7f17"
  ],
  "章怀太子墓": [
    "https://bkimg.cdn.bcebos.com/pic/09fa513d269759ee3d6da0cd97a354166d224f4a7126"
  ],
  "懿德太子墓": [
    "https://bkimg.cdn.bcebos.com/pic/b3fb43166d224f4a20a4bbd62aaf87529822730e7be7"
  ],
  "神道翁仲石马": [
    "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc9956f9afbf014a90f603eaab"
  ],
  "黄帝陵": [
    "https://bkimg.cdn.bcebos.com/pic/8d5494eef01f3a292df5092e0d79ab315c6035a8d684",
    "https://bkimg.cdn.bcebos.com/pic/ac6eddc451da81cbb6bdf6f15866d016092431b6",
    "https://bkimg.cdn.bcebos.com/pic/ac4bd11373f08202013d2a424dfbfbedab641b1b"
  ],
  "黄帝陵冢": [
    "https://bkimg.cdn.bcebos.com/pic/00a827018cf503617aec2c1f"
  ],
  "轩辕庙": [
    "https://bkimg.cdn.bcebos.com/pic/2934349b033b5bb59ef6e1eb3dd3d539b600bc86"
  ],
  "黄帝手植柏": [
    "https://bkimg.cdn.bcebos.com/pic/43a7d933c895d143ad4bfec7d0a895025aafa50fa985"
  ],
  "祭亭": [
    "https://bkimg.cdn.bcebos.com/pic/8d5494eef01f3a292df5092e0d79ab315c6035a8d684"
  ],
  "汉武仙台": [
    "https://bkimg.cdn.bcebos.com/pic/d52a2834349b033b46e7f16315ce36d3d539bd1f"
  ],
  "人文初祖大殿": [
    "https://bkimg.cdn.bcebos.com/pic/c995d143ad4bd113fb84dd385cafa40f4bfb056a"
  ],
  "碑亭": [
    "https://bkimg.cdn.bcebos.com/pic/dbb44aed2e738bd40c10c97ba58b87d6277ff943"
  ],
  "轩辕殿": [
    "https://bkimg.cdn.bcebos.com/pic/b219ebc4b74543a982268dd6bd439d82b9014a90bed7"
  ],
  "黄帝脚印石": [
    "https://bkimg.cdn.bcebos.com/pic/8d5494eef01f3a292df5092e0d79ab315c6035a8d684"
  ],
  "印池": [
    "https://bkimg.cdn.bcebos.com/pic/d0c8a786c9177f3e7a0d5d917bcf3bc79f3d5674"
  ],
  "轩辕桥": [
    "https://bkimg.cdn.bcebos.com/pic/024f78f0f736afc37931285f0e40fcc4b74543a9b4ca"
  ],
  "龙尾道": [
    "https://bkimg.cdn.bcebos.com/pic/0823dd54564e92586f846adf9182d158ccbf4e4b"
  ],
  "诚心亭": [
    "https://bkimg.cdn.bcebos.com/pic/a583631eac824ea51ad5764f"
  ],
  "回民街": [
    "https://bkimg.cdn.bcebos.com/pic/9358d109b3de9c82d1585fab97d9970a19d8bc3ee5c4",
    "https://bkimg.cdn.bcebos.com/pic/faacb564ddf47ab7f6365427",
    "https://bkimg.cdn.bcebos.com/pic/8694a4c27d1ed21b78a7434da86eddc451da3f2f"
  ],
  "北院门": [
    "https://bkimg.cdn.bcebos.com/pic/960a304e251f95caace492cccf177f3e670952b2"
  ],
  "化觉巷清真大寺": [
    "https://bkimg.cdn.bcebos.com/pic/9d82d158ccbf6c81c1cd7aabba3eb13532fa40fe"
  ],
  "西羊市与大皮院": [
    "https://bkimg.cdn.bcebos.com/pic/bf096b63f6246b60f1f9ba38e5f81a4c500fa283"
  ],
  "化觉巷125号院落": [
    "https://bkimg.cdn.bcebos.com/pic/9358d109b3de9c82d1585fab97d9970a19d8bc3ee5c4"
  ],
  "牛羊肉泡馍": [
    "https://bkimg.cdn.bcebos.com/pic/3812b31bb051f8198618c10d21ed5ded2e738bd4497b"
  ],
  "灌汤包子": [
    "https://bkimg.cdn.bcebos.com/pic/9358d109b3de9c82d1585fab97d9970a19d8bc3ee5c4"
  ],
  "高家大院": [
    "https://bkimg.cdn.bcebos.com/pic/9e3df8dcd100baa1cd11be4b985eae12c8fcc2ce80a6"
  ],
  "永兴坊": [
    "https://bkimg.cdn.bcebos.com/pic/fd039245d688d43f87941afc8546c51b0ef41bd58d3e",
    "https://bkimg.cdn.bcebos.com/pic/0b46f21fbe096b63f6245e5cf46b9044ebf81a4c063c",
    "https://bkimg.cdn.bcebos.com/pic/5243fbf2b2119313b07e9ebc9d601bd7912397dd273c"
  ],
  "摔碗酒": [
    "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923dd54a4d50402c609b3de9c82e35f"
  ],
  "华阴老腔": [
    "https://bkimg.cdn.bcebos.com/pic/bd3eb13533fa828b61c84914f51f4134960a5a5a"
  ],
  "镜鉴广场": [
    "https://bkimg.cdn.bcebos.com/pic/9c16fdfaaf51f3deb48f0c686cb6e71f3a292df5d33c"
  ],
  "唐108坊微缩景观": [
    "https://bkimg.cdn.bcebos.com/pic/0b46f21fbe096b63f6245e5cf46b9044ebf81a4c063c"
  ],
  "座山照壁": [
    "https://bkimg.cdn.bcebos.com/pic/5243fbf2b2119313b07e9ebc9d601bd7912397dd273c"
  ],
  "百家缘石凳": [
    "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef1735b36ebbaf2edda3cc323c"
  ],
  "biang字口诀": [
    "https://bkimg.cdn.bcebos.com/pic/0824ab18972bd40735fa36f183d189510fb30f24a33c"
  ],
  "108坊戏楼": [
    "https://bkimg.cdn.bcebos.com/pic/314e251f95cad1c8a786612b87667009c93d70cffb3c"
  ],
  "魏征历史文化墙": [
    "https://bkimg.cdn.bcebos.com/pic/fd039245d688d43f87941afc8546c51b0ef41bd58d3e"
  ],
  "陕西历史博物馆": [
    "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b",
    "https://bkimg.cdn.bcebos.com/pic/c75c10385343fbf2b2116c6dfb23dd8065380cd72175",
    "https://bkimg.cdn.bcebos.com/pic/377adab44aed2e732ccaec238d01a18b87d6fa9a"
  ],
  "唐兽首玛瑙杯": [
    "https://bkimg.cdn.bcebos.com/pic/7acb0a46f21fbe096b638a37db391b338744ebf807c4"
  ],
  "唐三彩骆驼载乐俑": [
    "https://bkimg.cdn.bcebos.com/pic/8d5494eef01f3a292df5dc67d87dab315c6034a8d658"
  ],
  "战国杜虎符": [
    "https://bkimg.cdn.bcebos.com/pic/8694a4c27d1ed21b048fa4eea76eddc451da3f72"
  ],
  "唐代壁画珍品展": [
    "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
  ],
  "大唐遗宝何家村窖藏展": [
    "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
  ],
  "陕西古代文明展": [
    "https://bkimg.cdn.bcebos.com/pic/2e2eb9389b504fc2d5628c438681f01190ef76c6c77b"
  ],
  "大唐不夜城": [
    "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11",
    "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b9db6c727892f070828385110",
    "https://bkimg.cdn.bcebos.com/pic/6f061d950a7b02087bf423b18281e5d3572c11df6210"
  ],
  "贞观广场": [
    "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
  ],
  "开元广场": [
    "https://bkimg.cdn.bcebos.com/pic/eaf81a4c510fd9f9d72ad2e9a677c32a2834359b0ea2"
  ],
  "大雁塔南广场": [
    "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
  ],
  "万国来朝雕塑": [
    "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
  ],
  "贞观纪念碑": [
    "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
  ],
  "不倒翁表演": [
    "https://bkimg.cdn.bcebos.com/pic/b64543a98226cffc1e178de259595d90f603738dbc11"
  ],
  "盛唐密盒": [
    "https://bkimg.cdn.bcebos.com/pic/738b4710b912c8fcc3ce4e3edf548545d688d53f8bb3"
  ],
  "华清宫": [
    "https://bkimg.cdn.bcebos.com/pic/730e0cf3d7ca7bcb0a46c9a850507c63f6246a6002b8",
    "https://bkimg.cdn.bcebos.com/pic/d1160924ab18972bfce6831ee4cd7b899f510a01",
    "https://bkimg.cdn.bcebos.com/pic/eac4b74543a98226e3e2cfca8882b9014a90eb38"
  ],
  "御汤遗址博物馆": [
    "https://bkimg.cdn.bcebos.com/pic/902397dda144ad340bada04dd9a20cf430ad85ed"
  ],
  "莲花汤": [
    "https://bkimg.cdn.bcebos.com/pic/730e0cf3d7ca7bcb0a46c9a850507c63f6246a6002b8"
  ],
  "海棠汤": [
    "https://bkimg.cdn.bcebos.com/pic/730e0cf3d7ca7bcb0a46c9a850507c63f6246a6002b8"
  ],
  "飞霜殿": [
    "https://bkimg.cdn.bcebos.com/pic/6d81800a19d8bc3e236f21008b8ba61ea9d34590"
  ],
  "朝元阁": [
    "https://bkimg.cdn.bcebos.com/pic/730e0cf3d7ca7bcb0a46c9a850507c63f6246a6002b8"
  ],
  "长生殿": [
    "https://bkimg.cdn.bcebos.com/pic/730e0cf3d7ca7bcb0a46c9a850507c63f6246a6002b8"
  ],
  "梨园遗址": [
    "https://bkimg.cdn.bcebos.com/pic/730e0cf3d7ca7bcb0a46c9a850507c63f6246a6002b8"
  ],
  "西安博物院": [
    "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8",
    "https://bkimg.cdn.bcebos.com/pic/4610b912c8fcc3cec3fd44be6b16c188d43f86948ab8",
    "https://bkimg.cdn.bcebos.com/pic/203fb80e7bec54e736d14190406b8c504fc2d4623cbb"
  ],
  "文物展馆": [
    "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
  ],
  "荐福寺古建筑群": [
    "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
  ],
  "古都西安基本陈列": [
    "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
  ],
  "宝相庄严造像展厅": [
    "https://bkimg.cdn.bcebos.com/pic/ac345982b2b7d0a20cf46f1032bc61094b36adaf2cb8"
  ],
  "鎏金铜铺首": [
    "https://bkimg.cdn.bcebos.com/pic/7a899e510fb30f2442a7d1e00ec2c643ad4bd013a583"
  ],
  "三彩腾空马": [
    "https://bkimg.cdn.bcebos.com/pic/a71ea8d3fd1f4134970ab5f1334782cad1c8a686f0be"
  ],
  "小雁塔": [
    "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242",
    "https://bkimg.cdn.bcebos.com/pic/509b9fcb0d3b27d253664f34",
    "https://bkimg.cdn.bcebos.com/pic/0823dd54564e92585a10a00e9a82d158ccbf4e2d"
  ],
  "荐福寺": [
    "https://bkimg.cdn.bcebos.com/pic/e4dde71190ef76c6de1ec4899516fdfaae516747"
  ],
  "雁塔晨钟": [
    "https://bkimg.cdn.bcebos.com/pic/55e736d12f2eb9384f23e2d3d7628535e5dd6f41"
  ],
  "金代铁钟": [
    "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
  ],
  "唐尊胜幢": [
    "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
  ],
  "唐代石佛": [
    "https://bkimg.cdn.bcebos.com/pic/4ec2d5628535e5dd7f417ada70c6a7efce1b6242"
  ],
  "钟楼": [
    "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d",
    "https://bkimg.cdn.bcebos.com/pic/78310a55b319ebc4113f13868426cffc1e17166d",
    "https://bkimg.cdn.bcebos.com/pic/4a36acaf2edda3cc5e89dd3f07e93901213f92bb"
  ],
  "方形基座": [
    "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
  ],
  "重檐三滴水攒尖顶": [
    "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
  ],
  "景云钟": [
    "https://bkimg.cdn.bcebos.com/pic/6609c93d70cf3bc79f3d37870959ada1cd11728bfc1c"
  ],
  "仿制景云钟": [
    "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
  ],
  "钟楼碑刻": [
    "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
  ],
  "晨钟仿古表演": [
    "https://bkimg.cdn.bcebos.com/pic/8cb1cb1349540923963e06619458d109b3de495d"
  ],
  "鼓楼": [
    "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137",
    "https://bkimg.cdn.bcebos.com/pic/c83d70cf3bc79f3d972f9d4dbca1cd11738b2984",
    "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431ada8847f394d36acaf2edd985f"
  ],
  "鼓楼大鼓": [
    "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
  ],
  "文武盛地匾": [
    "https://bkimg.cdn.bcebos.com/pic/314e251f95cad1c815ecc827793e6709c93d515e"
  ],
  "声闻于天匾": [
    "https://bkimg.cdn.bcebos.com/pic/d53f8794a4c27d1e196c0fc41dd5ad6eddc43863"
  ],
  "鼓楼字画": [
    "https://bkimg.cdn.bcebos.com/pic/b03533fa828ba61e0d77fb254734970a304e591a"
  ],
  "中国鼓文化展": [
    "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
  ],
  "晨钟暮鼓表演": [
    "https://bkimg.cdn.bcebos.com/pic/2f738bd4b31c8701a18b28826c36892f070828385137"
  ],
  "书院门": [
    "https://bkimg.cdn.bcebos.com/pic/86d6277f9e2f070800d9f7a4e124b899a801f2b2",
    "https://bkimg.cdn.bcebos.com/pic/61183b2dfacf276e359bf7e4",
    "https://bkimg.cdn.bcebos.com/pic/a0ca99d6d59d917506088b1a"
  ],
  "关中书院": [
    "https://bkimg.cdn.bcebos.com/pic/d439b6003af33a870a1541ffc05c10385243b5df"
  ],
  "于右任故居纪念馆": [
    "https://bkimg.cdn.bcebos.com/pic/86d6277f9e2f070800d9f7a4e124b899a801f2b2"
  ],
  "宝庆寺华塔": [
    "https://bkimg.cdn.bcebos.com/pic/960a304e251f95cad1c81452255b683e6709c83df488"
  ],
  "书院门牌坊": [
    "https://bkimg.cdn.bcebos.com/pic/61183b2dfacf276e359bf7e4"
  ],
  "文房四宝街区": [
    "https://bkimg.cdn.bcebos.com/pic/a0ca99d6d59d917506088b1a"
  ],
  "碑林博物院": [
    "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef2e244a63bbaf2edda3cc322b",
    "https://bkimg.cdn.bcebos.com/pic/b3fb43166d224f4ae3fa329e0bf790529922d1d8"
  ],
  "开成石经": [
    "https://bkimg.cdn.bcebos.com/pic/dbb44aed2e738bd4d99621afa08b87d6267ff9fd"
  ],
  "石台孝经": [
    "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef2e244a63bbaf2edda3cc322b"
  ],
  "大秦景教流行中国碑": [
    "https://bkimg.cdn.bcebos.com/pic/b812c8fcc3cec3fdfc03818d49dec33f8794a5c289b7"
  ],
  "颜勤礼碑": [
    "https://bkimg.cdn.bcebos.com/pic/9213b07eca8065380cd72afb0381b644ad345882249c"
  ],
  "曹全碑": [
    "https://bkimg.cdn.bcebos.com/pic/32fa828ba61ea8d3ce393150980a304e251f584e"
  ],
  "昭陵六骏石刻": [
    "https://bkimg.cdn.bcebos.com/pic/c995d143ad4bd1134abf270555afa40f4bfb0592"
  ],
  "孔庙建筑群": [
    "https://bkimg.cdn.bcebos.com/pic/b3b7d0a20cf431adcbef2e244a63bbaf2edda3cc322b"
  ],
  "大明宫国家遗址公园": [
    "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef",
    "https://bkimg.cdn.bcebos.com/pic/9f2f070828381f30e924f25b1e495b086e061c955aa2"
  ],
  "含元殿遗址": [
    "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
  ],
  "麟德殿遗址": [
    "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
  ],
  "丹凤门": [
    "https://bkimg.cdn.bcebos.com/pic/b21c8701a18b87d6277ff8d0915f3f381f30e82457fe"
  ],
  "玄武门": [
    "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
  ],
  "大明宫博物馆": [
    "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
  ],
  "太液池": [
    "https://bkimg.cdn.bcebos.com/pic/c8177f3e6709c93d70cf3b7b3a60efdcd100bba1feb0"
  ],
  "三清殿遗址": [
    "https://bkimg.cdn.bcebos.com/pic/96dda144ad345982b6b78c8902f431adcbef84ef"
  ]
};

(function (map) {
  window.DESTINATION_DATA.xian.spots.forEach(function (spot) {
    if (map[spot.name]) spot.images = map[spot.name];
    (spot.subspots || []).concat(spot.relics || []).forEach(function (item) {
      if (map[item.name]) item.images = map[item.name];
    });
  });
})(window.DESTINATION_DATA.xian.spotImages);
/* === feature-spots:auto:end === */

# 裸机写作：我们的文字处理器缺少了什么

**今日 Tedium：** 我正在用 [Markdown](https://daringfireball.net/projects/markdown/) 写下这些开篇文字，[使用的是名为 Focused 的 Mac 应用](https://71squared.com/focused)——这是众多将文字处理器重构为极简主义工具的尝试之一。我的每一篇文章都是在这个应用里动笔的（或者至少是在[约翰·格鲁伯（John Gruber）留给世界却被忽视的礼物](http://shindoisshin.net/blog/2014/9/6/standard-markdown-controversy)里），然而我却总在寻找别的选择，隔三差五就扎进 Google 一顿深挖，结果却很少能找到更好的方案。我总觉得自己的文字值得一个更好的容器，能让我写得更快、更高效，阻力尽可能小。自从以写作为生以来，我一直偏爱有特定风格的写作工具——[我希望它们越不像 Microsoft Word 越好](http://www.slate.com/articles/technology/technology/2012/04/microsoft_word_is_cumbersome_inefficient_and_obsolete_it_s_time_for_it_to_die_.single.html)。我甚至愿意拆解富文本编辑器的筋骨，好让它服从我的意志。但我从未真正翻查过早期文字处理器留下的线索，去寻找那些被我们丢弃、却其实很有用的东西。这就是今天这期 Tedium 要聊的话题。我对文字处理器的执念真是永无止境。*—— Ernie @ Tedium*

### “公众接触‘文字处理’（word processing）这个概念，几乎与‘食品加工机’（food processor）这一新词的传播同步发生；后者于 1973 年由 Cuisinart 引入美国，用来形容一种能够切碎、搅拌和混合的多功能厨房电器。”

**—— 托马斯·海格（Thomas Haigh），** 威斯康星大学密尔沃基分校教授，[他指出了文字处理器与你厨房里可能常见的一种电器之间有趣的平行关系](http://www.english.illinois.edu/-people-/faculty/debaron/582/582%20readings/wphistory.pdf)。在 Microsoft Word 首次问世的几十年前，文字处理与能够存储信息的实体设备紧密相连，而不是让你用来打字的单个应用。这个词在和计算机挂钩之前，先与一种商业工作方式绑定在了一起。“早在个人电脑在商业领域获得普遍接受之前，文字处理就已经是一个蓬勃发展行业的核心了。”海格补充道。

![IBM](https://static.tedium.co/2017/06/0818_ibm.jpg)

### 第一台被称为“文字处理器”的设备，催生了吉姆·亨森与雷蒙德·斯科特的一场奇特合作

*“机器应该工作，人应该思考。”*

只要看一眼保罗·兰德（Paul Rand）[为 IBM 设计的标志](https://tedium.co/2015/04/14/rand-paul-paul-rand-logo-design/)，你就能明白，尽管这家公司在商业界一本正经、工业实力雄厚，但它并不害怕通过大胆或实验性的方式来脱颖而出。

而当公司需要推广第一台依赖可重复使用存储介质的打字机 MT/ST（Magnetic Tape/Selectric Typewriter，磁带/Selectric 打字机）时，他们找来了一位当时[以咖啡广告最为人熟知](https://tedium.co/2015/01/08/great-muppet-email/)的创作者，又为他搭档了另一位以[为《乐一通》（Looney Tunes）配乐](http://nerdist.com/music-to-watch-cartoons-by-75-years-of-raymond-scott-classics/)而闻名的人物。

这意味着吉姆·亨森（Jim Henson）负责把这款能节省文书工作的产品推销给大众的视觉创意，而他的搭档雷蒙德·斯科特（Raymond Scott）在当时已经是一位在世传奇。

![](https://www.youtube.com/watch?v=_IZw2CoYztk)

他们携手创作出了一件只可能诞生于 1967 年的作品。斯科特操刀了一段极简、充斥着电子嘀嗒声的配乐，亨森则为这支名为《纸张大爆炸》（Paperwork Explosion）的五分钟短片配上画面：里面混杂着明显来自素材库的纸张、时钟和航天飞机镜头，直视镜头、机械重复台词的《广告狂人》时代办公室职员，以及踩着配乐节奏的快剪。

播放到三分钟时，一名戴眼镜的男子出现在屏幕上，用所能想象的最平淡、最催眠般的单调嗓音一字一句地说：“IBM 可以帮您节省处理文书工作的时间。”这并不欢快，反而令人不安。

这支视频并非毫无先例——亨森在那个时期就以[与企业巨头合作](https://www.engadget.com/2012/01/25/atandt-unearths-jim-hensons-1963-robot-short-for-bell/)、创作彰显品牌重要性的实验艺术而闻名。但在许多方面，《纸张大爆炸》更具冲击力，因为它直戳 1967 年办公室职员的一大痛点。

这里有一个耐人寻味的脚注：从某些方面看，这种表达方式在基调上非常像[苹果著名的《1984》广告](https://www.youtube.com/watch?v=axSnW-ygU5g)，也很像[它那支更加阴暗的《旅鼠》（Lemmings）广告](https://www.youtube.com/watch?v=dGJ0mp4kRVo)，而这两支广告都被解读为对 IBM 的嘲讽。

后一支广告推出了 Mac 的办公项目——那是引入局域网的早期尝试，并在桌面出版革命的开端发挥了关键作用；而现代文字处理器自那以后就一直停留在那个时代。

听起来，我们需要再来一场纸张大爆炸了。

### “在我开始用电脑之前，写一篇文章就像每天都在即兴拼凑着什么，拿着手头的素材，却从不太确定接下来要把这些素材带往何方。用电脑之后，写作不再像画画，而更像雕塑：你先有一块东西，然后再开始把它一点点塑形。”

**—— 作家兼记者琼·迪迪翁（Joan Didion），** [1996 年接受 *Salon* 采访时这样解释](http://www.salon.com/1996/10/28/interview_11/)文字处理器如何改变了她的写作风格。能够轻松编辑和删除信息这一新增特性？相比打字机甚至纸笔，那无疑是一项巨大进步，它改变了人们的写作方式。然而，马里兰大学教授马修·基申鲍姆（Matthew Kirschenbaum，[著有《修订：文字处理器的文学史》（*Track Changes: A Literary History of Word Processing*）一书](http://amzn.to/2bhssuF)）指出，文学界对此也有隐忧。“这里的关键词是‘完美’，”[基申鲍姆告诉《波士顿环球报》（*The Boston Globe*）](https://www.bostonglobe.com/ideas/2016/05/04/the-qwerty-history-word-processor/MVLyjLykRcXyzYlWuNOXnJ/story.html)，“文字处理制造了一种极具说服力的‘完美页面’幻觉。但这也意味着，作者劳动的所有物质痕迹都消失了。”

![Electric Pencil](https://static.tedium.co/2017/06/0816_pencil.png)

### 文字处理器历史上的五个关键时刻

1. **1975 年诞生的** Electric Pencil 是第一款专为家用电脑编写的商用文字处理器。它入场太早，早到 TRS-80 甚至还不支持小写字母——这意味着[这款软件的手册不得不教用户如何改装硬件](http://www.trs-80.org/electric-pencil-lowercase-modification/)，好让机器支持小写字符。科幻作家兼极早期的博主杰瑞·波内尔（Jerry Pournelle）[是最早一批](http://articles.latimes.com/1985-10-27/magazine/tm-13029_1_chaos-manor)用 Electric Pencil 写书的人之一，他与写作搭档拉里·尼文（Larry Niven）[合著了《效忠之誓》（*Oath of Fealty*）](http://amzn.to/2b4XrJT)。
2. **WordStar 是一款好得多的写作工具。** 这款于 1978 年首次在 CP/M 上问世的文字处理工具[非常灵活](https://web.archive.org/web/20130706022357/http://www.wordstar.org/index.php/wordstar-history)，尽管早期的一些电脑并不总是配有我们如今习以为常的功能键。它的灵活性塑造了一代又一代的高级用户。为了凸显其品质，值得一提的是，《权力的游戏》作者乔治·R·R·马丁（George R.R. Martin）[至今*仍*在使用 WordStar 4.0 写书](http://www.slate.com/blogs/future_tense/2014/05/14/george_r_r_martin_writes_on_dos_based_wordstar_4_0_software_from_the_1980s.html)。
3. **施乐帕克研究中心（Xerox PARC）的人**在 70 年代发明了许多日后在现代计算机中司空见惯的东西，其中之一[就是复制与粘贴](http://dl.acm.org/authorize?6716500)，由拉里·特斯勒（Larry Tesler）加入到了 Gypsy 编辑器中。作为最早的“无模式”（modeless）文本编辑器之一，它还支持鼠标。“Gypsy 是公司外部人员最先看懂的东西，”特斯勒在 1999 年关于施乐帕克研究中心的巨著[《错失未来》（*Fumbling the Future*）中](http://amzn.to/2b52Gch)回忆道。它后来启发了大量文字处理器。
4. **WordPerfect 这款让文字处理变成大生意的软件，** 其诞生方式与 Netscape 如出一辙——它源自一所大学最初开展的研究，准确地说是杨百翰大学（Brigham Young University）。（没错，是摩门教徒把文字处理器带给了我们。）这款应用在[杨百翰大学孵化了几年](http://wheatley.byu.edu/about/board/bios/index.cfm?id=1)后于 1980 年向公众发布，它与 WordStar 有一个重要区别：它把按键指令藏在屏幕之外，把焦点重新放回文字本身。（许多编辑器至今仍在追求这一理想。）我在最近[关于千年虫囤货狂的文章](https://tedium.co/2016/07/19/y2k-hoarding-survivalists-freakout/)中提到过的那位自由意志主义者加里·诺斯（Gary North），[一直积极使用 WordPerfect 到 2011 年](https://www.lewrockwell.com/2011/02/gary-north/the-worlds-longest-using-wordperfect-author-defects/)，而一些律师[至今仍钟情于它](http://www.microcounsel.com/nextgen.htm)。
5. **当然，该肯定的还是要肯定：** 微软在 [1983 年 10 月发布的 Multi-Tool Word](https://books.google.com/books?id=4S8EAAAAMBAJ&pg=PA10#v=onepage&q&f=false)（后来简称为 Word）为文字处理工作流引入了一个重要工具：鼠标。最终，这一举措让它全面盛放，成为每间办公室里人人都在使用的图形界面（GUI）编辑器。

![Microsoft Word 2016](https://static.tedium.co/2017/06/0816_word.jpg)

### 在获得这一切的同时，现代文字处理器失去了什么？

**我对文字处理器有什么不满**——究竟是什么问题促使我写下这篇文章？归根结底，这源自我的一个基本信念：在某些方面，现代编辑工具没能甩掉它们自己一手打造的庞大历史包袱。

几十年来，文字处理器伴随打印机一同演进，吸纳了排版和布局等功能，但问题在于，打印机作为沟通媒介最终变得没那么重要了——而许多现代文字处理器（说的就是你，Word）在互联网兴起时，从未花时间调转方向。

结果，它们变得关注*写作以外*的一切。你既要操心内容的外观，又要操心格式。你不断被打断，被迫脱离专注状态，[也许现在比 90 年代好一点](http://www.theatlantic.com/technology/archive/2015/06/clippy-the-microsoft-office-assistant-is-the-patriarchys-fault/396653/)，但依然足以让你觉得，哪怕只是把一个词写到页面上，都像是在和软件搏斗。

而最糟糕的是：尽管你把文档丢到互联网上的概率，远高于把它印在一张纸上的概率，但这类软件的整个底层结构——甚至包括 Google Docs 这样原生于互联网的方案——都是以打印为最终目标设计的。如果你试着把文档导出成 HTML 这种兼容互联网的格式，得到的只会是一团糟。

（Markdown 编辑器，比如我现在仍在用的这款，在这方面要好一些。我尤其欣赏[在线工具 Gingko 所采用的实验性做法](https://gingkoapp.com/)。但话又说回来，完美很难实现。）

我们在现代文字处理器中失去的东西，是简洁。我们与页面之间隔着的层级比以往任何时候都多，文章几乎连喘息的空间都没有。我希望自己和正在写的文章之间隔着的东西越少越好，我相信其他写作者一定也有同感。

我写作时想感受到的是裸机般的直接感。这就是我不喜欢 Microsoft Word 的原因。

**去年，一位名叫大卫·卡达维（David Kadavy）的博主**写了一封情书，献给[一台名为 Alphasmart 3000 的硬件](http://amzn.to/2bhvYVA)——它本质上就像 90 年代流行的那种打字机风格文字处理器，只是去掉了打字机部分。

[![Alphasmart 3000](https://static.tedium.co/2017/06/0816_alphasmart.jpg)](http://amzn.to/2bhvYVA)

这款产品问世于 Microsoft Word 成为事实标准很久之后，却被卡达维视为完美的写作工具，原因恰恰在于它*不能*做什么：它不支持联网，屏幕小得可怜，几乎没法连电脑，编辑功能烂透了，而且只会生成一个文本文件。

“生产力全在于心智管理，而非时间管理，而这堆塑料玩意儿能帮我把大脑维持在适合写作——而且只适合写作——的状态中，”[他写道](http://kadavy.net/blog/posts/portable-word-processor/)。

就在卡达维写下那篇文章前后，一群 Kickstarter 上的开发者正对[一款名为 Freewrite 的产品](https://getfreewrite.com/)做最后的收尾工作。它干的基本上是同一件事，只不过每台售价 500 美元。（唯一的大区别是它支持通过 Wi-Fi 同步到云端。）

[*Mashable* 称它为“装腔作势的潮人废话”](http://mashable.com/2016/02/24/freewrite-word-processor/)，我对此深表赞同。

但我不得不怀疑，对裸机写作的渴望是不是正把一些人逼得走投无路。我们离“无干扰”的理想已经遥远到了这种地步，以至于愿意花一张往返机票的钱，去买一台几乎什么都干不了的设备吗？

那并不是重返 WordPerfect 5.1 理想的归途，但我们确实需要重新思考自己的写作方式，以及我们手头的工具是否还有道理。

50 年前，吉姆·亨森为 IBM 拍摄的那部离奇荒诞的影片——正是它把文字处理器的概念介绍给了公众——早就把一切说透了：“机器应该工作，人应该思考。”

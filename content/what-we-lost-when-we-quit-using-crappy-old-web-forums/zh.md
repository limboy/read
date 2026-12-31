# 告别简陋老式网页论坛，我们失去了什么

**今日 Tedium**：最近我在 Bluesky 上的粉丝数突破了 20,000，但我并没怎么声张。说起来我也想过发条动态，可转念一想，又有什么意义呢？用不了多久，又会出现下一个让人既想拿出来说说、心里却又觉得别扭的新数字。如今社交媒体就是这样，好内容往往能把你吸进去，可到头来留给你的只有空虚。或许正因如此，当我在帖子上看到有人问“你最喜欢的社交网络是哪一个”时，我给出的答案既不是 Twitter，也不是 Bluesky，甚至不是 Tumblr，而是一个偏偏活跃在 2000 年代中期、面向新闻版面设计师的论坛——Visual Editors。老实说，那论坛几乎算不上好用：上面有个聊天功能，深夜等着版面校对的设计师们很爱用，但它动不动就毫无征兆地宕机。可若论社区氛围，它简直好得惊人。为什么现在的许多社交网络都找不回那种感觉了？今天的 Tedium 就来聊聊网页论坛的命运。*——Ernie @ Tedium*

### 11 万

**这是如今许多现代 Usenet 服务商**（包括 [GigaNews](https://giganews.com/) 和 [SuperNews](https://www.supernews.com/usenet/)）宣传旗下服务所提供的新闻组数量。Usenet 系统起源于 1970 年代末，是许多早期互联网用户赖以交流的第一个类论坛系统，当时另一个主要选择则是电子邮件列表（listserv）。但到了 1990 年代末，几乎没什么图形界面的 Usenet 就已经开始失宠了。

![post-it-notes.jpg](https://proxy.tedium.co/IzwEmfCClR4WnQfbzWRBfpocU_k=/1000x667/filters:quality(80)/uploads/post-it-notes.jpg)

对于从未用过论坛的外行来说：它的运作方式很像贴满一排排便利贴的布告栏。（Patrick Perkins / Unsplash）

### Web 为何最终走向了论坛

**仔细想想**，网页论坛其实与 Web 本身的运作方式格格不入。从技术上讲，90 年代初我们早就有了能让人在类似论坛的环境里互相交流的工具——那就是 [Usenet](https://tedium.co/2017/10/03/usenet-binaries-history/)。

至少表面上看是这样。于是我不禁好奇：当时 Usenet 上的人是怎么看待网页论坛兴起的？顺着这个念头，我翻到了一篇很有意思的帖子，作者是当代未来学家 Eric Hunting。

1994 年 4 月，Hunting 在 alt.hypertext 版块名为“[Forums in the Web](https://usenetarchives.com/view.php?id=alt.hypertext&mid=PGh1bnRpbmcuMTExNzQ1ODMzMEJAdGlnZ2VyLmp2bmMubmV0Pg)”的讨论串中发帖，几乎准确预言了短短几年后网页论坛的模样：

> Web 环境中缺少的一样东西，就是把网页当作媒介来开展公开讨论或举办论坛的手段——就像你在 USENET 上做的那样。原因大概在于，目前还没有办法把网页连同所有关联图像和多媒体数据一起打包成论坛帖子，而且像 USENET 那样在各个论坛服务器之间分发如此庞大的数据量也不太现实。

他的帖子写得有点啰嗦，但讲到了主题串、用 URL 作为组织结构，以及哪些做法行得通、哪些行不通。归根结底，在 Usenet 这类纯文本论坛里沦为二等公民的图片和多媒体一旦加入进来，将会极大地重塑人们在论坛上的互动方式。不过遗憾的是，他在一件事上判断失误了——这也是个很常见的误判。他以为少了匿名性的掩护，人们在网上说话就会收敛一些：

> 冲动之下对着毫无面孔可言的 USENET 服务器抛出一百行恶毒言辞是一回事，而在自己的电脑上把那一堆龌龊话保留一段时间又是另一回事。网页论坛的帖子不会像扔向虚空的纸飞机，它更像是挂在自己家里的广告牌。

哎，事实证明并非如此。不过 Hunting 没等太久，就见到了现实中落地的网页论坛。1994 年 6 月，CERN 的 Ari Luotonen [开发出了](https://www.w3.org/WIT/)公认最早的网页版论坛软件——[WWW Interactive Talk](https://www.w3.org/WIT/)（简称 WIT）。

“还请记住，这东西是在几天内仓促拼凑出来的，  
如果它还做不到它本该能做的所有事，请多多包涵，”[Luotonen 写道](https://ksi.cpsc.ucalgary.ca/archives/WWW-TALK/www-talk-1994q2.messages/795.html)。

这款软件寿命不长，如今在 W3C 官网上也已不见踪影——这挺让人意外的，因为 W3C 早期的许多成果大都还留在线上，唯独它是个例外。不过，靠着在互联网档案馆（Internet Archive）的时光机里一番搜索功夫，我最终还是翻出了它的存档文件藏在哪里。

为了试着重新掀起一阵 W3C 出品论坛的风潮，我把这款软件上传到了 [GitHub](https://github.com/readtedium/WIT)。图个乐子，我还让它在 Docker 容器里跑了起来。

![screenshot_2026-06-21_13-03-55.png](https://proxy.tedium.co/Wbr5tbPByC7rtlYFET8GKpkM-os=/849x547/filters:quality(80)/uploads/screenshot_2026-06-21_13-03-55.png)

信不信由你，这个论坛现在居然还能用。

（想亲自试试吗？[我把它挂在了这个网址上](https://wit.tedium.co/)。小心满屏飘落的垃圾广告。）

虽然 W3C 拔得头筹，但外面类似的工具其实多得很。比如 [Collaborative Cork Board](https://jean-luc2.aei.mpg.de/Codes/CoCoBoard/index.html)（CoCoBoard），它诞生于伊利诺伊大学国家超级计算应用中心（NCSA）——正是把 Mosaic 浏览器推向世界的地方。这个工具说白了就是把电子邮件回复直接变成论坛讨论串。

没过多久，这个原本只是早期 Web 开发者用 CGI 和 Perl 折腾出来的“空中楼阁”式概念，就引起了大企业的兴趣。它们被当作众多[群件（groupware）](https://tedium.co/2024/04/13/groupware-workgroup-history/)的范例之一来推广。说不定，你人生中第一次在网页论坛发帖用的并不是什么开源工具，而是一款商业软件。

最早成功推出网页论坛创业产品的公司之一是 Lundeen & Associates，他们打造了于 1995 年秋季发布的 WebCrossing 论坛工具。不到一年，明尼阿波利斯《星坛报》（*Star-Tribune*）、《纽约时报》（*The New York Times*）和 *Salon* 等多家主流媒体便纷纷启用了这款软件——其中《纽约时报》还将其用于 1996 年美国大选报道。虽然名气不如后来的一些工具响亮，但 [WebCrossing](https://elliptics.com/webcrossing/) 很可能是少数几款持续活跃开发了三十多年的互联网原生软件之一。

（它的影响可见一斑：*Salon* 把这款软件作为自家数字社区的核心支柱用了 15 年有余，直到 [2011 年才将其关闭](https://www.salon.com/2011/05/13/tabletalk_closing_open2011/)，理由是担心它跟不上 Web 的未来趋势。如今又过去 15 年，回过头来看，这步棋大概是走错了？或许吧。）

但 WebCrossing 远非孤例。[Perlwatch 这个网站](https://perlwatch.net/perl-applications/forums/#wikidforum)上列出了足足几百种不同的论坛系统，其中不少如今已鲜为人知。尽管网站声称还在维护，据我观察这份清单其实已经多年没有更新了。不过，它依然是一份极佳的历史文献，忠实记录了 90 年代末、2000 年代初寻找布告栏系统（BBS）是怎样一番光景。

![screenshot_2026-06-22_12-36-13.png](https://proxy.tedium.co/utfdy7lVsJ-AsJiHdWkSN0T39Iw=/943x801/filters:quality(80)/uploads/screenshot_2026-06-22_12-36-13.png)

WWWBoard 的版权声明——这款由 Matt’s Script Archive 在 90 年代末推出的论坛搭建软件曾被广泛使用。

即便面对如此多的竞争对手，90 年代论坛软件界真正的霸主却胜在免费。[Matt’s Script Archive](https://www.scriptarchive.com/) 是一套基于 Perl 的建站工具合集（包括留言本和页面计数器），而其中的 WWWboard 可谓切中了要害。

那套简陋的论坛技术几乎算不上好用，却实实在在地让普通人也能搭建起树状讨论区——哪怕代价是帖子越积越长直到页面根本加载不出来，外加一堆永远没人修补的安全漏洞。（上周我们还专门[写了一整篇文章](https://tedium.co/2026/06/22/matts-script-archive-retrospective/)聊这事，想深入了解的话可以看看。）

我们很快就超越了 WWWBoard 有限的功能。但到头来，网页论坛本身也终究被甩在了时代身后。

![Phpbb_3.0_prosilver.png](https://proxy.tedium.co/MRP3R-AjpBkJXTb4QZI8BreqiP4=/898x546/filters:quality(80)/uploads/Phpbb_3.0_prosilver.png)

一个 phpBB 论坛的界面示例，这是 2000 年代初网上最常见的论坛类型之一。（维基共享资源）

### 互联网史上举足轻重的五款网页论坛软件

1. **[Ultimate Bulletin Board](https://www.ubbcentral.com/)**。这款后来被称为 UBB 和 UBB.classic 的软件凭借低廉的价格在互联网上广受欢迎。相比 WWWboard，它是一次实打实的巨大飞跃。该软件最初约在 1996 年由 Social Strata 开发，这家公司如今改名为 [CrowdStack](https://pro.crowdstack.com/)。（不过它的历史有点曲折，所以并非每个版本的运作方式都完全一样。）
2. **[Slash](https://sourceforge.net/projects/slashcode/)**。1998 年，Rob Malda 为方便管理他创办的热门科技新闻站 [Slashdot](https://slashdot.org/) 上的讨论区，开发了 Slash。事实证明，它作为社区管理工具的影响力极其深远。（很大一部分原因？它自带非常强大的社区自治审核功能，后来被 Hacker News、Digg 和 Reddit 等平台照搬了过去。）虽然现在不太清楚 Slashdot 本身是否还在用 Slash（至少 Malda 本人多年前就离开了），但已知 [SoylentNews](https://soylentnews.org/) 网站用的就是它的直接分支。
3. **[vBulletin](https://www.vbulletin.com/)**。这是互联网上辨识度最高的论坛平台之一，部分原因在于一些大名鼎鼎的论坛都用它。最值得一提的是，Something Awful 那个[臭名昭著的论坛](https://www.vice.com/en/article/fuck-you-and-die-an-oral-history-of-something-awful/)用的就是 vBulletin，但这只是故事的一半：这套软件多年前就被他们分叉了出来，过去二十年里经由 SA 的版主和站长大幅修改与魔改，如今与其说是 vBulletin，不如说是他们自己的系统。
4. **[phpBB](https://www.phpbb.com/)**。与它同期问世的 vBulletin 是款商业软件，而 phpBB 从一开始就免费开源，因此聚拢了庞大社区，大批开发者乐于为它编写扩展插件。与之类似的 [nodeBB](https://nodebb.org/) 则是对 phpBB 思路的现代化重制，整体运作方式大同小异。
5. **[Discourse](https://www.discourse.org/)**。虽然这类新工具并非独此一家，但 Jeff Atwood、Robin Ward 和 Sam Saffron 决定打造一种新型论坛软件，在 2014 年堪称一件大事。毕竟当时的论坛媒介正迫切需要一场彻底改造。（例如转向 Ruby 代码库，在彼时多数论坛仍跑在 PHP 或 Perl 上的环境下，就是一次重要跨越。）它也可以看作是 Stack Exchange 的延续——后者是 Atwood 在 2008 年参与联合创立的热门程序员问答社区。

### 1985 年

**这一年，The Whole Earth ‘Lectronic Link**——也就是广为人知的 [The Well](https://www.well.com/about-2/)——正式起步。它是数字文化史上持续运营时间最长的线上社区之一，而且不同于大多数同类布告栏或在线服务，它成功完成了向 Web 的转型，至今仍作为一个付费私密社区活跃着。（很久很久以前，The Well 还赞助过 Tedium 呢——说出来还真觉得挺酷的。）

![BBCode_list.png](https://proxy.tedium.co/naIENNvunKcWYW7jJ2gNyDPqoMQ=/1109x991/filters:quality(80)/uploads/BBCode_list.png)

Something Awful 论坛提供的部分 BBCode 排版选项列表。

### 在 Markdown 之前，曾有 BBCode

早期许多论坛都必须面对一个难题：如何对用户在论坛里提交的文本进行安全过滤。毕竟谁都可能在表单里输入任何东西，搞不好就会把整个网站弄崩、招来漏洞利用，各种麻烦接踵而至。

（要是不做过滤，就会闹出类似[让人在 MySpace 页面上随意塞入 CSS](https://tedium.co/2020/07/14/social-media-customization-failings/) 的乱子。）

可话又说回来，你还是希望网站能保留*一点*可控的样式效果，又不至于带入一堆乱七八糟的东西。如今不少平台靠 Markdown 解决了这个问题，部分原因正是它[无处不在的普及度](https://tedium.co/2026/02/17/markdown-growing-influence-cloudflare-ai/)。但在那之前，论坛发帖的人需要一种替代方案：既能容得下玩乐创意，又不至于让人把恶意软件塞进你的论坛。

这催生了 1998 年问世的 BBCode，最初由 UBB 率先采用，随后扩散到 phpBB 和 vBulletin 等其他论坛平台。（虽然有个专门介绍这门标记语言的 BBCode dot org 网站，但我拒绝给它加链接，因为它现在已经沦为搞 Web3 搜索引擎优化的站了。）尽管 BBCode 不像如今的 Markdown 那样备受瞩目，但它其实比 Markdown 资历更老、功能也更强——至于这是好是坏，就见仁见智了。

作为 HTML 的一个子集，它实际上是把 `<` 和 `>` 换成了 `[` 和 `]`，同时剥离了 HTML 规范里原本能塞进去的一大堆额外花样。论坛站长自然对此喜闻乐见，因为这让他们对用户在平台上的行为多少有了掌控权。JavaScript 固然没门，但 300 磅的超大号字体？一下子就成了可能。常用配图库？当然可以，那就是所谓的“图片宏（image macro）”。还有各种让论坛更顺手的功能？统统不在话下。

这套黑话有时甚至会塑造整个社区的文化。比如 Something Awful 的老用户大概都还记得，论坛上有不少图片宏，其中最出名的就是 :10bux:——它会显示一张 10 美元钞票的图片，用来调侃该论坛那笔臭名昭著的一次性入场费。而在另一些论坛上，人们还会拿 BBCode 玩出各种实验性花样，间接催生了早期的网络迷因（meme）文化。以它独有的方式，BBCode 让论坛不再只是披着 HTML 外衣的 Usenet。

不过缺点在于，BBCode 在安全性上的理由往往是理论上听起来很美，实战中却站不住脚。[开发者 Chris Shiflett 在 2005 年的一篇博文](https://shiflett.org/articles/bbcode)就指出，用 BBCode 来保障安全的逻辑其实比表面看起来脆弱得多：

> 正如《Security Corner》的常客所知，用户输入必须始终经过过滤。当你允许用户输入非常复杂的数据时，要制定一份可接受字符的白名单往往十分困难。正因如此，许多开发者会对这类输入采用极其宽松的过滤规则，转而指望 `htmlentities()` 所做的转义来提供保护。
> 
> 虽然 `htmlentities()` 能在过滤不力时救你一命，但单靠转义绝非理想之策。既然攻击者可以发送任意类型的数据，指望 BBCode 来充当安全屏障同样是不明智的——除非你在程序逻辑中强制执行规则，否则不能指望攻击者会乖乖遵守你的规矩。

不过，就算安全性没那么要紧，Shiflett 也承认 BBCode 对用户颇有益处，有些情况下甚至比真正的 HTML 更好记。（话虽如此，想来也确实有一批人被 BBCode 劝退，压根没碰过论坛。那批人后来都去了 Facebook。）

WordPress 一类的内容管理系统里也有个类似概念，叫作[短代码](https://wordpress.com/support/wordpress-editor/blocks/shortcode-block/)，后来成了调整页面视觉效果、编排内容的常用手段。（Tedium 自己也在用 Markdown 搭配短代码。）

![](https://www.youtube.com/watch?v=kuxRwZdYzj8)

*真该有更多电子游戏用点 BBCode 来写。*

不过，BBCode 留给当今世界最有趣的遗产，恐怕甚至不在论坛里。游戏开发工具 Godot [就采用了这种脚本语言](https://docs.godotengine.org/en/3.5/tutorials/ui/bbcode_in_richtextlabel.html)，用来在节点驱动的界面中编写格式化的文本。鉴于 Godot 这几年[人气飙升](https://godotengine.org/article/godot-growth-stats-2026/)，你喜欢玩的许多现代游戏，背地里没准正用着一套大约 30 年前为 Perl 论坛软件开发的工具。

看来还得[间接“怪”到 Unity 头上](https://www.pcworld.com/article/2069121/unity-has-done-the-impossible-united-gamers-and-developers-against-it.html)，是它助推 BBCode 焕发了第二春。这剧情转折，真是绝了。

> ### “我们正在缩小这个世界。过去你的照片只有寥寥数人能看到，如今却能传遍四方。我们帮突尼斯民众把当地发生的事传播出去，他们也能听见世界各地支持他们的声音。”

**—— Dick Costolo**，前 Twitter CEO（在马斯克接手之前），当时正是这样谈论 Twitter 为何如此强大。世界变小听起来似乎是件好事（Costolo 掌舵期间，“阿拉伯之春”就是人们常举的例子），但近年来的风向已经变了。“社交媒体出了大问题，”心理学家 Nigel Barber [在 2024 年指出](https://www.psychologytoday.com/us/blog/the-human-beast/202410/how-social-media-turn-societies-upside-down)，“症结在于它们由追求互动率的算法驱动，完全无视成功社区赖以维系的原则。”“内容坍缩”的概念大抵也脱不了干系。2009 年，[文化人类学家 Michael Wesch](https://www.academia.edu/2720713/YouTube_and_You_experiences_of_self_awareness_in_the_context_collapse_of_the_recording_webcam) 谈及当时尚属新鲜事物的 YouTube 时写道：“问题不在于缺乏语境，而在于语境坍缩：无数个语境在录制的那一瞬间相互坍缩到了一起。”

**论坛为什么会败给社交媒体？** 简而言之，我觉得归根结底在于图个新鲜。就像十年前的 Usenet 一样，在 90 年代末和 21 世纪初见识过论坛的种种短板后，人们早就想换点新花样了。大家都巴不得把技术那摊事甩给别人去管。

此外还有规模问题。由社区里的某个人租用共享主机来运营论坛，很多时候意味着必须有人愿意扛起这份担子，社区才建得起来。这个人不仅得自掏腰包付主机费，一旦服务器塞满、遭黑客入侵，或者仅仅因为 Slashdot 甩了个帖子链接过来而过热，还得熬个焦头烂额的通宵去收拾残局。

从很多方面来看，技术短板让论坛成了 Web 2.0 轻而易举的替代目标。Digg、Reddit 和 StackOverflow 之所以堪称那个技术时代最具代表性的产物，是有原因的。它们都是专门打造的社区平台，把体验恰到好处地现代化了一番——比起你朋友自己搭的那个土玩意儿，人们想要的不过是稍微好那么一点点的东西。

论坛我们试过了，大家想换点别的。倒未必是因为新东西更好——当然，或许确实更好——而仅仅是因为它不一样。

![VisualEditors.png](https://proxy.tedium.co/mKnaJkFLijnhobk25CNZvUVhfg0=/818x781/filters:quality(80)/uploads/VisualEditors.png)

Visual Editors——在发现一个叫 Twitter 的玩意儿之前，我在这个论坛灌了太多年水。如果当初一直守着 VizEds，我会不会过得更好？

我想问一个问题：有没有可能网民就是改不了永无止境的喜新厌旧毛病，哪怕论坛运转正常、完全胜任所需，大家也照样会转投他处，因为我们永远不会满足？我觉得答案十有八九是肯定的。

话虽如此，随着互联网日渐成熟，越来越像我们生活里一件寻常家具，我想也许一部分人会慢下脚步。也许我们会重新登录某个论坛，恍然发觉自己上网真正想得到的，从来不是把声音传给所有人，而是找到那一小撮想法相近的人。也许现代社交网络制造的种种“碰撞”只会让事情更糟——哪怕离开它，意味着再也享不到 Patton Oswalt 偶尔回复你一条推文之类的虚荣快感。

那些勉强能跑起来的 PHP 和 Perl 代码自有一股魅力，四分之一个世纪过去，我想我们至今仍在试图找回那份感觉。

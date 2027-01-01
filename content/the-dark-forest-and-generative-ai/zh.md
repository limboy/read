# 黑暗森林与生成式 AI

目标读者

听说过 GPT-3 / ChatGPT，并对机器学习、大语言模型和图像生成器的进展略有关注的人，以及那些关心如何让网络继续成为繁荣的社交与思想空间的人。

网络的[黑暗森林理论](https://maggieappleton.com/cozy-web)指出，如今的线上世界正变得越来越“逼真”，却越来越没有“生气”。[^1] 网络上大多数开放的公共空间，都充斥着机器人、广告商、喷子、数据爬虫、标题党、堆砌关键词的“内容创作者”，以及被算法操控的垃圾信息。

它就像一片黑暗森林，看起来诡异地毫无人类踪迹——所有活物都躲在地下或树冠之上。一旦暴露自己，就有可能遭到自动化捕食者的攻击。

想要进行非正式、未经优化的私人交流的人类，不得不躲进封闭空间，比如仅限受邀加入的 Slack 频道、Discord 群组、电子邮件通讯、小众博客和[数字花园](https://maggieappleton.com/garden-history)。又或者在公共场合把自己伪装得[难以解读](https://www.ribbonfarm.com/2010/07/26/a-big-little-idea-called-legibility/)、不合算法逻辑。

![一幅展示网络层次的插画：最上方是黑暗森林，下方是一层层舒适网络洞穴，人们躲在里面避开机器人和广告拾荒者](https://maggieappleton.com/_astro/cozyweb.BVIqIDfT_Z2uyjBB.avif)

一幅展示网络层次的插画：最上方是黑暗森林，下方是一层层舒适网络洞穴，人们躲在里面避开机器人和广告拾荒者

这片黑暗森林即将扩张。能够瞬间生成大段连贯、酷似人类文本的大语言模型（LLM），刚刚加入了这场派对。

在过去六个月里，我们看到大量基于 LLM 的文案写作和内容生成产品涌现出来：[Jasper](https://www.jasper.ai/)、[Moonbeam](https://www.gomoonbeam.com/)、[Copy.ai](https://www.copy.ai/) 和 [Anyword](https://anyword.com/) 只是其中几个。它们专为批量产出广告文案、博客文章、电子邮件、社交媒体动态和营销页面而设计。而且它们做得*非常*出色。[^2]

这些模型成为胜任文案工作者的速度远超人们的预期——快到我们还没来得及完全消化其中的深远影响。几周前，当 OpenAI 发布 [ChatGPT](https://openai.com/blog/chatgpt/)（一个能力略强的 GPT-3 版本，配上了平易近人的聊天机器人界面）时，许多人都迎来了自己醍醐灌顶的时刻。[^3] 人们[集体](https://twitter.com/elonmusk/status/1599128577068650498?s=20&t=MgaSdgsaF0uU1lITCVPghw)的[震惊](https://twitter.com/volodarik/status/1600854935515844610?s=20&t=MgaSdgsaF0uU1lITCVPghw)与[惊叹](https://twitter.com/yu_angela/status/1599808692085743616?s=20&t=MgaSdgsaF0uU1lITCVPghw)[反应](https://twitter.com/levie/status/1599156293050433536?s=20&t=MgaSdgsaF0uU1lITCVPghw)清楚地表明，此前真正在持续追踪这些模型进展的人少之又少。

更复杂的是，语言模型并非眼下唯一加速狂奔的模仿机器。像 [Midjourney](https://www.midjourney.com/home/?callbackUrl=/app/)、[DALL-E](https://openai.com/dall-e-2/) 和 [Stable Diffusion](https://en.wikipedia.org/wiki/Stable_Diffusion) 这样的图像生成器，已经全速冲刺了整整一年。一月份的时候，它们连一张低分辨率、五官扭曲的人脸都勉强才能渲染出来；到了秋天，它们已经能稳定生成与人类摄影师和插画师作品真假难辨的图像。

![...](https://maggieappleton.com/_astro/mj8.Bnqrk4no_ZpFvIW.avif)

![...](https://maggieappleton.com/_astro/mj1.Cizq_YN0_Z1lGK4S.avif)

![...](https://maggieappleton.com/_astro/mj7.COEY91Y2_ZmAiiE.avif)

![...](https://maggieappleton.com/_astro/mj3.D7xY0Ce1_Z1QDlQv.avif)

![...](https://maggieappleton.com/_astro/mj9.DEMAnIWG_Zr3QXe.avif)

![...](https://maggieappleton.com/_astro/mj4.CeGAypdE_Z1jhWwl.avif)

## 一个被“生成”出来的网络

眼下涌动着一股乐观情绪，人们热议这些模型将如何把我们从一系列无聊的琐事中解放出来：写正式邮件、内部备忘录、技术文档、营销文案、产品公告、广告、求职信，甚至替我们和医疗[保险公司](https://twitter.com/StuartBlitz/status/1602834224284897282)谈判。

但我们也必须正视“秒生段落”和“一键生成封面图”所带来的代价。这些新模型正准备用千篇一律的生成内容淹没整个网络。

你以为以前 Google 的第一页就已经够垃圾了吗？那你还没见过这样一副景象：SEO 优化老手们针对世上每一个长尾关键词组合，批量吐出数十亿篇读起来完全通顺、却毫无悬念地乏味透顶的资讯文章。

营销人员、网红和增长黑客会搭建 [OpenAI → Zapier](https://zapier.com/apps/openai/integrations) 自动化流水线，源源不断、毫无人味地自动发布 LinkedIn 上的 #MotivationMonday 励志帖、“高互动”推文 🧵 串、Facebook 愤怒独白以及企业博客文章。

这还不止于文本：[YouTube 上的视频论文](https://twitter.com/SamRo/status/1605919856808714240?s=20&t=QB-eYoISuymlqbHFFDnrWw)、TikTok 短视频、播客、幻灯片和 Instagram 快拍，全部可以通过将多个机器学习系统[拼贴组合](https://runwayml.com/)起来自动生成。然后再针对每种媒介[反刍复用](https://byautomata.io/)一遍。

我们即将淹没在一片平庸乏味的观点之海中。噪音的爆发会彻底淹没任何有价值的信号。在那堆垃圾之下，别再指望能找到原创的人类洞见或真实的连接了。

很多人会说，我们已经生活在这样的现实里了。我们已经练就了一身本领，擅长在为了赚取点击和广告展示而堆砌的“优化内容”中筛选信息。

几年前，4chan 就提出了[死互联网理论](https://www.theatlantic.com/technology/archive/2021/08/dead-internet-theory-wrong-but-feels-true/619937/)：大部分互联网实际上“空空如也、毫无活人”，早已被人工智能接管。这个理论的温和版本是，我们只是被[机器人淹没了](https://nymag.com/intelligencer/2018/12/how-much-of-the-internet-is-fake.html)。事到如今，大多数人早已对此习以为常。

但我认为，即将到来的内容体量和规模，将会带来质的飞跃。而且我认为我们还没准备好。至少，我还没有。

---

## 通过反向图灵测试

作为自诩独一无二的小小人类，我们的新挑战将是证明自己不是语言模型。这是一场反向[图灵测试](https://en.wikipedia.org/wiki/Turing_test)。

随着黑暗森林的扩张，我们会对彼此的*真实性*产生深深的怀疑。今后每次你在网上发现一个新的宝藏博客、Twitter 账号或 TikTok 博主，你都会忍不住问：这真的像我一样，是一个拥有丰富而复杂人生的完整人类吗？在这个网页界面的另一端，真的存在一个可以让我与之建立关系的*生命体*吗？[^4]

在你继续阅读之前，先停下来想想：*你*会如何证明自己不是一个生成预测文本的语言模型？有哪些人类独有的绝活是语言模型做不到的？

### 1\. 对客观现实进行三角定位

随着语言模型变得越来越强大、令人惊叹，我们应当记住，它们归根结底只是语言[预测系统](https://www.datacamp.com/blog/a-beginners-guide-to-gpt-3#:~:text=Language%20modeling%20is,predicting%20word%20sequences.)。它们还（暂时）无法像人类那样推理。

它们没有建立在证据、主张和原则之上的信念。它们无法查阅外部来源，也无法对照客观现实做实验。它们没法出门摸摸草。

简而言之，它们无法接触到我们所共享的同一个现实。它们没有具身体验，无法像我们这样感知世界；它们没有视觉、听觉、味觉或触觉。它们无法感受情绪，也无法坚定地秉持一套自洽的价值观。它们不属于任何文化、社区或历史。

它们只是盒子里的语言模型。如果某个历史事件、事实、人物或概念不在它们的训练数据里，它们就无法告诉你。它们也不知道某个截止日期之后发生的事情。[^5]

我发现 Murray Shanahan 的论文[《谈论大语言模型》](http://arxiv.org/abs/2212.03551)（2022）对这一点有很多很有启发的思考：

> 人类是一个栖居于共享世界中的语言使用者共同体的成员，这一根本事实使人类与大语言模型存在本质区别。我们可以向世界求证，以解决分歧、更新信念。可以说，我们能够对客观现实进行“三角定位”。
> 
> Murray Shanahan [——《谈论大语言模型》](http://arxiv.org/abs/2212.03551)

这为我们展示“人性”留下了一些唾手可得的机会。我们可以讲述扎根于特定语境和文化、细节丰富的故事：地名、感官描写、本土知识，以及那种活在世上难以言喻的*微妙韵味*。语言模型固然能像模像样地模仿这种写作风格，但如果不经过大量的提示词工程，大多数模型不会这么做。它们倾向于泛泛而谈、模棱两可、省略细节，而且很难在数千字的篇幅里维持连贯的自我意识。

在这里，小众品味和近因偏好会帮上大忙。引用冷门概念、提及真实但并不出名的朋友、聊小众兴趣以及近期发生的事件，这些都会让你听起来更像个活生生的人。[^6]

### 2\. 保持原创、批判与深刻

说起来容易做起来难，但证明自己不是预测性语言模型的最佳方式之一，就是展现出批判性且深刻的思考。

语言模型吐出来的文字，听起来就像一篇 B+ 等级的大学生论文。逻辑连贯、看似面面俱到，但永远不会真正具有洞见或原创性（至少目前如此）。

用一个令人反胃却极其贴切的比喻来说，它们在奉行“[人形蜈蚣](https://en.wikipedia.org/wiki/The_Human_Centipede_\(First_Sequence\))认识论”。[^7] 语言模型反刍整个网络上的文本，某些人类读了这些内容后，又将其回收再利用成“原创作品”，随后这些作品又沦为训练其他语言模型的养料，我们就这样周而复始，不断循环回收那些平庸的想法、论点、陈词滥调和思维方式。

要想硬生生跳出这个循环，就必须提出无可置疑的原创思想与理论。这意味着要在极为广泛的来源之间发现并综合规律：书籍、博客、媒体塑造的文化叙事、日常对话、播客、亲身经历以及市场趋势。我们能观察和分析的输入范围，比机器人和生成式模型要完整得多。

这会提高每个人的赌注。无论是作为内容消费者还是创作者，我们都必须培养更强的批判性思维和怀疑精神。

这一切听起来有点残酷，但这个愿景中也蕴藏着巨大的希望。在智能自动化的世界里，我们对“智能”的评判标准将会发生偏移。我们会提高对人类产出质量的门槛。当机器已经能批量写出出色的文献综述或现有成果摘要时，人再去做这件事就毫无价值了。

### 3\. 发展富有创造力的语言癖好、方言、模因和行话

语言学家[费迪南·德·索绪尔](https://en.wikipedia.org/wiki/Ferdinand_de_Saussure)认为，语言分为两种：

- **语言（La langue）** 是正式概念意义上的语言。也就是我们印进词典、通过教育机构传播，并会因用错而互相指责的那些词语。
- **言语（La parole）** 是日常生活中的言说。是我们在交谈、社交聚会和 WhatsApp 群聊中进行的非正式、多元且富有创造力的言语行为。语言正是在这里演变的。

我们设计出了一套系统，将一种标准化的写作方式自动化了。我们把某个特定时间点的 *la langue* 固化了下来。

留给我们自由发挥的，是 *la parole*。没有任何语言模型能够跟上古怪网络黑话和流行模因的迭代速度。我预计人们会主动拥抱这一点：使用新造词、行话、委婉的表情符号、反常规短语、小圈子方言和当下流行的模因，都有助于释放你作为人类的信号。

这就像青少年用自己的语言来颠覆长辈的权威，或者受压迫群体发展出仅供内部安全交流的方言一样。

### 4\. 考虑机构认证

这个方案感觉最没意思。我们已经听到一些风声，说由中心化机构或公司提供的“认证”或许能帮我们区分血肉大脑和金属大脑。

想法大致是这样的：你亲自到场登记你的在线账号或域名，然后获得某种线上特殊徽章或标记，证明你是“如假包换的真人”。它可能会、也可能不会以某种方式上链。

未来的 Google 可能会长这样：

![显示部分搜索结果带有“认证人类”徽章的 Google 搜索结果示意图](https://maggieappleton.com/_astro/human_google.BIxHiVzI_QcnfR.avif)

显示部分搜索结果带有“认证人类”徽章的 Google 搜索结果示意图

整件事看起来问题重重、极易遭到滥用，而且归根结底不切实际。如果所有人都知道你其实是条狗，那这还是互联网吗？

![经典的互联网小狗梗图：“在互联网上，没人知道你是一条狗”](https://maggieappleton.com/_astro/Internet_dog.C2uOQtuM_Z1DEsgV.avif)

经典的互联网小狗梗图：“在互联网上，没人知道你是一条狗”

### 5\. 现身现实世界

我们相对于语言模型的最后一项优势，是可以通过带着真实肉身出现在现实生活（IRL）中来证明自己是真人。我们可以约 Twitter 上互关的朋友线下喝咖啡，可以组织聚会、活动、大会、非正式会议、闲聊局和酒吧之夜。

在[《柠檬市场与大离线时代》](https://www.fortressofdoors.com/ai-markets-for-lemons-and-the-great-logging-off/)一文中，Lars Doucet 提出了这个“线下优先”的未来可能带来的若干连锁反应。我们可能会看到反屏幕文化被进一步[推崇乃至迷恋](https://www.fortressofdoors.com/ai-markets-for-lemons-and-the-great-logging-off/#:~:text=a%20resurgence%20and%20even%20fetishization%20of%20explicitly%20%22offline%22%20culture%2C%20where%20the%20%22Great%20Logging%20Off%22%20becomes%20literal)，以及人口稠密地区的[房地产](https://www.fortressofdoors.com/ai-markets-for-lemons-and-the-great-logging-off/#:~:text=Seventh%2C%20real,amenities%20are%20available)价格上涨。

就目前而言，我们还能在 Zoom 上核验对方是不是真人，但实时视频生成技术正在变得足够好，我觉得这道防线也撑不了多久。

当然，还有许多人无法转向“线下优先”的生活：身体残障人士，居住在偏远乡村的人，时间有限、需要照料幼儿或老人的照护者。他们在网上验证自己的人类身份会更加困难。我没有什么宏大的好主意能解决这个问题，但我希望我们能找到比我这份寒酸清单更好的办法。

随着这片森林变得越来越黑暗、喧嚣、越来越没有人味，我预计自己会把更多时间投入到线下面对面的关系和社区中。尽管我热爱现实世界，但这依然让人感觉像是一种失去。

[^1]: Yancey Strickler 所著的[互联网](https://onezero.medium.com/the-dark-forest-theory-of-the-internet-7dc3e68a7cb1)[黑暗森林](https://onezero.medium.com/the-dark-forest-theory-of-the-internet-7dc3e68a7cb1)[理论](https://onezero.medium.com/the-dark-forest-theory-of-the-internet-7dc3e68a7cb1)

[^2]: 主要是因为驱动许多这类产品的 [GPT-3](https://en.wikipedia.org/wiki/GPT-3) 正是使用来自网络的文本进行训练的。它对我们在网上使用的语言风格再熟悉不过了。

[^3]: 他们称之为 GPT-3.5。本质上是同一个模型，只是在上面叠加了基于人类反馈的[强化学习](https://huggingface.co/blog/rlhf)。

[^4]: 这里说的“关系”是广义上的——朋友、熟人、笔友、思想交流对象、亦敌亦友、酒友，当然，也许还有恋人。

[^5]: 目前 GPT-3 / ChatGPT 的截止日期是 2021 年，但随着新模型的训练，我们可以预期这个时间会定期更新

[^6]: 这感觉诡异地像人质举着昨天的报纸，以证明自己眼下确实身处险境。也许这是一种预兆。

[^7]: 我是在 Twitter 上看到这个说法的，但发布者是一个私密账号，所以我就不署名原作者了。

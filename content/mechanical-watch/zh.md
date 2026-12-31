# 机械表

在现代便携设备普及的今天，或许很难想象，就在几十年前，记录时间最方便的方式还是一块机械表。与石英表和智能手表不同，机械表无需任何电池或其他电子元件即可运转。

在本文中，我将讲解下面演示中所展示的这套机构的运转原理。你可以拖动它来切换观察角度，也可以拖动滑块来窥探内部正在发生的事情：

<div data-demo="hero"><div class="drawer_container ratio_100" data-id="hero"></div><div data-id="hero_sl0"></div></div>

你在这里看到的就是*机芯*——机械表通常被封装在金属表壳里的内部部分。本文中我将聚焦于机芯本身，因为再精美的表壳，也只是把真正的主角——那些精妙的机械结构——藏了起来。

整块手表机芯包含大量零件，在这篇博文中我将逐一解释每个零件的作用。制表行业术语繁多，许多部件的名字听起来可能很陌生，不过你不必强记——零件的名称和实物都会用<b class="color_red">颜色标注</b>，方便对照查看。

在运转中的手表里，许多零件都处于持续运动之中。默认情况下，本文中的所有动画都处于<span data-demo-when="playing">开启状态；但如果你觉得它们分散注意力，或者想省电，可以<button type="button" data-demo-action="global_animate:false">全局暂停</button>以下所有演示。</span><span data-demo-when="paused">关闭状态；但如果你更喜欢边读边看零件运转，可以<button type="button" data-demo-action="global_animate:true">全局恢复播放</button>，让动画运行起来。</span>

虽然整块机芯零件众多，但构成手表核心功能的计时系统只包含七个主要部件，我们可以把它们排成一条直线来观察：

<div data-demo="hero_movement"><div class="drawer_container ratio_40" data-id="hero_movement"></div></div>

它看起来似乎并不起眼，但这些零件仍藏着许多有趣的细节，正是它们共同让<b class="color_hand">秒针</b>以正确的速度转动。下面我们就从整个装置的动力来源开始探索这些细节。

## 动力

纯机械装置有好几种提供动力的方式，而储存能量最简单的方法之一就是使用弹簧。我们日常生活中见到的大多数弹簧都是*螺旋弹簧*。在下面的演示中，你可以移动连接到这类<b class="color_yellow">弹簧</b>上的<b class="color_red">重物</b>，看看它是如何弹跳的：

<div data-demo="coil_spring"><div class="drawer_container ratio_100" data-id="coil_spring"></div><div class="slider_red" data-id="coil_spring_sl0"></div></div>

当这样的<b class="color_yellow">弹簧</b>被压缩时，它会储存一定的能量，并在压缩外力撤销后释放出来。机械表通常使用另一种弹簧——平面螺旋*扭转*弹簧。这类<b class="color_yellow">弹簧</b>在被扭转时蓄能。松开后，<b class="color_yellow">弹簧</b>会朝相反方向回弹展开，最终回到自然状态：

<div data-demo="torsion_spring"><div class="drawer_container ratio_100" data-id="torsion_spring"></div><div class="slider_red" data-id="torsion_spring_sl0"></div></div>

在机械表中，我们最终需要让指针转动，因此扭转弹簧提供的旋转运动就格外有用。典型机械表里的<b class="color_gray">弹簧</b>形状要稍微复杂一些——下面展示的是它在松弛状态下的样子。拖动<b class="color_gray">滑块</b>，你可以试着在半空中将它盘紧，但一松手，它就会迅速弹回原来的形状：

<div data-demo="mainspring_s"><div class="drawer_container ratio_100" data-id="mainspring_s"></div><div class="slider_gray long_slider" data-id="mainspring_s_sl0"></div></div>

正如你所看到的，这根<b class="color_gray">弹簧</b>力量相当大，并且非常想迅速展开。为了约束这根<b class="color_gray">弹簧</b>，我们必须把它放进一个称为<b class="color_red">发条盒</b>的外壳里：

<div data-demo="mainspring_barrel"><div class="drawer_container ratio_100" data-id="mainspring_barrel"></div><div class="slider_assembly" data-id="mainspring_barrel_sl0"></div></div>

装进<b class="color_red">发条盒</b>后，<b class="color_gray">弹簧</b>依然想要展开回原本的形状，但<b class="color_red">发条盒</b>的内壁把它限制在了原地。这根<b class="color_gray">弹簧</b>是手表的能量仓库，它的英文名字 *mainspring*（中文称*发条*）正体现了它的重要性。

遗憾的是，处于这种状态的<b class="color_gray">发条</b>并不能输出任何有用的功——它已经展开到了所能达到的最大尺寸。为了在里面储存更多能量，我们需要借助<b class="color_yellow">发条轴</b>将它紧紧卷起；先把它装到<b class="color_gray">发条</b>的内侧：

<div data-demo="mainspring_arbor"><div class="drawer_container ratio_100" data-id="mainspring_arbor"></div><div class="slider_assembly" data-id="mainspring_arbor_sl0"></div></div>

仔细看的话，你会发现<b class="color_gray">发条</b>末端附近有一个小孔——就在演示画面的正中央。<b class="color_yellow">发条轴</b>上有一个小钩子，正好扣住那个孔：

<div data-demo="mainspring_arbor_hook"><div class="drawer_container ratio_100" data-id="mainspring_arbor_hook"></div><div class="slider_yellow" data-id="mainspring_arbor_hook_sl0"></div></div>

当<b class="color_yellow">发条轴</b>转动时，它会带动<b class="color_gray">发条</b>一起旋转，从而将其卷紧。在下面的演示中，我们固定住<b class="color_red">发条盒</b>，你可以通过拖动滑块来转动<b class="color_yellow">发条轴</b>：

<div data-demo="mainspring_wind0"><div class="drawer_container ratio_100" data-id="mainspring_wind0"></div><div class="slider_yellow" data-id="mainspring_wind0_sl0"></div></div>

注意，一旦你松开滑块、放开<b class="color_yellow">发条轴</b>，<b class="color_gray">发条</b>就会把<b class="color_yellow">发条轴</b>直接转回去。这不是我们想要的——我们希望转动的是<b class="color_red">发条盒</b>，这样它才能驱动手表的其他部件。要想从<b class="color_gray">发条</b>中获得有用的功，我们必须在想要释放储能时继续固定住<b class="color_yellow">发条轴</b>，转而放开<b class="color_red">发条盒</b>：

<div data-demo="mainspring_wind1"><div class="drawer_container ratio_100" data-id="mainspring_wind1"></div><div class="slider_yellow" data-id="mainspring_wind1_sl0"></div></div>

我们很快就会看到实际中是如何做到这一点的；但现在，先假设<b class="color_yellow">发条轴</b>被固定住，<b class="color_gray">发条</b>最终带动<b class="color_red">发条盒</b>旋转，就像上面的演示一样。在结束<b class="color_gray">发条</b>和<b class="color_red">发条盒</b>的话题之前，我们再聊聊另外两个能让这套机构更加可靠的细节。让我再把松弛状态下的发条展示一次：

<div data-demo="mainspring_s2"><div class="drawer_container ratio_100" data-id="mainspring_s2"></div><div class="slider_gray long_slider" data-id="mainspring_s2_sl0"></div></div>

附在<b class="color_gray">发条</b>上的<b class="color_blue">金属片</b>为其外侧部分提供了额外的张力。这根<b class="color_blue">金属片</b>非常想要弹回笔直的状态，因此它会紧顶着<b class="color_red">发条盒</b>的内壁，产生很大的摩擦力，将发条固定在原地：

<div data-demo="mainspring_friction"><div class="drawer_container ratio_100" data-id="mainspring_friction"></div></div>

当<b class="color_yellow">发条轴</b>转动<b class="color_gray">发条</b>内端时，这就能把外端锁住。如果我们继续上弦、超过了<b class="color_gray">发条</b>的最大容量，就会克服这股摩擦力，让<b class="color_gray">发条</b>在盒内打滑——这起到了安全机制的作用，能防止零件损坏。

如前所述，在松弛状态下，<b class="color_gray">发条</b>呈 S 形，各处的曲率并不相同。这有助于在它装入<b class="color_red">发条盒</b>后，平衡<b class="color_gray">发条</b>不同段落的张力。注意，卷紧后发条内圈的弯曲半径比外圈小得多。如果松弛状态下的发条只是一段直金属条，那么上紧之后，内圈的弯曲程度就会远大于外圈。而采用 S 形发条后，外圈部分同样承受着相近的张力，因为它试图恢复到原本朝反方向弯曲的弧度。

为了固定<b class="color_gray">发条</b>并防止灰尘进入，我们用一个卡扣式的盒盖把<b class="color_red">发条盒</b>盖上：

<div data-demo="mainspring_lid"><div class="drawer_container ratio_100" data-id="mainspring_lid"></div><div class="slider_assembly" data-id="mainspring_lid_sl0"></div></div>

现在我们已经能让零件转动起来了，有人可能会天真地以为，只要把一根<b class="color_hand">指针</b>直接装到<b class="color_red">发条盒</b>上，就能用它计时了。遗憾的是，这根本行不通——你可以在下面的演示中亲眼看看。用滑块把<b class="color_gray">发条</b>上紧然后松手，看看这块“手表”会怎么走：

<div data-demo="mainspring_wind2"><div class="drawer_container ratio_100" data-id="mainspring_wind2"></div><div class="slider_yellow" data-id="mainspring_wind2_sl0"></div></div>

显然我们还有不少工作要做——<b class="color_hand">指针</b>转得太快了，而且只转了几圈，<b class="color_red">发条盒</b>里的<b class="color_gray">发条</b>储存的能量就耗光了。很明显，这个装置绝不可能可靠地记录时间。

如果我们希望手表上一次弦能连续运行大约 40 小时，就需要分针在这段时间内转完 40 圈。此外，秒针在这段时间内应该转完大约 40 × 60 = 2400 整圈。我们需要想办法把<b class="color_red">发条盒</b>的少量转动次数，转换成指针的大量转动次数。这就轮到齿轮登场了。

## 齿轮

我之前在这个博客上[聊过齿轮](https://ciechanow.ski/gears/)，这里就非常简要地回顾一下。齿轮可以用来改变两根不同轴之间的旋转速度。在下面的演示中，你可以通过观察我标记在每个齿轮上的小圆点来看出这一点——由更大的<b class="color_red">红色齿轮</b>驱动的<b class="color_yellow">黄色齿轮</b>，转完一圈所需的时间要短得多：

<div data-demo="gears_base"><div class="drawer_container ratio_100" data-id="gears_base"></div></div>

两个啮合齿轮的一个重要属性是它们的齿数。一个齿轮的每一个齿都会嵌入另一个齿轮的齿槽中，因此在单位时间内，两个齿轮转过的齿数是相同的。如果两个齿轮的齿数不同，它们转完一圈所需的时间就会不同。在下面的演示中，你可以调整作为主动轮的<b class="color_red">红色齿轮</b>与作为从动轮的<b class="color_yellow">黄色齿轮</b>之间的齿数*比值*，看看它如何影响<b class="color_yellow">黄色齿轮</b>的转速：

<div data-demo="gears_base2"><div class="drawer_container ratio_50" data-id="gears_base2"></div><div data-id="gears_base2_seg0"></div></div>

这两个齿轮是配套啮合的，因此齿数之比等同于齿轮半径之比。当<b class="color_red">主动轮</b>的<button type="button" data-demo-action="gears_base2_f0">齿数多于</button><b class="color_yellow">从动轮</b>时，<b class="color_yellow">从动轮</b>转动的圈数就会比<b class="color_red">主动轮</b>多。我们可以利用这一特性，让发条盒每转一圈，手表的秒针就转动很多圈。

让我们算算这里需要把速度提升多少。发条盒上一次弦大约能转接近 7 圈，但我们希望秒针在同一时间内转完约 2400 圈。因此我们需要的齿数比（也就是半径比）大约是 343:1。来看看这在现实中会是什么样子。在下面的演示中，你可以用滑块拉远视角，观察这两个齿轮：

<div data-demo="gears_base3"><div class="drawer_container ratio_50" data-id="gears_base3"></div><div data-id="gears_base3_sl0"></div></div>

如你所见，这样的比例简直离谱——如果把<b class="color_red">红色齿轮</b>做得能塞进尺寸合理的手表里，<b class="color_yellow">黄色齿轮</b>就必须做得极其微小，而且两个齿轮上的轮齿都会变成极其脆弱的微观细齿。

取而代之，机械表使用一套由多对齿轮组成的*轮系*——每一对齿轮各自将速度提升一部分。在下面的演示中，你可以看到参与这一传动过程的四个齿轮。注意，大多数转轴上都装有两个齿轮。你可以用滑块控制这套轮系的旋转速度：

<div data-demo="gear_train"><div class="drawer_container ratio_50" data-id="gear_train"></div><div data-id="gear_train_sl0"></div></div>

<b class="color_red">发条盒</b>充当<b class="color_red">第一轮</b>。它驱动<b class="color_orange">第二轮</b>，后者驱动<b class="color_yellow">第三轮</b>，再由其最终驱动<b class="color_green">第四轮</b>。注意，每个大齿轮驱动的都是一个更小的齿轮，称为*小齿轮*。小齿轮与下一个大齿轮安装在同一根轴上，因此我们就能在每一根轴上持续提高转速。这种做法有显著的优势——它让我们能够把整套机构做得小得多，而且我们很快就会利用其中一个转速较慢的中间齿轮来驱动分针和时针。

在结束齿轮的话题之前，让我快速提一下轮齿的形状。虽然许多大型机器使用[渐开线齿形](https://ciechanow.ski/gears/#strings-attached)作为轮齿轮廓，但机械表通常采用*摆线*齿形，这种曲线是通过[让一个圆在另一个圆的表面滚动](https://www.tec-science.com/mechanical-power-transmission/cycloidal-gear/geometry-of-cycloidal-gears/)而得到的。

让我们看看，通过<b class="color_yellow">发条轴</b>给<b class="color_gray">发条</b>上弦并让手表走起来时，我们组装好的所谓*传动轮系*是如何工作的：

<div data-demo="gear_train2"><div class="drawer_container ratio_50" data-id="gear_train2"></div><div class="slider_yellow" data-id="gear_train2_sl0"></div></div>

我们确实实现了让<b class="color_red">发条盒</b>每旋转一圈，<b class="color_hand">秒针</b>就旋转很多圈的目标，但那根<b class="color_hand">指针</b>的转速仍然完全不受控制。我们需要找到一种方法来控制储存在<b class="color_gray">发条</b>中能量的释放速率——我们将通过*擒纵机构*来做到这一点。

## 擒纵机构

我们先来看看构成擒纵机构的两个部件——<b class="color_cyan">擒纵轮</b>和<b class="color_blue">擒纵叉</b>：

<div data-demo="escapement_parts"><div class="drawer_container ratio_100" data-id="escapement_parts"></div></div>

注意<b class="color_cyan">擒纵轮</b>轮齿那与众不同的形状——它与我们之前见过的齿轮大不相同。它的顶部装有一个形状规则的齿轮，可以用来带动这个<b class="color_cyan">轮子</b>转动。

<b class="color_blue">擒纵叉</b>本身是金属制成的，但请注意其末端的两个<b class="color_jewel">粉红色</b>透明部件。这些是由人造[红宝石](https://en.wikipedia.org/wiki/Ruby)制成的<b class="color_jewel">宝石</b>。这种材料不仅非常坚硬，可以防止磨损，而且与钢之间的摩擦系数也很低。让我们通过观察这两个部件之间的相互作用，来看看这些特性为何如此重要：

<div data-demo="escapement_action"><div class="drawer_container ratio_100" data-id="escapement_action"></div><div data-id="escapement_action_sl0"></div></div>

<b class="color_cyan">擒纵轮</b>想要沿着<b class="color_red">红色箭头</b>指示的方向旋转。<b class="color_blue">擒纵叉</b>阻止了这一运动，但当我们来回摆动<b class="color_blue">擒纵叉</b>时，就会让<b class="color_cyan">擒纵轮</b>短暂地从这种束缚中*逃脱*出来，随即又被再次挡住。

我们会在几段之后详细介绍这种相互作用，但现在，这个机构已经能让我们只需将<b class="color_blue">擒纵叉</b>从一侧拨到另一侧，就能控制<b class="color_cyan">擒纵轮</b>的旋转。来看看这些零件如何与其余组件配合。在下面的演示中，我已经替你上好了发条，因此<b class="color_red">发条盒</b>会通过齿轮系最终尝试驱动<b class="color_cyan">擒纵轮</b>旋转。使用这两个按钮，你可以切换<b class="color_blue">擒纵叉</b>的位置：

<div data-demo="gear_train3"><div class="drawer_container ratio_50" data-id="gear_train3"></div><div data-id="gear_train3_seg0"></div></div>

发条想要通过带动<b class="color_cyan">擒纵轮</b>旋转来释放能量，但<b class="color_blue">擒纵叉</b>只允许它短暂地转动。由于齿轮的减速作用，<b class="color_red">发条盒</b>的转动几乎难以察觉。不过，如果你观察连接在<b class="color_green">第四轮</b>上的<b class="color_hand">指针</b>，就能看到它在你来回拨动<b class="color_blue">擒纵叉</b>时轻轻转动。

这个小小的计时机构现在几乎已经功能完备了。这里剩下的最后一个部件，是一个能够自动让<b class="color_blue">擒纵叉</b>来回摆动的装置。然而，要让手表准确计时，这种滴答摆动必须以恰当的节奏发生。这就轮到*摆轮*登场了——它构成了手表跳动的心脏。

## 摆轮

让我们再拿出之前看到的第一个扭转弹簧——还记得吗，一旦将它扭离初始位置，它就会来回振荡，过一段时间后才会静止下来：

<div data-demo="torsion_spring2"><div class="drawer_container ratio_100" data-id="torsion_spring2"></div><div class="slider_red" data-id="torsion_spring2_sl0"></div></div>

我们可以通过调整两个参数来控制这种周期性运动的速率。第一个是弹簧的*刚度*，它主要取决于弹簧的高度、厚度、长度以及制造材料。第二个是质量及其分布，或者更准确地说，是弹簧所带动物体的[转动惯量](https://en.wikipedia.org/wiki/Moment_of_inertia)。当越多的质量分布在距离旋转轴越远的位置时，转动惯量就越大。在下面的演示中，你可以同时调整弹簧的<b class="color_yellow">刚度</b>和所连接物体的<b class="color_blue">转动惯量</b>，看看这些参数如何影响旋转周期：

<div data-demo="torsion_spring3"><div class="drawer_container ratio_100" data-id="torsion_spring3"></div><div class="slider_red" data-id="torsion_spring3_sl0"></div><div class="slider_yellow" data-id="torsion_spring3_sl1"></div><div class="slider_blue" data-id="torsion_spring3_sl2"></div></div>

通过仔细调节这些参数，我们可以让这个系统以期望的频率振荡。这种利用扭转弹簧配附加质量块的思路，正是机械手表实现精确计时的核心原理。摆轮装置由连接在<b class="color_gray">游丝</b>上的<b class="color_violet">摆轮</b>组成。在这块手表中，<b class="color_violet">摆轮</b>以相当高的频率来回振荡：

<div data-demo="balance_wheel"><div class="drawer_container ratio_100" data-id="balance_wheel"></div><div class="slider_violet" data-id="balance_wheel_sl0"></div></div>

在摆轮的<button type="button" data-demo-action="balance_wheel_f0">底部</button>，你会发现另一颗粉红色透明宝石，称为<b class="color_jewel">圆盘钉</b>。虽然体积很小，但这个零件非常重要——当<b class="color_violet">摆轮</b>旋转时，这颗<b class="color_jewel">宝石</b>会撞击<b class="color_blue">擒纵叉</b>的另一端，从而推动<b class="color_blue">擒纵叉</b>来回摆动。我们先整体看一下<b class="color_violet">摆轮</b>如何与其他部件相互作用。在下面的演示中，你可以用滑块放慢速度：

<div data-demo="gear_train4"><div class="drawer_container ratio_40" data-id="gear_train4"></div><div data-id="gear_train4_sl0"></div></div>

让我们近距离观察一下这种相互作用，它值得更细致地了解。在下面的演示中，你可以来回拖动时间轴来观察整个动作过程：

<div data-demo="gear_train5"><div class="drawer_container ratio_100" data-id="gear_train5"></div><div class="long_slider" data-id="gear_train5_sl0"></div><div data-caption="gear_train5_explainer"><b class="color_violet">摆轮</b>正在摆回</div><div data-caption="gear_train5_explainer"><b class="color_jewel">圆盘钉</b>撞击<b class="color_blue">擒纵叉</b>，将其拨离原位</div><div data-caption="gear_train5_explainer"><b class="color_cyan">擒纵轮</b>解锁并推动<b class="color_blue">擒纵叉</b>上的<b class="color_jewel">宝石</b></div><div data-caption="gear_train5_explainer"><b class="color_blue">擒纵叉</b>推动<b class="color_jewel">圆盘钉</b>和<b class="color_violet">摆轮</b></div><div data-caption="gear_train5_explainer"><b class="color_cyan">擒纵轮</b>再次锁住</div><div data-caption="gear_train5_explainer"><b class="color_violet">摆轮</b>继续摆动</div></div>

当<b class="color_violet">摆轮</b>摆动时，<b class="color_jewel">圆盘钉</b>会撞击<b class="color_blue">擒纵叉</b>，从而解锁<b class="color_cyan">擒纵轮</b>。一旦解锁，由发条驱动的<b class="color_cyan">擒纵轮</b>就会推动<b class="color_blue">擒纵叉</b>，后者再通过<b class="color_jewel">圆盘钉</b>反过来推动<b class="color_violet">摆轮</b>本身。这使<b class="color_violet">摆轮</b>获得一些能量，防止它在运行一段时间后停下来——这就相当于给荡秋千的人推一把。当<b class="color_violet">摆轮</b>摆回时，它会执行相同的动作，只是方向相反。

你可能还注意到了<b class="color_blue">擒纵叉</b>末端的<b class="color_yellow">小角</b>与<b class="color_violet">摆轮</b>上的<b class="color_green">缺口圆盘</b>之间微妙的配合。这些部件确保<b class="color_blue">擒纵叉</b>只能在恰当的时机切换到另一侧——这是一种安全机制，用于防止手表在受到晃动或跌落时锁死：

<div data-demo="gear_train7"><div class="drawer_container ratio_100" data-id="gear_train7"></div><div data-id="gear_train7_sl0"></div></div>

一旦<b class="color_blue">擒纵叉</b>解锁<b class="color_cyan">擒纵轮</b>，该轮就必须非常迅速地开始旋转。这就是为什么轮系中的齿轮上都开有孔洞——这减小了它们的转动惯量，使<b class="color_red">发条盒</b>能够更快地将它们加速起来。

同样值得一提的是，齿轮系不仅提高了齿轮的转速，还减小了作用在摆轮上的力。<b class="color_red">发条盒</b>本身转动得非常有力，但传到<b class="color_cyan">擒纵轮</b>时，[扭矩](http://ciechanow.ski/gears/#torque)已经大大降低，这防止了<b class="color_cyan">擒纵轮</b>用过大的力气推动<b class="color_blue">擒纵叉</b>，进而避免过猛地推动<b class="color_violet">摆轮</b>。

让我们最后再整体看一遍目前搭建起来的机构。现在我让它以正常速度运转：

<div data-demo="gear_train6"><div class="drawer_container ratio_50" data-id="gear_train6"></div></div>

在这个手表机芯中，<b class="color_violet">摆轮</b>每秒完成四次完整的往复摆动，每次循环中击打<b class="color_blue">擒纵叉</b>两次，总计每秒 8 *拍*，即每小时 28,800 拍。虽然不同手表的振频可能各不相同，但它们都会让<b class="color_hand">秒针</b>每秒做很多次微小的转动，从而给机械表带来指针运行非常平滑的视觉错觉。

原则上，我们这里的所有零件已经足够让手表运转了，但仍然缺少一些细节。更重要的是，我们刚才一直把这些零件悬在空中，所以现在该开始正式组装完整的手表机芯了。

## 主夹板

我们从**主夹板**开始，它构成了机芯的主体：

<div data-demo="main_plate"><div class="drawer_container ratio_100" data-id="main_plate"></div></div>

注意它上面有*许多*不同的开孔——到本文结束时，我们会把它们全部填满。粉红色的部件同样是<b class="color_jewel">红宝石</b>。它们构成轴承，让各个部件的轴可以在其中旋转。让我们近距离观察一颗简单的宝石轴承：

<div data-demo="jewel"><div class="drawer_container ratio_100" data-id="jewel"></div></div>

注意<b class="color_jewel">宝石</b>上有一个小小的凹槽。为了进一步减少旋转部件的能量损耗，这个凹槽里会点入少量专用润滑油。润滑油会附着在<b class="color_jewel">宝石</b>和在其中旋转的轴上，从而进一步降低摩擦，让手表上满一次弦后能走得更久，同时也能减少精密机械零件的磨损。

我们要安装到主夹板上的头两个部件是<b class="color_cyan">擒纵轮</b>和<b class="color_blue">擒纵叉</b>：

<div data-demo="pallet_fork_assembly"><div class="drawer_container ratio_100" data-id="pallet_fork_assembly"></div><div class="slider_assembly" data-id="pallet_fork_assembly_sl0"></div></div>

接着，在<b class="color_blue">擒纵叉</b>上方装上<b class="color_bridge">擒纵叉夹板</b>。这块<b class="color_bridge">夹板</b>支撑着<b class="color_blue">擒纵叉</b>轴的另一端，并用<b class="color_dark_gray">两颗螺丝</b>固定在主夹板上：

<div data-demo="pallet_fork_bridge_assembly"><div class="drawer_container ratio_100" data-id="pallet_fork_bridge_assembly"></div><div class="slider_assembly" data-id="pallet_fork_bridge_assembly_sl0"></div></div>

注意，在这块手表中，<b class="color_blue">擒纵叉</b>的左右摆动范围由<b class="color_bridge">擒纵叉夹板</b>中央那两个凸起的形状来限制：

<div data-demo="pallet_fork_limits"><div class="drawer_container ratio_100" data-id="pallet_fork_limits"></div><div class="slider_blue" data-id="pallet_fork_limits_sl0"></div></div>

这确保了<b class="color_cyan">擒纵轮</b>只能将<b class="color_blue">擒纵叉</b>推动到一定位置，随后就会被这两个凸起在物理上挡住。

接下来，我们可以装入齿轮系的其余部分。全部四个齿轮都经过巧妙排布，只占用很小的空间：

<div data-demo="main_plate_gears"><div class="drawer_container ratio_100" data-id="main_plate_gears"></div><div class="slider_assembly" data-id="main_plate_gears_sl0"></div></div>

注意<b class="color_green">第四轮</b>正好穿过手表的正中心——你可以看到它的轴从另一侧伸了出来。在组装结束时，我们会在这根长轴的末端装上秒针。为了将所有部件固定到位，我们在上面盖上一块<b class="color_bridge">轮系夹板</b>，它为所有旋转部件的轴的另一端提供安装位置。这块<b class="color_bridge">夹板</b>通过<b class="color_dark_gray">螺丝固定</b>在主夹板上，将一切牢牢锁住：

<div data-demo="main_plate_gears2"><div class="drawer_container ratio_100" data-id="main_plate_gears2"></div><div class="slider_assembly" data-id="main_plate_gears2_sl0"></div></div>

最初的机构中唯一尚未安装的部分就是摆轮，它构成了一个独立的小组件。让我们先把所有零件装到<b class="color_bridge">摆轮夹板</b>上，将它组装起来：

<div data-demo="balance_assembly"><div class="drawer_container ratio_100" data-id="balance_assembly"></div><div class="slider_assembly" data-id="balance_assembly_sl0"></div></div>

请注意，<b class="color_gray">游丝</b>非常纤细，<b class="color_violet">摆轮</b>最终会将其拉伸开来。由于它细如发丝，<b class="color_gray">摆轮游丝</b>常被称为*游丝*（hairspring）。<b class="color_yellow">黄色</b>和<b class="color_cyan">青色</b>部件都会调节摆轮的运动。来看看它们是如何发挥作用的：

<div data-demo="balance_assembly2"><div class="drawer_container ratio_100" data-id="balance_assembly2"></div><div class="slider_yellow" data-id="balance_assembly2_sl0"></div><div class="slider_cyan" data-id="balance_assembly2_sl1"></div></div>

<b class="color_yellow">黄色部件</b>牢固地固定在<b class="color_gray">游丝</b>上，通过转动它们，我们可以调整<b class="color_violet">摆轮</b>及其<b class="color_jewel">圆盘钉</b>的静止位置。这能确保<b class="color_violet">摆轮</b>摆动的“嘀”和“嗒”两个阶段耗时相同。

<b class="color_cyan">青色部件</b>可以在<b class="color_gray">游丝</b>上自由滑动，但它们会阻止<b class="color_gray">游丝</b>尾部自由振荡，从而缩短或增加其有效长度。通过调整这些<b class="color_cyan">青色部件</b>的位置，我们可以改变单次摆动的周期，让手表走得稍快或稍慢。这种快慢调节还可以借助顶部的<b class="color_gray">螺丝</b>进行微调——它的头部并不是居中的，因此转动时会轻轻推动那根小小的<b class="color_cyan">青色拨叉</b>。

<b class="color_gray">游丝</b>由 [Nivarox](https://en.wikipedia.org/wiki/Nivarox) 等特种合金制成，这类合金能让游丝的刚度不受温度变化影响，从而提高整体走时精度。

摆轮组件的最后一部分是防震机构，它由<b class="color_yellow">外壳</b>、<b class="color_jewel">两颗宝石</b>以及固定所有部件的<b class="color_cyan">微型弹簧</b>组成：

<div data-demo="balance_assembly3"><div class="drawer_container ratio_100" data-id="balance_assembly3"></div><div class="slider_assembly" data-id="balance_assembly3_sl0"></div></div>

当手表受到突然撞击时，该机构可以保护<b class="color_violet">摆轴</b>脆弱的轴尖免于折断。来看看当<b class="color_violet">摆轴</b>剧烈晃动时，这些零件是如何协同工作的：

<div data-demo="shock_protector"><div class="drawer_container ratio_100" data-id="shock_protector"></div><div class="slider_violet" data-id="shock_protector_sl0"></div></div>

当手表受到震动时，<b class="color_violet">摆轴</b>的位移会被<b class="color_cyan">弹簧</b>吸收，类似于汽车的悬挂系统。如果撞击非常强烈，<b class="color_violet">摆轴</b>更粗壮、更坚固的部分就会通过<b class="color_gray">外壳</b>承担载荷，从而保护脆弱的轴尖不被折断。

让我们把整个摆轮组件安装到目前搭建好的机芯其余部分上。注意，<b class="color_violet">摆轮</b>轴的另一端也同样坐落在嵌入主夹板的防震宝石上：

<div data-demo="balance_assembly_assembly"><div class="drawer_container ratio_100" data-id="balance_assembly_assembly"></div><div class="slider_assembly" data-id="balance_assembly_assembly_sl0"></div></div>

完成最后这一步后，我们其实已经重建了先前悬在空中的手表核心机构。不过，你可能还记得，我之前略过了一个小细节：如何确保<b class="color_gray">发条</b>保持上紧状态。来看看如果我们真的尝试用<b class="color_yellow">发条轴</b>给手表上链会发生什么。为了看得更清楚，我还在<b class="color_red">发条盒</b>顶部开了个孔，这样你就能看到里面的<b class="color_gray">发条</b>：

<div data-demo="arbor_spring_wind"><div class="drawer_container ratio_100" data-id="arbor_spring_wind"></div><div class="slider_yellow" data-id="arbor_spring_wind_sl0"></div></div>

只要按住<b class="color_yellow">发条轴</b>，<b class="color_gray">发条</b>就能为手表的其余部分提供动力——你可以看到手表另一侧装在<b class="color_green">第四轮</b>上的<b class="color_hand">秒针</b>在转动。但只要一松开<b class="color_yellow">发条轴</b>，<b class="color_gray">发条</b>就会找到一条轻松释放张力的途径：直接把<b class="color_yellow">发条轴</b>倒转回去——<b class="color_gray">发条</b>会迅速耗尽储存的所有能量，手表也就停了。

为了防止<b class="color_gray">发条</b>自行松开，我们需要阻止<b class="color_yellow">发条轴</b>逆时针转动，同时仍允许它*顺时针*转动以便上紧<b class="color_gray">发条</b>。这个看似复杂的问题通过一个叫做*棘爪*的简单机构就解决了——来看看它是如何工作的。

## 棘爪

为了继续推进组装，我们首先需要在下方打好坚实的基础，也就是装上<b class="color_bridge">发条盒夹板</b>——它能将<b class="color_red">发条盒</b>固定到位，并为其他零件提供支撑结构。由于这块<b class="color_bridge">夹板</b>会遮挡某些区域使其难以触及，我们还要顺便装上一个稍后会用到的<b class="color_cyan">小杠杆</b>：

<div data-demo="arbor_barrel_bridge"><div class="drawer_container ratio_100" data-id="arbor_barrel_bridge"></div><div class="slider_assembly" data-id="arbor_barrel_bridge_sl0"></div></div>

然后，我们用<b class="color_dark_gray">螺丝</b>把<b class="color_green">棘轮</b>固定在<b class="color_yellow">发条轴</b>上。注意，<b class="color_green">棘轮</b>中间有一个方孔，与<b class="color_yellow">发条轴</b>顶部的方形结构相匹配：

<div data-demo="arbor_ratchet_wheel"><div class="drawer_container ratio_100" data-id="arbor_ratchet_wheel"></div><div class="slider_assembly" data-id="arbor_ratchet_wheel_sl0"></div></div>

这些相互契合的方形结构使得转动<b class="color_green">棘轮</b>时，<b class="color_yellow">发条轴</b>也会跟着转动。为了方便观察，我暂时移除了那颗<b class="color_dark_gray">螺丝</b>：

<div data-demo="arbor_ratchet_wheel_turn"><div class="drawer_container ratio_100" data-id="arbor_ratchet_wheel_turn"></div><div class="slider_green" data-id="arbor_ratchet_wheel_turn_sl0"></div></div>

接下来是拼图中最关键的三个零件。首先，我们将小小的<b class="color_blue">棘爪</b>放进<b class="color_bridge">发条盒夹板</b>顶部的开口中：

<div data-demo="click_assembly"><div class="drawer_container ratio_100" data-id="click_assembly"></div><div class="slider_assembly" data-id="click_assembly_sl0"></div></div>

在有限的范围内，<b class="color_blue">棘爪</b>可以围绕它的小轴来回转动：

<div data-demo="click_rotation"><div class="drawer_container ratio_100" data-id="click_rotation"></div><div class="slider_blue" data-id="click_rotation_sl0"></div></div>

拼图的第二块是<b class="color_red">棘爪簧</b>。这小块金属非常有弹性。当我们<b class="color_green">挤压</b>它时，它会想要弹回去：

<div data-demo="click_spring_flex"><div class="drawer_container ratio_100" data-id="click_spring_flex"></div><div class="slider_red" data-id="click_spring_flex_sl0"></div></div>

我们将<b class="color_red">棘爪簧</b>稍微压缩一下，也放入<b class="color_bridge">发条盒夹板</b>中：

<div data-demo="click_spring_assembly"><div class="drawer_container ratio_100" data-id="click_spring_assembly"></div><div class="slider_assembly" data-id="click_spring_assembly_sl0"></div></div>

注意，当我们尝试转动<b class="color_blue">棘爪</b>时，只要一松手，<b class="color_red">棘爪簧</b>就会把它推回原位：

<div data-demo="click_rotation_spring"><div class="drawer_container ratio_100" data-id="click_rotation_spring"></div><div class="slider_blue" data-id="click_rotation_spring_sl0"></div></div>

拼图的最后一块是<b class="color_yellow">冠轮</b>，它同样装在<b class="color_bridge">发条盒夹板</b>上。固定它的是一颗带有左旋螺纹的<b class="color_dark_gray">螺丝</b>——与大多数普通螺丝不同，这颗螺丝是*逆时针*拧紧的：

<div data-demo="crown_wheel_assembly"><div class="drawer_container ratio_100" data-id="crown_wheel_assembly"></div><div class="slider_assembly" data-id="crown_wheel_assembly_sl0"></div></div>

注意观察<b class="color_yellow">冠轮</b>的轮齿如何与<b class="color_green">棘轮</b>相互作用。虽然<b class="color_yellow">冠轮</b>看起来像是每隔一个齿就少了一个齿，但这两个齿轮依然可以正常啮合并协同工作。<b class="color_yellow">冠轮</b>上的空隙能让<b class="color_blue">棘爪</b>上的小凸柱落入<b class="color_yellow">冠轮的</b>齿间。

如果我们逆时针<b class="color_turn">转动</b><b class="color_yellow">冠轮</b>，它会与<b class="color_green">棘轮</b>啮合，从而上紧发条。注意<b class="color_yellow">冠轮</b>的轮齿如何将<b class="color_blue">棘爪</b>推开，而一旦有了空间，棘爪又会立刻弹回：

<div data-demo="crown_wheel_ccw"><div class="drawer_container ratio_100" data-id="crown_wheel_ccw"></div><div class="slider_assembly" data-id="crown_wheel_ccw_sl0"></div></div>

当<b class="color_blue">棘爪</b>弹回并撞击<b class="color_yellow">冠轮</b>时，会发出*咔嗒*声（clicking），这也解释了它英文名称（click）的由来。

逆时针转动<b class="color_yellow">冠轮</b>可以给发条上链，现在来看看如果我们尝试朝反方向<b class="color_turn">转动</b>它会发生什么。在下面的模拟中，注意<b class="color_yellow">冠轮的</b>轮齿如何卡住<b class="color_blue">棘爪</b>，从而阻止<b class="color_yellow">冠轮</b>转动：

<div data-demo="crown_wheel_cw"><div class="drawer_container ratio_100" data-id="crown_wheel_cw"></div><div class="slider_assembly" data-id="crown_wheel_cw_sl0"></div></div>

这个简单的机构让我们能够通过转动<b class="color_yellow">冠轮</b>来给发条上链，你可以在下面的演示中亲自试试。<b class="color_blue">棘爪</b>还能防止发条自行松开——这就是为什么不重新开始整个模拟，你就无法把滑块拖回去的原因：

<div data-demo="crown_wheel_go"><div class="drawer_container ratio_100" data-id="crown_wheel_go"></div><div class="slider_yellow" data-id="crown_wheel_go_sl0"></div></div>

手表另一侧的<b class="color_hand">秒针</b>展示了秒数是如何计时的，但一块实用的手表还应该显示分钟和小时。来看看这枚手表机芯如何通过一组构成所谓*指针轮系*（motion works）的齿轮实现这些功能。

## 指针轮系

在我们的机芯中，秒针巧妙地安装在传动轮系的第四轮上，因为这个齿轮能以极高的精度每分钟转一圈。为了让分针按正确的速度转动，我们需要*某根*轴的转速比它慢 60 倍。幸运的是，这枚机芯的设计师想出了一个巧妙的方法，从其他齿轮中借用了部分减速比。

如果仔细观察，你会看到手表另一侧<b class="color_yellow">第三轮</b>的小齿轮通过一个小开口露了出来。我们可以在手表中心装上一个带有<b class="color_blue">驱动轮</b>的<b class="color_green">分轮</b>，并让这个<b class="color_blue">驱动轮</b>与那个<b class="color_yellow">小齿轮</b>啮合：

<div data-demo="cannon_pinion_assembly"><div class="drawer_container ratio_100" data-id="cannon_pinion_assembly"></div><div class="slider_assembly" data-id="cannon_pinion_assembly_sl0"></div></div>

当那个<b class="color_yellow">第三轮</b>转动时，它会带动<b class="color_blue">驱动轮</b>，进而带动<b class="color_green">分轮</b>。将分针装在这个<b class="color_green">分轮</b>上，我们就能记录流逝的分钟——所有相关齿轮的齿数都经过了精确计算，以确保相对于秒针实现所需的 60 倍减速。

在下面的演示中，我们可以看到正常运转的秒针和分针。滑块可以控制时间流逝的速度，这样你就不必太有耐心地干等指针改变位置了：

<div data-demo="cannon_pinion_action"><div class="drawer_container ratio_100" data-id="cannon_pinion_action"></div><div data-id="cannon_pinion_action_sl0"></div></div>

时针本身的转速需要比分针慢 12 倍，但我们只需增加两个齿轮就能轻松实现。作为中介的<b class="color_red">跨轮</b>与<b class="color_green">分轮</b>啮合，而<b class="color_yellow">时轮</b>则与该<b class="color_red">跨轮</b>的齿轮轴啮合：

<div data-demo="hour_wheel_assembly"><div class="drawer_container ratio_100" data-id="hour_wheel_assembly"></div><div class="slider_assembly" data-id="hour_wheel_assembly_sl0"></div></div>

<b class="color_yellow">时轮</b>可以松套在<b class="color_green">分轮</b>上自由转动，因此两者能够相互独立地旋转。把时针装在这个<b class="color_yellow">时轮</b>上，我们就完成了驱动指针机构的组装。我还装上了一块标有全部十二个小时刻度的*表盘*——这样我们就能真正读出指针所指示的时间了：

<div data-demo="hour_wheel_action"><div class="drawer_container ratio_100" data-id="hour_wheel_action"></div><div data-id="hour_wheel_action_sl0"></div></div>

计时是每一块手表的基本功能，但许多手表还不止于此，会加入各种被称为*复杂功能*（complications）的附加特性。虽然我们这枚机芯并不算非常精密复杂，但它依然配备了一个实用的复杂功能，能在表盘右侧的小窗口里显示当月的当前日期。来看看这个功能是如何实现的。

## 日期

这块手表中的日期机构由四个主要部分组成——<b class="color_red">定位簧</b>、<b class="color_green">拨历轮</b>、带有<b class="color_blue">齿轮</b>的<b class="color_bridge">跳历板</b>，以及印有全部 31 个可能日期的大日历环本身：

<div data-demo="date_assembly"><div class="drawer_container ratio_100" data-id="date_assembly"></div><div class="slider_assembly" data-id="date_assembly_sl0"></div></div>

为了说明这个机构的工作原理，我先隐藏所有无关的零件。我还会移开<b class="color_green">拨历轮</b>的盖子，露出藏在里面的<b class="color_orange">小扭簧</b>。来看看<b class="color_yellow">时轮</b>旋转时，这些零件是如何协同工作的。你可以用滑块让时间前后移动：

<div data-demo="date_action"><div class="drawer_container ratio_100" data-id="date_action"></div><div data-id="date_action_sl0"></div></div>

随着<b class="color_yellow">时轮</b>转动，它会带动<b class="color_bridge">跳历板</b>上的<b class="color_blue">齿轮</b>旋转。该<b class="color_blue">齿轮</b>的另一侧随后带动<b class="color_green">拨历轮</b>及附着在其上的<b class="color_orange">扭簧</b>转动。这根<b class="color_orange">扭簧</b>会钩住日历环上的一个齿并发生弯曲，但在到达某个点时，它会开始推动日历环向前转动。当日历环转过足够的角度时，<b class="color_red">定位簧</b>会迅速将其弹扣至下一个位置。

你可能会好奇，我们一开始为什么需要如此复杂的机构。有人可能会天真地认为，我们可以直接将日历环的旋转与<b class="color_yellow">时轮</b>的旋转绑定起来，就像我们让<b class="color_yellow">时轮</b>与分针同步旋转那样，只是速度更慢一些。遗憾的是，这样做会导致当前日期在表盘的小窗口下方*持续不断地*转动，让人难以读取。你可以在下面演示的左侧看到这种效果：

<div data-demo="date_flow"><div class="drawer_container ratio_60" data-id="date_flow"></div></div>

在右侧，你可以看到由我们刚刚搭建的机构驱动的日期显示——日期只会在午夜前后跳转。你可能已经意识到，我们机芯里的日期追踪并不怎么智能。这块手表每个月总是按 31 天计算，所以遇到小月后，我们必须在次日手动调整日期。此外，如果手表停走了一段时间，时间本身也可能不准确了。我们需要找到一种方法来调整手表上的日期和时间。

好在驱动分针、时针和日期显示的齿轮全都相互连接，因此我们只需转动<b class="color_red">一个齿轮</b>就能调整所有示数。我先暂时隐藏<b class="color_yellow">时轮</b>，方便看清内部结构：

<div data-demo="hour_wheel_time_set"><div class="drawer_container ratio_100" data-id="hour_wheel_time_set"></div><div class="slider_red" data-id="hour_wheel_time_set_sl0"></div></div>

注意，当我们转动<b class="color_red">跨轮</b>时，只有<b class="color_green">分轮</b>在转动。这个<b class="color_green">分轮</b>紧紧套装在它的<b class="color_blue">驱动齿轮</b>内部——通常情况下，它会随该<b class="color_blue">齿轮</b>一同旋转。然而，当<b class="color_blue">驱动齿轮</b>被其余齿轮系卡住而无法转动时，<b class="color_green">分轮</b>可以克服这种紧配合的摩擦力，独自旋转。这使我们能够在不干扰齿轮系的情况下设定时间，避免损坏脆弱的零件。

把<b class="color_yellow">时轮</b>放回原位后，转动<b class="color_red">跨轮</b>同样会调整小时，而且如果转动这个<b class="color_red">齿轮</b>的时间足够长，还能调整日期：

<div data-demo="hour_wheel_time_set2"><div class="drawer_container ratio_100" data-id="hour_wheel_time_set2"></div><div class="slider_red" data-id="hour_wheel_time_set2_sl0"></div></div>

每往前走一步，我们的手表就变得更加完整，但面前仍有一些不便之处。要想调整时间和给发条上链，我们必须去转动机芯内部的齿轮，而这些齿轮通常都安全地隐藏在表壳里面。

此外，在每个少于 31 天的月份里，我们目前都不得不去拨动时间设置，因为那是调整日期的唯一途径。理想情况下，我们希望找到一种能够独立于时间来单独调整日期的方法。

为了解决这些问题，我们将组装*上链拨针机构*（keyless works），正是这一机构能帮我们解决所有这些难题。

## 上链拨针机构

首先，来看看作为操作手表主要接口的<b class="color_dark_gray">表冠</b>，以及与表冠相连的<b class="color_gray">把杆</b>：

<div data-demo="stem_crown"><div class="drawer_container ratio_100" data-id="stem_crown"></div></div>

表冠自由地置于手表外侧，由用户直接接触操作。注意把杆有一段横截面是方形的。把杆上装着另外两个部件——<b class="color_red">立轮</b>和<b class="color_blue">离合轮</b>。先让它们滑套上去，看看是怎么配合的：

<div data-demo="winding_sliding_pinion"><div class="drawer_container ratio_100" data-id="winding_sliding_pinion"></div><div class="slider_assembly" data-id="winding_sliding_pinion_sl0"></div></div>

<b class="color_red">立轮</b>有一个圆形开孔，因此它可以轻松地在<b class="color_gray">把杆</b>上自由旋转。然而，<b class="color_blue">离合轮</b>有一个*方形*开孔，恰好与<b class="color_gray">把杆</b>上的方形部分对齐。这种方形咬合使<b class="color_blue">离合轮</b>在<b class="color_turn">表冠转动</b>时随<b class="color_gray">把杆</b>一同旋转：

<div data-demo="sliding_pinion_rotation"><div class="drawer_container ratio_100" data-id="sliding_pinion_rotation"></div><div class="slider_crown_turn" data-id="sliding_pinion_rotation_sl0"></div></div>

让我们把这些零件装进主装配体中。我暂时移除了日历环，以免它挡住视线：

<div data-demo="crown_stem_pinion_assembly"><div class="drawer_container ratio_100" data-id="crown_stem_pinion_assembly"></div><div class="slider_assembly" data-id="crown_stem_pinion_assembly_sl0"></div></div>

注意，<b class="color_red">立轮</b>与手表另一侧的<b class="color_yellow">冠轮</b>相啮合。要想真正转动<b class="color_red">立轮</b>，我们必须先把<b class="color_blue">离合轮</b>一直推向它——下面我用<b class="color_blue">蓝色箭头</b>来表示这个推力。此时如果我们<b class="color_turn">转动表冠</b>，<b class="color_red">立轮</b>与<b class="color_blue">离合轮</b>相邻表面相互契合的形状会使它们咬合在一起。最终，我们就能通过顺时针<b class="color_turn">转动表冠</b>来带动<b class="color_yellow">冠轮</b>及发条上链机构的其他部分：

<div data-demo="crown_stem_pinion_turn"><div class="drawer_container ratio_100" data-id="crown_stem_pinion_turn"></div><div class="slider_crown_turn" data-id="crown_stem_pinion_turn_sl0"></div></div>

不过，如果我们朝*相反*方向<b class="color_turn">转动</b>表冠，相邻表面的形状会把<b class="color_blue">离合轮</b>推开，因为<b class="color_yellow">冠轮</b>（以及随之连动的<b class="color_red">立轮</b>）无法反向旋转。这个安全机构可以确保即便朝“错误”方向用力转动表冠，也不会损坏机芯。

看起来我们已经实现了只需<b class="color_turn">转动表冠</b>就能给发条上链的目标。遗憾的是，我们还有一个小问题要解决——我们需要某个零件来真正施加把<b class="color_blue">离合轮</b>推向<b class="color_red">立轮</b>的力。

此外，在某些情况下，我们希望<b class="color_turn">表冠的转动</b>能够承担不同的功能。除了给发条上链之外，在我们的手表里，还希望能分别调整日期和时间。我们将通过推拉表冠来选择这三种操作。

让我们来搭建解决这些问题的机构。首先，将<b class="color_yellow">校正杆</b>和<b class="color_green">拉档</b>安装到位：

<div data-demo="corrector_setting_level_assembly"><div class="drawer_container ratio_100" data-id="corrector_setting_level_assembly"></div><div class="slider_assembly" data-id="corrector_setting_level_assembly_sl0"></div></div>

此时如果我们反复<b class="color_pull">推拉表冠</b>，这些零件会绕着各自的小枢轴旋转，彼此之间产生相当复杂的联动：

<div data-demo="corrector_setting_level_interaction"><div class="drawer_container ratio_100" data-id="corrector_setting_level_interaction"></div><div class="slider_crown_pull" data-id="corrector_setting_level_interaction_sl0"></div></div>

有其他零件挡在旁边，可能不太容易看清发生了什么，所以让我们单独观察这几个部件。注意当我们用滑块<b class="color_pull">推拉表冠</b>时，它们之间发生的精巧咬合：

<div data-demo="corrector_setting_level_interaction1"><div class="drawer_container ratio_100" data-id="corrector_setting_level_interaction1"></div><div class="slider_crown_pull" data-id="corrector_setting_level_interaction1_sl0"></div></div>

<b class="color_gray">把杆</b>上的一道凹槽会卡住<b class="color_green">拉档</b>上的<b class="color_red">小柱销</b>，使得<b class="color_pull">拉动表冠</b>时拉档随之旋转。<b class="color_green">拉档</b>上的<b class="color_orange">另一根柱销</b>则会推动并钩住<b class="color_yellow">校正杆</b>，使其也跟着旋转。

到目前为止，这个机构还没做出什么有意思的事，让我们把<b class="color_orange">拨针轮</b>装到<b class="color_yellow">校正杆</b>上：

<div data-demo="setting_wheel_asembly"><div class="drawer_container ratio_100" data-id="setting_wheel_asembly"></div><div class="slider_assembly" data-id="setting_wheel_asembly_sl0"></div></div>

这个<b class="color_orange">齿轮</b>可以在它的柱销上自由转动。此时如果我们<b class="color_pull">推拉表冠</b>，可以看到<b class="color_orange">拨针轮</b>会与拨针系相啮合：

<div data-demo="setting_wheel_interaction"><div class="drawer_container ratio_100" data-id="setting_wheel_interaction"></div><div class="slider_crown_pull" data-id="setting_wheel_interaction_sl0"></div></div>

通过转动这个<b class="color_orange">拨针轮</b>，我们就能够设定手表的时间；但要转动这个<b class="color_orange">齿轮</b>，我们需要把<b class="color_blue">离合轮</b>滑向它，好让<b class="color_turn">表冠的转动</b>以及与之相连的<b class="color_blue">离合轮</b>带动<b class="color_orange">拨针轮</b>旋转：

<div data-demo="setting_wheel_sliding_pinion_interaction"><div class="drawer_container ratio_100" data-id="setting_wheel_sliding_pinion_interaction"></div><div class="slider_crown_turn" data-id="setting_wheel_sliding_pinion_interaction_sl0"></div></div>

这就带来了一个挑战——我们需要控制<b class="color_blue">离合轮</b>的位置，使其根据当前模式，要么与<b class="color_red">立轮</b>啮合以给发条上链，要么与<b class="color_orange">拨针轮</b>啮合以设定时间。这时就要轮到<b class="color_cyan">离合杆</b>登场了：

<div data-demo="yoke_asembly"><div class="drawer_container ratio_100" data-id="yoke_asembly"></div><div class="slider_assembly" data-id="yoke_asembly_sl0"></div></div>

在下面的特写中，你可以观察到<b class="color_cyan">离合杆</b>卡进了<b class="color_blue">离合轮</b>的凹槽里，因此当<b class="color_cyan">离合杆</b>绕其枢轴旋转时，它会把<b class="color_blue">离合轮</b>向内或向外推，使其发生*滑动*。此外，当我们<b class="color_pull">推拉表冠</b>时，<b class="color_cyan">离合杆</b>本身也会被<b class="color_green">拉档</b>推动：

<div data-demo="yoke_interaction"><div class="drawer_container ratio_100" data-id="yoke_interaction"></div><div class="slider_crown_pull" data-id="yoke_interaction_sl0"></div></div>

这个小机构已经接近完工，我们只需补上最后几个小细节。首先，我们需要把所有脆弱的零件固定到位——目前没有任何东西能防止它们从精心摆放的位置上脱落。其次，当我们<b class="color_pull">拉动表冠</b>时，它的移动没有明确的卡位——转动表冠时，我们可能会不小心改变当前模式。最后，当我们把<b class="color_pull">表冠完全推回</b>以切回上链模式时，我们希望<b class="color_cyan">离合杆</b>能可靠地回到初始位置。这时就要用到<b class="color_violet">拉档簧</b>了——它同时实现了这三个目的：

<div data-demo="jumper_asembly"><div class="drawer_container ratio_100" data-id="jumper_asembly"></div><div class="slider_assembly" data-id="jumper_asembly_sl0"></div></div>

这个零件用<b class="color_dark_gray">螺丝固定</b>在主夹板上，从而防止其他零件掉出。它的各个臂脚也有助于将零件向下压紧。来看看<b class="color_violet">拉档簧</b>是如何帮我们解决另外两个问题的。注意我用<b class="color_dark_gray">灰色箭头</b>指出的三个小凹槽：

<div data-demo="jumper_interaction"><div class="drawer_container ratio_100" data-id="jumper_interaction"></div><div class="slider_crown_pull" data-id="jumper_interaction_sl0"></div></div>

当我们<b class="color_pull">推拉表冠</b>时，<b class="color_green">拉档</b>上的**小柱销**会卡入这三个位置之一。为了在凹槽之间跳转，这个**小柱销**必须压弯<b class="color_violet">拉档簧</b>的长臂，从而产生弹力，将**小柱销**推入最近的凹槽。最终，所有零件都可以停留在三个截然不同的档位上——一旦锁定，我们就能可靠地转动表冠，而不必担心不小心改变当前模式。

最后，在<b class="color_violet">拉档簧</b>的另一端，还有一段纤细的部分，它始终受着张力抵在<b class="color_cyan">离合杆</b>上——我用<b class="color_dark_gray">灰色箭头</b>指出了它的位置：

<div data-demo="jumper_interaction2"><div class="drawer_container ratio_100" data-id="jumper_interaction2"></div><div class="slider_crown_pull" data-id="jumper_interaction2_sl0"></div></div>

当<b class="color_cyan">离合杆</b>旋转时，那片富有弹性的金属会试图把<b class="color_cyan">离合杆</b>转回去。当表冠处于调日或调时模式时，<b class="color_green">拉档</b>会阻止<b class="color_cyan">离合杆</b>回弹；但一旦我们切回上链模式，<b class="color_violet">拉档簧</b>上的那根弹片就会把<b class="color_cyan">离合杆</b>转回原位，同时带动<b class="color_blue">离合轮</b>一并退回。

其实还有一个巧妙的小机构一直就摆在明面上。如果你还记得，在开始组装上链机构之前，我们曾在主夹板上装过一根<b class="color_cyan">小杠杆</b>。这根<b class="color_cyan">杠杆</b>的短端正好嵌在<b class="color_blue">离合轮</b>的凹槽里。当我们<b class="color_pull">拉动表冠</b>并移动<b class="color_blue">离合轮</b>时，这根<b class="color_cyan">杠杆</b>便会跟着旋转：

<div data-demo="stop_lever_interaction"><div class="drawer_container ratio_100" data-id="stop_lever_interaction"></div><div class="slider_crown_pull" data-id="stop_lever_interaction_sl0"></div></div>

当转到底时，那根<b class="color_cyan">杠杆</b>会抵擦住<b class="color_violet">摆轮</b>，阻止它摆动——手表也就随之停走。因此，当我们把表冠<b class="color_pull">完全拉出</b>以进入调时模式时，这根<b class="color_cyan">止秒杆</b>就会刹住<b class="color_violet">摆轮</b>，让手表停止运行，这一动作称为*停秒*（hacking）。这样我们就能在秒针不会同时自行走动的情况下调整时间，从而实现更精确的校时。

现在所有相关零件都已就位，让我们再完整看一遍整个机构的运作。当表冠完全推入时，它的<b class="color_turn">旋转</b>会带动<b class="color_blue">离合轮</b>转动，接着转动<b class="color_red">立轮</b>，然后是<b class="color_yellow">冠轮</b>，最后带动<b class="color_green">棘轮</b>来上紧发条：

<div data-demo="crown_wind"><div class="drawer_container ratio_100" data-id="crown_wind"></div><div class="slider_crown_turn" data-id="crown_wind_sl0"></div></div>

当表冠完全拉出时，它的<b class="color_turn">旋转</b>会带动<b class="color_blue">离合轮</b>、<b class="color_orange">拨针轮</b>，然后是<b class="color_red">跨轮</b>、<b class="color_yellow">时轮</b>以及隐藏在里面的<b class="color_green">分轮</b>，让我们能够设定时间：

<div data-demo="crown_time_set"><div class="drawer_container ratio_100" data-id="crown_time_set"></div><div class="slider_crown_turn" data-id="crown_time_set_sl0"></div></div>

最后，当表冠大致处在半推半拉的位置时，我们进入调日模式。不过要看清它是怎么工作的，还需要装上一个额外的<b class="color_dark_gray">日历快调轮</b>，它正好卡进主夹板上的小凹槽里：

<div data-demo="crown_date_set_assembly"><div class="drawer_container ratio_100" data-id="crown_date_set_assembly"></div><div class="slider_assembly" data-id="crown_date_set_assembly_sl0"></div></div>

注意，<b class="color_dark_gray">日历快调轮</b>可以在那道凹槽里自由上下滑动。此时如果我们把表冠拉到中间档并<b class="color_turn">转动</b>它，就会带动这个<b class="color_dark_gray">日历快调轮</b>旋转，进而与日历环内侧的轮齿相啮合。<b class="color_red">定位簧</b>则确保日历环精准锁定在有效位置上：

<div data-demo="crown_date_set"><div class="drawer_container ratio_100" data-id="crown_date_set"></div><div class="slider_crown_turn" data-id="crown_date_set_sl0"></div></div>

就我个人而言，我觉得这套名为*上链拨针机构*（keyless works）的完整系统简直是一项机械杰作。内部精巧的联动配合得恰到好处，而且每个零件都身兼数职。早期的怀表需要用一把独立的钥匙上链，表冠只用来调时；而现代手表省去了上链钥匙，这正是英文名中 *keyless*（无钥匙）的由来。仅仅凭借几个造型考究的零件和一枚表冠，我们就能操控手表的各项设置。在继续下一步之前，先用<b class="color_bridge">分轮系夹板</b>把其余零件固定好：

<div data-demo="minute_bridge_assembly"><div class="drawer_container ratio_100" data-id="minute_bridge_assembly"></div><div class="slider_assembly" data-id="minute_bridge_assembly_sl0"></div></div>

我们的机芯组装已经接近尾声了。最后要装配的组件，能让手表在我们日常走动时自动完成上链。

## 自动上链

当佩戴者在一天中挥动手臂时，手表在空间中的朝向会发生很大变化。哪怕只是悠闲地散步，手表也会相对地面微微摆动。通常情况下，移动手表所耗费的这些能量都会白白浪费掉，但自动上链机构能够捕获其中一部分能量来上紧发条。

我们先将完整的自动上链机构装到手表上，来理解它的核心思路。它最主要的部件是一块能够绕中心自由旋转的<b class="color_blue">配重块</b>。当这个<b class="color_blue">配重块</b>旋转时，它会驱动<b class="color_yellow">一组齿轮</b>，其中<b class="color_orange">最后一个齿轮</b>连接着用于给<b class="color_red">发条盒</b>内隐藏发条上链的<b class="color_green">棘轮</b>：

<div data-demo="automatic_assembly_base"><div class="drawer_container ratio_100" data-id="automatic_assembly_base"></div><div class="slider_assembly" data-id="automatic_assembly_base_sl0"></div></div>

这里最关键的一点在于，<b class="color_blue">配重块</b>可以自由旋转。在下面的演示中，当你拖动手表在空间中旋转时，可以观察<b class="color_blue">配重块</b>的变化。重力的方向指向这个网页的底部——它始终把<b class="color_blue">配重块</b>向下拉，使其相对于手表其余部分发生转动：

<div data-demo="automatic_gravity"><div class="drawer_container ratio_100" data-id="automatic_gravity"></div></div>

如果你还记得前面关于手表上链的讨论，或许会有印象：<b class="color_green">棘轮</b>只能朝一个方向转动，由棘爪防止发条自行松开。然而，<b class="color_blue">配重块</b>却会来回摆动，按常理来说，任何与该<b class="color_blue">配重块</b>相连的齿轮系统也应该会朝两个方向旋转才对。

不过，如果单独观察自动上链机构，你会看到一个神奇的现象——当你用滑块把<b class="color_blue">配重块</b>来回转动时，<b class="color_orange">输出齿轮</b>却只朝*一个*方向旋转。我在那个<b class="color_orange">齿轮</b>上点了一个小**黑点**，方便你观察：

<div data-demo="automatic_behavior"><div class="drawer_container ratio_100" data-id="automatic_behavior"></div><div class="slider_blue" data-id="automatic_behavior_sl0"></div></div>

为了弄清这背后的原理，我们先看看该机构涉及的所有零件：

<div data-demo="automatic_assembly"><div class="drawer_container ratio_100" data-id="automatic_assembly"></div><div class="slider_assembly" data-id="automatic_assembly_sl0"></div></div>

<b class="color_green">绿色齿轮</b>直接固定在<b class="color_blue">配重块</b>底部，所以当<b class="color_blue">配重块</b>旋转时，这个<b class="color_green">齿轮</b>会带动位于<b class="color_yellow">黄色齿轮</b>下方的<b class="color_blue">两个蓝色</b>齿轮转动。这套结构的大部分和我们之前见过的一样，都是由夹板将齿轮固定到位。不过，你或许已经猜到了，这里的玄机正是那两组上下叠合的<b class="color_yellow">黄色</b>和<b class="color_blue">蓝色</b>齿轮。来看看它们是怎么构造的：

<div data-demo="reversing_wheel_assembly"><div class="drawer_container ratio_100" data-id="reversing_wheel_assembly"></div><div class="slider_assembly" data-id="reversing_wheel_assembly_sl0"></div></div>

<b class="color_blue">蓝色齿轮</b>可以在<b class="color_yellow">黄色齿轮</b>上自由旋转，而那些鱼形的<b class="color_dark_gray">小拨爪</b>也可以绕着穿过<b class="color_blue">蓝色齿轮</b>圆孔的轴旋转。注意<b class="color_yellow">黄色齿轮</b>内部具有特殊的形状。在下面的演示中，我去掉了<b class="color_blue">蓝色齿轮</b>中心的大部分区域，好让你看清内部发生了什么。你可以用滑块来回转动这个<b class="color_blue">齿轮</b>，观察各零件如何相互作用：

<div data-demo="reversing_wheel_interaction"><div class="drawer_container ratio_100" data-id="reversing_wheel_interaction"></div><div class="slider_blue" data-id="reversing_wheel_interaction_sl0"></div></div>

注意，当你逆时针转动<b class="color_blue">蓝色齿轮</b>时，<b class="color_dark_gray">小拨爪</b>只是在<b class="color_yellow">黄色齿轮</b>的内腔里滑过。但当你*顺时针*转动<b class="color_blue">蓝色齿轮</b>时，其中一个<b class="color_dark_gray">小拨爪</b>会卡住，并开始带动<b class="color_yellow">黄色齿轮</b>一起旋转。这个巧妙的机构只能单向把动力从<b class="color_blue">蓝色齿轮</b>传递给<b class="color_yellow">黄色齿轮</b>。

自动上链组件里包含*两组*这样的齿轮——一组在顺时针转动时驱动<b class="color_orange">输出齿轮</b>，另一组在逆时针转动时推动该<b class="color_orange">输出齿轮</b>。在下面的演示中，你可以观察转动连接在配重块上的<b class="color_green">齿轮</b>时会发生什么。为了便于观察，我移除了所有不参与传动的零件：

<div data-demo="automatic_interaction"><div class="drawer_container ratio_100" data-id="automatic_interaction"></div><div class="slider_green" data-id="automatic_interaction_sl0"></div></div>

注意，我只在某组<b class="color_yellow">黄色</b>和<b class="color_blue">蓝色</b>齿轮*主动*将动力从<b class="color_green">配重块齿轮</b>直接传递到<b class="color_orange">输出齿轮</b>时，才会将其高亮显示。同一时间只有一组处于工作状态——另一组要么空转，要么充当中间轮以改变旋转方向，从而确保<b class="color_orange">输出齿轮</b>始终在给发条上链。

可以看到，相对于固定在配重块上的<b class="color_green">齿轮</b>，<b class="color_orange">输出齿轮</b>转动得非常少，因此需要大量挥动手臂才能把发条完全上满。不过，在一天的时间里，自动上链机构通常足以保证发条一直保持上紧状态。

## 尺寸究竟有多小

在迄今为止的所有例子中，我们都能舒服地在相当大的放大倍数下观察这些零件；但在下面这最后一个演示中，你终于可以看到所有这些组件到底有多么微小。拖动滑块即可改变显示尺寸：

<div data-demo="credit_card_size"><div class="drawer_container ratio_100" data-id="credit_card_size"></div><div data-id="credit_card_size_sl0"></div></div>

环绕在手表外围的那个圆角矩形对应着一张信用卡的实际大小——如果手边刚好有一张，你可以把它贴在屏幕上，然后拖动滑块直到卡片恰好契合那个轮廓。希望这能让你真切感受到我们刚才讨论的所有零件是多么小巧。

## 延伸观看与阅读

专门探讨机械手表的 YouTube 频道有很多，但我尤其喜欢 [Wristwatch Revival](https://www.youtube.com/c/WristwatchRevival/videos)。这个频道专注于修复故障手表，过程往往包括将一枚机芯彻底拆解，再修复或更换损坏的零件。虽然创作者并非专业制表师，但视频信息量十足，看下来非常过瘾。

乔治·丹尼尔斯（George Daniels）所著的 [Watchmaking](https://www.amazon.com/Watchmaking-George-Daniels/dp/0856677043) 是一本专门讲述如何从零开始亲手*制造*手表的书。虽然很少有人会真正踏上这段旅程，但书中同样阐释了设计机芯及其零件时需要考量的众多因素。书中有大量相当专业的技术插图，有助于理解这些概念。

## 结语

20 世纪 70 年代，机械手表开始被石英表取代，后者通过电子计数石英晶体的振动来记录时间。随着技术进步，普通手表对数字电路的依赖不断加深。现代智能手表更是只在形状和佩戴位置上还与它们的鼻祖有些相似。

机械手表不如电子手表精准，需要定期维护，也更加脆弱。尽管存在种种缺点，这些精巧的装置却展现了对工程技艺的*真正*驾驭。凭借对微型齿轮、杠杆和弹簧的创造性运用，一枚机械手表得以从沉睡的零件中苏醒，变得真正富有生命力。

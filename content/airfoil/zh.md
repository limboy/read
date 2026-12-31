# 翼型

像鸟儿一样在天空中翱翔的梦想，[自古以来](https://en.wikipedia.org/wiki/Icarus)便深深吸引着人类。尽管许多人都失败了，但终究有人[成功](https://en.wikipedia.org/wiki/Wright_Flyer)实现了这个目标。如今，我们对航空出行已习以为常，但飞行的物理原理仍然令人困惑。

在本文中，我们将通过观察机翼周围气流所产生的力，来探究飞机为何能够飞行。更具体地说，我们将聚焦于机翼的横截面，它呈现出的形状就是[*翼型*](https://en.wikipedia.org/wiki/Airfoil)——在下方以<b class="cross_section">黄色</b>标出：

<div data-demo="hero_fvm"><div class="drawer_container full_width ratio_50" data-id="hero_fvm"></div><div class="slider_aoa" data-id="hero_fvm_sl0"></div></div>

我们将弄清楚怎样的形状和<b class="aoa">姿态</b>能让<b class="cross_section">翼型</b>帮助飞机停留在空中。我们还将了解空气和其他流动物质的行为与性质。在下面的演示中，你可以看到流体正流过一个<b style="color:#888">灰色立方体</b>。用滑块仅仅改变这种物质的一个<b class="viscosity">属性</b>，就会对流动的活跃程度产生截然不同的影响：

<div data-demo="fdm_hero"><div class="drawer_container ratio_50 full_width" data-id="fdm_hero"></div><div class="slider_viscosity" data-id="fdm_hero_sl0"></div></div>

在这篇文章中，我们将逐步建立起一些直觉，理解为什么气流中的翼型和其他物体会出现这些不同的现象。让我们先从几种可视化空气运动的方法开始这段旅程。

## 流动的可视化

如果你曾在刮风的秋日置身于草地上，或许见过类似下面这个小场景的画面。滑块可以控制<b class="time_speed">时间流速</b>，让你仔细观察吹过这片区域的风如何明显地影响<b class="leaves">落叶</b>和弯折的<b class="grass">草叶</b>：

<div data-demo="grass1"><div class="drawer_container ratio_100" data-id="grass1"></div><div class="slider_time_speed" data-id="grass1_sl0"></div></div>

我们凭直觉就知道，是流动的空气在推动周围的植物，但请注意，我们只能观察到风对其他物体的影响——我们无法看到空气*本身*的运动。我也可以给你展示一个同样刮着风、但没有<b class="grass">草叶</b>和<b class="leaves">落叶</b>的场景，然后试着说服你那里确实有什么东西在发生，但那样一个空荡荡的演示恐怕不会让人满意。

由于空气透明，我们无法直接追踪它的运动，因此必须想出其他办法来帮助我们“看见”它的运动。好在这个小小的户外场景已经给了我们一些启发。

注意，当风吹到一片草叶上时，草叶会自然地顺着阵风吹来的方向弯折，而且阵风越快，弯折得越厉害。单单一片草叶，就能指示出该区域气流的方向和速率。

在下一个演示中，我们从正上方俯视同一片草地。从这个视角看去，所有的<b class="grass">草叶</b>都形成了一根根短线，局部地与风向保持一致。草叶倒伏得越厉害，它形成的短线就越长。我们可以用分布在各处的一组<b class="grass_arrow">小箭头</b>来模仿这种行为，如右侧所示：

<div data-demo="grass2"><div class="drawer_container full_width ratio_50" data-id="grass2"></div><div class="slider_time_speed" data-id="grass2_sl0"></div></div>

每个<b class="grass_arrow">箭头</b>都表示该位置气流的方向和速率——<b class="grass_arrow">箭头</b>越长，气流越快。在这样的刮风环境中，气流不仅随位置变化，也会随时间变化，这一点从<b class="grass_arrow">箭头</b>的动态中可以清楚地看出来。

要注意，风速与<b class="grass_arrow">箭头</b>长度之间的对应关系其实有一定的灵活性。我调整了<b class="grass_arrow">箭头</b>的长度，避免它们在视觉上相互重叠，但我同时确保了它们之间的*相对*长度不变——如果一个<b class="grass_arrow">箭头</b>的长度是另一个的两倍，那么该位置的气流速度也是另一个的两倍。

为了画面清晰，我也没有把<b class="grass_arrow">箭头</b>排得像<b class="grass">草叶</b>那样密集，但重要的是要记住，气流中的*每一个*点都有自己的速度，共同构成了这片区域中完整的速度[*场*](https://en.wikipedia.org/wiki/Vector_field)。如果我们愿意，完全可以在右侧任何一个看似空白的位置画出一个<b class="grass_arrow">速度箭头</b>。

箭头很方便，但草地场景还提供了另一种可视化流动的辅助手段。许多轻小物体，比如<b class="leaves">落叶</b>、花瓣、灰尘或烟雾，都非常容易受到周围空气运动的影响。它们会迅速改变自己的速度，以与风的流动保持一致。我们可以用被气流推着走的<b class="leaf_marker">小标记</b>来复现这些轻小物体的行为。你可以在右侧看到它们：

<div data-demo="grass3"><div class="drawer_container full_width ratio_50" data-id="grass3"></div><div class="slider_time_speed" data-id="grass3_sl0"></div></div>

这些小小的<b class="leaf_marker">标记</b>同样能向我们展示空气的运动。每个<b class="leaf_marker">标记</b>都代表一个极小极轻的物体，能瞬间跟上周围气流的速率。按实际尺寸我们很难看清这些微小的微粒，所以我把<b class="leaf_marker">标记</b>画成了肉眼可见的圆点。

事实上，每个<b class="leaf_marker">标记</b>的运动，就等价于它紧邻的那一小团空气的运动。如果你<button type="button" data-demo-action="grass3_f0">放慢时间</button>，就能看到每个<b class="leaf_marker">标记</b>只是沿着它下方<b class="grass_arrow">箭头</b>的方向移动。我还让每个<b class="leaf_marker">标记</b>在身后留下一条淡淡的轨迹——这让我们能够追踪<b class="leaf_marker">标记</b>所代表的那团空气在到达当前位置前走过的路径。

让我们先停下来强调一下：类似<b class="grass">草叶</b>的<b class="grass_arrow">箭头</b>和类似<b class="leaves">落叶</b>的<b class="leaf_marker">标记</b>分别代表什么——它们都展示气流的*速度*，只是方式略有不同。<b class="grass_arrow">箭头</b>固定在空间中的某一点上，因此它表示的是*该位置*气流当前的方向和速率。整组箭头让我们能够轻松看出此刻整片气流的状态。

另一方面，这些小小的<b class="leaf_marker">标记</b>会主动随气流移动，让我们看到空气在空间中究竟是如何*运动*的，而淡淡的尾迹则提供了一段历史回顾，告诉我们这团空气是从哪里来的。

到目前为止我们看到的两种方法都非常通用，但有时我们并不关心气流的局部方向，只在乎它的速率——置身于这片草地中央，无论风从哪个方向吹来，急促的阵风都会让人感到寒冷。这就引出了第三种可视化流动的方法：

<div data-demo="grass4"><div class="drawer_container full_width ratio_50" data-id="grass4"></div><div class="slider_time_speed" data-id="grass4_sl0"></div></div>

在这种方法中，我们用不同明暗的颜色来表示气流的*速率*——风越快，颜色越亮。你可以在图表下方的色标中看到完整的<b><span class="speed_gradient">色谱</span></b>。

这种方法展示了*所有*位置的气流速率，让我们能以牺牲方向信息为代价，对空气运动有更精细的洞察。为了弥补这一点，我有时会在上面叠加常规的箭头，以同时标示气流的去向。

你可能已经注意到，所有这些方法呈现的都是流动的平面二维视图。这基于一个假设：在这个小场景里，风不会随高度变化，也不会吹向或吹离地面。

在现实中，空气速度可能在全部三个维度上发生变化，空气也可能向上或向下流动。好在本文中讨论的气流都是二维的，简单的平面绘图就已经足够。

在结束本节之前，让我再展示一个简单的气流可视化，但这一次，我允许你通过第二个滑块来控制它的<b class="grass_arrow">方向</b>。第一个滑块依然控制<b class="time_speed">时间流速</b>：

<div data-demo="grass5"><div class="drawer_container ratio_100" data-id="grass5"></div><div class="slider_time_speed" data-id="grass5_sl0"></div><div class="slider_grass" data-id="grass5_sl1"></div></div>

别被静止不动的箭头误导了，那里实际上正在刮风。请记住，箭头表示的是气流的局部速度，因此尽管速度没有变化，但每一团空气的*位置*却在改变。你可以通过追踪随气流移动的<b class="leaf_marker">标记</b>来看到这些变化。这个演示展示的是[*定常流*](https://en.wikipedia.org/wiki/Fluid_dynamics#Steady_vs_unsteady_flow)，也就是说它的性质不随时间变化。

到目前为止，我们一直是在比较直观的层面上探讨气流速度的概念，大致将其理解为“空气”正以某种速率朝某个方向移动。我用简单的<b class="grass_arrow">箭头↑</b>、<b class="leaf_marker">标记 •</b>和<b><span class="speed_gradient">变化的颜色</span></b>来说明这一概念，但现在我们准备好探究这些直观图形背后隐藏的细节了。

为此，我们必须考察单个空气粒子。虽然我之前[简要讨论过](https://ciechanow.ski/sound/#air)空气的粒子本质，但这一次，我们要更仔细地观察这些分子的运动，以及它对整体气流意味着什么。

## 速度

让我们看看下面演示中一小块标记出的空间里的空气粒子——你可以拖动这个立方体来改变视角。滑块控制<b class="time_speed">时间流速</b>：

<div data-demo="particles1"><div class="drawer_container ratio_100" data-id="particles1"></div><div class="slider_time_speed" data-id="particles1_sl0"></div></div>

你正在目睹超过一万两千个空气粒子的运动。这听起来好像很多，但这个立方体*极其*<span class="microscopic">微小</span>，边长只有 80 纳米。用更熟悉的尺寸来做个对比：如果这个立方体的边长只有 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">1 英寸</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">1 厘米</button>，那么它里面将包含大约 <span class="imperial_word">4.1 万亿亿（即 4.1×10<sup>20</sup>）</span><span class="metric_word">2.5 千亿亿（即 2.5×10<sup>19</sup>）</span> 个粒子。

这些粒子正朝着随机方向飞速穿梭，不断进出这片区域。然而，尽管有如此剧烈的运动，你在这里看到的却是对*静止*空气的模拟。

要理解所有这些运动最终是如何形成静止状态的，我们首先要考察每个粒子的速度——我将用指向运动方向的小箭头将其可视化。为了让画面更容易看清，我还会<b class="box_size">高亮</b>其中几个粒子，同时让其余粒子变淡：

<div data-demo="particles2"><div class="drawer_container ratio_100" data-id="particles2"></div><div class="slider_time_speed" data-id="particles2_sl0"></div></div>

箭头的长度与粒子的速率成正比，所以当你<button type="button" data-demo-action="particles2_f0">冻结时间</button>时，应该能看到有些粒子慢一些，有些快一些。这种速率差异遵循与温度相关的[特定分布](https://en.wikipedia.org/wiki/Maxwell%E2%80%93Boltzmann_distribution)——空气越暖，粒子的运动就越快。

在室温下，空气粒子的平均速率高得惊人，达到了 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">1030 英里/小时</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">1650 公里/小时</button>，甚至比[最猛烈的飓风](https://en.wikipedia.org/wiki/Saffir%E2%80%93Simpson_scale#Category_5)还要快好几倍。考虑到这个立方体的尺寸，这意味着即便在<button type="button" data-demo-action="particles2_f1">最快的模拟速度</button>下，一切发生得也比现实生活慢了 110 *亿*倍。

如果你看得足够仔细，可能还会注意到粒子有时会随机改变运动的方向和速率——这是分子发生碰撞时产生的现象。每个粒子每秒大约会经历 100 亿次碰撞。我们稍后会回到这些相互作用上来，但现在，让我们先弄清楚所有这些纷乱的运动是如何形成静止空气的。

刚才看过了单个粒子的小速度箭头，下面我们用图中的方法来计算三个<b style="color:#666">粒子</b>的*平均*速度。我们首先取出<b style="color:#6895D2">来自</b><b style="color:#DCA856">每个</b><b style="color:#D04848">粒子</b>的速度箭头，并将它们首尾相连，一个接一个地排开。然后，我们把<b style="color:#D04848">第一个箭头</b>的起点与<b style="color:#6895D2">最后一个箭头</b>的终点连接起来，得到所有速度的<b style="color:#54A47A">总和</b>。最后，我们把这个<b style="color:#54A47A">总和</b>的长度除以粒子数量（即等比例缩小），从而得到<b style="color:#000">平均速度</b>：

<div data-demo="vector_average"><div class="drawer_container ratio_100" data-id="vector_average"></div></div>

在下一个演示中，我们通过统计<b class="box_size">红框</b>内的所有粒子来重复整个过程。你可以用第二个滑块改变这片区域的<b class="box_size">大小</b>。中间的**大箭头**显示了框内粒子的平均速度。为了让这个**中心箭头**清晰可见，我把它画得比附着在粒子上的小箭头大得多：

<div data-demo="particles3"><div class="drawer_container ratio_100" data-id="particles3"></div><div class="slider_time_speed" data-id="particles3_sl0"></div><div class="slider_size" data-id="particles3_sl1"></div></div>

演示底部的计数器会追踪<b class="box_size">红色立方体</b>中当前的粒子数量。随着分子不断进出该区域，这个数值会出现波动。虽然对少量粒子求平均会得到非常<button type="button" data-demo-action="particles3_f0">充满噪声的读数</button>，但实际上并不需要*那么*多粒子，就能得到<button type="button" data-demo-action="particles3_f1">稳定得多的测量结果</button>。

回想一下，**中央大箭头**的比例尺远大于每个粒子上所附带的小箭头。即便放大了这么多，当我们对更多粒子求平均时，这个**大箭头**也几乎完全消失了；我们可以清楚地看到，即使在这个极其微小的体积内，粒子的平均速度也大致为零。

在静止的空气中，所有这些朝向不同方向的运动平均下来正好相互抵消。当一些粒子从随机方向进入该区域时，另一些粒子也会以随机方式离开。空气的*整体*并没有真正移动，粒子只是在随机地四处游走。

一个不那么完美但便于理解的类比，是想象一群在空中飞舞的蜜蜂。尽管每一只蜜蜂都在以不同的速度不停地四处穿梭，但整个蜂群却可以稳稳地停留在原地。

所有这些实验都是理解风吹过某一区域时会发生什么的关键。在下面的演示中，我们再次观察一小块空间，但这一次你可以控制吹来的风的<b class="air_speed">速度</b>：

<div data-demo="particles4"><div class="drawer_container ratio_100" data-id="particles4"></div><div class="slider_time_speed" data-id="particles4_sl0"></div><div class="slider_air_speed" data-id="particles4_sl1"></div></div>

注意演示底部的 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">mph</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">km/h</button> 速度表。这并不是演示出错了——即使在<button type="button" data-demo-action="particles4_f0">飓风级别的风速</button>下，也很难看出粒子运动有任何区别。也许在<button type="button" data-demo-action="particles4_f1">暂停时间</button>并拖动<b class="air_speed">第二个滑块</b>时，你勉强能察觉到粒子上的小箭头出现了极其微弱的变化，但我们甚至很难分辨出风是从哪个方向吹来的。

然而，当我们采用对所有粒子速度求平均的方法时，就能揭示在给定<b class="box_size">尺寸</b>的方框内、在特定气流<b class="air_speed">速度</b>下，粒子群体的整体运动：

<div data-demo="particles5"><div class="drawer_container ratio_100" data-id="particles5"></div><div class="slider_time_speed" data-id="particles5_sl0"></div><div class="slider_size" data-id="particles5_sl1"></div><div class="slider_air_speed" data-id="particles5_sl2"></div></div>

正因为单个粒子的运动如此无序，我们必须同时观察大量粒子，才能从中分辨出具有普遍意义的规律。而当我们<button type="button" data-demo-action="particles5_f0">真正这么做时</button>，秩序便从一片混沌中浮现出来。

需要注意的一点是，通过这种方法，我们追踪的是<b class="box_size">红色方框</b>所勾勒出的同一片空间区域内的气流速度——随着气流移动，分子不断进出这个区域，而正中央的**箭头**显示的正是该<b class="box_size">区域</b>内空气粒子的平均速度。

这*恰恰*就是我们在上一节中玩过的那些类似草叶的箭头所代表的含义——每一个箭头都表示该局部空间区域内空气粒子的平均速度。我们刚刚在<b class="box_size">红色平均方框</b>内的粒子群中央看到的**大箭头**，就相当于下面看到的每一个<b class="grass_arrow">箭头</b>：

<div data-demo="grass2a"><div class="drawer_container full_width ratio_50" data-id="grass2a"></div><div class="slider_time_speed" data-id="grass2a_sl0"></div></div>

当然，<b class="box_size">平均方框</b>必须足够大，才能避免因统计粒子过少而产生的抖动；但在任何我们关心的尺度上，那种充满噪声的读数都会完全消失。

粒子的*平均*运动与单个分子的运动截然不同。即使在非常快的气流中，仍有许多分子在朝与箭头指示相反的方向运动；但如果我们把所有粒子的运动汇总起来，空气作为一个整体确实在沿着速度方向向前推进。

到目前为止，我们主要是通过观察风及其在空间中的移动方式来看待气流的，但我们所谓的空气运动其实是相对的。下面来看看，仅仅通过改变观察视角，我们如何在原本无风的条件下制造出空气的运动。

## 相对速度

让我们从微观粒子的世界拉远视角，看看较大物体的运动。在下面的演示中，你可以看到同一辆向左行驶的<b class="car">汽车</b>的两种不同视角。在上半部分，摄像机稳稳地固定在地面上；而在下半部分，摄像机则会追踪<b class="car">车辆</b>的运动。如果需要，你可以点击左下角的按钮重新开始场景，或者用滑块调整<b class="time_speed">时间流速</b>：

<div data-demo="vehicle1"><div class="drawer_container full_width ratio_60" data-id="vehicle1"></div><div class="slider_time_speed" data-id="vehicle1_sl0"></div></div>

这两个视角展示的是完全相同的场景——我们只是改变了摄像机所聚焦的对象。如上半部分所示，从静止摄像机的视角看，只有<b class="car">汽车</b>具有向左的速度。

另一方面，从聚焦于<b class="car">车辆</b>的摄像机视角看，<b class="car">汽车</b>并没有移动，而*其他一切*都在动。电线杆和路面标线都以与<b class="car">汽车</b>相等的速率向右移动。从日常搭乘任何交通工具的经验来看，这应该并不令人意外——当你坐在行驶的车辆中时，周围原本静止的景物看起来都在向你迎面扑来并向后掠过。

完全相同的规律也适用于任何一片空气区域——我在天空中用虚线框 <span class="dashed_box"></span> 勾勒出了其中几块。对于地面上的观察者来说，这些空气是静止的，但从<b class="car">汽车</b>的视角看，这些空气正在运动。

记住这一点后，让我们再来看一次同一个场景，但这一次我会加上那些熟悉的小箭头，用来显示摄像机“看到”的空气速度：

<div data-demo="vehicle2"><div class="drawer_container full_width ratio_60" data-id="vehicle2"></div><div class="slider_time_speed" data-id="vehicle2_sl0"></div></div>

从<b class="car">汽车</b>的视角看，正如下方视图所示，空气正在向右移动，就好像有一阵风正迎面吹向<b class="car">车辆</b>。你大概已经多次通过把手伸出车窗体会过这种感觉——它和你静止站在地面上、任由风吹过手指的感觉没有任何区别。

事实上，“普通的”风与<b class="car">汽车</b>或伸出车窗的手所感受到的风之间绝对没有任何区别——两者都只是空气相对于某个物体的运动。这意味着，只要说明运动是相对于谁的，我们就可以用这些箭头来表示任何空气运动。

你也许还注意到，行驶中的<b class="car">汽车</b>会影响其周围空气的运动。让我再把刚才的演示调出来一次：

<div data-demo="vehicle2a"><div class="drawer_container full_width ratio_60" data-id="vehicle2a"></div><div class="slider_time_speed" data-id="vehicle2a_sl0"></div></div>

在上方视图中，我们可以看到<b class="car">车辆</b>的前部如何将空气向前推开，以及空气如何沿着<b class="car">汽车</b>的外形“弯曲”并加速，大致贴合车身轮廓流过，最后又在<b class="car">车体</b>正后方打转。

在下方视图中也能看到同样的效应——只是体验方式有所不同。例如，紧贴在<b class="car">汽车</b>前方的空气会减速，而车顶上方的空气则比远处未受扰动的空气流动得更快。

我们很快就会探讨空气在绕过物体流动时*为什么*会表现出这样的行为，不过现在先让我们离开地面，去看看在空中飞行的<b class="plane">飞机</b>。我们依然沿用刚才熟悉的设置：上半部分是相对于地面保持静止的摄像机，下半部分是跟随<b class="plane">飞机</b>移动的摄像机：

<div data-demo="vehicle3"><div class="drawer_container full_width ratio_60" data-id="vehicle3"></div><div class="slider_time_speed" data-id="vehicle3_sl0"></div></div>

在继续之前，你会注意到，在固定于地面的摄像机视角下，已经不太容易仔细观察运动物体上发生的事情了——它们很快就会飞出演示的视野。在本文接下来的部分里，我将一直沿用演示下半部分的那种摄像机视角——这能让我们直接追踪物体与其周围气流之间的相互作用。

从<b class="plane">飞机</b>的视角看，正如那些不断逼近<b class="plane">飞机</b>的空气“方框”所示，它也同样承受着迎面吹来的气流，这与汽车的例子非常相似。与汽车的例子完全不同的是，尽管重力正把<b class="plane">飞机</b>往地面下拉，它却不知怎么能够悬停在空中。这意味着一定还有某种其他的力作用在它身上，防止飞机从天上掉下来。

让我们通过查看作用于这两种交通工具运动的基本受力来比较它们，先从作用在<b class="car">汽车</b>上的受力图开始：

<div data-demo="vehicle4"><div class="drawer_container full_width ratio_30" data-id="vehicle4"></div><div class="slider_time_speed" data-id="vehicle4_sl0"></div></div>

向下拉的<b style="color:#5C88BC">重力</b>被来自地面的<b style="color:#6D9A56">反作用力</b>所抵消——这些力通过<b class="car">汽车</b>的轮胎发挥作用，防止<b class="car">汽车</b>往下陷。空气阻力和其他形式的阻力将汽车向后<b style="color:#ff4400">推</b>，而由发动机驱动的<b class="car">汽车</b>轮胎则不断向前<b style="color:#DAB04E">推动</b>汽车。

在我之前的文章里，我对力与物体之间的相互作用做过[更详细的说明](https://ciechanow.ski/bicycle/#forces)，但这里简单回顾一下：如果作用在一个物体上的力彼此平衡，那么该物体就会保持当前的速度。

作用在<b class="car">汽车</b>上的所有力确实*是*平衡的，<b class="car">车辆</b>以恒定速率向前行驶，而且在上下方向上完全没有移动——这个<b class="car">物体</b>的速度确实是恒定的。

让我们为飞行中的<b class="plane">飞机</b>画一张类似的受力图：

<div data-demo="vehicle5"><div class="drawer_container full_width ratio_30" data-id="vehicle5"></div><div class="slider_time_speed" data-id="vehicle5_sl0"></div></div>

我们依然有将<b class="plane">飞机</b>向后推的<b style="color:#ff4400">空气阻力</b>，而由发动机驱动的<b class="plane">飞机</b>螺旋桨则不断向前<b style="color:#DAB04E">推动</b>它。结果，<b class="plane">飞机</b>以恒定速率向前飞行。

我们也依然有向下拉的<b style="color:#5C88BC">重力</b>。不过这一次，这个<b style="color:#5C88BC">重力</b>并不是由地面的反作用力来抵消，而是由[*升力*](https://en.wikipedia.org/wiki/Lift_(force))来平衡——这是一种将<b class="plane">飞机</b>向上推的<b style="color:#6D9A56">力</b>。当<b style="color:#5C88BC">重力</b>和<b style="color:#6D9A56">升力</b>相等时，飞机在上下方向上也就不会移动。

飞机的大部分升力是由机翼产生的，机翼经过精心设计来产生这种力。虽然机翼的长度、面积和整体几何形状都非常重要，但在本文中，我们将聚焦于机翼横截面的形状，也就是我下面用<b class="cross_section">黄色</b>高亮标出的部分：

<div data-demo="vehicle6"><div class="drawer_container full_width ratio_40" data-id="vehicle6"></div></div>

这就是<b class="cross_section">翼型</b>，也就是本文的主角。这个<b class="cross_section">翼型</b>有着平滑圆润的前部和尖锐的后缘。让我们用那些表示局部空气速度的类似草叶的箭头，更仔细地观察这个<b class="cross_section">翼型</b>周围的气流：

<div data-demo="airfoil_fvm1"><div class="drawer_container full_width ratio_50" data-id="airfoil_fvm1"></div><div class="slider_time_speed" data-id="airfoil_fvm1_sl0"></div></div>

这些箭头描绘出了一幅很有意思的画面，但在下面的演示中，我还添加了像小叶子一样的**标记**，用来追踪气流中各团空气的运动。我会从左侧持续释放一整排标记，但你也可以在气流中的任意位置<span class="click_word">点击</span><span class="tap_word">轻触</span>，在那里投下一个**标记**。凡是右下角带有小手符号的演示，你都可以这样做：

<div data-demo="airfoil_fvm1a"><div class="drawer_container full_width ratio_50" data-id="airfoil_fvm1a"></div></div>

这些**标记**显示，气流在<b class="cross_section">翼型</b>前方分开，然后轻柔地改变方向，分别从这个<b class="cross_section">形状</b>的上方和下方滑过。此外，正对着<b class="cross_section">翼型</b>前方的**标记**会逐渐减速，落后于旁边的邻居。空气似乎能提前感知到物体的存在。

也许不太容易看出来，但这个<b class="cross_section">翼型</b>的上下两部分并不是对称的。这种不对称的设计非常重要，不过现在它会不必要地把我们关于“这种形状周围的气流是如何形成的”讨论复杂化。

为了简化问题，我们先换用形状没那么复杂的*对称*<b class="cross_section">翼型</b>——下面的演示中就能看到。我用<span class="dashed">虚线</span>轮廓叠加出了先前的非对称形状，以展示两者之间的差异：

<div data-demo="symmetric_airfoil_fvm1"><div class="drawer_container full_width ratio_50" data-id="symmetric_airfoil_fvm1"></div></div>

空气在这个翼型周围的运动非常相似——气流绕过物体时会改变方向和速度。到目前为止，我们只是一直在观察气流会为了适应物体形状而发生变化，但现在终于该理解它*为什么*会这样了。要解释这种行为，我们需要回到空气粒子的世界，来讨论压力的概念。

## 压力

正如我们之前讨论过的，即使在看似稳定的条件下，空气粒子也在高速四处飞窜，并以惊人的频率相互碰撞。任何置于空气中的物体表面也都会经历这些撞击反弹。

在下面的演示中，你可以看到空气粒子不断轰击一个<b class="cross_section">小盒子</b>。每发生一次碰撞，我都会用**黑点**在那个<b class="cross_section">立方体</b>的表面上短暂标记出来：

<div data-demo="particles8"><div class="drawer_container ratio_100" data-id="particles8"></div><div class="slider_time_speed" data-id="particles8_sl0"></div></div>

为了理解这些碰撞带来的影响，我们先来看看尺寸更日常的物体。在下面的演示中，<b class="ball">网球</b>正从左右两侧击中一个大<b class="cardboard">纸箱</b>。拖动滑块可以改变两侧球流的<b class="intensity">强度</b>：

<div data-demo="balls1"><div class="drawer_container full_width ratio_50" data-id="balls1"></div><div class="slider_intensity" data-id="balls1_sl0"></div></div>

当一个<b class="ball">网球</b>击中<b class="cardboard">纸箱</b>时，碰撞会对它施加一定的力，使<b class="cardboard">纸箱</b>移动。然而，在这个模拟中，两侧所有<b class="ball">网球</b>的碰撞相互抵消，因此<b class="cardboard">纸箱</b>不会朝任何一方产生持续的位移。

在真实的空气中，情况也差不多，只是尺度截然不同。构成空气的每个粒子质量都极其微小，因此单次碰撞对任何有实际尺寸的物体产生的影响都完全无法察觉。

此外，每个撞击物体的空气粒子速度各不相同，撞击物体表面的角度也各异——有些正面撞上，有些只是擦边而过。由于每一瞬间都有数量极其庞大的碰撞发生，所有这些差异都会被平均掉，即使是物体表面很小的一块区域，所承受的轰击也是均匀的。

从整体上看，我们说空气对身处其中的任何物体都施加了[*压力*](https://en.wikipedia.org/wiki/Pressure)。这种压力的大小取决于单位面积上这些碰撞的强度。

让我们来看看这种压力如何体现在我们的<b class="cross_section">微小立方体</b>上。在下面的演示中，你可以用第二个滑块来控制这个体积内的<b class="intensity">空气分子数量</b>：

<div data-demo="particles9"><div class="drawer_container ratio_100" data-id="particles9"></div><div class="slider_time_speed" data-id="particles9_sl0"></div><div class="slider_intensity" data-id="particles9_sl1"></div></div>

立方体各侧的<b class="arrows">黑色箭头</b>代表这些壁面上的压力大小。当我们*均匀地*增加这个体积内的<b class="intensity">粒子数量</b>时，碰撞的强度，以及随之而来的<b class="arrows">压力</b>，也会增大。由于<b class="cross_section">盒子</b>每一侧的碰撞频率都大致相同，合力的平衡也得以维持，无论整体<b class="arrows">压力</b>多大或多小，<b class="cross_section">立方体</b>都不会移动。

这正是地球大气中发生的事情——一切物体都时刻受到相对较高压力的挤压，这种压力源自无数空气粒子的猛烈轰击。这种压力通常由物体自身的材料（像弹簧一样抵抗压缩）或物体内部的空气来平衡。一旦把内部空气抽走，看似无害的大气压就会[显露出它的威力](https://www.youtube.com/watch?v=0N17tEW_WEU&t=165s)。

底层的粒子本质也告诉我们，压力永远不会是负值。在没有任何粒子碰撞时，我们达到可能最低的压力——零。在此之上，对物体表面的任何撞击都会产生一定的正压力。

在迄今为止看到的演示中，各壁面上*均衡*的碰撞次数对于保持物体静止至关重要。不出所料，一旦这种和谐被打破，更有趣的事情就会发生。我们还是先用<b class="ball">网球</b>来探究这种情形。在下面的演示中，滑块控制究竟是<b class="balls">左侧还是右侧</b>射出更多的球：

<div data-demo="balls2"><div class="drawer_container full_width ratio_50" data-id="balls2"></div><div class="slider_balls" data-id="balls2_sl0"></div></div>

可以看到，如果其中一侧的<button type="button" data-demo-action="balls2_f0">碰撞次数更多</button>，作用在<b class="cardboard">纸箱</b>上的力就不再平衡，<b class="cardboard">纸箱</b>便开始移动。

在空气中也会发生完全相同的情况，你可以在下面的模拟中亲眼看到。注意，<b class="cross_section">微小立方体</b>所处的体积中，一侧的粒子比另一侧多。用滑块让<b class="time_speed">时间流动起来</b>，观察<b class="cross_section">立方体</b>会发生什么：

<div data-demo="particles10"><div class="drawer_container ratio_100" data-id="particles10"></div><div class="slider_time_speed" data-id="particles10_sl0"></div></div>

<b class="cross_section">立方体</b>一侧更多的粒子碰撞会在那一面壁上产生更大的<b class="arrows">压力作用力</b>。不均衡的力最终把<b class="cross_section">方块</b>推向一旁。在这个演示中，过一会儿压力会重新平衡，<b class="cross_section">立方体</b>也随之停止移动。

直觉上，只有当<b class="cross_section">物体</b>的不同部位承受不同的压力时，空气才会对<b class="cross_section">立方体</b>施加不平衡的合力——正是压力的*空间变化*产生了实际作用的合力。当任意两点之间的压力*差*增大时，作用在物体上的合力也会增大。

很容易理解，物体左侧更多的碰撞会产生一个把它推向右边的合力；但或许令人惊讶的是，同样的规律也适用于任意一团空气本身。

在下面的演示中，我再次让测试体积的一半比另一半包含更多粒子。当你<b class="time_speed">取消暂停</b>演示时，观察空气中<b class="box_size">标出</b>区域的分子平均速度：

<div data-demo="particles11"><div class="drawer_container ratio_100" data-id="particles11"></div><div class="slider_time_speed" data-id="particles11_sl0"></div><div class="slider_size" data-id="particles11_sl1"></div></div>

粒子更密集一侧的粒子可以很容易地跑到较稀疏的一侧，因为那里可供碰撞并把它弹回的粒子更少。此外，较稀疏区域里的每个粒子也更有可能撞上密集区域里的粒子，这通常会把来自稀疏一侧的粒子弹回它来的地方。

平均而言，粒子最终会从高压区流向低压区。即使不同区域之间没有任何清晰的边界，我们依然可以看到大批粒子被加速推向密度较低的区域。

同样，测试体积内最初的压力差过一会儿就会消散。这些自由悬浮的压力变化本身会很快消失，但我们很快就会看到，借助气流，这些不同压力的区域可以无限期地维持下去。

在我们刚才尝试的例子里，压力增大的概念来源于碰撞次数增多，而这又源于该区域粒子数量增加。这表明，在其他条件相同的情况下，压力与空气的局部密度有关，这一点从分子浓度的增加中非常容易看出来。

不过，压力也可能因为粒子平均速度增大而升高，而这又伴随着温度升高。粒子变得越快，每次碰撞的冲击力就越大，推挤物体或其他粒子的力道也更重一些，从而使整体压力也跟着上升。在下面的演示中，我们可以用<b class="ball">网球</b>来模拟这一点：它们以相同的频率撞击<b class="cardboard">纸箱</b>，但<b class="balls">速度不同</b>，你可以用滑块控制：

<div data-demo="balls3"><div class="drawer_container full_width ratio_50" data-id="balls3"></div><div class="slider_balls" data-id="balls3_sl0"></div></div>

当我们让<b class="cardboard">纸箱</b>一侧的<b class="ball">网球</b>变得<button type="button" data-demo-action="balls3_f0">更快</button>时，它们的撞击力也随之变强，尽管两侧每秒的碰撞*次数*相同，<b class="cardboard">纸箱</b>还是会开始向右移动。

这些讨论的核心要点在于，空气压力会对身处其中的一切施加作用力，无论是固体物体还是任意一团空气。空气本身既施加压力又“感受”压力，这听起来有点反直觉，但这不过是粒子极高速运动以及它们之间以惊人频率发生碰撞的结果。

回想一下，即使在很小的一团空气里也有数以百亿亿计的粒子，而且每个粒子每秒大约要经历一百亿次碰撞。我们在微观尺度下用慢动作模拟成可数的、单个的相互作用，很快就会平滑成一种均匀、不间断且能施加力的压力概念。

这一事实让我们又一次可以抛开分子和它们的碰撞了。这没什么好遗憾的，毕竟统计碰撞次数和强度原本就一点也不方便；而且我们现在可以探索其他可视化一片空气区域内压力的方法。

## 可视化压力

正如我们在粒子模拟中看到的，压力会因地而异。表达这种变化最方便的方法之一，是使用深浅不同的颜色。我们来看看这种简单的方法在这里如何运作。在下面的演示中，虚线圈分别代表高压 <span class="dashed_circle plus"></span> 和低压 <span class="dashed_circle minus"></span> 区域——你可以拖动它们来改变位置：

<div data-demo="pressure_manual1"><div class="drawer_container full_width ratio_60" data-id="pressure_manual1"></div></div>

这张压力图用<b><span class="gradient_word" style="--colors:#E3BFBB,#E5432E">深浅不一的红色</span></b>着色，如下方色阶所示——颜色越<b class="pp">红</b>，压力越<b class="pp">高</b>。色阶中间的小三角形 <span style="font-size:0.6em">▼</span> 表示大气中存在的基准*静压*所在的位置。

在这个模拟中，我们可以完全控制<b class="low_pp">低压</b>和<b class="pp">高压</b>的不同位置。为了更有趣一些，每个可拖动的压力圆圈都有不同的强度和范围。你可以从这些点周围的颜色变化推断出这种差异。

让我们在这个区域里放一个<b class="cross_section">翼型</b>，看看它如何受到周围空气压力的影响。下面看到的<b class="arrows">箭头</b>象征着压力在该位置对<b class="cross_section">翼型</b>表面施加的力。它们和我们之前看到作用在微小黄色立方体壁面上的<b class="arrows">箭头</b>完全一样，只不过这里是在更大的尺度上观看：

<div data-demo="pressure_manual2"><div class="drawer_container full_width ratio_60" data-id="pressure_manual2"></div></div>

当你四处移动<b class="low_pp">低压</b>和<b class="pp">高压</b>的位置时，作用在<b class="cross_section">翼型</b>表面的<b class="arrows">力</b>也会随之变化，这与我们之前看到空气粒子轰击小立方体的情形相符。静压总是会施加一定的基准载荷，但在<b class="pp">高压</b>区域，<b class="arrows">表面作用力</b>会更大；在<b class="low_pp">低压</b>区域，<b class="arrows">表面作用力</b>则会小于这些基准力。

注意，你也可以把压力圆圈拖进<b class="cross_section">翼型</b>内部，但这只是为了方便你自定义该物体*周围*的气压场形状——我们并不特别关心固体内部的压力。

当我们把作用在<b class="cross_section">翼型</b>表面每一部分的<b class="arrows">压力作用力</b>全部累加起来时，就得到了作用在该物体上的<b style="color:#5BAFA2">合力</b>。在下面的演示中，我用<b class="cross_section">翼型</b>中心的<b style="color:#5BAFA2">大箭头</b>来展示它：

<div data-demo="pressure_manual2a"><div class="drawer_container full_width ratio_60" data-id="pressure_manual2a"></div></div>

通过改变<b class="cross_section">翼型</b>周围的压力分布，我们可以影响这个物体感受到的<b style="color:#5BAFA2">总力</b>。

我们刚才看的这些偏红的图虽然正确，但有点不太方便。回想一下，物体所受的<b style="color:#5BAFA2">最终合力</b>只取决于压力的*差异*——当我们均匀地增加微小立方体壁面上的碰撞次数时，它依然稳稳地待在原地。

这意味着静态背景压力对作用在物体上的<b style="color:#5BAFA2">累积力</b>并不重要。真正影响整体平衡的，只是相对于该静压的差值。这让我们可以彻底改造压力的可视化表示方式——在压力等于静压的地方不使用颜色，当压力<b class="pn">低于</b>静压时使用<b class="pn">蓝色</b>，当压力<b class="pp">高于</b>静压时使用<b class="pp">红色</b>：

<div data-demo="pressure_manual3"><div class="drawer_container full_width ratio_60" data-id="pressure_manual3"></div></div>

这与我们刚才看到的压力分布*完全*相同。本节中的所有压力演示都是彼此关联的，在这里我们只是改变了展示压力变化时所用的参考点。

如果我们再把<b class="cross_section">翼型</b>放回画面中，现在还可以相应调整代表压力作用在该<b class="cross_section">物体</b>表面上的<b class="arrows">力</b>的<b class="arrows">箭头</b>：

<div data-demo="pressure_manual4"><div class="drawer_container full_width ratio_60" data-id="pressure_manual4"></div></div>

压力<b class="pp">较高</b>的区域看起来仍然在推<b class="cross_section">翼型</b>的表面，而压力<b class="pn">较低</b>的区域现在看起来像是在*拉*它。不过，我需要再次强调，压力*始终*是在推物体的；只有当我们去掉静压所带来的那种均匀推力贡献后，才能谈得上所谓“拉力”。在那些“拉”的区域，压力依然是在推，只是推的力度更小。

我还会使用<b class="pp">正压</b>和<b class="pn">负压</b>这两个方便的术语，但请记住，它们指的是相对于静压的差值。“低于静压的压力”说起来太拗口了，因此“负压”这个说法非常顺手，尽管它掩盖了压力始终为正这一事实。

虽然这里使用的颜色变化展现了压力平滑变化的真实面貌，但它们让人不太容易看出这种变化发生得有多快。为了解决这个问题，我还会画出连接相同压力位置的[*等压线*](https://en.wikipedia.org/wiki/Contour_line)——它们非常像你在地图上可能见过的等高线：

<div data-demo="pressure_manual5"><div class="drawer_container full_width ratio_60" data-id="pressure_manual5"></div></div>

每条等压线上的每一点压力值都相同，且相邻两条线之间的压力增量相等——你可以在图下方的刻度尺中看到这一点。这意味着，线条靠得越近，该区域的压力变化就越快。

描述这种变化方向和快慢的数学概念叫做[*梯度*](https://en.wikipedia.org/wiki/Gradient)。非正式地说，梯度描述的是某种性质从一点到另一点是如何变化的；幸运的是，这个概念与平面设计中用来描述颜色平滑变化的用法非常贴合。只要你在哪里看到<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd,#E5432E">颜色渐变</span></b>，也就意味着那里存在<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd,#E5432E">压力梯度</span></b>——压力随位置而变化。

这种空间变化对空气的运动尤为重要。回想一下，气压差不仅会对固体物体施加力，也会对空气本身施加力——任何一小团空气都会受到同样反复无常的压力作用。

这些压力的空间变化最终会推动空气四处流动，改变它的速度。让我们借助受压力差推动而移动的小叶子状**标记**，亲眼看看这一过程。在下面的演示中，我正从左侧稳定地释放**标记**——注意当你修改压力场时，它们的轨迹是如何变化的：

<div data-demo="pressure_manual6"><div class="drawer_container full_width ratio_60" data-id="pressure_manual6"></div><div class="slider_time_speed" data-id="pressure_manual6_sl0"></div></div>

你可能仍然觉得不太容易理解压力差是如何影响一团空气的运动的。幸运的是，我们可以把这些气压图上的等压线和传统地图上的等高线类比起来。这让我们能够构建一个小小的压力地形类比。

在下面的演示中，完全相同的压力分布被表现成了一片起伏的山地。<b class="pp">正</b>压让地面高于基准面，<b class="pn">负</b>压让地面低于基准面。一团空气的运动就像一颗弹珠，上坡时速度减慢，滚下坡时加速。你可以拖动演示区域来改变观察角度：

<div data-demo="landscape"><div class="drawer_container full_width ratio_60" data-id="landscape"></div><div class="slider_time_speed" data-id="landscape_sl0"></div></div>

注意，当压力变化更快、等压线靠得更近时，相应山丘或山谷的陡峭程度也会增加，作用在一团空气上的力也随之变大。如果压力增加得非常剧烈，甚至可能让**标记**折返。这个地形类比也说明了静压对空气团的运动并不重要，因为静压的任何变化都只会把所有区域抬升或降低相同的高度，而不会改变它们的陡峭程度。

观察这些空气团四处移动时，你可能已经注意到有些地方不太对劲。例如，来自不同方向的空气团居然能够到达同一位置，然后又继续朝不同方向飞去。你可以在下面演示的左侧看到这样的例子，滑块可以让你<b style="color:#666">在时间轴上来回拖动</b>：

<div data-demo="parcels_crossing"><div class="drawer_container full_width ratio_50" data-id="parcels_crossing"></div><div data-id="parcels_crossing_sl0"></div></div>

回想一下，标记始终跟随空气的局部速度移动，因此左侧看到的运动意味着<b style="color:#4A9ABA">两个</b><b style="color:#DA882D">标记</b><button type="button" data-demo-action="parcels_crossing_f0">相遇位置</button>处的空气在同一时刻具有两种不同的速度，这是不现实的。

值得指出的是，右侧的情况——<b style="color:#4A9ABA">一个标记</b>只是<button type="button" data-demo-action="parcels_crossing_f1">穿过</button><b style="color:#DA882D">另一个标记</b>的<b><span class="gradient_word" style="--colors:#F0D9C0,#E09F56">历史路径</span></b>——只要我们讨论的是非定常气流，就*可能*是现实的，因为在<b style="color:#DA882D">第一个标记</b>经过之后，交叉位置处的空气<b style="color:#4A9ABA">速度</b>已经发生了变化。而在不随时间变化的定常条件下，右侧的情景在物理上同样不正确。

我们会在文章后面看看一些非定常气流，但目前我们只关心定常条件，所以**标记**路径的交叉表明存在不合理的速度。当我们在气流中放入一个<b class="cross_section">翼型</b>并模拟这些**标记**的运动时，还会出现更加可疑的结果：

<div data-demo="pressure_manual7"><div class="drawer_container full_width ratio_60" data-id="pressure_manual7"></div><div class="slider_time_speed" data-id="pressure_manual7_sl0"></div></div>

对于绝大多数压力分布，空气标记会直接穿过<b class="cross_section">物体</b>。这显然是错的！我们目前看到的演示确实正确展示了置于这些压力场中的单个空气团和物体会发生什么，但这些压力场本身完全是虚构的，并不对应任何物理现实。我们的错误在于，完全忽略了空气压力与其*运动*之间的任何相互作用。

空气的流动、空气的压力以及置于其中的物体的形状都是彼此绑定的——对于给定的来流速度和物体形状，我们不能像在人造演示中那样随意布置压力场。相反，这个压力场会自行形成。

让我们看看这个翼型周围*真实*的压力分布，并观察它是如何影响周围空气团的运动的：

<div data-demo="symmetric_airfoil_fvm3"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm3"></div></div>

空气团的行为现在符合我们的直觉预期了——**标记**不会穿过物体，而且在这些定常条件下，它们的路径也不会交叉。

现在，我们离理解气流如何形成绕过<b class="cross_section">翼型</b>的形状又近了一步——正是压力差让气流改变了方向和速度。

我们刚才看到的压力场显然行之有效——压力<b class="pn">较低</b>和<b class="pp">较高</b>的区域引导着空气绕过翼型。然而，这些区域最初究竟是如何出现的，目前仍然不清楚。让我们试着追随大自然的路径，看看这种压力分布是如何在气流中被建立和维持的。

## 翼型气流

在开始从头构建正确的压力场之前，让我们先确立任何物体周围的气流都必须遵循的两条指导原则。

首先，空气不能穿透固体壁面。一个有效的压力场要么必须在物体表面将气流完全刹停，要么必须使气流转向，沿垂直于壁面的方向流动。这意味着我们追踪的标记永远不能进入物体内部。

其次，标记的相对运动也受到限制。目前我们只关注定常条件，这意味着标记的路径不能交叉——我们期望那些若隐若现的历史轨迹永远不要相交。

让我们先关注翼型前方的压力场。在下面的演示中，我在那个前方区域创建了一个*人造*压力场，你可以用滑块来控制它：

<div data-demo="symmetric_airfoil_fvm4"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm4"></div><div data-id="symmetric_airfoil_fvm4_sl0"></div></div>

你应该很快就能明白，为了阻止靠近的空气进入物体，前方区域的压力必须是<b class="pp">正</b>的，这样才能把迎面而来的空气推开。

如果前方的<b class="pp">正压</b><button type="button" data-demo-action="symmetric_airfoil_fvm4_f0">太低</button>，空气仍会错误地穿过物体。如果该压力<button type="button" data-demo-action="symmetric_airfoil_fvm4_f1">太高</button>，到达翼型的空气团就会掉头折返，并错误地与迎面而来的空气交叉路径。只有当压力<button type="button" data-demo-action="symmetric_airfoil_fvm4_f2">恰到好处</button>时，空气团才不会穿过壁面，而且至少在物体前方，它们的路径也不会交叉。

来流越快，减速并使迎面而来的空气转向所需的推力就越大。在下面的演示中，你还可以用第二个滑块控制那股来流的<b class="air_speed">速度</b>：

<div data-demo="symmetric_airfoil_fvm5"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm5"></div><div data-id="symmetric_airfoil_fvm5_sl0"></div><div class="slider_air_speed" data-id="symmetric_airfoil_fvm5_sl1"></div></div>

对于<button type="button" data-demo-action="symmetric_airfoil_fvm5_f0">慢速气流</button>，只需一点点<b class="pp">正压</b>就<button type="button" data-demo-action="symmetric_airfoil_fvm5_f1">足以</button>阻挡迎面而来的空气；而对于<button type="button" data-demo-action="symmetric_airfoil_fvm5_f2">快速气流</button>，翼型前方的压力就必须变得<button type="button" data-demo-action="symmetric_airfoil_fvm5_f3">高得多</button>。

使给定速度的空气停下来所需的压力称为[*驻点压力*](https://en.wikipedia.org/wiki/Stagnation_pressure)，它与该速度的*平方*成正比——速率提高到原来的两倍，就需要四倍大的压力。自然地，当<button type="button" data-demo-action="symmetric_airfoil_fvm5_f4">没有气流</button>时，就不需要任何压力，因为空气不再试图穿过物体。

在前面的两个演示中，我们手动调整了压力以获得正确的结果，但在自然界中，这一过程是自行发生的——正是气流*本身*在物体前方创造了这片压力升高的区域。

当迎面而来的空气团到达翼型表面时，它们无法继续前进，但更前方的空气团仍源源不断地想要涌入这片区域。这会压缩物体附近的空气，导致前方压力升高，进而有助于让迎面而来的气流减速。

这种机制是自我平衡的——如果压力太低，推不开迎面而来的空气团，这些空气团就会进一步压缩已有空气，使压力升高；如果压力太高，它就会轻松推开来流，缓解前方区域的拥挤，使压力下降。任何波动都会迅速趋于平衡，让整个前方区域的压力达到均衡。

让我们再看一次前方<b class="pp">正</b>压的分布情况：

<div data-demo="symmetric_airfoil_fvm5a"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm5a"></div></div>

注意，<b class="pp">正压</b>并不仅仅局限于翼型紧邻的附近区域，而是向更前方延伸得很远，在远离翼型本身的地方逐渐回到静压值。

总而言之，我们有一大片从远离物体处开始、到物体表面结束的增压区域。这些压力差形成了一座压力“小山”，它不仅逐渐让迎面而来的空气减速，还引导空气转向并绕过物体流动。

看起来，借助前部的压力场，我们已经轻松地实现了阻止空气穿过物体表面的目标。不过，第二条准则——标记轨迹不相交——仍未满足：翼型上方和下方的气流违反了这一条件。

我们先试着手动修正它。在下面的演示中，你可以用滑块控制这两个区域的压力：

<div data-demo="symmetric_airfoil_fvm6"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm6"></div><div data-id="symmetric_airfoil_fvm6_sl0"></div></div>

在这些区域施加<b class="pp">正</b>压力值会让<button type="button" data-demo-action="symmetric_airfoil_fvm6_f0">问题变得更糟</button>，而<b class="pn">负</b>值则会让我们<button type="button" data-demo-action="symmetric_airfoil_fvm6_f1">更接近</button>预期的行为——在上方和下方区域，**标记**不再向不同方向偏折。不过，压力也不能<button type="button" data-demo-action="symmetric_airfoil_fvm6_f2">*过*低</button>，否则它会把**标记**拉回物体内部。

在真实气流中，这些<b class="pn">较低</b>压力的区域会自行产生，但这一现象的解释并不像前部<b class="pp">正</b>压区那么直观。通过观察当这些<b class="pn">负压</b>区域<button type="button" data-demo-action="symmetric_airfoil_fvm6_f3">缺失</button>时空气**标记**的运动情况，我们可以获得*一些*（尽管略显粗略的）理解。

在这种情况下，迎面而来的空气团不再到达翼型上方和下方的这些区域，导致原本位于那里的空气离开后出现局部稀薄。这会降低这些区域的压力，而较低的压力又会吸引周围的空气流入这些相对空旷的空间。

如果这个低压*过*负，就会有更多空气涌入，压力随之升高。如果压力不够负，这些区域又会再次变得稀薄。同样，正是气流本身构成了这个平衡系统——没有气流，就不会产生压力差。

正如我们稍后会看到的，在更极端的场景下，这种负压会更剧烈地改变气流，“缺失”空气的区域也会通过其他方式被填补；不过现在，我们先通过微调翼型后部的压力来收尾：

<div data-demo="symmetric_airfoil_fvm7"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm7"></div><div data-id="symmetric_airfoil_fvm7_sl0"></div></div>

后部适量的<b class="pp">正</b>压力可以<button type="button" data-demo-action="symmetric_airfoil_fvm7_f0">防止</button>空气团在离开翼型后互相猛烈撞击。从直觉上看，这种压力也是由气流自然产生的，因为从上下表面末端滑落的空气都会汇入同一区域，从而造成一定的压缩。

如果后部的压缩压力太低，就会有更多空气挤进来，从而进一步抬高压力。如果压力太高，就会把迎面而来的空气推开，使该区域空气减少，压力随之下降。系统再次实现自我平衡。

我刚才对这些平衡关系所做的相当非正式的描述，可以用[*纳维-斯托克斯方程*](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_equations)进行严谨的数学表述。这组方程描述了液体和气体——统称为[*流体*](https://en.wikipedia.org/wiki/Fluid)——在各种力（如重力，以及对我们而言最重要的压力）作用下的运动。

纳维-斯托克斯方程的解析求解是[*出了名的困难*](https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_existence_and_smoothness)，但借助不同复杂程度的计算机模拟，我们可以获得大量关于流体行为的洞见。

在本文中，我也使用了模拟来研究物体周围的气流。不过，这里采用的计算机模型做了相当大的简化，无法反映空气运动所涉及物理过程的*全部*丰富细节。这些*慢动作*演示旨在勾勒出空气与翼型之间精妙相互作用的大致轮廓，但我不建议你在制造适航飞机时依赖它们。

把这些注意事项交代清楚后，让我们回到对称翼型周围的压力分布。我们已经完成了对自然形成的压力场的重建，但还有一个小方面尚未考虑进去。

在前面的实验中，我让压力随时间保持恒定，以便我们专注于它的大致轮廓。在实践中，任何物体周围的高速气流所产生的压力场都会存在一定程度的不稳定性，你可以在下面的演示中看到这一点。你同样可以在任意位置放下标记，以追踪该区域的气流：

<div data-demo="symmetric_airfoil_fvm10"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm10"></div></div>

当一侧的压力积聚起来时，它会改变气流方向，而这又会再次改变压力。压力最终像秋千一样来回振荡。压力分布与气流方向再一次受制于彼此之间的相互平衡，互相影响。我们很快还会看到这类不稳定行为的其他例子。

正如我们刚才所见，压力的变化并不仅仅发生在翼型紧邻的附近，而是会延伸到距离物体本身相当远的地方。这意味着气流的速度在距离该形状很远的地方同样会受到影响。

然而，就作用在翼型上的力而言，真正起作用的只有紧贴翼型表面的压力。让我们把之前用过的两个工具请回来：显示空气如何推或“拉”翼型的<b class="arrows">表面箭头</b>，以及汇总<b class="arrows">这些力</b>最终结果的<b style="color:#5BAFA2">合力</b>箭头：

<div data-demo="symmetric_airfoil_fvm9"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm9"></div></div>

随着压力场不断波动，所产生的<b style="color:#5BAFA2">合力</b>也会随之摆动。让我们把这个力分解为两个不同的分量：一个<b class="lift">垂直</b>于气流，另一个<b class="drag">平行</b>于气流：

<div data-demo="symmetric_airfoil_fvm9a"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm9a"></div></div>

垂直于气流方向作用的力称为<b class="lift">升力</b>，沿着气流方向作用的力称为<b class="drag">压差阻力</b>，或[*形状阻力*](https://en.wikipedia.org/wiki/Parasitic_drag#Form_drag)。顾名思义，这部分阻力是由物体周围的压力分布产生的。

对于这个翼型而言，<b class="drag">压差阻力</b>非常小。虽然翼型是专门为尽量减小总阻力而设计的，但阻碍其运动的力大多来自另一个来源——我们很快就会讨论到。

请注意，随着气流波动，<b class="lift">升力</b>会上下跳动，但从时间平均来看，该<b class="lift">力</b>向上和向下的摆动最终相互抵消。在*这种*姿态下，这个翼型不会产生任何持续的升力。

这并不令人意外，因为此时整个情况是完全对称的，所以翼型上下两侧的压力在平均意义上完全平衡。不过，有一种简单的方法可以打破这种对称性。在下面的演示中，我们再次见到这个普通的对称翼型，但这一次我们可以用滑块轻轻<b class="aoa">倾斜</b>它：

<div data-demo="symmetric_airfoil_fvm20"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm20"></div><div class="slider_aoa" data-id="symmetric_airfoil_fvm20_sl0"></div></div>

<b class="aoa">滑块</b>控制的是所谓的[*迎角*](https://en.wikipedia.org/wiki/Angle_of_attack)，即物体上某条参考线（例如连接前端和后端的那条线）与来流方向之间的夹角。我在翼型的正中间标出了这个角度。

当我们<button type="button" data-demo-action="symmetric_airfoil_fvm20_f0">改变</button><b class="aoa">迎角</b>时，气流所“看到”的形状相对于来流方向就不再对称了。速度场和压力场在相互推拉中自适应调整，形成新的不对称分布。请注意，<b class="pp">高压</b>驻点的位置发生了移动，指示空气运动的小标记如今在翼型上方和下方走出了截然不同的轨迹。

如果我们把<b class="arrows">压力箭头</b>重新加回来，就可以把它们全部汇总，得到最终的<b class="lift">升力</b>和<b class="drag">压差阻力</b>。与上一个模拟相比，我把所有箭头都缩小了，以便它们能容纳在演示的边界内：

<div data-demo="symmetric_airfoil_fvm21"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm21"></div><div class="slider_aoa" data-id="symmetric_airfoil_fvm21_sl0"></div></div>

当这个对称翼型<button type="button" data-demo-action="symmetric_airfoil_fvm21_f0">向上倾斜</button>时，不对称的压力分布会产生一个将物体向上推的<b class="lift">升力</b>。相反，对于<button type="button" data-demo-action="symmetric_airfoil_fvm21_f1">向下倾斜的翼型</button>，压力会把翼型向下<b class="lift">推</b>。

自然地，我们通常关心的是向上的力；当机翼产生的<b class="lift">升力</b>等于飞机的重量时，飞机就会停留在空中，既不上升也不坠落到地面——我们终于飞起来了。

让我们画出翼型<b class="lift">升力</b>与<b class="aoa">迎角</b>之间的关系曲线——你可以在下面演示的右侧看到它。请注意，这张图展示的是经过时间平均且*稳定下来*的数值，因此你可能需要稍等片刻，让气流恢复稳定、<b class="lift">升力</b>开始在预期值附近振荡：

<div data-demo="symmetric_airfoil_fvm22"><div class="drawer_container full_width ratio_40" data-id="symmetric_airfoil_fvm22"></div><div class="slider_aoa" data-id="symmetric_airfoil_fvm22_sl0"></div></div>

显然，随着<b class="aoa">迎角</b>增大，产生的<b class="lift">升力</b>也随之增大。在另一端也是如此：更负的<b class="aoa">迎角</b>会产生更大的负升力。请注意，对于这个对称翼型，图表的正负两侧恰好互为镜像，因此我们只关注正<b class="aoa">迎角</b>。

人们可能会天真地希望，我们可以不断增大<b class="aoa">迎角</b>，从而产生越来越多的<b class="lift">升力</b>。来看看实际会发生什么：

<div data-demo="symmetric_airfoil_fvm23"><div class="drawer_container full_width ratio_40" data-id="symmetric_airfoil_fvm23"></div><div class="slider_aoa" data-id="symmetric_airfoil_fvm23_sl0"></div></div>

起初，<b class="lift">升力</b>确实会随着<b class="aoa">迎角</b>不断增大，但在某个点上<button type="button" data-demo-action="symmetric_airfoil_fvm23_f0">它进入平台期</button>。一旦超过那个*临界*迎角，<b class="lift">升力</b>就会<button type="button" data-demo-action="symmetric_airfoil_fvm23_f1">开始下降</button>，这要等到气流<button type="button" data-demo-action="symmetric_airfoil_fvm23_f2">充分发展</button>之后。

我们在这里目睹的现象称为[*失速*](https://en.wikipedia.org/wiki/Stall_(fluid_dynamics))。失速的出现限制了飞机机翼单纯靠增大迎角所能产生的最大<b class="lift">升力</b>。

请注意，当失速发生时，翼型上部的压力分布变得非常紊乱——不仅表面的<b class="arrows">压力箭头</b>在剧烈变化，该区域的整个压力场都受到了严重扰动。

让我们引入速度箭头和标记，以更直观地感受该区域里到底发生了什么：

<div data-demo="symmetric_airfoil_fvm24"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm24"></div><div class="slider_aoa" data-id="symmetric_airfoil_fvm24_sl0"></div></div>

在高迎角下，翼型上部的气流变得非常复杂。如果你在该区域<span class="click_word">点击</span><span class="tap_word">轻触</span>以放下几个标记，就会注意到空气被困在各种旋转的漩涡中，最终脱落并随其余气流飘走。

我们正在见证的是[*流动分离*](https://en.wikipedia.org/wiki/Flow_separation)，即气流的主体部分脱离表面，不再贴合其形状流动。翼型正上方复杂气流中的相互作用影响了压力场，进而*降低*了<b class="lift">升力</b>。

这里面包含了很多内容，但要理解这些效应是如何产生的，我们必须谈谈一种会影响所有流体流动的性质：黏度。

## 黏度

你可能听说过[*黏度*](https://en.wikipedia.org/wiki/Viscosity)这个词被用来描述不同液体的“黏稠度”，经典的例子就是将蜂蜜缓慢的流动与水迅速的流动进行对比。

黏度也是空气等气体的一种性质，但在我更正式地描述这个概念之前，我们先建立对黏度的直观理解，看看它是什么，以及它会对不同流体的流动产生什么影响。

在下面的演示中，流体从左侧流入，但请注意上半部分的流动比下半部分快，这一点通过箭头长度的不同体现了出来。向左拖动滑块会降低流体的<b class="viscosity">黏度</b>，向右拖动滑块则会增大<b class="viscosity">黏度</b>：

<div data-demo="fdm1"><div class="drawer_container ratio_50 full_width" data-id="fdm1"></div><div class="slider_viscosity" data-id="fdm1_sl0"></div></div>

虽然拖动滑块时可以看到箭头发生一些变化，但你大概也同意，对于这种流动来说，基于箭头的直观展示并不算理想。让我们为这种流动加上基于颜色的<b><span class="speed_gradient">速度分布可视化</span></b>：

<div data-demo="fdm2"><div class="drawer_container ratio_50 full_width" data-id="fdm2"></div><div class="slider_viscosity" data-id="fdm2_sl0"></div></div>

现在我们可以看到<b class="viscosity">黏度</b>是如何混合流体不同区域之间的速度差异的。对于<button type="button" data-demo-action="fdm2_f0">高黏度流体</button>，这种混合行为非常容易扩散开来，两层流体原本截然不同的速度会很快趋于平均。

在<button type="button" data-demo-action="fdm2_f1">较低黏度</button>下，这两层速度不同的流体仍会保持相当明显的分界。如果你把黏度调得<button type="button" data-demo-action="fdm2_f2">足够低</button>，甚至会注意到，过一会儿流动中会出现一些有趣的波状现象——我们很快就会回头讲到这些。

所有这些混合行为可能会让你想起[*扩散*](https://en.wikipedia.org/wiki/Diffusion)过程：某种物理量（例如温度或浓度）会随时间逐渐变得均匀。让我们看看基本扩散的实际效果。在下面的模拟中，我在瓶子里装了一半<b style="color:#DC827B">染红的水</b>，另一半装了<b style="color:#89B3CD">染蓝的水</b>。滑块可以让你控制<b class="time_speed">时间流速</b>：

<div data-demo="bottle"><div class="drawer_container ratio_30 full_width" data-id="bottle"></div><div class="slider_time_speed" data-id="bottle_sl0"></div></div>

随着<button type="button" data-demo-action="bottle_f0">时间推移</button>，两层之间原本清晰的分界会越来越模糊，最终完全消失。显然，不同<b style="color:#DC827B">颜色的</b><b style="color:#89B3CD">染料</b>的扩散，与我们在前面例子中看到的速度平均化之间存在一定的相似性。

在我们的流动演示中，<b class="viscosity">黏度</b>似乎控制着速度的扩散。更精确地说，<b class="viscosity">黏度</b>控制的是[*动量*](https://en.wikipedia.org/wiki/Momentum)的扩散，而动量是速度*与*质量的乘积。我们正在考察的这些简化流体具有大致恒定的密度，因此每个等体积的流体微团都具有相同的质量。所以，如果这样更好理解，每当你看到“动量”这个词时，都可以把它想成速度；不过在更复杂的情境下，这两者的区别就会变得重要。

让我再把之前的流动模拟放出来一次：

<div data-demo="fdm3"><div class="drawer_container ratio_50 full_width" data-id="fdm3"></div><div class="slider_viscosity" data-id="fdm3_sl0"></div></div>

你大概已经注意到，随着流动向右推进，这片混合区域的范围也在不断增大。当动量不同的流体区域首次相遇时，它们几乎没有时间相互平均，混合程度微乎其微。随着时间推移，这些流体区域得以进一步趋于平均，就像两层不同颜色的染色水随时间推移而混合得越来越充分一样。

然而，在时间流逝的同时，这些流体微团也在*继续向前运动*，因此更充分的混合发生在更靠右的位置。下游区域有更长的时间进行混合与平均，所以右侧可见的混合区厚度也更大。

<b class="viscosity">黏度</b>越高，混合区域的范围增长得越快。这让我们能够把工作定义表述得更精确——<b class="viscosity">黏度</b>控制的是动量扩散的*速率*。

到目前为止，我们只观察了水平分层整齐的流动，但<b class="viscosity">黏度</b>会在*任意*两个流体区域之间平均动量。在下面的演示中，你可以亲眼看到<b class="viscosity">黏度</b>如何影响[*涡旋*](https://en.wikipedia.org/wiki/Vortex)中流体的旋转运动：

<div data-demo="fdm4"><div class="drawer_container ratio_50 full_width" data-id="fdm4"></div><div class="slider_viscosity" data-id="fdm4_sl0"></div></div>

请注意，在<button type="button" data-demo-action="fdm4_f0">高黏度</button>下，任何速度差异都会非常迅速地被消弭殆尽；但在<button type="button" data-demo-action="fdm4_f1">低黏度</button>下，这种旋转运动可以持续相当长的时间。

<b class="viscosity">黏度</b>具有阻尼或平滑作用，使得速度场中很难维持任何剧烈的变化。让我们看看这会如何影响物体在不同黏度流体中的运动。在下面的演示中，我们将一块极<b class="plate">薄的板</b>直接置于来流中，并追踪其附近的速度场，同时可以调节流体的<b class="viscosity">黏度</b>：

<div data-demo="fdm5"><div class="drawer_container ratio_50 full_width" data-id="fdm5"></div><div class="slider_viscosity" data-id="fdm5_sl0"></div></div>

在<button type="button" data-demo-action="fdm5_f0">高黏度</button>下，<b class="plate">薄板</b>周围会出现一大片减速区，但在物体后方又会相当快地恢复速度。在<button type="button" data-demo-action="fdm5_f1">较低黏度</button>下，周围的减速区要小得多，但会向<b class="plate">薄板</b>后方延伸得远得多。而在<button type="button" data-demo-action="fdm5_f2">极低黏度</button>下，我们再次看到了一些更不寻常的行为，稍后我们就会回来讨论。

从深色区域可以很容易看出，紧贴<b class="plate">薄板</b>表面的流体根本没有移动——它黏附在了那个表面上。壁面处静止的流动与外侧运动的流动之间的这种速度差，会随时间推移被<b class="viscosity">黏度</b>平滑掉，就像前面两层不同流体之间的流动发生混合一样。

和之前一样，<b class="viscosity">黏度</b>越高，速度平均化的过程就越快，混合区域的范围也越广。这种平均效应不仅改变流体的速度，也会影响薄板本身。在某种意义上，<b class="viscosity">黏度</b>也试图让<b class="plate">薄板</b>表面的速度变得更接近周围流动的速度。

黏度使流动想要拉着<b class="plate">薄板</b>一起走，从而产生一种试图将物体表面滑移带走的[*剪切力*](https://en.wikipedia.org/wiki/Shear_force)。其净效应是，黏度会产生额外的阻力，称为[*表面摩擦阻力*](https://en.wikipedia.org/wiki/Skin_friction_drag)，它会试图减慢任何在流体中运动的物体。

所有这些效应都凸显了为什么高黏度流体感觉“稠厚”。黏度不仅会迅速抹平任何局部的速度差异，使流体难以顺畅流动，还会抑制物体在其中的运动——你大概体会过在蜂蜜罐里搅动勺子有多费力。

任何流体的流动中都存在微小的随机扰动。在高黏度流体中，这些变化会很快消散，因此其运动很少显得杂乱无章。低黏度流体的阻尼效果没那么强，这些扰动就可能被放大，从而形成振荡模式。我们在之前的模拟中已经瞥见过它们，下面还有另一个例子：

<div data-demo="fdm10"><div class="drawer_container ratio_50 full_width" data-id="fdm10"></div><div class="slider_viscosity" data-id="fdm10_sl0"></div></div>

在较低黏度下，流动会变得<button type="button" data-demo-action="fdm10_f0">波动明显</button>。这些[*不稳定性*](https://en.wikipedia.org/wiki/Kelvin%E2%80%93Helmholtz_instability)发生在速度不同的流体区域的边界处，例如薄板后方缓慢的尾流与外侧快速流动的接触地带。在这些区域里，慢速流动哪怕只是微小的随机侵入进入快速流动中，也可能被放大并像波浪一样翻卷起来。

在讨论空气绕翼型的运动时，我们已经看到气流、压力场和物体形状是如何相互影响的。这些相互作用在本质上可能是相当动态的，速度分布和压力分布在永无止境的主导权争夺中来回摆动。

在下面的演示中，我们可以看到这些博弈的一个更富戏剧性的例子：根据<b class="viscosity">黏度</b>的不同，流经<b style="color:#888">灰色立方体</b>周围的流动会呈现出许多不同的形态：

<div data-demo="fdm9"><div class="drawer_container ratio_50 full_width" data-id="fdm9"></div><div class="slider_viscosity" data-id="fdm9_sl0"></div></div>

在极<button type="button" data-demo-action="fdm9_f0">高黏度</button>下，流动完全稳定；但随着<button type="button" data-demo-action="fdm9_f1">黏度降低</button>，它开始有规律地左右摆动，并在此过程中不断发生[*涡旋脱落*](https://en.wikipedia.org/wiki/Vortex_shedding)。到了<button type="button" data-demo-action="fdm9_f2">极低黏度</button>时，这种运动会变得更加杂乱。

虽然我没法在这里轻易模拟出来，但随着黏度进一步降低，流动[可能会发展出](https://www.youtube.com/watch?v=c8zKWaxohng)完全成熟的[*湍流*](https://en.wikipedia.org/wiki/Turbulence)，其中不同尺度上都会出现高度不规则且混沌的混合运动。湍流与[*层流*](https://en.wikipedia.org/wiki/Laminar_flow)形成对比——在层流中，相邻的流体区域以有序的方式彼此滑过，没有任何多变的波动。

尽管我们把大部分注意力都放在了<b class="viscosity">黏度</b>（通常用希腊字母 **μ** 表示）上，但流动的总体行为还取决于它的速度 **u**、密度 **ρ**，以及流动所涉及的物体或容器的尺寸 **L**。这些参数通过[*雷诺数*](https://en.wikipedia.org/wiki/Reynolds_number) **Re** 联系在一起：

<div class="equation"> Re = <span class="equation_frac"> <span>ρ · u · L</span> <span class="equation_div_symbol">/</span> <span class="equation_div_bottom">μ</span> </span> </div>

具有相同雷诺数的流动会表现出相似的行为。这意味着，如果我们把障碍物尺寸 **L** 增大一倍，同时把流速 **u** 减半，雷诺数不会改变，流动的特性也不会改变——它仍会表现出同样平滑或振荡的运动。

雷诺数还可以“预测”湍流的发生。当我们提高流速 **u**，或降低黏度 **μ** 时，雷诺数会升高。当它达到足够高的数值时，就很可能出现湍流。

让我们量化一下不同流体之间的黏度差异。具体数值对我们来说并没有那么重要，不过为了稍微正式一点，黏度的单位是帕斯卡·秒，即 **Pa·s**。为了使用更便于阅读的数字，下表采用毫帕斯卡·秒，即 **mPa·s**：

<table><tr><td class="item_material">蜂蜜</td><td class="item_index">~10000 <span class="item_unit">mPa·s</span></td></tr><tr><td class="item_material">橄榄油</td><td class="item_index">~100 <span class="item_unit">mPa·s</span></td></tr><tr><td class="item_material">水</td><td class="item_index">1.0 <span class="item_unit">mPa·s</span></td></tr><tr><td class="item_material">空气</td><td class="item_index">0.018 <span class="item_unit">mPa·s</span></td></tr></table>

这些数值是在 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">68 °F</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">20 °C</button> 下测得的，但像油这样的许多流体在温度升高时黏度会显著降低。正如预期的那样，蜂蜜的黏度远远高于水。与水相比，空气的黏度还要低大约 50 倍，但即便是如此低的黏度，也会对气流及其与固体壁面的相互作用产生影响。

要理解空气这类气体中的黏度是如何产生的，我们必须再次回到粒子的世界。到目前为止，我们一直是在远处观察它们，在移动的粒子群中几乎难以察觉单次碰撞。这一次，我们要近距离观察这些相互作用。

在下面的演示中，你可以体验一个简化模拟，观察<b class="molecule1">两个</b><b class="molecule2">分子</b>在空间中的碰撞。每个分子都代表氮气或氧气——这两种元素构成了空气的绝大部分，而且在正常条件下，每个分子都由两个原子组成。

你可以拖动<b class="molecule1">橙色粒子</b>，一旦松手，我就会自动瞄准，让它撞上<b class="molecule2">蓝色粒子</b>。<b class="molecule1">橙色分子</b>的速率是<b class="molecule2">蓝色分子</b>的四倍：

<div data-demo="lennardjones"><div class="drawer_container ratio_60 full_width" data-id="lennardjones"></div></div>

请注意，碰撞之后，变慢的是<b class="molecule1">橙色分子</b>，变快的是<b class="molecule2">蓝色分子</b>。在这个演示中，两个粒子质量相同且发生正碰，所以它们最终只是简单地交换了速度。

更一般地说，质量不同且以不同角度相撞的粒子，会交换一定量的动量。回想一下，粒子越重，或者运动得越快，它的动量就越大。

让我们看看这种行为最终如何影响大量分子的平均速度。在下面这个<b class="time_speed">已暂停</b>的演示中，空气分子被分成了两个不同的部分。<b style="color:#1294D1">蓝色区域</b>的空气速度高于<b style="color:#E72016">红色区域</b>的空气，这一点可以从表示这两个区域<b class="arrows">平均速度</b>的黑色箭头中看出来。当你拖动滑块让<b class="time_speed">时间流逝</b>时，注意观察<b class="arrows">这些平均值</b>会发生什么变化：

<div data-demo="particles14"><div class="drawer_container ratio_100" data-id="particles14"></div><div class="slider_time_speed" data-id="particles14_sl0"></div><div data-id="particles14_sl1"></div></div>

一开始，<b style="color:#1294D1">这两个</b><b style="color:#E72016">区域</b>的<b class="arrows">平均速度</b>有明显差异；但当来自<b style="color:#1294D1">蓝色区域</b>的快速粒子流进较慢的<b style="color:#E72016">红色区域</b>，而来自<b style="color:#E72016">红色区域</b>的慢速粒子进入较快的<b style="color:#1294D1">蓝色区域</b>、平衡了最初的速度差异时，它们会很快趋于一致。

此外，一些较快的粒子会与<b style="color:#E72016">红色区域</b>中较慢的粒子发生碰撞，而一些较慢的粒子也会与来自<b style="color:#1294D1">上方</b>的较快粒子发生碰撞。较快的粒子会损失部分较高的动量，而较慢的粒子则会获得部分动量。所有这些效应都会“稀释”这两个区域之间的一部分平均速度差异。

你可能还记得，之前观察流体绕过平板流动时，紧贴平板表面的流体完全没有移动，因为它黏附在了表面上。让我们来看看这种行为在微观尺度上是如何产生的。

在下面的演示中，我们观察的是紧邻<b style="color:#999">物体表面</b>的常见空气粒子。为了便于追踪，我将<b style="color:#999">该表面</b>附近的部分粒子做了<b class="box_size">高亮标记</b>：

<div data-demo="particles12"><div class="drawer_container ratio_100" data-id="particles12"></div><div class="slider_time_speed" data-id="particles12_sl0"></div></div>

在极高的放大倍率下观察时，这个<b style="color:#999">表面</b>与几乎所有表面一样，并非绝对光滑，而是存在各种峰谷起伏。撞击这些凹凸不平处的粒子会被大致反弹到随机的方向。一些倒霉的分子甚至可能在这些局部缝隙中滞留一会儿。

在靠近<b style="color:#999">表面</b>的地方，与峰谷的随机碰撞使粒子无法朝*任何*方向形成宏观推进。紧贴壁面处的气流平均速度大致为零。粒子与<b style="color:#999">表面</b>之间的一些分子相互作用也会阻止流体移动。

这种黏附行为被称为[*无滑移条件*](https://en.wikipedia.org/wiki/No-slip_condition)，对于我们日常生活中遇到的大多数典型流体流动都成立。只有在大气层上层极度稀薄的气体，或者微观毛细管中的流动等极端条件下，这一假设才可能不再适用。

让我们最后一次离开粒子的世界，看看这两种效应如何发挥重要作用，影响任何物体表面附近的气流。

## 边界层

让我们再看一次置于来流流体中的<b class="plate">薄板</b>：

<div data-demo="fdm7"><div class="drawer_container ratio_50 full_width" data-id="fdm7"></div></div>

从这个更宏观的视角来看，很难看清流体是如何与<b class="plate">薄板</b>表面相互作用的，因为黏度的影响仅限于靠近该表面的区域。让我们把注意力集中在<b class="plate">薄板</b>顶部我用<span class="dashed">虚线</span>框出的那一小块区域上。以下是该区域的放大视图：

<div data-demo="boundary1"><div class="drawer_container ratio_30 full_width" data-id="boundary1"></div></div>

我们可以再次看到，由于无滑移条件，<b class="plate">壁面</b>处的速度为零，然后它<b><span class="speed_gradient">逐渐增大以接近</span></b>远离表面处的流动速度。我们在这里看到的现象就是[*边界层*](https://en.wikipedia.org/wiki/Boundary_layer)，它覆盖了物体<b class="plate">表面</b>与基本不受物体存在影响的“外部”流动之间的区域。

因为边界层内的速度是平缓地接近外部流动的速率的，所以它并没有一个明确定义的终点。一种常见的约定是，当速率达到远离<b class="plate">固体表面</b>的周围流动速率的 99% 时，边界层就结束了。让我用一条<b class="boundary">虚线</b>在流动中可视化这一边界：

<div data-demo="boundary2"><div class="drawer_container ratio_30 full_width" data-id="boundary2"></div></div>

随着我们随流体沿着薄板向前移动，黏度不断将速度差异平均化，使边界层变得越来越厚——这与我们在更大尺度上看到的流体在高黏度下绕过物体时的情况相似。

让我们更精确地量化边界层内的速率分布。在下面的演示中，我把速度箭头重新加了回来。然后我用一条细线将这些箭头的末端连接起来，以显示沿<b class="plate">表面</b>该位置处的速度*剖面*：

<div data-demo="boundary3"><div class="drawer_container ratio_30 full_width" data-id="boundary3"></div></div>

注意，一开始靠近壁面的速度几乎呈线性增长，随后平缓地收拢，直至达到外部气流的速率。表面附近的速度剖面具有一定的陡峭程度，我用<b class="steepness">白色点线</b>来表示。这条线决定了该处的表面摩擦阻力大小——<b class="steepness">这条线</b>越贴近<b class="plate">表面</b>（即越水平），表面摩擦阻力就越大。

随着速度差异变得不再那么剧烈，黏度试图拖着表面随流动一起移动的力也会减小。在演示所示的条件下，表面摩擦阻力会随着距离增加而减小。

到这里，希望你已经对黏度如何影响物体表面附近的气流有了直观的理解。从前面的讨论中，你可能还记得压力差异也会影响气流的行为：空气微团在爬上<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd,#E5432E">压力升高</span></b>的“山坡”时会减速，而在滑下<b><span class="gradient_word" style="--colors:#E5432E,#dddddd,#3F90CD">压力降低</span></b>的“下坡”时会加速。

在我们之前演示的边界层流动中，所考察区域内的压力分布大致是恒定的。下面让我们看看改变压力时，气流会发生怎样的变化。

在下方演示的上半部分，我们看到的是与前面完全相同的速度视图。在下半部分，你可以看到边界层内的压力分布，并可以使用下方的滑块来改变它。

<div data-demo="boundary4"><div class="drawer_container ratio_60 full_width" data-id="boundary4"></div><div data-id="boundary4_sl0"></div></div>

如果边界层内沿流动方向的压力<button type="button" data-demo-action="boundary4_f0">降低</button>，我们称压力梯度为*顺压*的。<b><span class="gradient_word" style="--colors:#E5432E,#dddddd,#3F90CD">顺压梯度</span></b>会加速空气，并且由于这种加速抵消了黏度造成的减速，边界层不会增长得那么快。

当边界层内沿流动方向的压力<button type="button" data-demo-action="boundary4_f1">升高</button>时，我们称压力梯度为*逆压*的。<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd,#E5432E">逆压梯度</span></b>会*逆着*空气的运动方向施加推力。在远离<b class="plate">表面</b>的地方，空气有足够的动量，因此逆压只是让气流减速。然而，在靠近<b class="plate">表面</b>的地方，边界层内的气流本来就慢，因此反向推动的<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd,#E5432E">逆压梯度</span></b>甚至可能使气流方向发生逆转。

当边界层内的气流发生逆转时，我们说边界层发生了*分离*。这个反向流动的区域会形成某种楔形结构，将剩余的气流从<b class="plate">表面</b>抬离。

让我们从边界层的细节中退后一步，看看我们学到的东西如何对应翼型周围的气流行为。让我再次调出最初把我们引到这里来的那个演示：

<div data-demo="symmetric_airfoil_fvm24a"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm24a"></div><div class="slider_aoa" data-id="symmetric_airfoil_fvm24a_sl0"></div></div>

当我们沿着翼型表面移动时，前方驻点处的<b class="pp">高压</b>会逐渐降低，在曲面“峰顶”附近达到<b class="pn">最小值</b>。在这一过渡区域内，<b><span class="gradient_word" style="--colors:#E5432E,#dddddd,#3F90CD">压力梯度是顺压的</span></b>，这种分布对我们有利——边界层会很好地附着在表面上。

然而，当空气到达<b class="pn">最低压力</b>的“谷底”后，它必须开始重新往上爬升，以达到翼型后部<b class="low_pp">略微为正</b>的压力。当<b class="aoa">迎角</b>取<button type="button" data-demo-action="symmetric_airfoil_fvm24a_f0">较小的值</button>时，空气需要爬出的这个压力“低谷”并不深，<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd,#E5432E">逆压梯度</span></b>也不算强，因此边界层仍保持附着。

随着我们<button type="button" data-demo-action="symmetric_airfoil_fvm24a_f1">增大</button>翼型的<b class="aoa">迎角</b>，上表面的压力变得<b class="low_pn">越来越</b><b class="pn">低</b>。当迎角达到<button type="button" data-demo-action="symmetric_airfoil_fvm24a_f2">更高角度</button>时，<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd,#E5432E">逆压梯度</span></b>变得如此之强，以至于<button type="button" data-demo-action="symmetric_airfoil_fvm24a_f3">最终</button>使边界层内的气流发生逆转，从而产生分离。让我们近距离观察这一区域，看看分离区域中的速度箭头是如何指向相反方向的：

<div data-demo="symmetric_airfoil_fvm25"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm25"></div></div>

如果你<span class="click_word">点击</span><span class="tap_word">轻触</span>模拟区域的右下角添加**标记**，你会注意到其中许多标记都在*逆着*主气流运动——边界层和气流已经分离了。

我们很快就会回到对翼型的观察，但在此之前，边界层的世界里还有几件事需要收个尾。

我们迄今为止看到的边界层都是*层流*的——具有不同速度的流体层有序地彼此叠合着流动。然而，在更高的流速和更长的距离下，或者在高雷诺数下，边界层内的流动会转变为*湍流*：

<div data-demo="fdm8"><div class="drawer_container ratio_50 full_width" data-id="fdm8"></div></div>

请注意，你在这里看到的只是对湍流边界层非常简化的模拟。湍流本质上是三维的，它包含各种不同尺度且不断演化的结构，要精确计算这些结构需要极其庞大的计算量。幸运的是，你可以找到许多展示湍流边界层的[计算机](https://www.youtube.com/watch?v=Wr984EOmNaY)[模拟](https://www.youtube.com/watch?v=wXsl4eyupUY)和[真实流动](https://www.youtube.com/watch?v=e1TbkLIDWys)视频。

虽然我们之前看到的层流边界层呈现出非常有序的流动，但湍流边界层却非常混乱，大小不一的漩涡使流动非常迅速地混合在一起。从层流到湍流边界层的转捩是自发发生的，但对于给定的流速，转捩的位置取决于表面粗糙度、边界层外流动的稳定程度以及是否存在压力梯度。

在任意给定时刻，湍流边界层内的速度剖面都是非常不稳定的，但可以对其进行时间平均以获得平均速率分布。让我们比较一下<b style="color:#4A9ABA">层流</b>和<b style="color:#DA882D">湍流</b>边界层的*时间平均*剖面：

<div data-demo="laminar_turb_comparison"><div class="drawer_container ratio_60" data-id="laminar_turb_comparison"></div></div>

在<b style="color:#DA882D">湍流</b>边界层的动态模拟中，我们看到靠近<b class="plate">表面</b>的较慢气流迅速与上方区域的气流混合。这会拖慢那些较快的区域，因此我们必须离<b class="plate">表面</b>更远，这些缓慢的侵入气流才不会再影响流动。正因如此，<b style="color:#DA882D">湍流</b>边界层比<b style="color:#4A9ABA">层流</b>边界层更厚，增长得也更快。

另一方面，强烈的<b style="color:#DA882D">湍流</b>混合使高速的外部气流得以靠近物体，因此与<b style="color:#4A9ABA">层流</b>情况相比，<b style="color:#DA882D">湍流</b>情况下<b class="plate">表面</b>附近整体速度剖面的增长要快得多——我用<b class="steepness">白色点线</b>标示出了这一点。

回想一下，物体<b class="plate">表面</b>处速度剖面越水平，表面摩擦阻力就越大——<b style="color:#DA882D">湍流</b>边界层的表面摩擦阻力高于<b style="color:#4A9ABA">层流</b>边界层。尽管要付出摩擦力增大的代价，但<b style="color:#DA882D">湍流</b>边界层往往是有益的。

由于靠近表面处的速度更高，湍流边界层对<b><span class="gradient_word" style="--colors:#3F90CD,#dddddd,#E5432E">逆压梯度</span></b>的抵抗能力更强，可以在物体表面上保持更长距离的附着。

对于某些物体，比如高尔夫球，它们会刻意通过在表面制造小凹坑使其变得粗糙，从而使边界层变为湍流；这样延迟的分离也会降低由压力分布不均引起的<b class="drag">压差阻力</b>。这种阻力降低所带来的收益远远超过了表面摩擦阻力的增加，使得有凹坑的高尔夫球比同等条件下的光滑球飞得更远。

对于翼型而言，湍流边界层能够延迟气流分离，这有助于在更高的迎角下防止失速；但在正常巡航条件下，增加的表面摩擦阻力会成为一个显著的缺点。对于典型条件下的许多气动外形来说，表面摩擦阻力是这些物体所受总阻力的主要来源。

正如我们所看到的，增大翼型的迎角会让升力不断增长，直到达到某个极限；此时边界层会在上表面的大部分区域发生分离。只要保持在这个极限以下，对称翼型就能安全地产生升力。

然而，谈到<b class="aoa">迎角</b>和<b class="lift">升力</b>时，翼型这种形状在产生<b class="lift">升力</b>的能力上并不算特别独特。大多数简单的细长形状以一定的<b class="aoa">迎角</b>置于气流中时，都能产生<b class="lift">升力</b>。在下面的演示中，你可以<b class="aoa">倾斜</b>一块<b class="cross_section">平板</b>，看看它周围的压力场所施加的力：

<div data-demo="plate_fvm1"><div class="drawer_container full_width ratio_60" data-id="plate_fvm1"></div><div class="slider_aoa" data-id="plate_fvm1_sl0"></div></div>

你可能会惊讶地发现，在较小的<b class="aoa">迎角</b>下，这块平板同样能产生<b class="lift">升力</b>。类翼型的形状并不是产生<b class="lift">升力</b>的必要条件。毕竟，有着平坦机翼的纸飞机也飞得很好。<b class="lift">升力</b>只是气流形成并维持的压力分布所带来的结果。

尽管在有一定迎角时不需要复杂的形状就能产生升力，但经过精心设计的翼型往往能在更低的阻力下产生更大的升力。在本文的最后一部分，我们将探讨翼型形状的其他变化会如何影响它的特性。

## 翼型的形状

让我们回到此前一直在操作的简单对称翼型。不过这一次，我们可以用滑块来控制它的<b style="color:#777">厚度</b>：

<div data-demo="symmetric_airfoil_fvm11"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm11"></div><div data-id="symmetric_airfoil_fvm11_sl0"></div></div>

注意，随着我们增加翼型的<b style="color:#777">厚度</b>，该形状上下部分的压力会变得更<b class="pn">负</b>。对于这个处于 0° 迎角下的对称翼型来说，改变厚度除了增加<b class="drag">压差阻力</b>之外，并没有改变太多其他东西。

然而，如果我们打破形状的对称性，就可以利用这种对厚度的依赖性，让翼型一侧的<b class="pn">负</b>压大于另一侧。在下面的演示中，你可以用滑块控制翼型上表面的“厚度”：

<div data-demo="symmetric_airfoil_fvm12"><div class="drawer_container full_width ratio_60" data-id="symmetric_airfoil_fvm12"></div><div data-id="symmetric_airfoil_fvm12_sl0"></div></div>

注意，不对称的形状会产生不对称的压力分布，最终在不改变迎角的情况下也能产生<b class="lift">升力</b>。对这个形状稍加调整，我们就终于重现了本文开头在飞机上见到的那种不对称形状。

自然地，当它与不断增大的<b class="aoa">迎角</b>相结合时，这种翼型会产生更大的<b class="lift">升力</b>，直到最终达到失速条件：

<div data-demo="airfoil_fvm2"><div class="drawer_container full_width ratio_40" data-id="airfoil_fvm2"></div><div class="slider_aoa" data-id="airfoil_fvm2_sl0"></div></div>

虽然对称翼型有时会用在经常需要倒飞的特技飞机上，但大多数常规飞机使用的都是不对称翼型。

通过改变<b class="aoa">迎角</b>或改变物体形状来产生<b class="lift">升力</b>，其背后的机制归根结底是相同的——我们都是在改变物体表面相对于来流的位置和朝向。气流会通过改变速度和压力分布来做出反应，由此产生的压力场便在物体上施加了力。

这意味着我们在设计翼型形状时有很大的灵活性，只要所产生的压力分布能够满足设计目标——在尽可能减小阻力的同时获得一定的升力。

例如，在某些应用中，尽可能减小湍流边界层造成的表面摩擦阻力至关重要。一些*层流翼型*通过调整外形来实现这一点，将<b class="pn">负压</b>的“低谷”向翼型后方推移：

<div data-demo="airfoil_fvm4"><div class="drawer_container full_width ratio_60" data-id="airfoil_fvm4"></div><div class="slider_aoa" data-id="airfoil_fvm4_sl0"></div></div>

前端与最低压力点之间的<b><span class="gradient_word" style="--colors:#E5432E,#dddddd,#3F90CD">顺压梯度</span></b>在翼型表面延伸了更长的距离，这至少在原理上有助于让边界层保持层流状态，从而保持较低的表面摩擦。

注意，即便是这种非同寻常的翼型，也依然有着圆润的前端和尖锐的后端。圆润的前端有助于空气在不同<b class="aoa">迎角</b>下顺畅地绕过该区域，而尖锐的后端则通过避免气流分离来减小压差阻力。

翼型周围气流的速度也是形状设计中的考量因素之一。让我们借助<b><span class="speed_gradient">不同的颜色</span></b>和**标记**，来看看简单不对称翼型周围气流的速率分布：

<div data-demo="airfoil_fvm3"><div class="drawer_container full_width ratio_60" data-id="airfoil_fvm3"></div><div class="slider_aoa" data-id="airfoil_fvm3_sl0"></div></div>

从更明亮的颜色可以看出，翼型上方的气流比来流更快。原本在同一条线上出发的标记，在滑离翼型时不再保持同样的队形——上方的标记跑得更靠前。在<b class="aoa">迎角</b>取值<button type="button" data-demo-action="airfoil_fvm3_f0">更大</button>时，这一点尤为明显。

上方气流的这种加速也成了翼型设计中的另一项考量。虽然商用客机的飞行速度不会超过音速，但翼型上方加速后的气流*确实可能*突破这一屏障。这会产生激波，有时甚至可以[在飞行中看到](https://www.youtube.com/watch?v=HekbC6Pl4_Y)。现代客机采用[超临界翼型](https://en.wikipedia.org/wiki/Supercritical_airfoil)，通过精心控制机翼周围的气流速度来减弱这些会产生阻力的激波。

专为*超*音速飞行设计的飞机使用的是[*超音速翼型*](https://en.wikipedia.org/wiki/Supersonic_airfoils)，其形状与我们前面看到的大不相同。这类翼型轮廓较薄，前缘尖锐而非圆润。[*超音速*](https://en.wikipedia.org/wiki/Supersonic_speed)气流比我们在本文中探讨的情况要复杂得多，因为密度和温度的变化会成为影响气流行为的重要因素。

如今使用的许多翼型都是为其所服务的飞机专门设计的。此外，这种横截面形状可能会沿机翼长度方向发生变化。真实的飞机是三维的，[机翼的整体形状](https://en.wikipedia.org/wiki/Wing_configuration)也会显著影响飞机的升力和阻力，但归根结底，所有产生的力都是气流与物体相互作用的结果。

## 延伸阅读与观看

约翰·安德森（John Anderson）的[《空气动力学基础》（Fundamentals of Aerodynamics）](https://www.mheducation.com/highered/product/fundamentals-aerodynamics-anderson/1264151926.html)是一本写得非常出色的空气动力学教材。在长达一千多页的篇幅里，作者对流体的运动及其与置于流动中的物体之间的相互作用进行了经典的阐述。

道格·麦克莱恩（Doug McLean）的[《理解空气动力学》（Understanding Aerodynamics）](https://www.wiley.com/en-us/Understanding+Aerodynamics%3A+Arguing+from+the+Real+Physics-p-9781119967514)是一本极佳的教材，它采用了另一种方式，借助物理推理来解释空气动力学现象。对我而言，这本书最杰出的成就在于指出许多关于升力来源的流行解释要么是错误的，要么仅仅基于数学上方便的定理。作者的[视频讲座](https://www.youtube.com/watch?v=QKCK4lJLQHU)概述了其中的一些常见误区。

在本文中，我使用[*计算流体动力学*](https://en.wikipedia.org/wiki/Computational_fluid_dynamics)来模拟不同物体周围的气流。作为这些方法的通俗入门，我很喜欢托尼·萨阿德（Tony Saad）关于该主题的[系列讲座](https://www.youtube.com/playlist?list=PLEaLl6Sf-KIC7oet7zvNfW03aocrIq-s4)。如果你想要另一种稍微严谨一些的切入方式，洛雷娜·巴巴（Lorena Barba）制作了[《纳维-斯托克斯方程 12 步入门》（12 steps to Navier-Stokes）](https://lorenabarba.com/blog/cfd-python-12-steps-to-navier-stokes/)。该网站还配有[视频讲座](https://www.youtube.com/playlist?list=PL30F4C5ABCE62CB61)。

最后，YouTuber [braintruffle](https://www.youtube.com/@braintruffle/videos) 制作了一系列[精美的视频](https://www.youtube.com/playlist?list=PLMoTR49uj6ld32zLVWmcGXaW7w2ey7Vh4)，从量子尺度上的流体行为出发，逐步构建出越来越抽象、也更适用于实际应用的模型。这些视频里充满了关于流体力学的有趣见解，单是视觉效果就非常值得一看。

## 结语

如果你坐在飞行的飞机上，望向窗外瞥一眼机翼，通常很难看出那里正发生着什么。然而，就在那片清澈透明的空气中，看不见的气流维持着起伏变化的压力场，而升力的隐藏源头正蕴含于此——它克服重力的伟力，让飞机安全地保持在空中。

自人类首次飞行以来，如今我们已经掌握了翱翔天际的艺术：顺着我们的意愿引导气流，借助压力和速度等物理量来指导设计。这些触手可及的概念，归根结底不过是数十亿个没有生命的空气粒子不断运动、碰撞的宏观体现，它们仿佛默契协作一般，共同拼凑出我们所需的力。

希望这次对翼型更深入的技术探讨，没有削弱你对飞行这一伟大壮举的赞叹。或许恰恰相反，在看清所有部分是如何严丝合缝地拼合在一起后，你会觉得整件事变得更加神奇。

# 月球

在地球周围广袤无垠的太空中，月球是我们最近的天体邻居。它的表面周期性地被光芒充满，又被黑暗吞噬，在我们头顶的天空中不断变化，却始终可靠如初。

在本文中，我们将了解月球以及它绕地球运行的轨迹。不过，要想亲身体验这段旅程，我们必须亲自走进太空。

先来看看从太空中观测到的、在阳光照耀下熠熠生辉的月球。你可以拖动它来改变视角，也可以使用滑块来控制<b class="time_scrub">日期和时间</b>：

<div data-demo="moon1"><div class="drawer_container ratio_100" data-id="moon1"></div><div class="long_slider" data-id="moon1_sl0"></div></div>

在这个方便的视角下，我们可以自由平移相机，从不同角度欣赏月球及其壮观的环形山和山脉。遗憾的是，在日常生活中，我们并没有这样的行动自由——月球沿着自己的路径在昼夜的天空中漫游。

我们可以在下方模拟这段轨迹，看到月球当前在天空中的位置。你可以拖动这幅全景图来调整视线方向——这样就能看到地平线上下广阔的天空。通过拖动滑块，你可以亲眼看到月球在天空中的位置在当地时间的<b class="color_date">日期</b>和<b class="color_time">小时</b>推移下如何变化。随着月球在天空中的位置移动，小箭头会指引你找到它。

你还可以拖动右下角地球仪上的<b class="observer">小人</b>，查看地球上该位置所看到的天空是什么样子。如果浏览器允许，<span class="click_word">点击</span><span class="tap_word">轻触</span> <span class="locate_icon"></span> 按钮会自动将<b class="observer">小人</b>放到你当前所在的位置。此刻这些内容可能看起来有些令人不知所措，但我们最终会看清所有这些元素是如何关联在一起的：

<div data-demo="sky1"><div class="split_container big_small"><div class="drawer_container" data-id="sky1"></div><div class="drawer_container ratio_100" data-id="hemi8"></div></div><div class="long_slider slider_date" data-id="sky1_sl0"></div><div class="long_slider slider_time" data-id="sky1_sl1"></div></div>

在<b class="color_time">一天</b>的时间里，月球在天空中沿弧线运行，*几乎*绕地球完成一整圈。随着<b class="color_date">日子</b>一天天过去，月球的受光面也会发生明显变化。

你大概会承认，当小小的月球在天空中移动时，要盯着它看有点困难。为了方便观察，我将镜头拉近并锁定在月球上：

<div data-demo="sky2"><div class="split_container big_small"><div class="drawer_container" data-id="sky2"></div><div class="drawer_container ratio_100" data-id="hemi2"></div></div><div class="long_slider slider_date" data-id="sky2_sl0"></div><div class="long_slider slider_time" data-id="sky2_sl1"></div></div>

注意，在<b class="color_time">一天</b>之内，月球似乎在旋转；而在<b class="color_date">多天</b>的时间里，它又会相当明显地摇摆。这种摇摆变化让我们偶尔能看到月球“边缘”上一些平时隐藏的区域，但我们这位邻居最终仍只向我们展示它的一面。在刚才的太空浮动演示中，我们可以轻松地从各个角度看到月球，但在地球上，我们永远看不到月球*背面*的大部分区域。

在<b class="color_date">数天</b>的时间里，月球上的光照也会发生剧烈变化。月球受光面与未受光面之间的分界线被称为[*明暗界线*](https://en.wikipedia.org/wiki/Terminator_(solar))，它会扫过月面，展现出月球表面的细节。尽管月球是个球体，但完全被照亮的满月看起来却更像一个扁平的圆盘。

在本文中，我将解释我们刚才看到的所有现象，我们还会一起了解引力、海洋潮汐以及日月食。首先，让我们来探索天体是如何在太空中运动的，以及它们的存在本身是如何影响邻近天体的运动的。

## 太空中的运动

让我来介绍一个用于做实验的小型宇宙沙盒。我在里面放了一颗在太空中自由漂浮的小<b class="c0">行星</b>。你可以拖动这颗<b class="c0">行星</b>来改变它的位置。箭头象征着这个<b class="c0">天体</b>的初速度——你可以通过拖动箭头末端的<span class="dashed c0">虚线轮廓</span>来调整速度。要让它动起来，只需按下左下角的 <span class="play_icon"></span> 按钮：

<div data-demo="space_sim1"><div class="drawer_container ratio_60 full_width" data-id="space_sim1"></div></div>

注意我在移动的<b class="c0">行星</b>后面绘制了一道残影轨迹，以便更容易追踪它的运动。正如你所见，一旦放开这颗<b class="c0">行星</b>，它就会在太空中沿直线运动，最终飞出可视范围。

让我们把情况稍微复杂化一点，在这个沙盒里再加入<b class="c2">另一个天体</b>。你可以调整<b class="c0">这两个</b><b class="c2">天体</b>的位置和速度，看看它们的相互存在会如何影响彼此。甚至在释放它们*之前*，我就已经用细线标出了天体将要走过的轨迹，方便你规划它们的运动：

<div data-demo="space_sim2"><div class="drawer_container ratio_60 full_width" data-id="space_sim2"></div></div>

现在我们看到的运动不再像之前那样简单直白了。在<button type="button" data-demo-action="space_sim2_f0">某些情况下</button>，调整初始轨迹后，这<b class="c0">两个</b><b class="c2">天体</b>会擦肩而过。在<button type="button" data-demo-action="space_sim2_f1">另一些配置下</button>，<b class="c0">这两个</b><b class="c2">物体</b>会一起在太空中漫游，永久锁定在一场摇曳的共舞中。

你也许还成功让这<b class="c0">两个</b><b class="c2">天体</b><button type="button" data-demo-action="space_sim2_f2">撞到</button>了一起。我们最终会看到那种情形更逼真的可视化效果，但在这个简化的模拟中，当两个物体碰撞时，它们只会粘在一起，继续结伴而行。

造成所有这些效应的原因，正是作用在这些物体上的[*引力*](https://en.wikipedia.org/wiki/Gravity)。让我们近距离探索这种相互作用。和之前一样，你可以拖动这<b class="c0">两个</b><b class="c2">天体</b>，也可以使用下方的滑块改变它们的质量：

<div data-demo="gravity"><div class="drawer_container ratio_40 full_width" data-id="gravity"></div><div class="slider_c0" data-id="gravity_sl0"></div><div class="slider_c2" data-id="gravity_sl1"></div></div>

<b class="gravity_force">箭头</b>表示作用在这<b class="c0">两个</b><b class="c2">天体</b>上的引力——箭头越长，<b class="gravity_force">力</b>就越大。为了完整起见，我显示了质量和距离的数值及<button type="button" class="unit_switch" data-demo-action="switch_units">单位</button>，不过这里的具体数字并不重要。重要的是，无论我们增大第一个天体的质量 <b class="c0">m<sub>1</sub></b> 还是第二个天体的质量 <b class="c2">m<sub>2</sub></b>，<b class="gravity_force">引力</b>都会随之增大。

此外，<b class="gravity_force">引力</b>的大小还取决于物体之间的距离 <b class="c1">r</b>。随着天体彼此远离，<b class="gravity_force">引力</b>会减弱。请注意，作用在每个天体上的<b class="gravity_force">力</b>大小相等，但方向都指向对方，这表明它是一种*吸引力*。

如果你仔细观察箭头的长度，可能会注意到<b class="gravity_force">力</b>随<b class="c1">距离</b>的增大而衰减得非常快。我们可以用一张图表来可视化这一关系，其中**白色**曲线展示了<b class="gravity_force">引力</b>大小随<b class="c1">距离</b>变化的函数。更准确地说，它表明<b class="gravity_force">引力</b>与该<b class="c1">距离</b>的*平方*成反比：

<div data-demo="gravity2"><div class="drawer_container ratio_50 full_width" data-id="gravity2"></div><div class="slider_c0" data-id="gravity2_sl0"></div><div class="slider_c2" data-id="gravity2_sl1"></div></div>

让我们插一段非常简短的数学说明，来更详细地描述我们刚才看到的现象。质量分别为 <b class="c0">m<sub>1</sub></b> 和 <b class="c2">m<sub>2</sub></b>、相距为 <b class="c1">r</b> 的<b class="c0">两个</b><b class="c2">物体</b>之间<b class="gravity_force">引力</b> <b class="F">F</b> 的所有依赖关系，都体现在以下公式中：

<div class="equation"> <span class="F">F</span> = <span class="G">G</span> × <span class="equation_frac"> <span class="equation_div_top"><span class="c0">m<sub>1</sub></span> × <span class="c2">m<sub>2</sub></span></span> <span class="equation_div_symbol">/</span> <span class="equation_div_bottom c1">r<sup>2</sup></span> </span> </div>

公式右侧最前面的[*引力常数*](https://en.wikipedia.org/wiki/Gravitational_constant) <b class="G">G</b> 小得惊人，这使得引力成为一种非常微弱的力。尽管整个地球的庞大质量都在把日常物体往下拉，我们依然可以毫不费力地将它们举起。

虽然任意两个天体之间的引力大小相等，但由此产生的运动变化却不相同。你或许还记得中学物理课上学过，力 <b class="F">F</b> 等于质量 <b style="color:#93C579">m</b> 乘以加速度 <b style="color:#93C579">a</b>。我们可以用一对简单的公式来概括这一思想，将<b class="c0">第一个</b>天体和<b class="c2">第二个</b>天体的这些物理量联系起来：

<div class="equation"> <span class="F">F</span> = <span class="c0">m<sub>1</sub></span> × <span class="c0">a<sub>1</sub></span><br> <span class="F">F</span> = <span class="c2">m<sub>2</sub></span> × <span class="c2">a<sub>2</sub></span> </div>

将引力 <b class="F">F</b> 的公式代入并约去质量后，我们便得到一组表示两个天体*加速度*的公式：

<div class="equation"> <span class="c0">a<sub>1</sub></span> = <span class="G">G</span> × <span class="equation_frac"> <span><span class="c2">m<sub>2</sub></span></span> <span class="equation_div_symbol">/</span> <span class="equation_div_bottom c1">r<sup>2</sup></span> </span> <br> <span class="c2">a<sub>2</sub></span> = <span class="G">G</span> × <span class="equation_frac"> <span><span class="c0">m<sub>1</sub></span></span> <span class="equation_div_symbol">/</span> <span class="equation_div_bottom c1">r<sup>2</sup></span> </span> </div>

注意，第一个天体的加速度 <b class="c0">a<sub>1</sub></b> 取决于*第二个*天体的质量 <b class="c2">m<sub>2</sub></b>。同样，第二个天体的加速度 <b class="c2">a<sub>2</sub></b> 取决于第一个天体的质量 <b class="c0">m<sub>1</sub></b>。让我们在下面的演示中看看它的实际效果——在这里，我暂时将<b class="c2">大天体</b>的质量设为<b class="c0">小天体</b>的*二十*倍：

<div data-demo="space_sim3"><div class="drawer_container ratio_60 full_width" data-id="space_sim3"></div></div>

注意，<b class="c0">质量较小</b>的天体运动轨迹发生了剧烈改变，而<b class="c2">质量较大</b>的天体运动只受到极小的影响。这与我们的日常经验完全吻合：任何悬在空中的物体都会非常明显地加速坠向质量极其庞大的地球，但我们的星球并不会跃起来迎接下落的物体。

既然我们已经明白是引力促使天体彼此靠近，接下来就想办法更方便地持续追踪它们的运动吧。目前，我们的相机固定在太空中，因此这<b class="c0">两个</b><b class="c2">天体</b>经常飞出可视范围。好在只要让相机*跟随*天体一起移动，我们就能轻松解决这个问题。

在下面的演示中，我从两个不同的观察角度呈现了*同一个*场景。左侧展示的是我们熟悉的、固定在太空中的视角——你可以在这一侧规划这<b class="c0">两个</b><b class="c2">天体</b>的轨迹。

右侧则从绑定在<b class="c0">这些</b><b class="c2">物体</b>运动上的相机视角来展示这一模拟。我在连接两个天体的细线上用一个白点 <span class="camera_icon"></span> 标出了该相机的位置。通过拖动滑块，你可以在它们之间<b class="camera">移动相机</b>：

<div data-demo="space_sim5"><div class="drawer_container ratio_50 full_width" data-id="space_sim5"></div><div class="slider_camera" data-id="space_sim5_sl0"></div></div>

有了跟随天体的相机，我们现在可以一直追踪它们的运动。更重要的是，我们还能看到两个物体之间的*相对*运动。当你让这两个天体<button type="button" data-demo-action="space_sim5_f0">一起运动</button>时，你可以看到：从<b class="c2">青色天体</b>的<button type="button" data-demo-action="space_sim5_f1">视角</button>来看，是<b class="c0">黄色天体</b>在绕着<b class="c2">青色天体</b>公转；而从<b class="c0">黄色天体</b>的<button type="button" data-demo-action="space_sim5_f2">视角</button>来看，情况正好相反。

更妙的是，如果我们把相机放在这<b class="c0">两个</b><b class="c2">天体</b>的<button type="button" data-demo-action="space_sim5_f3">正中间</button>，甚至是两者之间的<button type="button" data-demo-action="space_sim5_f4">其他任意位置</button>，*两个*物体看起来都会绕着相机旋转。对相对运动的感知取决于视角，不过有一个位置特别适合用来观察。在接下来的演示中，我给相机本身也加上了一条小小的白色轨迹。用滑块<b class="camera">调整相机位置</b>时，观察它在太空中的路径是如何变化的：

<div data-demo="space_sim6"><div class="drawer_container ratio_50 full_width" data-id="space_sim6"></div><div class="slider_camera" data-id="space_sim6_sl0"></div></div>

通常情况下，相机 <span class="camera_icon"></span> 在太空中会走出一条弯曲摇摆的路径。然而，在这<b class="c0">两个</b><b class="c2">天体</b>之间有一个<button type="button" data-demo-action="space_sim6_f0">特殊位置</button>，位于此处的相机将沿一条完美的直线运动。这个点被称为[*共同质心*](https://en.wikipedia.org/wiki/Barycenter_(astronomy))，它正位于<b class="c0">这些</b><b class="c2">物体</b>的[*质心*](https://en.wikipedia.org/wiki/Center_of_mass)处。

让我们更仔细地探索一下质心（barycenter）的概念。在下面的演示中，你可以再次拖动这些天体来改变它们之间的距离，也可以使用滑块来调整它们的质量。这<b class="c0">两个</b><b class="c2">天体</b>的质心用黑白相间的 <span class="barycenter"></span> 符号标记：

<div data-demo="com"><div class="drawer_container ratio_40 full_width" data-id="com"></div><div class="slider_c0" data-id="com_sl0"></div><div class="slider_c2" data-id="com_sl1"></div></div>

底部的方程解释了这两个物体质心 <span class="barycenter"></span> 的位置——它位于这样一个点：该点到第一个天体的距离 <b class="c0" style="opacity:0.7">r<sub>1</sub></b> 乘以该天体的质量 <b class="c0">m<sub>1</sub></b>，等于该点到第二个天体的距离 <b class="c2" style="opacity:0.7">r<sub>2</sub></b> 乘以其质量 <b class="c2">m<sub>2</sub></b>。

当涉及两个以上的天体时，这个简单的规则会变得稍微复杂一些。在这些情况下，质心的位置是所有天体位置的[*加权平均值*](https://en.wikipedia.org/wiki/Weighted_arithmetic_mean)，而各天体的质量恰如其分地充当权重。

我们只关心两个天体的质心，因此刚才看到的演示完全符合我们的需要。注意，随着天体彼此远离，质心也会随之移动，以保持在物体间距的固定比例位置上。此外，如果其中一个天体的质量远大于另一个天体，质心可能会落在这个较大天体的内部。

在我们的太空模拟器中，<b class="c2">青色天体</b>的质量是<b class="c0">黄色天体</b>的三倍，因此这个系统的质心 <span class="barycenter"></span> 位于<b class="c0">黄色</b>和<b class="c2">青色</b>物体之间四分之三处：

<div data-demo="space_sim6a"><div class="drawer_container ratio_50 full_width" data-id="space_sim6a"></div><div class="slider_camera" data-id="space_sim6a_sl0"></div></div>

质心 <span class="barycenter"></span> 的运动<button type="button" data-demo-action="space_sim6a_f0">向我们表明</button>，两个天体错综复杂的共舞背后，隐藏着穿过空间的简单得多的直线运动，*以及*这<b class="c0">两个</b><b class="c2">天体</b>围绕该质心 <span class="barycenter"></span> 的某种额外运动。

让我们对之前演示的右侧再做一处修改，以便更清楚地观察那另一部分运动。注意，天体留下的轨迹会停留在空间中，但理想情况下，我们还想看到天体相对于移动相机的运动路径。

为了做到这一点，我们可以在相机本身上固定一个小绘图平面——我在下面用<span class="thin">细矩形</span>勾勒出了这个平面。这样，当这些天体四处移动时，它们也可以在那个<span class="thin">平面</span>上描出自己的轨迹：

<div data-demo="space_sim7"><div class="drawer_container ratio_50 full_width" data-id="space_sim7"></div><div class="slider_camera" data-id="space_sim7_sl0"></div></div>

通过这种新方法，我们可以看到天体*相对于*移动相机 <span class="camera_icon"></span> 所走过的路径。从这个视角来看，我们终于可以揭示：在大多数实际情形中，两个相互环绕的天体会相对彼此描出椭圆。

根据初始条件的不同，其中一些椭圆<button type="button" data-demo-action="space_sim7_f0">更大</button>，一些<button type="button" data-demo-action="space_sim7_f1">更小</button>。一些<button type="button" data-demo-action="space_sim7_f2">几乎是圆形</button>，一些则<button type="button" data-demo-action="space_sim7_f3">相当扁长</button>。用滑块改变<b class="camera">相机的位置</b>会改变这两个椭圆的相对大小，但它们会保持各自的整体比例。从一个天体的视角看到的另一个天体的运动椭圆，对<button type="button" data-demo-action="space_sim7_f4">两个</button><button type="button" data-demo-action="space_sim7_f5">天体</button>来说是*相同*的，只是在空间中发生了平移。

正如你之前在本博客上[可能已经见过](https://ciechanow.ski/gps/#ellipse)的，一个椭圆可以更正式地用它的<b class="c2">偏心率</b>和<b class="c0">半长轴</b>的大小来描述，你可以用下面的滑块控制这两个量：

<div data-demo="ellipse1"><div class="drawer_container ratio_110" data-id="ellipse1"></div><div class="slider_c2" data-id="ellipse1_sl1"></div><div class="slider_c0" data-id="ellipse1_sl0"></div></div>

<b class="c2">偏心率</b>描述了椭圆有多扁长。它可以定义为<b class="c5">深粉色线段</b>的长度与<b class="c0">半长轴</b>长度之比。那条<b class="c5">线段</b>横跨椭圆中心与两个<b class="c4">焦点</b>之一之间的距离，这两个焦点在英文中也合称为 *foci*。当我们从<b style="color:#555">被环绕天体</b>的视角观察轨道运动时，该<b style="color:#555">天体</b>始终位于<b style="color:#aaa">环绕天体</b>轨道椭圆的其中一个<b class="c4">焦点</b>上。

我还在轨道椭圆上标记了两个特殊点。在<b class="c1">远心点</b>，<b style="color:#aaa">环绕天体</b>距离<b style="color:#555">被环绕天体</b>最远；在<b class="c3">近心点</b>，<b style="color:#aaa">环绕天体</b>距离该<b style="color:#555">天体</b>最近。这两个点合称为[*拱点*](https://en.wikipedia.org/wiki/Apsis)，连接它们的直线称为*拱线*。记住哪个拱点是哪个的简单方法是，<b class="c1" style="white-space:nowrap;">远心点（<span class="magic_a">a</span>poapsis）</b>是离<b style="color:#555">被环绕天体</b>更<span style="white-space:nowrap;">远（<span class="magic_a">a</span>way）</span>的那个。

我们刚刚从较大天体的视角描述了轨道椭圆及其拱点，但在我们的宇宙游乐场中，我们已经看到用滑块移动相机可以如何改变对运动的感知：

<div data-demo="ellipse2"><div class="drawer_container ratio_60" data-id="ellipse2"></div><div class="slider_camera" data-id="ellipse2_sl0"></div></div>

对于像这样的双天体系统，我们在描述哪个天体环绕哪个天体时实际上有一定的灵活性。我们通常会说<b class="c0">质量较小的物体</b>环绕<b class="c2">质量较大的那个</b>，但在<b class="c0">较小天体</b>上的观察者<button type="button" data-demo-action="ellipse2_f0">只会看到</button><b class="c2">较大的邻居</b>围绕它运动。

对我们来说，从质心 <span class="barycenter"></span> 的<button type="button" data-demo-action="ellipse2_f1">视角</button>来描述问题通常会很有用——我们前面已经看到，这个特殊点能让我们把两个孤立天体的运动分解为沿直线的运动和围绕该质心的环绕运动。

这个特殊的视角还让我们能够解释在这些椭圆轨道中看到的另一种不均匀运动。注意，当两个天体彼此靠近时，它们掠过轨道的速度要快得多。

观察我在椭圆轨道上画的<span class="dashed">虚线段</span>，可以最清楚地看到这一点——穿过每一段较亮或较暗的部分所花的时间是相同的。当两个天体靠得很近时，这些线段明显更长，这反映出它们运动得更快，因为它们在相同时间内走过了更长的距离。

这种非匀速运动也可以从轨道运动的角速度中看出来，角速度描述了环绕天体每秒扫过多少度。在接下来的演示中，<b class="c3">蓝线</b>以恒定角速度旋转，因此它每秒都会扫过相同的角度。正如你所看到的，连接两个天体的<b class="c1">橙线</b>以变化的速度旋转：

<div data-demo="ellipse3"><div class="drawer_container ratio_80" data-id="ellipse3"></div><div class="slider_camera" data-id="ellipse3_sl0"></div></div>

注意<b class="c1">橙线</b>有时领先于<b class="c3">蓝线</b>，有时又落后于它，这表明轨道运动并不具有恒定的角速度。

这种不寻常的行为可以用下面这个装置更轻松地解释：我把这<b class="c0">两个</b><b class="c2">天体</b>放在一根<b style="color:#888">巨大的横杆</b>上，横杆绕着正好位于两天体质心 <span class="barycenter"></span> 处的轴旋转。使用滑块可以改变这些物体之间的<b class="c1">距离</b>：

<div data-demo="angular_momentum"><div class="drawer_container ratio_100" data-id="angular_momentum"></div><div class="slider_c1" data-id="angular_momentum_sl0"></div></div>

随着天体<button type="button" data-demo-action="angular_momentum_f0">彼此靠近</button>，旋转会加快。相反，随着天体<button type="button" data-demo-action="angular_momentum_f1">彼此远离</button>，旋转会减慢。你可以轻松重现这个实验的简化版：双手拿着重物，张开双臂坐在办公转椅上旋转。当你把它们拉向躯干时，你的旋转就会加快。

这些都是[*角动量守恒*](https://en.wikipedia.org/wiki/Angular_momentum#Conservation_of_angular_momentum)的例子，在这种现象中，旋转速度和系统的质量分布是内在绑定的。粗略地说，当我们把到旋转轴的距离加倍时，角速度会变为原来的*四*分之一。

我们之前看过的太空游乐场的工作原理就像这个带横杆的演示一样，只不过决定天体间距离的不是滑块，而是引力。引力把物体拉得更近，提高了它们彼此掠过的速度。当天体越过彼此最近的距离时，那增加了的速度又会把它们甩开，使它们彼此远离，如此循环往复。

关于这一作用如何产生椭圆路径的细节，在[关于费曼失落讲座的视频](https://www.youtube.com/watch?v=xdIjYBtnvZU)中有精彩的讲解，但就我们的需要而言，只需再次见证这<b class="c0">两个</b><b class="c2">天体</b>质量、位置和速度的所有初始值如何决定其运动的一切就足够了：

<div data-demo="space_sim7a"><div class="drawer_container ratio_50 full_width" data-id="space_sim7a"></div><div class="slider_camera" data-id="space_sim7a_sl0"></div></div>

有了对太空轨道运动更扎实的掌握，我们终于可以看看我们学到的一切如何影响我们的行星及其最近的天体邻居的运动。

## 月球与地球

让我们先把月球和地球并排放在一起，用<button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">英制单位</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">公制单位</button>比较它们的质量和大小：

<div data-demo="table_image0"><table data-id="em_table"><tr><td class="row_title"></td><td class="image" colspan="2"><div class="drawer_container ratio_50 full_width" data-id="table_image0"></div></td></tr><tr><td class="row_title"></td><td class="item_index" data-caption="">月球</td><td class="item_index" data-caption="">地球</td><td></td></tr><tr><td class="row_title" data-caption="">质量</td><td class="item_index"><span class="imperial_word">0.01619</span><span class="metric_word">0.07346</span></td><td class="item_index"><span class="imperial_word">1.317</span><span class="metric_word">5.972</span></td><td class="item_unit">× 10<span class="imperial_word"><sup>25</sup> lb</span><span class="metric_word"><sup>24</sup> kg</span></td></tr><tr><td class="row_title" data-caption="">平均半径</td><td class="item_index"><span class="imperial_word">1079.6</span><span class="metric_word">1737.4</span></td><td class="item_index"><span class="imperial_word">3958.8</span><span class="metric_word">6371.0</span></td><td class="item_unit"><span class="imperial_word">mi</span><span class="metric_word">km</span></td></tr><tr><td class="row_title" data-caption="">体积</td><td class="item_index"><span class="imperial_word">0.5270</span><span class="metric_word">2.1968</span></td><td class="item_index"><span class="imperial_word">25.9876</span><span class="metric_word">108.321</span></td><td class="item_unit">× 10<sup>10</sup> <span class="imperial_word">mi</span><span class="metric_word">km</span><sup>3</sup></td></tr><tr><td class="row_title" data-caption="">平均密度</td><td class="item_index"><span class="imperial_word">208.8</span><span class="metric_word">3344</span></td><td class="item_index"><span class="imperial_word">344.2</span><span class="metric_word">5513</span></td><td class="item_unit"><span class="imperial_word">lb/ft<sup>3</sup></span><span class="metric_word">kg/m<sup>3</sup></span></td></tr></table></div>

地球的平均半径大约只有月球的 3.67 倍。由于球体的体积随半径的三次方增长，而且地球的平均密度要大得多，我们这颗行星的质量最终大约是月球的 81.3 倍。

让我们试着在太空模拟器中重现这张表格，我在其中添加了<b style="color:#4A79AD">两个</b><b style="color:#999">天体</b>，它们的大小和质量分别与<b style="color:#4A79AD">地球</b>和<b style="color:#999">月球</b>相匹配。让我们看看这些数值如何影响这两个物体的运动：

<div data-demo="space_sim8"><div class="drawer_container ratio_50 full_width" data-id="space_sim8"></div><div class="slider_camera" data-id="space_sim8_sl0"></div></div>

由于我们的<b style="color:#4A79AD">模拟地球</b>质量如此之大，我们可以相当轻松地让这颗<b style="color:#999">月球</b>沿各种椭圆轨道环绕<b style="color:#4A79AD">地球</b>运行。遗憾的是，虽然这个模拟正确地再现了真实地球和月球的相对大小，但它并没有反映这两个天体之间距离的宇宙尺度。

让我们看看月球究竟有多远。在下面的演示中，你可以用滑块从地球<b class="camera">拉远视角</b>，直到月球的位置变得可见：

<div data-demo="earth_scale"><div class="drawer_container ratio_25 full_width" data-id="earth_scale"></div><div class="long_slider slider_camera" data-id="earth_scale_sl0"></div></div>

如果你把滑块一路拖到<button type="button" data-demo-action="earth_scale_f0">最右侧</button>，就会注意到我实际上标记了地月中心之间的*三个*距离。月球轨道并非正圆，因此当月球在近心点离地球最近、在远心点离地球最远时，地月间距会发生变化。这里以<button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">英里</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">千米</button>显示的数值，是 21<sup></sup> 世纪该距离的预测<b style="color:#7AB8BA">最大值</b>、<b style="color:#C4B897">平均值</b>和<b style="color:#DDA8A8">最小值</b>。

让我们更细致地观察月球的轨道。下面的演示从地球自身的视角展示了我们这位邻居的运动。你可以拖动画面来改变观察角度，滑块则可以控制<b class="time_speed">时间流速</b>：

<div data-demo="m_orbit1"><div class="drawer_container ratio_100" data-id="m_orbit1"></div><div class="slider_speed" data-id="m_orbit1_sl0"></div></div>

由于所有尺寸和距离都按真实比例还原，这些渺小的天体可能不太容易看清。为了便于观察，你可以点击右下角的 <span class="planet_icon"></span> 按钮，在真实大小和人工放大*十*倍的大小之间切换。

借助这个三维视角，我们现在可以看到月球在[*轨道面*](https://en.wikipedia.org/wiki/Orbital_plane)内运动，我用一个<b class="orbital">淡灰色圆盘</b>标示了该平面。为了帮助我们在太空中辨别方向，我还添加了一条<b class="c2">线</b>，用来标示指向某些极其遥远恒星的固定参考方向。

以经过<b class="c2">参考线</b>为准，月球绕行一整圈平均需要<button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.322 天</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 天 7 小时 44 分钟</button>。这个周期被称为*恒星月*（sidereal month），其中的 *sidereal* 意为“相对于恒星”。这只是本文要探讨的四种不同[*太阴月*](https://en.wikipedia.org/wiki/Lunar_month)之一。

月球绕地球运行时，勾勒出我们熟悉的椭圆形。我们可以相当清楚地看到，椭圆的偏心率如何使月球的路径相对于上面所绘<b class="orbital">轨道面</b>示意中的正圆发生偏移。

让我们仔细看看月球轨道的一些参数。在接下来的演示中，我利用月球当前的位置和速度，计算出一个最能描述月球在*那一*时刻轨道的椭圆。我用<span class="dashed">虚线</span>绘制这个椭圆，而<span class="solid">实线轨迹</span>则显示月球实际走过的路径：

<div data-demo="m_orbit2"><div class="drawer_container ratio_110" data-id="m_orbit2"></div><div class="slider_speed" data-id="m_orbit2_sl0"></div></div>

由于我们是让<span class="dashed">椭圆</span>拟合当前的轨道运动，这个<span class="dashed">理想化椭圆</span>在月球附近与<span class="solid">实际轨迹</span>非常吻合。但在远离月球的地方，这个最佳拟合<span class="dashed">椭圆</span>会*偏离*月球实际走过的<span class="solid">路径</span>。这说明月球的运行轨迹虽然非常接近椭圆，但并不是完美的椭圆。

正如我们在标注中所看到的，这个“当前最佳拟合”椭圆的偏心率和半长轴长度都会随时间变化。经过长期测量，月球轨道偏心率的平均值为 0.0549，半长轴的平均长度为 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">239,071 英里</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">384,748 千米</button>。

此外，拟合出的轨道<span class="dashed">椭圆</span>不仅会改变形状，还会改变朝向。连接<b class="c1">远心点</b>和<b class="c3">近心点</b>的椭圆<b class="c0">拱线</b>，会以相当杂乱无章的方式随时间摇摆。

这些现象的发生，是因为地球和月球并非太空中仅有的天体——它们都是太阳系的一部分。正如其名，太阳系由太阳主导，主要是太阳引力的作用导致了月球轨道的种种[*摄动*](https://en.wikipedia.org/wiki/Perturbation_(astronomy))。

我们很快会更详细地探讨太阳的影响，不过眼下先聚焦于<b class="c1">远心点</b>和<b class="c3">近心点</b>位置的变化。在下面的演示中，我把时间流速调得比之前更快了。此外，每当月球离地球最近——也就是处于<b class="c3">近心点</b>时，我会在轨道面上留下一个小<b class="descending">标记</b>：

<div data-demo="m_orbit3"><div class="drawer_container ratio_100" data-id="m_orbit3"></div><div class="slider_speed" data-id="m_orbit3_sl0"></div></div>

注意<b class="c0">拱线</b>是如何来回摇摆的，但在经过许多月后，若<button type="button" data-demo-action="m_orbit3_f0">从上方观察</button>，它总体上在稳步地按逆时针方向旋转。长期平均下来，这条<b class="c0">拱线</b>每<button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">8.85 年</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">8 年 310 天</button>旋转一周，这定义了月球[*拱点进动*](https://en.wikipedia.org/wiki/Apsidal_precession)的周期。

我在月球经过<b class="c3">近心点</b>时留下的<b class="descending">标记</b>，用来衡量*近点月*。注意，随着近点月发生在轨道的不同位置，其长度变化很大。有时月球不到 25 天就会再次到达离地球最近的位置，但有时又需要超过 28 天才能再次到达<b class="c3">近心点</b>。长期来看，近点月的*平均*长度为<button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.554 天</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 天 13 小时 3 分钟</button>。

这个周期比以经过<b class="c2">参考线</b>为准的恒星月（<button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.322 天</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 天 7 小时 44 分钟</button>）略长一些。按时间平均，由于<b class="c0">拱线</b>沿着与月球公转相同的方向稳步旋转，月球需要多花一点时间才能追上<b class="c3">近心点</b>。

我们看到的所有演示还展示了我们在简单试验场模拟中未曾考虑的另一个效应——地球和月球都在绕各自的自转轴旋转。在下面的演示中，我在地球表面粘了一个<b style="color:#3F86D2">蓝色箭头</b>，在月球表面粘了一个<b style="color:#aaa">灰色箭头</b>，这样你可以看得更清楚：

<div data-demo="m_orbit4"><div class="drawer_container ratio_100" data-id="m_orbit4"></div><div class="slider_speed" data-id="m_orbit4_sl0"></div></div>

当<button type="button" data-demo-action="m_orbit4_f0">从侧面</button>观察时，我们可以看到这两个天体的自转轴并不严格垂直于<b class="orbital">轨道面</b>，而且它们的自转速率也大不相同。我们的地球大约需要<button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">23.93 小时</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">23 小时 56 分钟</button>——即[*几乎*](https://ciechanow.ski/earth-and-sun/#es_earth_rotation)一天——才能完成一整圈自转，再次指向<b class="c2">参考方向</b>。月球的自转则慢得多，需要<button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.322 天</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 天 7 小时 44 分钟</button>才能自转一周并再次与<b class="c2">该方向</b>对齐。

<button type="button" data-demo-action="m_orbit4_f1">从上方看</button>，我们可以看到固定在月球表面的<b style="color:#aaa">灰色箭头</b>大致指向地球（由连接两个天体的细线标示）。如果仔细观察，你会发现这个<b style="color:#aaa">箭头</b>有时会略微超前于该方向，有时又会略微落后于该方向。

这是月球轨道并非正圆的结果——我们之前已经看到，环绕天体沿着椭圆轨道运行时，其角速度会不断变化。月球绕自身自转轴的旋转速度大致恒定，但月球相对于地球的角位置并不是匀速推进的。因此，这两种旋转运动并不总能完美地相互抵消。

在近距离观察天体时，你可能还注意到了月球的自转轴相对于它的<b class="orbital">轨道面</b>是倾斜的。同样，地球的自转轴相对于该<b class="orbital">平面</b>也是倾斜的。让我们暂时切换视角，正对并沿地球的自转轴方向看过去：

<div data-demo="m_orbit4a"><div class="drawer_container ratio_100" data-id="m_orbit4a"></div><div class="slider_speed" data-id="m_orbit4a_sl0"></div></div>

从这个视角，我们可以看到月球的<b class="orbital">轨道面</b>相对于我们的地球是[*倾斜*](https://en.wikipedia.org/wiki/Orbital_inclination)的。注意月球在公转过程中相对于地球位置的变化——它有时在地球“上方”，有时在地球“下方”，这揭示了月球运动真正的三维特征。

我们所做的所有轨道观察，都将有助于解释本文开头从地面观察者视角看到的一些现象。在深入探究这些现象之前，我们还需要建立更多直观认识，了解太空中的物体在地球表面的人眼中看起来是什么样子。

## 仰望星空

让我们先置身于地球上，仰望我人为放置了三个<b class="c0">五颜</b><b class="c2">六色</b><b class="c4">天体</b>的天空。你可以拖动演示画面来改变所观察的天空区域。如果你跟丢了这些天体，小箭头会引导你回到它们所在的区域：

<div data-demo="sky5"><div class="drawer_container ratio_100" data-id="sky5"></div></div>

虽然方位标记能提供一些帮助，但要理解这种来自地球表面的视角如何与我们已经习惯的太空外部视角相对应，可能还是相当困难的。

让我们通过下一个演示来理清这一点：左侧展示的还是刚才的视角，右侧展示的则是同一个场景，不过是*从太空看过去*的视角。我还用<b class="c0">这</b><b class="c2">四条</b><b class="c1">彩色</b><b class="c3">线</b>框出了左侧的天空视野——当你在左侧环顾四周时，可以看到那个方形轮廓同步反映在右侧。此外，我还添加了一个<b class="observer">小人</b>，代表一个站在地面上、被*大幅*放大的观察者。<b class="observer">小人</b>的身体和它的*右*手始终指向当前的观察方向：

<div data-demo="sky6"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky6"></div><div class="drawer_container ratio_100" data-id="hemi1"></div></div></div>

借助这个外部视角，我们可以看到地面上的观察者为何无法看到*所有*可能方向上的天空。其中一半被地球本身遮挡，地平线将四周整个天空的范围裁剪成仅剩可见的半球。

此外，请注意物体的实际大小与其在地球观察者天空中的大小并不一致。例如，<b class="c0">黄色</b>和<b class="c2">青色</b>天体具有相同的*物理*尺寸，但<b class="c2">后者</b>在天空中看起来更小。同样，<b class="c4">粉红色</b>天体在物理尺寸上比<b class="c0">黄色</b>天体更大，但从观察者的视角看，它们的大小却差不多。

我们可以借助从观察者位置射向太空中各天体的圆锥来理解这些大小变化效应。请注意，这里的圆锥是从地面开始的，因为实际的观察者比那个用于示意的巨大<b class="observer">小人</b>要小得多。

这些圆锥与天穹相交区域的大小，也就是[*投影面积*](https://ciechanow.ski/lights-and-shadows/#solid-angles)的大小，决定了物体的*可见*大小。直观地说，物体越远，看起来就越小。如果投影占据整个天穹的比例越大，物体看起来也就越大。

我们可以通过测量可见圆锥所张开的*夹角*来方便地描述天空中物体的大小。在下面的演示中，我展示了这个<b style="color:#7A662A">圆锥</b>的平面侧视图。你可以拖动<b class="c0">黄色天体</b>来改变它与<b class="observer">观察者</b>的距离，也可以用滑块改变该<b class="c0">天体</b>的大小：

<div data-demo="fov"><div class="drawer_container full_width ratio_20" data-id="fov"></div><div class="slider_c0" data-id="fov_sl0"></div></div>

物体离<b class="observer">观察者</b>越近，或者天体本身越大，可见圆锥的<b class="c1">夹角</b>就越大。这个<b class="c1">夹角</b>被称为观测物体的[*角直径*](https://en.wikipedia.org/wiki/Angular_diameter)或*角大小*。

了解过夜空中的物体在某一固定时刻看起来是什么样之后，我们来看看地球自转如何影响从地面进行的观测。在下面的演示中，你可以用滑块<b class="time_scrub">拖动时间</b>，见证地球自转带来的影响：

<div data-demo="sky6a"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky6a"></div><div class="drawer_container ratio_100" data-id="hemi1a"></div></div><div class="long_slider" data-id="sky6a_sl0"></div></div>

这个场景看起来可能有点刻意，因为<b class="c0">这</b><b class="c2">三个</b><b class="c4">物体</b>只是神奇地悬浮在太空中固定不动。不过，它倒是很恰当地展示了地球上的观察者看到夜空群星的方式——恒星距离足够遥远，在一天之内相对于地心几乎没有位移。随着地球自转，<b class="c0">这</b><b class="c2">三个</b><b class="c4">物体</b>看起来像是从地平线升起，划过可见的天空，然后再落到地平线以下。

你大概也会觉得，为了盯着这些物体而一直手动平移夜空视角有点麻烦。因此在下一个演示的左侧，我自动调整了视角来追踪<b class="c2">青色</b>天体；在右侧，我把镜头锁定在了<b class="observer">小人</b>本身上。别被你看到的画面误导了——地球依然在绕着地轴自转，只是镜头跟着它一起转动罢了：

<div data-demo="sky6b"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky6b"></div><div class="drawer_container ratio_100" data-id="hemi1b"></div></div><div data-id="sky6b_sl0"></div></div>

从左侧观察者的视角来看，<b class="c0">其他</b><b class="c4">物体</b>现在似乎在绕着<b class="c2">青色</b>天体旋转，但这纯粹是因为<b class="observer">观察者</b>在地面上转身，以便始终面朝<b class="c2">青色</b>天体。

抬头看飞机从头顶飞过时，你可能有过类似的体验。飞机飞近时，机头离你更近，机尾在后方；但飞过头顶之后，你看到的是机尾离你更近，机头在远处。在你眼里，飞机好像转了个身，但实际上飞机全程都保持着原有航线，转身的只是为了持续注视它的*你*。

当这些天体消失在地平线以下时，就无法继续追踪它们了。不过好在这些计算机模拟中，我可以把地球变成透明的，让我们毫无遮挡地看清周围完整的球形空间：

<div data-demo="sky6c"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky6c"></div><div class="drawer_container ratio_100" data-id="hemi1c"></div></div><div data-id="sky6c_sl0"></div></div>

通过这种方式，我们现在就能看到在地球上的观察者眼中<b class="c0">这</b><b class="c2">三个</b><b class="c4">物体</b>的完整轨迹。由于这些物体相对于地心静止不动，它们的运动路径是闭合的——经过 <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">23.93 小时</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">23 小时 56 分钟</button>、地球绕地轴自转一周后，它们会回到出发的位置。

现在我们把月球重新放回画面中。在下面的模拟里，可以看到从地球表面望向星空中的月球。请注意，我移除了所有与阳光相关的视觉效果，包括白天的蓝天以及月球表面本身的光照变化。

我们稍后会把这些效果加回来，但现在先看看经过*人工*打光的月球在接下来 24 小时内的运动——你可以用滑块<b class="time_scrub">拖动这段时间</b>。现在你还可以绕着地球拖动这个<b class="observer">小人</b>来改变观察者的位置，或者<span class="click_word">点击</span><span class="tap_word">轻触</span>角落里的 <span class="locate_icon"></span> 按钮跳转到你所在的位置：

<div data-demo="sky8"><div class="split_container big_small"><div class="drawer_container" data-id="sky8"></div><div class="drawer_container ratio_100" data-id="hemi10"></div></div><div class="long_slider" data-id="sky8_sl0"></div></div>

注意月球在天空中其实有多小——它的视角只占约 0.5°。就像前面那些彩色物体一样，月球也会随着地球自转横越天空。不过，由于月球相对于地心是在*移动*的，它的轨迹并不会完全闭合。这一点从太空中可以很容易看出来：

<div data-demo="m_orbit5"><div class="drawer_container ratio_100" data-id="m_orbit5"></div><div data-id="m_orbit5_sl0"></div></div>

注意在 24 小时内，月球沿着轨道往前走了一段，因此地球需要多转一会儿，才能让我们的这位邻居再次大致回到地球上的同一地点上空。此外，倾斜的<b class="orbital">轨道面</b>会让月球相对于地球偏低或偏高一点，因此它在天空中划出的弧线也会随之偏移。

我们回到从地球观测月球。为了更清楚地看清这位邻居，我会拉近镜头的焦距，并把镜头锁定在月球上：

<div data-demo="sky10"><div class="split_container big_small"><div class="drawer_container" data-id="sky10"></div><div class="drawer_container ratio_100" data-id="hemi12"></div></div><div class="long_slider" data-id="sky10_sl0"></div></div>

这样观察时，月球在一天之内似乎在旋转，但这种现象纯粹是因为<b class="observer">观察者</b>转身面向月球所致——我们之前在彩色物体仿佛于太空中旋转时已经见过这种效果。

观察者垂直站在地面上，所以随着地球自转，<b class="observer">观察者</b>的“上方”和“朝向月球”这两个方向在空间中会发生变化。变化幅度取决于<b class="observer">观察者</b>所在位置的<b class="c2">纬度</b>。从<button type="button" data-demo-action="sky10_f0">赤道</button>看去，当月球经过<b class="observer">观察者</b>头顶时，它会“旋转”得相当快。而在<button type="button" data-demo-action="sky10_f1">北极</button>和<button type="button" data-demo-action="sky10_f2">南极</button>，“上方”的方向在空间中是固定的，这就消除了那种每日旋转。不过请注意，即便在两极，月球在一天之内仍然会略微明显地转动一点。

为了研究月球在天空中运动的这些更微妙的特征，我们需要给自己留出更长的观测时间。在下面的演示中，你可以追踪月球接下来 30 天的运动。你依然可以把<b class="observer">小人</b>拖到其他位置，不过在两极以外的地方，观察者面朝月球的旋转可能会让人头晕目眩，所以你随时可以<button type="button" data-demo-action="sky11_f0">回到</button>那个静止的位置：

<div data-demo="sky11"><div class="split_container big_small"><div class="drawer_container" data-id="sky11"></div><div class="drawer_container ratio_100" data-id="hemi14"></div></div><div class="long_slider" data-id="sky11_sl0"></div></div>

注意在一个月的时间里，月球会明显地摇晃，大小也会发生变化。我们在这里看到的摆动是由月球的轨道运动引起的。

让我们从太空中更清楚地看看这一现象——为地球表面的观察者画出月球的视线锥。与前面的例子不同（那时我把镜头的旋转与<b class="c2">参考线</b>对齐了），这一次我把视角与月球的轨道运动同步，让我们从固定不变的角度观察这颗天体：

<div data-demo="m_orbit8"><div class="drawer_container ratio_100" data-id="m_orbit8"></div><div data-id="m_orbit8_sl0"></div></div>

正如我们之前讨论过的，月球绕地球的轨道并不是完美的圆形。月球到地球的距离会不断变化，这影响了它在天空中看起来的大小。下面你可以看到月球位于<b class="c1">远心点</b>和<b class="c3">近心点</b>时的视大小并排对比：

<div data-demo="sky13"><div class="split_container" data-id="moon_halves"><div class="drawer_container ratio_200" data-id="sky13"></div><div class="drawer_container ratio_200" data-id="sky13a"></div></div></div>

月球的轨道运动也是造成这种周期性摇晃的原因，我们再次把一支箭头粘在月球表面，就能看得很清楚：

<div data-demo="m_orbit9"><div class="drawer_container ratio_100" data-id="m_orbit9"></div><div data-id="m_orbit9_sl0"></div></div>

<button type="button" data-demo-action="m_orbit9_f0">从上方</button>看，月球似乎在左右摇晃，因为它在轨道上扫过的角速度会随时间变化，而绕自转轴旋转的角速度几乎恒定。同样，在<button type="button" data-demo-action="m_orbit9_f1">侧面视角</button>中，我们可以看到月球的自转轴相对于其轨道面是倾斜的，因此我们有时会多看到月球顶部，有时会多看到月球底部。

我们在这里看到的所有这些效应统称为[*天平动*](https://en.wikipedia.org/wiki/Libration)。经过许多天的观测，天平动让我们能够看到月球表面约 59% 的区域。然而，由于月球自转与公转同步，仍有很大一部分月面永远无法从地球看到。现在终于可以更深入地审视引力和天体结构，看看月球是如何被锁定在这种运动状态中的。

## 大尺度下的引力

到目前为止，我们只试验了两个物体之间的引力相互作用，现在是时候大幅增加参与其中的数量了。在下面的演示中，我随机分布了超过 <b class="c0">1200 个天体</b>——它们之间全都相互吸引：

<div data-demo="sph_sim1"><div class="drawer_container ratio_50 full_width" data-id="sph_sim1"></div></div>

我们是在远处观看这个场景，所以这里看到的单个<b class="c0">天体</b>都非常巨大——每一个直径都在数十<span class="imperial_word">英里</span><span class="metric_word">公里</span>量级。起初，这些<b class="c0">物体</b>移动得非常缓慢，但相互之间的引力不断使它们朝彼此加速，从而增加了它们的速度和动能。

这个简化的模拟没有表现这一点，但一旦这些<b class="c0">天体</b>发生碰撞，这部分能量就会通过加热构成这些<b class="c0">物体</b>的物质而释放出来。当温度足够高时，物质会失去固态形状，开始表现得更像相对容易变形的流体。来自周围邻近物质的挤压以及放射性同位素衰变产生的热量，也有助于维持这种液态形态。

处于这种状态时，这一团物质无法维持任何刚性形状，在晃动一阵之后会达到平衡，形成一个球体。当没有其他力介入时，这种液态球形会达到完美平衡——任何凸起的山峰都会被引力拉向中心，而任何凹陷的山谷都会被周围试图填补空隙的物质挤平。

在刚才看到的模拟中，所有<b class="c0">天体</b>一开始都在太空中静止不动。让我们看看给这些<b class="c0">物体</b>加上一些随机初速度后会发生什么：

<div data-demo="sph_sim2"><div class="drawer_container ratio_50 full_width" data-id="sph_sim2"></div></div>

过了一会儿，我们同样得到了一个球体，但这一次这团物质旋转了起来。我们在这里见证的，是角动量守恒发挥作用的又一个例子。

从前面的例子来看，你可能会把角动量和某种自转或轨道运动联系在一起，但从合适的参考点看去，哪怕是最简单的直线运动也包含旋转分量。下面是本文中我们接触过的第一个太空模拟的复刻版，只不过这一次我还在<b class="c0">黄色行星</b>和中心的<b class="c3">蓝色点</b>之间多画了一条<span class="dashed">虚线</span>：

<div data-demo="space_sim1a"><div class="drawer_container ratio_60 full_width" data-id="space_sim1a"></div></div>

随着<b class="c0">天体</b>沿直线运动，那条<span class="dashed">虚线</span>会发生转动，揭示出它相对于<b class="c3">蓝色点</b>的旋转运动。即便在这种情形下，系统的角动量依然保持守恒。

在我们这个复杂系统经历的所有碰撞中，数百个天体中每一个的速度和角动量都在不断变化，但相对于某个固定点，所有天体角动量的*总和*保持不变。系统最初拥有多少角动量，这个数值就会永远保持下去。

在所有天体最初的混沌运动中，存在某种平均的旋转运动量。一旦这些天体彼此靠拢，角速度就会增大到肉眼可见的程度。这与两颗行星距离缩短时彼此绕转得更快完全等价，只不过这里发生在更大得多的尺度上。

这些自我聚集的物质团还有一个方面值得我们探索。在下一个演示中，四分之一的物体被<b style="color:#4172B1">染成蓝色</b>。这些<b style="color:#4172B1">天体</b>的密度远高于<b class="c0">其他天体</b>，因此每一个的质量也更大：

<div data-demo="sph_sim3"><div class="drawer_container ratio_50 full_width" data-id="sph_sim3"></div></div>

注意在最终液化的行星中，这些<b style="color:#4172B1">密度更大的物体</b>倾向于聚集在天体中心。我们本质上是在观察[浮力](https://ciechanow.ski/naval-architecture/#buoyancy)的作用：这种<b style="color:#4172B1">密度更大的物质</b>下沉到行星物质团的“底部”，而<b class="c0">较轻的物质</b>则浮到表面。

我用少量天体粗略模拟的这种聚集——或者说[*吸积*](https://en.wikipedia.org/wiki/Accretion_(astrophysics))——过程，在地球和其他行星的形成过程中曾以极其庞大的规模发生。太阳系早期完整的[迷人历史](https://en.wikipedia.org/wiki/Formation_and_evolution_of_the_Solar_System)超出了我们的讨论范围，但我们看到的这些简单模拟揭示了地球自转的起源，也说明了为什么地球会发生[*分异*](https://en.wikipedia.org/wiki/Planetary_differentiation)，在中心形成一个沉重的铁核。

关于月球本身的起源，人们提出了几种不同的理论。如今占主导地位的是[*大碰撞假说*](https://en.wikipedia.org/wiki/Giant-impact_hypothesis)，该假说认为在约 45 亿年前，一个巨大的天体撞击了早期地球。

科学界不仅在撞击天体的大小、速度和成分上存在分歧，对于碰撞产生的碎片随后如何形成月球的过程也有不同看法。

一些[早期的论文](https://adsabs.harvard.edu/pdf/1976LPI.....7..120C)假定月球只是由碰撞后散落到太空中的物质形成的。另一些学者[提出](https://arxiv.org/pdf/1802.10223)，撞击期间释放的能量形成了一团巨大的、部分气化的物质云，小卫星从中凝结并吸积，最终形成了月球。还有其他[近期研究](https://iopscience.iop.org/article/10.3847/2041-8213/ac8d96/pdf)通过[精美的计算机模拟](https://www.youtube.com/watch?v=kRlhlCWplqk)表明，原始月球可能是在撞击后立即形成的。

任何关于月球起源的理论，最终都必须能演化出与地球和月球当前状态相似的结果。例如，如果我们估计在碰撞期间只有少量物质被抛射到地月引力范围之外，那么碰撞前后这两个天体的总质量应该大致相同。

此外，月球的平均密度比地球小得多，因为月球的铁核相对地球而言[小得多](https://www.nature.com/articles/s41586-023-05935-7)。如果我们假设撞击天体与原始地球形成于太阳系的同一区域，因而具有相似的成分，这就意味着撞击天体的大部分铁核必定转移到了我们的星球上。

月球和地球在某些元素的同位素比例上也非常相似，这表明形成月球的喷射物质是原始地球与另一颗原行星的混合物。

让我们试着用简陋的模拟来重现一些简单的碰撞场景。在下面的演示中，你可以拖动撞击天体并改变它的初始速度，操作方式与我们在开头轨道模拟中所做的类似：

<div data-demo="sph_sim5"><div class="drawer_container ratio_50 full_width" data-id="sph_sim5"></div></div>

我们不知道这场碰撞的实际初始条件究竟是什么，但当一切最终尘埃落定时，结果很可能是月球绕着地球运转，同时两个天体都绕着各自的自转轴旋转。

下面的模拟大致展示了这一情景。请注意，它并不试图精确还原早期阶段涉及的距离、速度或表面细节，但这足以帮助我们探索<b style="color:#4480BF">地球</b>和<b style="color:#999">月球</b>之间引力效应的其他细节：

<div data-demo="tides1"><div class="drawer_container ratio_100" data-id="tides1"></div><div class="slider_camera" data-id="tides1_sl0"></div></div>

让我们先引入之前一直在探讨的更精细尺度的引力相互作用，看看地球对早期的月球施加了怎样的力。在下面的演示中，我在远离<b class="proto_earth">地球</b>的地方放置了<b class="c4">三个</b><b class="c0">小</b><b class="c2">天体</b>。起初，<b class="c4">这</b><b class="c0">三个</b><b class="c2">物体</b>等距排列，但请注意随着时间的推移，它们之间的距离发生了什么变化：

<div data-demo="tides3"><div class="drawer_container ratio_30 full_width" data-id="tides3"></div></div>

<span class="dashed c4">虚线</span><span class="dashed c2">圆圈</span>显示了<b class="c4">粉红色</b>和<b class="c2">青色</b>物体相对于中间<b class="c0">黄色</b>天体的初始位置。显然，这三个天体似乎在彼此远离。

回想一下，引力与物体间距离的平方成反比。当一个物体靠近它的<b class="proto_earth">大质量邻居</b>时，它也靠近构成那个<b class="proto_earth">邻居</b>的每一小块物质。我们可以用图表和箭头来可视化这一点，展示地球作用在这几个<b class="c4">等距</b><b class="c0">排列的</b><b class="c2">物体</b>上的<b class="gravity_force">引力</b>，这些物体位于不同的偏移距离处——你可以用下面的滑块来控制：

<div data-demo="tides4"><div class="drawer_container ratio_40 full_width" data-id="tides4"></div><div data-id="tides4_sl0"></div></div>

<b class="c4">粉红色天体</b>距离<b class="proto_earth">地球</b>最近，因此受到的<b class="gravity_force">力</b>最大，加速度也最大。相反，<b class="c2">青色天体</b>距离最远，因此受到的<b class="gravity_force">力</b>最小，速度增长得也没有<b class="c4">更近的</b><b class="c0">天体</b>那么快。正是这种<b class="gravity_force">力</b>的*差异*，增大了上一个模拟中各个物体之间的距离。

尽管<b class="c4">全部</b><b class="c0">三个</b><b class="c2">天体</b>都在向行星移动，但从<b class="c0">中间天体</b>的视角来看，它的两个邻居都在*远离*它。要理解这种效应，最简单的方法是计算作用在<b class="c0">中间天体</b>与其邻居上的<b class="gravity_force">力</b>之间的*差值*。我用<b class="c0">黄色箭头</b>画出了这些力差，并且为了便于看清，把箭头放大了：

<div data-demo="tides4a"><div class="drawer_container ratio_30 full_width" data-id="tides4a"></div><div data-id="tides4a_sl0"></div></div>

这些<b class="c0">黄色箭头</b>表示<b class="c4">粉红色</b>和<b class="c2">青色</b>天体*相对于*<b class="c0">黄色天体</b>所受到的实际作用力。在<b class="c0">黄色天体</b>看来，它的<b class="c4">两个</b><b class="c2">邻居</b>正被这些所谓的[*潮汐力*](https://en.wikipedia.org/wiki/Tidal_force)拉远；潮汐力正是源于各个天体所受引力的差异。

早期的月球也无法免于这些效应。由于轨道运动，它不会撞向我们的星球，但月球最靠近地球的部分受到的拉力比月球中心部分更强；而中心部分受到的拉力又比月球最远离地球的部分更强。我们可以通过在月球的一小块一小块区域上放置<b class="gravity_force">引力箭头</b>来可视化这些力：

<div data-demo="tides5"><div class="drawer_container ratio_100" data-id="tides5"></div><div class="slider_camera" data-id="tides5_sl0"></div></div>

然后，如果我们计算作用在这些小区域上的<b class="gravity_force">力</b>与作用在月球质心上的<b class="c5">力</b>之间的差值，就能可视化作用在月球本身的<b class="c0">潮汐力</b>。为了清晰起见，我画的箭头比实际的引力差大得多：

<div data-demo="tides5a"><div class="drawer_container ratio_100" data-id="tides5a"></div><div class="slider_camera" data-id="tides5a_sl0"></div></div>

如你所见，<b class="c0">潮汐力</b>试图把月球压扁，同时沿着朝向和背离地球的方向把它拉长。幸好月球自身的引力足够强，而且距离地球[足够远](https://en.wikipedia.org/wiki/Roche_limit)，因此地球引力的这些差异不会把月球撕裂。不过，月球确实会被拉长一点，形成略微细长的形状。

在下面的演示中，你可以用第二个滑块来可视化这种<b class="time_scrub">拉伸</b>，但请注意，你在这里看到的形变被*大大*夸张了：

<div data-demo="tides6"><div class="drawer_container ratio_100" data-id="tides6"></div><div class="slider_camera" data-id="tides6_sl0"></div><div data-id="tides6_sl1"></div></div>

随着这颗早期的月球不断绕轴自转，它的不同部分会轮流靠近和远离原始地球。这种拉长形变会沿着月球表面不断移动，持续改变它的形状。可想而知，让一个天体发生形变需要巨大的能量，而其中一部分能量不可避免地会因摩擦而耗散。

这些能量损失会导致整个形变过程出现延迟，月球某一区域的最大拉长量会出现在它刚刚经过离地球最近位置*之后*一点点。结果，这个被拉长的隆起并不会直接*指向*地球，而是会被月球的自转带到前方——拉长后的形状会略微*偏离轴线*。在下面的演示中，你可以调节这种被过度放大的<b class="c3">延迟</b>程度：

<div data-demo="tides7"><div class="drawer_container ratio_100" data-id="tides7"></div><div class="slider_camera" data-id="tides7_sl0"></div><div class="slider_c3" data-id="tides7_sl1"></div></div>

让我们在这里稍停一下，看看<b class="c0">潮汐力</b>会对这个被拉长且倾斜的天体产生什么影响。在下面的演示中，我画了一根<b style="color:#888">长杆</b>，它的两端系着<b style="color:#78593A">两根绳子</b>在拉它。你可以拖动滑块查看时间推移，看看这个装置在这些<b class="c0">力</b>的拉动下会如何运动：

<div data-demo="twist"><div class="drawer_container full_width ratio_30" data-id="twist"></div><div data-id="twist_sl0"></div></div>

注意，<b style="color:#888">长杆</b>一开始是倾斜的，与<b class="c0">拉力</b>的方向略微偏离轴线。这给了<b style="color:#78593A">绳子</b>一个力臂，<b class="c0">拉力</b>会将整根<b style="color:#888">长杆</b>顺时针旋转，直到它与这些<b class="c0">力</b>*对齐*。

这与早期自转的月球在<b class="c0">潮汐力</b>作用下发生形变的情况非常相似。由于拉长的方向略微偏离轴线，<b class="c0">潮汐力</b>会使月球顺时针旋转，从而缓缓减慢月球原本的逆时针自转！

早期月球实际的拉长幅度和偏轴角度都比我这里画的要小得多，而且它的非圆形轨道让情况变得更加复杂，但<b class="c0">潮汐力</b>的最终结果是减慢月球的自转，直到它与月球的平均轨道运动同步。

在整个过程中，月球的角动量必须守恒，因此随着月球自转减慢，它与地球的距离就会增加。这保持了所有物质旋转速度与它们到旋转中心距离之间的整体平衡。

在过去几段中，我们只关注了地球引力对月球的影响，但我们讨论的一切同样体现在月球引力对地球的影响上。月球也会在地球上造成一个略微拉长的隆起，随着地球自转在我们的星球表面[移动](https://en.wikipedia.org/wiki/Earth_tide)。

地球过去也转得更快，但潮汐力减慢了它的自转，将一部分角动量从自转运动转移到了两者的共同轨道运动中。这也增大了两个天体之间的距离。

即使在今天，地球的自转仍在非常缓慢地减速，平均每天的长度每世纪大约增加 2 毫秒。因此，月球也正以每年约 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">1.5 英寸</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">3.8 厘米</button>的速度远离地球。如今的一部分能量耗散是由地球本身的形变引起的，但大部分能量是以[*潮汐*](https://en.wikipedia.org/wiki/Tide)的形式耗散在海洋中。

驱动海洋潮汐的力与我们刚刚讨论的力本质完全相同。为了理解它们是如何运作的，让我们看一颗完全被深水层覆盖的<b class="c3">虚构行星</b>，它有一颗<b class="c1">较小的邻居</b>绕其运行。**白色箭头**代表<b class="c1">邻居</b>作用在当地海水上的引力。滑块可以让你控制<b class="time_speed">时间流速</b>：

<div data-demo="tides3d1"><div class="drawer_container ratio_100" data-id="tides3d1"></div><div class="slider_speed" data-id="tides3d1_sl0"></div></div>

靠近<b class="c1">橙色天体</b>的海水受到的拉力比远处的海水更强。这颗被水覆盖的<b class="c3">行星</b>的固体部分同样受到<b class="c1">邻居</b>的引力作用。和前面一样，我们可以计算作用在每一小团海水上的**力**与作用在固体天体中心的<b class="c5">力</b>之间的差值，从而得出作用在海水上的<b class="c0">潮汐力</b>：

<div data-demo="tides3d2"><div class="drawer_container ratio_100" data-id="tides3d2"></div><div class="slider_speed" data-id="tides3d2_sl0"></div></div>

在这些<b class="c0">潮汐力</b>的作用下，水面会发生形变，直到与<b class="c3">行星</b>自身的引力达到新的平衡。实际上，<b class="c0">潮汐力</b>很难直接对抗<b class="c3">行星</b>的引力把水“抬高”。潮汐形变主要是因为<b class="c0">潮汐力</b>沿表面切向作用，把水从这些区域“滑开”所造成的。

这里我们做一个理想化的假设：在这颗<b class="c3">行星</b>上，水在引力作用下可以非常迅速地流动和形变。这并不十分现实，但这种简化有助于说明潮汐运动的一些基本原理。下面的演示展示了这个因潮汐而形变的海洋的夸张视图。我还添加了一个可以拖动的<b class="observer">小人</b>，方便你更直观地看到该位置的水位：

<div data-demo="tides3d5"><div class="drawer_container ratio_110" data-id="tides3d5"></div><div class="slider_speed" data-id="tides3d5_sl0"></div></div>

下面的图表显示了<b class="observer">观察者</b>所在位置的水位随时间的变化。随着<b class="c3">行星</b>自转，海洋的不同区域会正对<b class="c1">环绕天体</b>，因此水位会随时间振荡。注意，潮汐力会产生<button type="button" data-demo-action="tides3d5_f2">*两个*隆起</button>，所以在行星自转一周期间，<b class="observer">观察者</b>会经历两次*高潮*和两次*低潮*。

在这个完全对齐的系统中，<b class="c1">较小的行星</b>正好围绕<b class="c3">较大的那颗</b>行星的赤道运行，那里也是水体隆起幅度<button type="button" data-demo-action="tides3d5_f0">最大</button>的地方，因此高潮与低潮之间的落差也最大。当你将<b class="observer">观察者</b>拖到隆起不那么明显<button type="button" data-demo-action="tides3d5_f1">的区域</button>时，潮汐就会变弱。

让我们打破这种赤道对称性，使<b class="c1">小天体</b>的轨道相对于<b class="c3">大行星</b>倾斜：

<div data-demo="tides3d7"><div class="drawer_container ratio_100" data-id="tides3d7"></div><div class="slider_speed" data-id="tides3d7_sl0"></div></div>

请注意，我们依然会看到两个隆起，但它们不再出现在同一纬度上。在大多数地区，两次高潮和两次低潮的高度不再相等，因为<b class="observer">观察者</b>可能离附近的隆起更近或更远。这在常规的每日两次振荡之外，额外叠加了每日一次的变化。此外，<b class="c1">该天体</b>在倾斜轨道上的运动还会使隆起在球体表面上下移动，从而为这些潮汐幅度增添了每月一次的变化。

系统中存在的任何其他天体也会施加潮汐力，从而产生另一对隆起。随着这些天体相对位置的变化，它们的隆起可能会对齐，形成幅度更大的潮汐。这些隆起也可能彼此错开，其中一个天体引起的低潮会部分抵消另一个天体引起的高潮。

我们在这里探讨的只是一个简化模型，描述的是完全被水覆盖的行星上会发生的情况。例如，我们没有考虑地壳本身的潮汐形变，也没有考虑能量耗散所导致的水体位移滞后。不过，其基本原理与驱动地球潮汐力的系统大体一致。月球以及程度较轻的太阳，都会对地球上的水体*施加*潮汐力。

地球上的水体如何对这些力做出*反应*，在很大程度上受陆地本身地理条件的影响。大陆和岛屿的大小与位置，海岸线、海湾、港湾和海峡的形状，以及海底的深度，都会显著影响在任意给定地点实际观测到的潮汐幅度和频率。

在世界上的[某些地区](https://en.wikipedia.org/wiki/Bay_of_Fundy)，高潮与低潮之间的平均落差可超过 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">38 英尺</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">11 米</button>，而在[某些海域](https://en.wikipedia.org/wiki/Baltic_Sea)，潮汐却几乎察觉不到。从[全球视角](https://www.youtube.com/watch?v=PSJRymZ5bJs)观察潮汐运动，可以看到显然无法简单归入隆起模型的复杂图样，但局部潮位的变化依然可以分解为遵循月球、地球和太阳相对运动的周期。

我们已经领略过太阳影响力的其他一些侧面，例如它如何通过改变偏心率和半长轴来影响月球轨道。为了完整理解太阳对月球轨迹的作用，我们终于得正式介绍一下我们的母恒星了。

## 月球、地球和太阳

让我们把这三个天体并排放在一起，以<button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">英制单位</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">公制单位</button>对比它们的统计数据：

<div data-demo="table_image1"><table data-id="ems_table"><tr data-id="sun_row"><td class="row_title"></td><td class="image" colspan="3"><div class="drawer_container ratio_33 full_width" data-id="table_image1"><div data-id="sun"></div></div></td><td class="item_unit"></td></tr><tr><td class="row_title"></td><td class="item_index" data-caption="">月球</td><td class="item_index" data-caption="">地球</td><td class="item_index" data-caption="">太阳</td><td></td></tr><tr><td class="row_title" data-caption="">质量</td><td class="item_index"><span class="imperial_word">0.01619</span><span class="metric_word">0.07346</span></td><td class="item_index"><span class="imperial_word">1.317</span><span class="metric_word">5.972</span></td><td class="item_index"><span class="imperial_word">438,470</span><span class="metric_word">1,988,500</span></td><td class="item_unit">× <span class="imperial_word"><sup>25</sup> lb</span><span class="metric_word"><sup>24</sup> kg</span></td></tr><tr><td class="row_title" data-caption="">平均半径</td><td class="item_index"><span class="imperial_word">1079.6</span><span class="metric_word">1737.4</span></td><td class="item_index"><span class="imperial_word">3958.8</span><span class="metric_word">6371.0</span></td><td class="item_index"><span class="imperial_word">432,300</span><span class="metric_word">695,700</span></td><td class="item_unit"><span class="imperial_word">mi</span><span class="metric_word">km</span></td></tr><tr><td class="row_title" data-caption="">体积</td><td class="item_index"><span class="imperial_word">0.5270</span><span class="metric_word">2.1968</span></td><td class="item_index"><span class="imperial_word">25.9876</span><span class="metric_word">108.321</span></td><td class="item_index"><span class="imperial_word">33,810,247</span><span class="metric_word">140,927,257</span></td><td class="item_unit">× 10<sup>10</sup> <span class="imperial_word">mi</span><span class="metric_word">km</span><sup>3</sup></td></tr><tr><td class="row_title" data-caption="">平均密度</td><td class="item_index"><span class="imperial_word">208.8</span><span class="metric_word">3344</span></td><td class="item_index"><span class="imperial_word">344.2</span><span class="metric_word">5513</span></td><td class="item_index"><span class="imperial_word">87.9</span><span class="metric_word">1408</span></td><td class="item_unit"><span class="imperial_word">lb/ft<sup>3</sup></span><span class="metric_word">kg/m<sup>3</sup></span></td></tr></table><div class="slider_camera" data-id="table_image1_sl0"></div></div>

太阳的质量是地球的 332,950 倍，使另外两个天体相形见绌。尽管太阳的密度低得多，但它的半径仍然是地球的 109 倍以上。

在正常缩放比例下，你可能勉强能看到地球这个小点，而月球多半几乎完全看不见。为此，你可以使用滑块同时<b class="camera">放大</b>这三个天体，亲眼见证太阳是多么庞大。

到太阳的距离则更加惊人。在下面的演示中，你可以从地月系统<b class="camera">拉远视角</b>，直到看到我们的恒星：

<div data-demo="sun_scale"><div class="drawer_container ratio_30 full_width" data-id="sun_scale"></div><div class="slider_camera" data-id="sun_scale_sl0"></div></div>

在这个尺度下，地球和月球之间看似遥远的<b class="c3">距离</b>几乎完全消失了，而这两个天体的渺小也让它们隐没在黑暗之中。这里以<button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">英里</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">千米</button>显示的数值，是 21<sup>st</sup> 世纪太阳与地月系统质心 <span class="barycenter"></span> 之间的<b style="color:#7AB8BA">最大</b>、<b style="color:#C4B897">平均</b>和<b style="color:#DDA8A8">最小</b>距离。

虽然我们刚才看到的距离和尺寸都是准确的，但地球和月球相对于太阳的位置与运动要更复杂一些。在下面的演示中，你可以看到地球和月球在共同绕太阳运行路径上的三维模拟。你可以拖动它来改变视角，用第一个滑块<b class="camera">放大</b>这些天体，或者用第二个滑块调整<b class="time_speed">时间流速</b>：

<div data-demo="em_orbit1"><div class="drawer_container ratio_100" data-id="em_orbit1"></div><div class="slider_camera" data-id="em_orbit1_sl0"></div><div class="slider_speed" data-id="em_orbit1_sl1"></div></div>

涉及这三个天体时，我们无法再用简单的二维方式描述地球和月球的全部运动。让我们先聚焦于地月质心 <span class="barycenter"></span> 绕太阳的路径，来剖析其中发生了什么：

<div data-demo="em_orbit2"><div class="drawer_container ratio_100" data-id="em_orbit2"></div><div class="slider_camera" data-id="em_orbit2_sl0"></div><div class="slider_speed" data-id="em_orbit2_sl1"></div></div>

从<button type="button" data-demo-action="em_orbit2_f0">俯视图</button>看，我们可以清楚地看到熟悉的椭圆形。当<button type="button" data-demo-action="em_orbit2_f1">从侧面</button>观察时，会发现质心的运动位于一个平坦的平面内，我用<b class="ecliptic">蓝色</b>将它高亮标出了。这个平面称为[*黄道*](https://en.wikipedia.org/wiki/Ecliptic)。

传统上，<b class="ecliptic">黄道</b>被定义为地球绕太阳运动的平面，但[*现代定义*](https://www.iau.org/static/resolutions/IAU2006_Resol1.pdf)基于地月系统*质心*的平均运动。如果你近距离<button type="button" data-demo-action="em_orbit2_f2">放大</button>质心 <span class="barycenter"></span>，可以看到月球以及程度小*得多*的地球，在绕太阳运行时如何上下穿过这个<b class="ecliptic">平面</b>。从某种意义上说，*两个*天体都在绕太阳运行，同时月球也在绕地球运行。

由于太阳的存在，质心 <span class="barycenter"></span> 不再像在简单的二体太空模拟中那样沿直线运动。通常来说，[三体](https://en.wikipedia.org/wiki/Three-body_problem)在引力作用下的运动可能会变得非常混沌，但幸运的是，月球和地球已经稳定成了一个平衡且可预测的系统。

地月质心 <span class="barycenter"></span> 位于地球内部，因此质心绕太阳的运动与我们在地球上熟悉的周年运动非常接近。你可以在我[早前的文章](https://ciechanow.ski/earth-and-sun/)中了解更多关于地球旅程的内容，不过就我们此处的需要而言，只需假设地月系统绕太阳运行一周大约需要一年就足够了。

让我们更仔细地观察地球和月球绕其质心的运动。我们已经讨论过月球绕地球的运动如何构成月球的<b class="orbital">轨道面</b>——在下面的演示中，我用一个<b class="orbital">淡灰色圆盘</b>标出了它：

<div data-demo="em_orbit5"><div class="drawer_container ratio_100" data-id="em_orbit5"></div><div class="slider_camera" data-id="em_orbit5_sl0"></div><div class="slider_speed" data-id="em_orbit5_sl1"></div></div>

月球的<b class="orbital">轨道面</b>并非平躺在<b class="ecliptic">黄道</b>内，而是以一个<b class="c3">角度</b>相对于它倾斜。这个<b class="c3">倾角</b>会随时间略有变化，平均值为 5.145°。

<b class="c3">倾角</b>让我们可以确定月球<b class="orbital">轨道面</b>朝向的一个方面，但还有另一个角度需要考虑。请注意，倾斜的<b class="orbital">轨道面</b>与<b class="ecliptic">黄道</b>相交形成了一条直线，称为<b class="line_of_nodes">交点线</b>：

<div data-demo="em_orbit6"><div class="drawer_container ratio_100" data-id="em_orbit6"></div><div class="slider_camera" data-id="em_orbit6_sl0"></div><div class="slider_speed" data-id="em_orbit6_sl1"></div></div>

月球会在两个位置穿过这条<b class="line_of_nodes">直线</b>：分别是在它运行到<b class="ecliptic">黄道</b><b class="descending">下方</b>和<b class="ascending">上方</b>的途中。这<b class="descending">两</b><b class="ascending">个点</b>被称为[*轨道交点*](https://en.wikipedia.org/wiki/Orbital_node)。<b class="descending">红点</b>是<b class="descending">降交点</b>，因为月球在这里潜入，或者说*下降*到<b class="ecliptic">黄道</b>下方。类似地，<b class="ascending">绿点</b>是<b class="ascending">升交点</b>，因为月球在这里升起，或者说*上升*到<b class="ecliptic">黄道</b>上方。

为了确定<b class="line_of_nodes">交点线</b>在空间中的朝向，我们需要引入<b class="c2">参考方向</b>。该<b class="c2">参考方向</b>与<b class="line_of_nodes">交点线</b>上<b class="ascending">升交点</b>方向之间的<b class="c0">角度</b>称为<b class="c0">升交点黄经</b>：

<div data-demo="em_orbit7"><div class="drawer_container ratio_100" data-id="em_orbit7"></div><div class="slider_camera" data-id="em_orbit7_sl0"></div><div class="slider_speed" data-id="em_orbit7_sl1"></div></div>

即使以比现实生活<button type="button" data-demo-action="em_orbit7_f0">快 20 万倍的速度</button>运行这个模拟，<b class="c0">升交点黄经</b>似乎也只略有波动，使<b class="line_of_nodes">交点线</b>在空间中保持相对稳定。然而，当我们把速度进一步加快时，就会开始察觉到一些可预测的移动：

<div data-demo="em_orbit7a"><div class="drawer_container ratio_100" data-id="em_orbit7a"></div><div class="slider_camera" data-id="em_orbit7a_sl0"></div><div class="slider_speed" data-id="em_orbit7a_sl1"></div></div>

<b class="line_of_nodes">交点线</b>会随时间持续旋转，这体现在那个角度极其缓慢地循环转过整整 360 度。这种效应称为[*交点进动*](https://en.wikipedia.org/wiki/Nodal_precession)，主要由太阳的引力扰动月球路径所致。

当<button type="button" data-demo-action="em_orbit7a_f0">从上方观察</button>时，月球的<b class="orbital">轨道面</b>顺时针旋转，与月球绕地球运行的方向*相反*。该<b class="orbital">轨道面</b>完成一次旋转大约需要 <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">18.61 年 </button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">18 年 223 天</button>。

月球连续两次经过<b class="ascending">升交点</b>之间的周期称为*交点月*。由于交点进动，月球回到<b class="ascending">升交点</b>所需的时间比它再次穿过<b class="c2">参考线</b>的时间略短，因此一个交点月平均为 <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.212 天</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 天 5 小时 5 分钟</button>。

交点进动对地球和月球的相对运动还有另外两个影响，但要看清它们，我们首先需要更详细地可视化这两个天体的自转运动。我在下面标出了<b class="earth">地球</b>和<b class="moon">月球</b>的自转轴与垂直于<b class="ecliptic">黄道面</b>方向之间的<b class="c0">两个</b><b class="c1">夹角</b>。这衡量了这两个天体相对于<b class="ecliptic">黄道</b>的[*轴倾角*](https://en.wikipedia.org/wiki/Axial_tilt)：

<div data-demo="em_orbit8"><div class="drawer_container ratio_100" data-id="em_orbit8"></div><div class="slider_camera" data-id="em_orbit8_sl0"></div><div class="slider_speed" data-id="em_orbit8_sl1"></div></div>

地球的<b class="earth">自转轴</b>在空间中保持稳定，其<b class="c0">轴倾角</b>目前的数值约为 23.44°。目前，这一数值正以每世纪约 0.013° 的速度极其缓慢地减小。

另一方面，月球的<b class="moon">自转轴</b>几乎完全垂直于<b class="ecliptic">黄道面</b>。月球的<b class="c1">轴倾角</b>平均仅为 1.543°，并伴随微小波动，这与其<b class="orbital">轨道面</b>经历的倾角变化类似。

让我们从上方俯视这些自转轴。在下一个演示中，我标出了<b class="c2">参考方向</b>与两个平面之间的<b class="c4">两个</b><b class="c5">夹角</b>；这两个平面分别包含<b class="earth">地球</b>和<b class="moon">月球</b>的自转轴，且同时垂直于<b class="ecliptic">黄道</b>：

<div data-demo="em_orbit9"><div class="drawer_container ratio_100" data-id="em_orbit9"></div><div class="slider_camera" data-id="em_orbit9_sl0"></div><div class="slider_speed" data-id="em_orbit9_sl1"></div></div>

天体自转轴的这种旋转运动称为[*轴进动*](https://en.wikipedia.org/wiki/Axial_precession)。地球的自转轴<b class="c4">旋转</b>得非常缓慢，大约需要 26,000 年才能完成一个完整的周期。

与地球自转轴相比，月球自转轴的<b class="c5">旋转</b>要快得多，只需 <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">18.61 年 </button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">18 年 223 天</button>就能转完一圈。你可能还记得，这与月球交点进动（即<b class="line_of_nodes">交点线</b>随时间旋转）的周期完全相同。事实上，月球自转轴的朝向严格受月球<b class="orbital">轨道面</b>朝向的控制。

这种依赖关系体现在下面的演示中，我在其中画出了一条垂直于<b class="ecliptic">黄道面</b>的<b class="c3">蓝线</b>、一条垂直于月球<b class="orbital">轨道面</b>的<b class="gray">深灰线</b>，以及代表月球自转轴的<b class="moon">白线</b>：

<div data-demo="em_orbit10"><div class="drawer_container ratio_100" data-id="em_orbit10"></div><div class="slider_camera" data-id="em_orbit10_sl0"></div><div class="slider_speed" data-id="em_orbit10_sl1"></div></div>

<b class="c3">这</b><b class="gray">三条</b><b class="white">线</b>始终共面。这一关系被总结为[*卡西尼第三定律*](https://en.wikipedia.org/wiki/Cassini%27s_laws)，它指出月球的<b class="white">自转轴</b>始终位于<b class="c3">另外</b><b class="gray">两条</b>线所构成的平面内。当月球的<b class="orbital">轨道面</b>因交点进动而旋转时，月球的<b class="white">自转轴</b>也随之旋转。

关于交点进动，我们需要考虑的最后一个方面是它对地球上观察者的影响。随着月球<b class="orbital">轨道面</b>的旋转，它与地球自转轴的对齐程度会或高或低地变化。

在下面的模拟中，我将相机的“向上”方向旋转至与地球的<b class="earth">自转轴</b>一致，并让观察视角随月球的<b class="orbital">轨道面</b>同步旋转，从而让我们能以固定不变的视角观察这些元素。然后，我标出了地球<b class="earth">自转轴</b>与月球<b class="orbital">轨道面</b>的<b class="gray">垂直方向</b>之间的<b class="c0">夹角</b>：

<div data-demo="em_orbit12"><div class="drawer_container ratio_100" data-id="em_orbit12"></div><div class="slider_camera" data-id="em_orbit12_sl0"></div><div class="slider_speed" data-id="em_orbit12_sl1"></div></div>

注意这个<b class="c0">夹角</b>会在很长一段时间内来回摆动，最小值约为 18.13°，最大值约为 28.72°——我用较淡的线条标出了这两个极值。在 <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">18.61 年 </button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">18 年 223 天</button>的时间里，轨道面会经历一个完整的倾斜周期。

根据月球轨道面的这个<b class="c0">相对夹角</b>，地球上的观察者会看到月球在天空中扫过一条更宽或更窄的带状区域。在下面的演示中，我们看到的轨迹标出了月球 30 天内划过天空的路径。滑块可以让你在未来 <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">18.61 年 </button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">18 年 223 天</button>的整个周期内跳跃浏览时间：

<div data-demo="sky14"><div class="split_container big_small"><div class="drawer_container" data-id="sky14"></div><div class="drawer_container ratio_100" data-id="hemi16"></div></div><div class="long_slider" data-id="sky14_sl0"></div></div>

注意，随着年份推移，月球位置所在的“带状区域”宽度会变窄又变宽，这与月球轨道面和地球自转轴相对朝向的变化相对应。

主要是太阳的引力扰动了月球轨道，使其偏离完美的椭圆路径。当月球绕地球公转、而地月这两个天体又绕太阳公转时，太阳与月球之间的距离不断变化。这改变了这些引力相互作用的强度，从而引发了进动效应。

我在这里讨论的只是月球在太空中运动的主要且最明显的组成部分。从历史上看，[*月球理论*](https://en.wikipedia.org/wiki/Lunar_theory)这门学科试图将月球的运动分解为各种取决于月球、地球和太阳相对位置的周期性分量。其中许多效应甚至有[各自的名称](https://en.wikipedia.org/wiki/Lunar_theory#Largest_or_named_lunar_inequalities)。

预测月球位置的[现代进展](https://ssd.jpl.nasa.gov/doc/Park.2021.AJ.DE440.pdf)依赖于用计算机直接模拟所有行星、它们的卫星以及太阳系中数百个其他小天体的运动。这些计算还会考虑其他效应，例如天体的非球形形状，或由[广义相对论](https://en.wikipedia.org/wiki/General_relativity)引起的更复杂的引力相互作用。

对我们而言，是时候不再仅仅观察太阳的引力影响了。我们终于准备好把目光投向它带来的视觉效果。

## 阳光

让我们看看地球和月球在太空中实际的样子。为了方便你在<b class="camera">拉近视角</b>时找到太阳，<b class="c0">黄线</b>标示了这两个天体“朝向太阳”的方向：

<div data-demo="em_orbit20"><div class="drawer_container ratio_100" data-id="em_orbit20"></div><div class="slider_camera" data-id="em_orbit20_sl0"></div><div class="slider_speed" data-id="em_orbit20_sl1"></div></div>

由于太阳非常遥远，在任何时刻，阳光都几乎将月球和地球均匀地划分为被照亮和未被照亮的两半。随着这些天体绕各自的轴自转，它们会经历各自的*太阳日*。在下面的演示中，我加上了大家熟悉的固定在这些天体表面的箭头，以便我们更精确地追踪它们的朝向：

<div data-demo="em_orbit22"><div class="drawer_container ratio_100" data-id="em_orbit22"></div><div class="slider_camera" data-id="em_orbit22_sl0"></div><div class="slider_speed" data-id="em_orbit22_sl1"></div></div>

对我们的星球而言，地面上的同一地点平均需要 24 小时才能再次<b class="c0">指向太阳</b>。月球的自转慢得多，因此月球上一个太阳日的对应周期持续地球时间的 <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">29.530 天</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">29 天 12 小时 44 分钟</button>。

这些周期比按穿过<b class="c2">参考方向</b>来衡量的绕自转轴转动一圈的时间更长。这些天体不断在各自的轨道上移动，<b class="c0">“朝向太阳”</b>的方向也在不断前移，因此天体需要额外多转一点，箭头才能再次与<b class="c0">该方向</b>对齐。

让我们跳回地球表面，看看阳光如何影响我们在天空中看到的景象。你可以使用下面的滑块分别调整<b class="color_date">日期</b>和<b class="color_time">时间</b>：

<div data-demo="sky20"><div class="split_container big_small"><div class="drawer_container" data-id="sky20"></div><div class="drawer_container ratio_100" data-id="hemi20"></div></div><div class="slider_date" data-id="sky20_sl0"></div><div class="slider_time" data-id="sky20_sl1"></div></div>

注意，阳光穿过地球大气层时会发生[*散射*](https://en.wikipedia.org/wiki/Rayleigh_scattering)，使白天的天空呈现我们熟悉的蓝色，而在日出和日落时呈现偏黄和偏红的色调。我再次将地球设为透明，以便你能看到地平线下方——在那里我隐藏了所有大气效果。

注意，我们常常能在白天的蓝天中看到月球，因为月球表面反射的阳光会在天空本身的光线之上叠加额外的光。月球的暗部不反射任何光线，所以在那片未被照亮的区域，我们只看到天空原本的蓝色。

对我们而言最重要的是，在<b class="color_date">许多天</b>的时间里，月球上的光照也会发生变化，但为了看得更清楚，我们必须拉近视角并将相机锁定在月球被照亮的表面上：

<div data-demo="sky23"><div class="split_container big_small"><div class="drawer_container" data-id="sky23"></div><div class="drawer_container ratio_100" data-id="hemi23"></div></div><div class="slider_date" data-id="sky23_sl0"></div><div class="slider_time" data-id="sky23_sl1"></div></div>

随着时间的推移，月球会经历不同的[*月相*](https://en.wikipedia.org/wiki/Lunar_phase)，在完全被照亮和完全未被照亮之间循环变化。传统上，这些月相各有特定的名称，你可以在下面的演示中<b class="time_scrub">拖动浏览</b>：

<div data-demo="sky26"><div class="drawer_container ratio_100" data-id="sky26"></div><div class="dark" data-id="sky26_seg0"></div><div class="long_slider" data-id="sky26_sl0"></div></div>

为了尽量减少干扰地观察光照的变化过程，我展示了从北极或南极看到的这些月相，并移除了所有大气效果。正如我们前面所见，更典型的观察者会看到月球嵌在昏暗或明亮的天空中经历盈亏变化，而且随着观察者改变观察方向以保持月球在视野内，月球也会随之旋转。

月相是由月球、地球和太阳相对位置的变化引起的。在下面的演示中，你可以从太空视角看到这些天体，其中视锥展示了随着<b class="time_scrub">时间推移</b>地球上的观察者所看到的景象。为了更清晰地观察，你可以用右下角的 <span class="planet_icon"></span> 按钮改变天体的大小：

<div data-demo="em_orbit25"><div class="drawer_container ratio_100" data-id="em_orbit25"></div><div class="slider_camera" data-id="em_orbit25_sl0"></div><div data-id="em_orbit25_sl1"></div></div>

太阳总是照亮月球的大约一半，而从地球上看到的月相之所以会变化，是因为我们看到的是月球被照亮表面中不同的部分。

同一月相连续两次出现之间的周期称为*朔望月*——这一周期平均为 <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">29.530 天</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">29 天 12 小时 44 分钟</button>。平均朔望月与月球上的平均太阳日时长相同，因为锁定的自转与公转运动使两者保持一致。

在我们看过的四个太阴月中，朔望月是最长的一个。由于月球和地球在绕太阳的轨道上不断前进，月球需要多花一点时间才能回到相对于地球和太阳的同一位置。历月的长度正是基于朔望月，但十二个月各自的长度都经过了调整，以便它们能整齐地排进一个完整的历年。

当我们从黄道面上方观察新月或满月时，太阳、月球和地球对齐成一线。然而，由于月球轨道面的倾角，这三个天体通常并不在一条直线上，从侧面看，月球会略低于或高于黄道。

当我们观察地球和月球在太空中投下的影子时，这一点看得最为清楚。为了让这两个天体投下的暗锥形影子可见，我用太阳光填满了整个空间：

<div data-demo="em_orbit30"><div class="drawer_container ratio_100" data-id="em_orbit30"></div><div class="slider_camera" data-id="em_orbit30_sl0"></div><div class="slider_speed" data-id="em_orbit30_sl1"></div></div>

当月球、地球和太阳排成一线，且地球或月球落入彼此的阴影中时，我们就能目睹真正令人叹为观止的天文现象——食（日食与月食）。要理解食的细节，我们先来认识一下刚才看到的锥形阴影，以及它们对观察者会产生怎样的影响。

下面的演示展示了一个说明性的例子，包含<b style="color:#fff">太阳</b>、某个<b class="c2">天体</b>，以及一名正望向<b style="color:#fff">太阳</b>的<b class="observer">观察者</b>。右侧显示了这名佩戴减光设备的<b class="observer">观察者</b>所看到的<b style="color:#fff">太阳</b>。你可以拖动那个<b class="c2">天体</b>，观察它的位置如何影响<b class="observer">观察者</b>看到的画面：

<div data-demo="shadow"><div class="drawer_container full_width ratio_30" data-id="shadow"></div></div>

请注意，阳光形成了三个截然不同的区域。在<b class="c3">蓝色区域</b>内，<b class="observer">观察者</b>完全看不到<b style="color:#fff">太阳</b>——它被<b class="c2">行星</b><button type="button" data-demo-action="shadow_f0">完全遮挡</button>了。在<b class="c1">橙色区域</b>内，<b class="observer">观察者</b>看到<b style="color:#fff">太阳</b>被<button type="button" data-demo-action="shadow_f1">部分遮挡</button>，且<b class="observer">观察者</b>越靠近<b class="c1">橙色区域</b>的外边界，露出的<b style="color:#fff">太阳</b>就越多。而在<b class="c1">橙色区域</b>之外，观察者总是能看到<button type="button" data-demo-action="shadow_f2">完整的</button><b style="color:#fff">太阳</b>。

当月球遮住太阳、使地球落入月球的阴影中时，就会发生*日食*。这些条件只能在朔（新月）前后满足，但并不是每次新月都一定会发生日食。

在刚才的模拟中，我们可以轻松地拖动<b class="c2">行星</b>，挡住飘浮在太空中某处的<b class="observer">观察者</b>望向<b style="color:#fff">太阳</b>的视线。遗憾的是，月球的轨道是倾斜的，这使得它的阴影很难恰到好处地落在地球上，从而遮挡住地球上观察者的太阳。

通过追踪连续几个朔望月内新月的位置，我们在地球的天空中能看得更清楚——你可以用滑块<b class="time_scrub">逐个翻看</b>。我用一条<b class="c5">深粉色线条</b>勾勒出了月球的轮廓：

<div data-demo="sky28"><div class="split_container big_small"><div class="drawer_container" data-id="sky28"></div><div class="drawer_container ratio_100" data-id="hemi28"></div></div><div data-id="sky28_sl0"></div></div>

顺便注意，新月期间肉眼永远看不到月球，因为此时阳光几乎完全照射在月球的背面。而且月球要么位于太阳附近耀眼明亮的天空中，要么在夜空中隐藏在地平线以下。不过，如果月球相对于黄道的位置足够凑巧，在精心拍摄的望远镜照片中，它那被照亮的新月边缘仍可能[勉强可见](http://www.astrophoto.fr/new_moon_2010april14.html)。

要让太阳和月球在视觉上重叠，月球必须非常靠近<b class="ecliptic">黄道面</b>。为此，连接月球穿过<b class="ecliptic">黄道</b>时<b class="descending">下沉至下方</b>或<b class="ascending">升至上方</b>的位置的<b class="line_of_nodes">交点线</b>，需要大致<b class="c0">朝向太阳</b>。

你可以在下面的演示中体验这一点：用第二个滑块<b class="time_scrub">拖动时间</b>，看看形成 [2024 年 4 月 8 日](https://en.wikipedia.org/wiki/Solar_eclipse_of_April_8,_2024)横跨北美洲那场日食的条件：

<div data-demo="em_orbit6a"><div class="drawer_container ratio_100" data-id="em_orbit6a"></div><div class="slider_camera" data-id="em_orbit6a_sl0"></div><div data-id="em_orbit6a_sl1"></div></div>

让我们更详细地分析那一天投射在地球上的阴影。在下面的演示中，右侧展示的是处于向阳面地球上的观察者，以及扫过地球表面的月球阴影；左侧展示的是该观察者透过日食眼镜看到的太阳特写视图：

<div data-demo="sky30"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky30"></div><div class="drawer_container ratio_100" data-id="hemi30"></div></div><div class="long_slider" data-id="sky30_sl0"></div></div>

请注意地球上的<b class="c3">蓝色</b>和<b class="c1">橙色</b>曲线。它们与我们之前看到的阴影区域相对应，将地球表面划分成了三个不同的区域。在<b class="c1">橙色</b>形状之外，太阳没有被月球遮挡，因此地球上的这些地区感受不到任何日食影响。

在<b class="c1">橙色</b>形状*内部*，太阳被月球部分遮挡——这些地区会经历*日偏食*。观察者离<b class="c3">蓝色</b>形状越近，太阳被遮挡得就越多，地面也就越暗。

最后，在<b class="c3">蓝色区域</b>内，太阳被月球<button type="button" data-demo-action="sky30_f0">完全遮挡</button>，发生*日全食*。下面是对这一景象的模拟再现，展示了[太阳可见的日冕](https://en.wikipedia.org/wiki/Stellar_corona)以及从太阳表面喷射而出的[日珥](https://en.wikipedia.org/wiki/Solar_prominence)：

<div data-demo="eclipse"><div class="drawer_container ratio_100" data-id="eclipse"></div></div>

尽管太阳非常巨大，但它也非常遥远，因此在肉眼可见的天空中，它与月球的大小几乎相同，这才使日全食成为可能。不过请记住，月球沿非圆形轨道运行，因此它在天空中的视大小会随时间变化。当月球离地球较远时，它可能无法完全遮住太阳。[2023 年 10 月 14 日](https://en.wikipedia.org/wiki/Solar_eclipse_of_October_14,_2023)的日食就是如此：

<div data-demo="sky33"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky33"></div><div class="drawer_container ratio_100" data-id="hemi33"></div></div><div class="long_slider" data-id="sky33_sl0"></div></div>

<button type="button" data-demo-action="sky33_f0">这种</button>类型的日食被称为*日环食*。发生日环食时，关键的全食<b class="c3">蓝色区域</b>不复存在，因为太阳总有一部分是可见的。

当换成地球将阴影投射到月球上时，就会发生*月食*。月食只发生在满月前后。在下面的演示中，你可以看到 [2022 年 11 月 8 日](https://en.wikipedia.org/wiki/November_2022_lunar_eclipse)发生的月全食。<b class="c1">橙色</b>和<b class="c3">蓝色</b>形状再次界定了从月球视角看，太阳被<b class="c1">部分</b>或<b class="c3">完全</b>遮挡的区域。请注意，为了体现这一现象的视觉感知效果，我在月球被遮蔽的过程中动态调整了相机的亮度设置：

<div data-demo="sky36"><div class="split_container big_small"><div class="drawer_container" data-id="sky36"></div><div class="drawer_container ratio_100" data-id="hemi36"></div></div><div class="long_slider" data-id="sky36_sl0"></div></div>

在全食期间，月球上完全被遮蔽的区域会显现出暗淡的红光。这种红色色调是因为阳光穿过地球大气层时发生了散射和折射——月球表面“看到”的是太阳藏在整颗地球地平线正后方时，环绕我们星球的日出与日落红环。

食之所以如此罕见，是因为多个各自拥有不同周期的轨道运动需要恰好对齐才会发生。如果月球轨道不是倾斜的，那么每次新月时地球上某处都会发生日食，每次满月时都会发生月食。

夜空中还有一种与阳光有关的效应你可能也观察到过。观察蛾眉月时，你有时会发现就连没有被阳光照亮的那部分依然隐约可见。我在这里模拟了这一现象：

<div data-demo="sky40"><div class="drawer_container ratio_100" data-id="sky40"></div></div>

照亮月球暗面的其实是地球反射的阳光，这一效应被恰如其分地称为[*地照*](https://en.wikipedia.org/wiki/Earthlight_(astronomy))。地照的强弱取决于地球上的云层覆盖情况以及三个天体的相对位置。

至此，我们将再次离开地球表面，重返太空，以完全自由的视角去探索阳光与月球表面的相互作用：

<div data-demo="moon3"><div class="drawer_container ratio_100" data-id="moon3"></div><div class="long_slider" data-id="moon3_sl0"></div></div>

当我们观察被照亮的月球时，它的表面地貌只能靠颜色变化，以及阳光斜射的明暗界线附近所投下的阴影来辨认——你可能已经注意到了所有环形山和山脉的边缘。让我们近距离探索月球表面的细节吧。

## 月球表面

虽然写实视图能让我们对月球表面有个大致印象，但借助两项视觉调整，我们可以更清楚地看清它的地形。首先，我为高程着色——<b><span class="elevation_gradient">颜色越亮</span></b>，该区域的高度就越高。月球谈不上有海平面，因此通常将等于月球平均半径的高度定为 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">0 英尺</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">0 米</button>的基准。其次，我将 3D 模型中的高度差放大到实际值的*十倍*，让高程变化更加显眼：

<div data-demo="moon5"><div class="drawer_container ratio_80" data-id="moon5"></div></div>

这一模式揭示了月球表面巨大的地形起伏。月球上的[最高点](https://en.wikipedia.org/wiki/Selenean_summit)高出月球平均半径 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">35,387 英尺</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">10,786 米</button>，而[最低点](https://en.wikipedia.org/wiki/Antoniadi_(lunar_crater))则低于该平均值 <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">30,112 英尺</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">9,178 米</button>。

月球的大片区域都布满了[*撞击坑*](https://en.wikipedia.org/wiki/Impact_crater)，而且许多撞击坑内部还有更多的撞击坑。这些撞击坑是在流星体和小行星等各种*撞击体*击中月球表面时形成的。

根据撞击体的大小和速度，会形成不同类型的撞击坑。较小的撞击体形成碗状、边缘隆起的*简单撞击坑*。较大的物体撞击表面则形成[*复杂撞击坑*](https://en.wikipedia.org/wiki/Complex_crater)。在复杂撞击坑中，撞击点下方的区域可能回弹抬升，形成中央峰——即撞击坑正中央耸立的一座山峰。能量最大的撞击会产生[*多环盆地*](https://en.wikipedia.org/wiki/Multi-ringed_basin)，中心撞击点周围环绕着同心山脊。如果你仔细观察，就能在月球表面看到所有这些类型的撞击坑。

请注意，所有撞击坑都呈圆形。撞击体击中月球的速度极高，达到了每*秒* <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">12 到 45 英里</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">20 到 70 公里</button>的量级。当撞击体猛烈砸入地面时，会产生强烈的压缩冲击波，在地下呈半球形向四面八方扩散。

正是这种爆炸般冲击波的传播，造就了撞击坑的圆形轮廓——即便撞击体本身不是球形，或者它是以一定角度斜撞月球的，也是如此。事实上，撞击体[最有可能](https://www.researchgate.net/publication/11766531_Understanding_Oblique_Impacts_from_Experiments_Observations_and_Modeling)以 45° 角击中行星表面，只有非常倾斜的撞击才会形成[拉长的撞击坑](https://en.wikipedia.org/wiki/Messier_%28crater%29)。

这股冲击波会掘起地表物质，将其抛射到撞击坑四周。碎屑落回地面时，往往会砸出更小的次级撞击坑。撞击抛射出的物质还能飞到远得多的地方，形成[*辐射纹系统*](https://en.wikipedia.org/wiki/Ray_system)。你可以在月球表面看到这些呈条纹状的痕迹。在下面的演示中，这个可拖动的小指示器会同时标出两个视图上的同一位置，让你看到正常阳光下可见地貌的<b><span class="elevation_gradient">高程</span></b>：

<div data-demo="moon7"><div class="drawer_container full_width ratio_50" data-id="moon7"></div><div class="long_slider" data-id="moon7_sl0"></div></div>

你可能已经注意到，许多最大的盆地都有相对平坦、没有撞击坑的底部——这些就是[*月海*](https://en.wikipedia.org/wiki/Lunar_mare)。“maria”是拉丁语单词 *mare* 的复数形式，意思是*海*。约三十亿年前，这些撞击盆地被熔岩淹没，抹去了该区域内原有撞击坑的痕迹。

由于这些熔岩的化学成分不同，月海的颜色更暗，我们在月球表面很容易就能看出来。从地球上用肉眼就能清晰看到月海，它们构成了月球独特的暗斑。

早期的太阳系是一个充满暴力的地方，不过即使在今天，月球依然在不断遭受流星体的撞击。大大小小撞击累积下来的结果直观地体现为各种撞击坑，而许多微撞击体也同样影响着月球表面。月球几乎没有大气层，因此即便是最微小的太空尘埃也能直接撞击月球表面，而不会像在地球上那样在空气中燃烧殆尽。

在月球形成后的数十亿年间，每一次撞击都不断击碎表面岩石，将其抛撒到更大的范围。所有这些撞击过程在月球表面覆盖了一层[*月壤*](https://en.wikipedia.org/wiki/Lunar_regolith)，它由微小的岩石碎屑组成，这些碎屑往往与撞击时形成的熔融玻璃粘结在一起。在[*阿波罗 11 号*](https://en.wikipedia.org/wiki/Apollo_11)任务拍摄的[巴兹·奥尔德林](https://en.wikipedia.org/wiki/Buzz_Aldrin)脚印这张标志性照片中，月壤的粉状质感或许得到了最生动的体现：

![巴兹·奥尔德林的脚印](/demos/moon/footprint.jpg)

颗粒极为细密的月壤也是满月异常明亮的原因所在，因此让我们在本文的最后一节中探讨这一现象。

## 月球亮度

让我们先建立一个基准，看看普通物体在光照下的表现。下方是一个涂有哑光灰漆的简单球体。我使用一个遥远的、类似太阳的光源，从<b class="c0">黄色箭头</b>所指的方向照亮这个球体。你可以用滑块调整<b class="c0">光线方向</b>，也可以拖动球体来改变你的观察视角：

<div data-demo="brdf1"><div class="drawer_container ratio_110" data-id="brdf1"></div><div class="slider_c0" data-id="brdf1_sl0"></div></div>

为了清晰起见，我只画了一根<b class="c0">光线箭头</b>，但球体上的每一处都会受到来自该方向的光线照射。这个哑光球体各个区域的亮度，只取决于光线击中它的角度。而且，当我们移动相机环顾四周时，每个区域的亮度不会发生变化。你可以在演示下方的<b class="c3">小圆圈</b>中看到这一点——只要我们还能看到球体上<b class="c3">标记</b>的位置，小圆圈的亮度就会与该位置的亮度保持一致。

最重要的是，当观察者位于<button type="button" data-demo-action="brdf1_f0">正对</button><b class="c0">入射光</b>方向的位置时，球体两侧会明显偏暗，从而呈现出我们熟悉的三维立体感。

这与我们日常看到的许多哑光表面的外观相符，也许你之前已经有机会[深入了解](https://ciechanow.ski/lights-and-shadows/)这些效应的细节了。然而，如果我在这个球体表面覆盖上月壤，它的外观就会发生变化——你可以在下方亲自体验：

<div data-demo="brdf2"><div class="drawer_container ratio_110" data-id="brdf2"></div><div class="slider_c0" data-id="brdf2_sl0"></div></div>

请注意，当你环绕移动相机时，<b class="c3">标记区域</b>的亮度会出现细微变化。此外，当你的观察视角接近<b class="c0">入射光</b>的角度时，表面会变得<button type="button" data-demo-action="brdf2_f0">更亮</button>、<button type="button" data-demo-action="brdf2_f1">更亮</button>，并且明暗分布也变得越来越均匀。当<button type="button" data-demo-action="brdf2_f2">正对</button><b class="c0">入射光</b>观察时，覆盖着月壤的球体看起来更像一个扁平的圆盘，而非三维物体。对于同一<b class="c3">区域</b>的表面来说，到达观察者的光量现在还取决于观察者的相对位置。

让我们试着理解这些与视角相关的相互作用。在下一个演示的左侧，我们再次看到一个覆盖着月壤、带有<b class="c3">标记区域</b>的球体。在右侧，我展示了同一个<b class="c3">标记区域</b>、射向它的<b class="c0">光线方向</b>，以及我们在*左侧*观察该区域时所处的<b class="c2">观察方向</b>。在左侧，我用一根始终指向屏幕*内部*的箭头来象征性地画出这个<b class="c2">观察方向</b>，但因为我们是从远处观察，所以球体的每个部分实际上共享着几乎相同的观察方向。

当你在左侧拖动相机时，会看到右侧的<b class="c2">观察方向</b>随之变化。这让你能从另一个视角看待这<b class="c0">两个</b><b class="c2">方向</b>，观察它们相对于该<b class="c3">位置</b>是如何变化的：

<div data-demo="brdf4"><div class="split_container"><div class="drawer_container ratio_100" data-id="brdf4"></div><div class="drawer_container ratio_100" data-id="brdf4a"></div></div><div class="slider_c0" data-id="brdf4_sl0"></div></div>

请注意<b class="c0">光线方向</b>与<b class="c2">观察方向</b>之间标出的<b class="c1">夹角</b>。这个角被称为[*相位角*](https://en.wikipedia.org/wiki/Phase_angle_(astronomy))，它的大小对球体各个区域的亮度有很大影响。当我们让<b class="c2">观察方向</b>与<b class="c0">光线方向</b>对齐以减小<b class="c1">相位角</b>时，覆盖着月壤的表面就会变得更亮。

在下面的演示中，我们可以将左侧经典的哑光球体与右侧的月壤球体的视觉效果进行对比。下方的图表追踪了<b class="c1">相位角</b>与每个球体表面反射并到达你眼中的*总*光量之间的关系：

<div data-demo="brdf3"><div class="drawer_container full_width ratio_70" data-id="brdf3"></div></div>

当你拖动视角时，你的<b class="c1">相位角</b>会发生变化。这会遮挡或显露更大比例的受光表面，从而影响我们看到的光量。正如预期的那样，在<b class="c1">相位角</b>达到<button type="button" data-demo-action="brdf3_f0">最大</button>时，两个表面都会变得完全黑暗，因为光线照亮的是球体背对我们、看不见的那一半。

然而，当<b class="c1">相位角</b><button type="button" data-demo-action="brdf3_f1">非常小</button>、我们从与<b class="c0">入射光</b>相近的方向观察月壤球体时，它的亮度会迅速上升，这种效应被称为[*冲日效应*](https://en.wikipedia.org/wiki/Opposition_surge)。你在仰望夜空时可能已经注意到了这一点——月球在满月时明显比前后几天都亮得多。

在地球上，我们几乎无法控制<b class="c1">相位角</b>——地球、月球和太阳的位置预先决定了我们的<b class="c0">光线方向</b>、<b class="c2">观察方向</b>以及由此形成的<b class="c1">相位角</b>：

<div data-demo="em_orbit50"><div class="drawer_container ratio_100" data-id="em_orbit50"></div><div class="slider_camera" data-id="em_orbit50_sl0"></div><div class="slider_speed" data-id="em_orbit50_sl1"></div></div>

月壤与光之间的这种相互作用不仅能从地球上看到，也能直接在月球表面观察到。下方是一张来自阿波罗 11 号任务的照片，在相机观察方向与阳光照射表面的方向非常接近的位置，可以看到一圈更亮的光晕：

![月球上的冲日效应](/demos/moon/opposition.jpg)

要理解冲日效应是如何产生的，我们必须研究月壤颗粒与照射在其上的光线之间的相互作用。我们先来看看几个简单的月尘颗粒模型，它们在一个<b style="color:#999">灰色圆盘</b>上投射出阴影。你可以用滑块改变<b class="c0">光线方向</b>：

<div data-demo="shadow_hiding"><div class="drawer_container ratio_100" data-id="shadow_hiding"></div><div class="slider_c0" data-id="shadow_hiding_sl0"></div></div>

当你改变入射光的<b class="c0">方向</b>时，阴影也会随之移动到光源的另一侧。而当你从<b class="c0">光线方向</b><button type="button" data-demo-action="shadow_hiding_f0">观察场景</button>时，你会注意到阴影带来的所有暗部都消失了——它们被颗粒本身遮挡在了后面。当然，阴影依然存在，只是从那个特定角度看不到而已。

即使在这样一个简单的场景中，我们已经看到几个投射阴影的颗粒就能明显影响我们感知到的暗度，因此让我们把视角拉远一点，同时观察大量颗粒。你可以再次用滑块控制入射光的<b class="c0">方向</b>：

<div data-demo="shadow_hiding2"><div class="drawer_container ratio_100" data-id="shadow_hiding2"></div><div class="slider_c0" data-id="shadow_hiding2_sl0"></div></div>

所有随机取向的颗粒都会彼此投射阴影，当<button type="button" data-demo-action="shadow_hiding2_f0">从侧面</button>观察时，这些阴影会让表面看起来明显发暗。然而，当我们从与<b class="c0">入射光</b><button type="button" data-demo-action="shadow_hiding2_f1">大致相同的角度</button>看向表面时，表面会变得明亮得多。即使光线是以<button type="button" data-demo-action="shadow_hiding2_f2">非常浅的角度</button>照在表面上，这种情况同样会发生。

在满月期间，或者在宇航员将相机对准地面的画面中心处，这些条件几乎完全满足——由于观察方向与入射阳光高度对齐，相位角非常小。

我们刚才看到的效应被称为*阴影隐藏*。人们最初认为阴影隐藏是冲日效应的主要成因，但在 20 世纪 90 年代，另一种效应开始受到重视，成为解释这一现象的可能原因。

另一种效应稍微复杂一些，它需要我们从光的波动性来看待问题。我之前曾[简要讨论过](https://ciechanow.ski/cameras-and-lenses/#waves)这些概念，但这里简单回顾一下：光是一种电磁波，在空间中传播时，其电场和磁场分量会以固定的频率振荡。

在下面的演示中，我画了一个简单的、*脉动*的球形<b style="color:#fff">光源</b>，它向各个方向发光。这个<b style="color:#fff">光源</b>发出的光呈球面向外扩散，但如果我把发出的波画成一组重叠的球面，就会很难看清电场随时间如何变化。因此，我只展示穿过该电场的一个*切面*的振幅变化，并用两种颜色区分<b class="emp">正</b>值和<b class="emn">负</b>值。下面的滑块可以控制这种光的<b class="time_scrub">波长</b>，它决定了相邻两个<b class="emp">波峰</b>或<b class="emn">波谷</b>之间的距离：

<div data-demo="em_mesh"><div class="drawer_container ratio_100" data-id="em_mesh"></div><div data-id="em_mesh_sl0"></div></div>

请注意，波的振幅（也就是“高度”）会随着距离的增加而减小，这一点也可以从<b class="emp">红色</b>和<b class="emn">蓝色</b>的强度逐渐减弱看出来。

让我们仔细看看这些波如何在更长的距离上传播。在下一个演示的左侧，我们可以看到一个发光<b style="color:#fff">光源</b>的俯视图；而在右侧，我们看到的是从远处<b class="c2">看向</b>该<b style="color:#fff">光源</b>的<b class="c1">观察者</b>眼中的波形。你可以拖动<b style="color:#fff">光源</b>来改变它的位置：

<div data-demo="em1"><div class="drawer_container full_width ratio_45" data-id="em1"></div><div data-id="em1_sl0"></div></div>

在远离<b style="color:#fff">光源</b>的地方，传播波的球面半径变得非常大，因此各个<b class="emp">波峰</b>或<b class="emn">波谷</b>的圆弧看起来就像直线一样。

这样的电磁波可以在真空中完全不受干扰地传播。然而，放在光路上的任何微小物体都会在某种程度上散射光线，从而产生新的波。

在下面的演示中，我在入射光的路径上放置了一颗小小的月壤<b style="color:#999">颗粒</b>——你可以拖动这颗<b style="color:#999">微粒</b>来改变它的位置。你还可以用第二个滑块控制这束光的<b class="c0">方向</b>。这颗小小的<b style="color:#999">尘埃微粒</b>会散射入射光，并如同一个新的光源一样发出最终到达<b class="c1">观察者</b>的波：

<div data-demo="em2"><div class="drawer_container full_width ratio_45" data-id="em2"></div><div data-id="em2_sl0"></div><div class="slider_c0" data-id="em2_sl1"></div></div>

一般来说，这束新散射波的振幅会随方向而变化，但为了简单起见，我在这里将它显示为一列向各个方向均匀传播的简单球面波。

让我们在场景中再加入一颗<b style="color:#999">月壤颗粒</b>。现在光线会从两颗<b style="color:#999">颗粒</b>上散射，产生的波会彼此[*干涉*](https://en.wikipedia.org/wiki/Wave_interference)——当两个<b class="emp">波峰</b>或两个<b class="emn">波谷</b>完全重叠时，它们的振幅会翻倍；而当一个<b class="emp">波峰</b>遇到一个<b class="emn">波谷</b>时，它们会相互抵消，从而形成暗区：

<div data-demo="em3"><div class="drawer_container full_width ratio_45" data-id="em3"></div><div class="dark" data-id="em3_seg0"></div><div data-id="em3_sl0"></div><div class="slider_c0" data-id="em3_sl1"></div></div>

当你拖动<b class="time_scrub">波长</b>滑块、改变入射光的<b class="c0">方向</b>，*或者*移动这些<b style="color:#999">颗粒</b>时，你会看到到达<b class="c1">观察者</b>的光线干涉图样发生剧烈变化。

到目前为止，我们只关注了直接入射光的散射，但每颗颗粒散射的光也会与*其他*颗粒相互作用。那些颗粒会再次散射最初的散射光，之后又可能被其他颗粒散射，如此往复。

让我们仔细看看经历*两次*散射事件时的光相互作用，也就是说，<b class="c0">入射光</b>先经第一颗颗粒散射、再经第二颗颗粒散射后到达<b class="c1">观察者</b>，*或者*<b class="c0">入射光</b>先经第二颗颗粒散射、再经第一颗颗粒散射后最终到达<b class="c1">观察者</b>：

<div data-demo="em4"><div class="drawer_container full_width ratio_45" data-id="em4"></div><div class="dark" data-id="em4_seg0"></div><div data-id="em4_sl0"></div><div class="slider_c0" data-id="em4_sl1"></div></div>

现在实在很难看清发生了什么，所以我准备做两处改动。首先，我会把所有光线拆分为入射、一次散射和二次散射三个部分——你可以在接下来的演示中切换查看。其次，我会让光源*持续*发光，让我们能更细致地观察由此产生的干涉图样：

<div data-demo="em4a"><div class="drawer_container full_width ratio_45" data-id="em4a"></div><div class="dark" data-id="em4a_seg0"></div><div data-id="em4a_sl0"></div><div class="slider_c0" data-id="em4a_sl1"></div></div>

现在我们可以很容易地看出，到达<b class="c1">观察者</b>的<button type="button" data-demo-action="em4a_f0">一次散射光</button>对颗粒的排布、入射光的<b class="time_scrub">波长</b>以及<b class="c0">方向</b>都非常敏感。

如果用单一频率的光（例如激光）照射粗糙表面，人确实能看到由表面各处射向观察者的相长和相消干涉区域所构成的[*散斑*](https://en.wikipedia.org/wiki/Speckle_(interference)#Types)。好在太阳光包含一整段不同频率的光谱，因此所有这些干涉图样都会平均下来，形成观察者所能看到的某种基准光强。

表面上看，经过<button type="button" data-demo-action="em4a_f1">两次散射</button>后到达观察者的光线，似乎和仅散射一次后一样杂乱。然而，当入射光从<b class="c2">观察方向</b><button type="button" data-demo-action="em4a_f2">照向这两个颗粒</button>时，无论光的<b class="time_scrub">波长</b>如何，也无论颗粒如何排布，到达<b class="observer">观察者</b>的二次散射波总会发生相长干涉！

要理解为什么会这样，我们需要追踪光线传播的路径。在下面的演示中，你可以用第二个滑块<b class="time_scrub">拖动时间进度</b>，观察入射波的一个<b class="emp">波峰</b>和一个<b class="emn">波谷</b>所经过的路径。为了清晰起见，我隐藏了入射光在两个颗粒上发生散射之后的波形，也同样隐藏了第一次散射产生的波，只保留*第二次*散射的波：

<div data-demo="em5"><div class="drawer_container full_width ratio_45" data-id="em5"></div><div class="slider_c0" data-id="em5_sl0"></div><div class="long_slider" data-id="em5_sl1"></div></div>

<b class="c5">深粉色轨迹</b>显示的是光线先击中第一个颗粒并散射、再击中第二个颗粒并散射，最终到达<b class="c1">观察者</b>的路径。<b class="c4">浅粉色轨迹</b>显示的则是光线先击中*第二个*颗粒并散射、再击中第一个颗粒并散射，同样最终到达<b class="c1">观察者</b>的路径。

如果<b class="c0">入射光方向</b>与<b class="c2">观察方向</b><button type="button" data-demo-action="em5_f0">一致</button>，<b class="c5">两条</b><b class="c4">轨迹</b>走过的就是*完全*相同的路径，只是顺序相反。由于<b class="c5">这两条</b><b class="c4">路径</b>上的<b class="emp">波峰</b>和<b class="emn">波谷</b>从光源一路传到<b class="c1">观察者</b>所走过的距离完全相同，对于*所有*颗粒位置，它们总会相长叠加。当<b class="c0">入射光</b>与<b class="c2">观察</b>方向对齐时，这种相长干涉会使到达<b class="c1">观察者</b>的光线始终更亮。

从<button type="button" data-demo-action="em5_f1">其他方向</button>射来的光波会经过长短不一的不同路径，因此它们之间大体上随机地相互作用，产生不同程度的相长或相消干涉。在所有颗粒位置和光波长上平均下来，这种二次散射只会产生某种平均的基准光强。

整个效应被称为[*相干背散射*](https://en.wikipedia.org/wiki/Coherent_backscattering)。在同一组颗粒之间发生的任意两次、三次或更多次连续散射，都会出现同样的相互作用。只要散射后的入射光有一条能够最终离开表面的路径，就意味着它也可以沿着同一条路径反向传播。

目前认为，相干背散射是冲日效应的主要成因，阴影隐藏的影响则相对较小，但正是这两种效应共同让满月成为夜空中明亮的存在。

我们环绕月球的旅程到此结束，这篇文章也就此落幕。在离开漆黑的太空之前，让我们再最后看一眼从太空中拍下的这张地球与月球的动人[照片](https://en.wikipedia.org/wiki/Earthrise)：

![地出](/demos/moon/earthrise.jpg)

## 延伸阅读

如果想读一本篇幅简短、通俗易懂的书，[Moon Owners' Workshop Manual](https://www.amazon.com/Moon-Manual-Haynes-Owners-Workshop/dp/0857338269) 介绍了许多关于月球的基本事实与发现，并配有精美的照片和插图。同一家出版社还推出了关于[阿波罗 11 号](https://www.amazon.com/Mission-AS-506-Apollo-including-Saturn/dp/0760366578)和[后续阿波罗任务](https://www.amazon.com/NASA-Moon-Missions-Operations-Manual/dp/1785212109)的指南，非常通俗地讲解了那个辉煌的探月时代背后的技术细节。

[Lunar Sourcebook](https://www.lpi.usra.edu/publications/books/lunar_sourcebook/) 是一部涵盖月球历史与地质学诸多方面的著作。虽然这本书已经问世三十年，其中许多数据密集的章节如今主要只作参考之用，但它[免费开放获取](https://www.lpi.usra.edu/publications/books/lunar_sourcebook/pdf/LunarSourceBook.pdf)，仍是深入钻研月球科学的不二之选。

最后，[Luna Cognita](https://link.springer.com/book/10.1007/978-1-4939-1664-1) 只能用倾注心血之作来形容。在厚厚的*三*卷本中，Robert A. Garfinkle 呈现了极为丰富的月球资料，其中包括整个朔望月中每一天所能观测到的*每一个*陨石坑、山脊和山脉的详尽描述。

## 结语

月球或许只是天空中一位不起眼的邻居，但它的存在却在许多微妙之处影响着我们的生活。当它用布满疮痍的表面反射阳光、在黑夜中照亮前路，当它有节奏地掀起潮汐、为海洋注入生机，又或当它在罕见而令人敬畏的日全食中遮住太阳时，月球都在提醒着我们：在我们这颗星球的安全庇护之外，还有一片广袤的天体世界。

月球始终陪伴在地球身旁，穿行于寒冷而空旷的太空之中。它或许荒凉而黯淡，却并未因自身的死寂而退缩，从未让我们彻底孤单。

也许下一次，当你瞥见夜空中熠熠生辉的月球时，你的眼光会有一点不同——它不再只是天幕中一个平平无奇的摆设，而是一位悄然影响着我们存在的同行伙伴。

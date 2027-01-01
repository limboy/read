# 计算机延迟：1977-2017

我一直有一种挥之不去的感觉：如今用的电脑似乎比小时候用的还要慢。通常来说，我并不信任这种感觉，因为实证研究已经表明人类的感知并不可靠。所以过去几个月里，我随身带着一台高速摄像机，测量了沿途遇到的各种设备的响应延迟。结果如下：

| 计算机 | 延迟<br>(ms) | 年份 | 主频 | 晶体管数 |
| --- | --- | --- | --- | --- |
| [apple 2e](https://en.wikipedia.org/wiki/Apple_IIe) | 30 | 1983 | 1 MHz | 3.5k |
| [ti 99/4a](https://www.amazon.com/gp/product/B004GYBZBE) | 40 | 1981 | 3 MHz | 8k |
| [custom haswell-e *165Hz*](https://www.amazon.com/gp/product/B01FJLAITC) | 50 | 2014 | 3.5 GHz | 2G |
| [commodore pet 4016](https://en.wikipedia.org/wiki/Commodore_PET) | 60 | 1977 | 1 MHz | 3.5k |
| [sgi indy](https://en.wikipedia.org/wiki/SGI_Indy) | 60 | 1993 | .1 GHz | 1.2M |
| [custom haswell-e *120Hz*](https://www.amazon.com/gp/product/B01FJLAITC) | 60 | 2014 | 3.5 GHz | 2G |
| [thinkpad 13 **chromeos**](https://www.amazon.com/gp/product/B01LWNVFIM) | 70 | 2017 | 2.3 GHz | 1G |
| [imac g4 **os 9**](https://www.amazon.com/gp/product/B007O35FI8) | 70 | 2002 | .8 GHz | 11M |
| [custom haswell-e *60Hz*](https://www.amazon.com/gp/product/B01FJLAITC) | 80 | 2014 | 3.5 GHz | 2G |
| [mac color classic](https://en.wikipedia.org/wiki/Macintosh_Color_Classic) | 90 | 1993 | 16 MHz | 273k |
| [powerspec g405 **linux** *60Hz*](http://www.powerspec.com/systems/system_specs.phtml?selection=G405) | 90 | 2017 | 4.2 GHz | 2G |
| [macbook pro 2014](https://www.amazon.com/gp/product/B0096VDM8G) | 100 | 2014 | 2.6 GHz | 700M |
| [thinkpad 13 **linux chroot**](https://www.amazon.com/gp/product/B01LWNVFIM) | 100 | 2017 | 2.3 GHz | 1G |
| [lenovo x1 carbon 4g **linux**](https://www.amazon.com/gp/product/B072BDGLBC) | 110 | 2016 | 2.6 GHz | 1G |
| [imac g4 **os x**](https://www.amazon.com/gp/product/B007O35FI8) | 120 | 2002 | .8 GHz | 11M |
| [custom haswell-e *24Hz*](https://www.amazon.com/gp/product/B01FJLAITC) | 140 | 2014 | 3.5 GHz | 2G |
| [lenovo x1 carbon 4g **win**](https://www.amazon.com/gp/product/B072BDGLBC) | 150 | 2016 | 2.6 GHz | 1G |
| [next cube](https://en.wikipedia.org/wiki/NeXTcube) | 150 | 1988 | 25 MHz | 1.2M |
| [powerspec g405 **linux**](http://www.powerspec.com/systems/system_specs.phtml?selection=G405) | 170 | 2017 | 4.2 GHz | 2G |
| 绕地球一周的数据包 | 190 |  |  |  |
| [powerspec g405 **win**](http://www.powerspec.com/systems/system_specs.phtml?selection=G405) | 200 | 2017 | 4.2 GHz | 2G |
| [symbolics 3620](https://en.wikipedia.org/wiki/Symbolics) | 300 | 1986 | 5 MHz | 390k |

这些测试测量的是从按下按键到终端显示字符之间的延迟（详情见附录）。结果按从快到慢排序。在延迟这一列中，随着设备变慢，背景色从绿到黄再到红到黑，且颜色越来越深；没有一台设备是绿色的。如果同一台机器上测试了多个操作系统，操作系统会**加粗**显示；如果测试了多个刷新率，刷新率会以*斜体*显示。

在年份这一列中，设备越老，背景色越深、越偏紫。如果老设备真的更慢，我们应该会看到年份列从上往下越来越深。

接下来的两列显示了处理器的主频和晶体管数量。数值越小，颜色越深、越偏蓝。同样，如果主频更低、规模更小的芯片与更长的延迟相关，这两列从上往下应该越来越深——但实际情况反而似乎恰恰相反。

作为参照，表中还插入了一个数据包通过光纤从纽约出发，经由[东京和伦敦](https://www.extremetech.com/extreme/122989-1-5-billion-the-cost-of-cutting-london-toyko-latency-by-60ms)绕地球一周再回到纽约的延迟。

从整体结果来看，最快的机器都是老古董，而较新的机器表现参差不齐。配备超高刷新率显示器的豪华游戏主机勉强能与 70 年代末 80 年代初的机器抗衡，但“普通”的现代电脑根本比不过三四十年前的机器。

我们也可以看看移动设备。这里测的是浏览器中的滚动延迟：

| 设备 | 延迟<br>(ms) | 年份 |
| --- | --- | --- |
| [ipad pro 10.5" pencil](https://www.amazon.com/gp/product/B072V4HK9F) | 30 | 2017 |
| [ipad pro 10.5"](https://www.amazon.com/gp/product/B072V4HK9F) | 70 | 2017 |
| [iphone 4s](https://www.amazon.com/gp/product/B006FMDVDK) | 70 | 2011 |
| [iphone 6s](https://www.amazon.com/gp/product/B00YD547Q6) | 70 | 2015 |
| [iphone 3gs](https://www.amazon.com/gp/product/B008VUNRZQ) | 70 | 2009 |
| [iphone x](https://www.amazon.com/gp/product/B075QN8NDJ) | 80 | 2017 |
| [iphone 8](https://www.amazon.com/gp/product/B075QJSQLT) | 80 | 2017 |
| [iphone 7](https://www.amazon.com/gp/product/B0743HK992) | 80 | 2016 |
| [iphone 6](https://www.amazon.com/gp/product/B00YD545CC) | 80 | 2014 |
| [gameboy color](https://www.amazon.com/gp/product/B077629NJ2) | 80 | 1998 |
| [iphone 5](https://www.amazon.com/gp/product/B00WZR5URO) | 90 | 2012 |
| [blackberry q10](https://www.amazon.com/gp/product/B00CES5B96) | 100 | 2013 |
| [huawei honor 8](https://www.amazon.com/gp/product/B01IVV7W8M) | 110 | 2016 |
| [google pixel 2 xl](https://www.amazon.com/gp/product/B0766TPHSH) | 110 | 2017 |
| [galaxy s7](https://www.amazon.com/gp/product/B01F48QLFA) | 120 | 2016 |
| [galaxy note 3](https://www.amazon.com/gp/product/B00TJ4FFHQ) | 120 | 2016 |
| [moto x](https://www.amazon.com/gp/product/B00EP2CLII) | 120 | 2013 |
| [nexus 5x](https://www.amazon.com/gp/product/B076KTGJPG) | 120 | 2015 |
| [oneplus 3t](https://www.amazon.com/gp/product/B01MXR13TZ) | 130 | 2016 |
| [blackberry key one](https://www.amazon.com/gp/product/B075QBLBN8) | 130 | 2017 |
| [moto e (2g)](https://www.amazon.com/gp/product/B016QP7SKC) | 140 | 2015 |
| [moto g4 play](https://www.amazon.com/gp/product/B071YC3G5V) | 140 | 2017 |
| [moto g4 plus](https://www.amazon.com/gp/product/B01DZJFYLC) | 140 | 2016 |
| [google pixel](https://www.amazon.com/gp/product/B0731KJVGG) | 140 | 2016 |
| [samsung galaxy avant](https://www.amazon.com/gp/product/B00N3FSWG8) | 150 | 2014 |
| [asus zenfone3 max](https://www.amazon.com/gp/product/B01LZ8516T) | 150 | 2016 |
| [sony xperia z5 compact](https://www.amazon.com/gp/product/B01LACBMV2) | 150 | 2015 |
| [htc one m4](https://www.amazon.com/gp/product/B00F618DXE) | 160 | 2013 |
| [galaxy s4 mini](https://www.amazon.com/gp/product/B00UZ7QJ6W) | 170 | 2013 |
| [lg k4](https://www.amazon.com/gp/product/B072K1BY62) | 180 | 2016 |
| 数据包 | 190 |  |
| [htc rezound](https://www.amazon.com/gp/product/B0073YBGCC) | 240 | 2011 |
| [palm pilot 1000](https://en.wikipedia.org/wiki/Pilot_1000) | 490 | 1996 |
| [kindle oasis 2](https://en.wikipedia.org/wiki/Amazon_Kindle) | 570 | 2017 |
| [kindle paperwhite 3](https://en.wikipedia.org/wiki/Amazon_Kindle) | 630 | 2015 |
| [kindle 4](https://en.wikipedia.org/wiki/Amazon_Kindle) | 860 | 2011 |

与前面一样，结果按延迟排序，并随设备变慢从绿到黄再到红到黑进行着色；年份也同样越老越偏紫（且越深）。

如果排除与其他设备不属于同一品类的 `game boy color`，最快的设备全都是苹果的手机或平板。紧随其后的是 `blackberry q10`。虽然我们没有足够的数据来确定为什么 `blackberry q10` 在非苹果设备中快得出奇，但一个合理的猜测是它配备了实体按键，而实体按键比触摸屏更容易做到低延迟。另外两台配备实体按键的设备是 `gameboy color` 和 `kindle 4`。

在那些 `iphones` 和非 Kindle 实体按键设备之后，是各种不同年份的 Android 设备。排在最底部的是古老的 `palm pilot 1000`，后面跟着几台 Kindle。`palm` 受制于那个时代速度慢得多的触摸屏和显示屏技术，而 `kindles` 使用的是[电子墨水](https://en.wikipedia.org/wiki/E_Ink)屏，其速度远低于现代手机上的显示屏，因此这些设备排在最后并不令人意外。

### 为什么 apple 2e 这么快？

除了最新的 `ipad pro` 之外，与现代电脑相比，`apple 2` 在输入端和输出端都有显著优势；而且在输入到输出之间，除非是编写得极其考究的程序，否则 `apple 2` 也占优势，因为它不需要处理上下文切换、不同进程交接时的缓冲区等问题。

在输入端，现代键盘通常以 `100 Hz` 到 `200 Hz` 的频率扫描输入（例如，[ergodox 声称扫描频率为 `167 Hz`](https://github.com/benblazak/ergodox-firmware)）。相比之下，`apple 2e` 的有效扫描频率达到了 `556 Hz`。详情见附录。

再看管线的另一端——显示器，那里同样存在延迟膨胀。我有一台显示器在包装盒上标称 `1 ms` 响应时间，但如果我们看它从屏幕上刚能看到字符痕迹到字符完全清晰显示究竟花了多久，轻轻松松就会达到 `10 ms`。哪怕是在一些以低延迟为卖点的高刷新率显示器上，也能看到这种现象。

在 `144 Hz` 下，每一帧耗时 `7 ms`。屏幕上的变化需要等待下一个帧边界才能被渲染，这会带来 `0 ms` 到 `7 ms` 的额外延迟（平均来看，预期是最大延迟的一半，即 `3.5 ms`）。除此之外，尽管我家这台显示器标称 `1 ms` 的切换时间，但一旦开始变色，实际完全变色似乎要花 `10 ms`。把等待下一帧的延迟和实际变色的延迟加起来，预期延迟就达到了 `7/2 + 10 = 13.5ms`。

而对于 `apple 2e` 上的老式 CRT 显示器，我们预期是 `60 Hz` 刷新周期的一半（`16.7 ms / 2`）再加上可以忽略不计的延迟，也就是 `8.3 ms`。这在今天很难被超越：顶级的“电竞显示器”能把总显示延迟压到同一区间，但从市场份额来看，拥有这类显示器的人寥寥无几，而且标称速度很快的显示器也未必真的快。

### iOS 渲染管线

如果要看输入和输出之间发生了什么，现代系统与 `apple 2e` 的差异多到不写一整本书根本说不完。为了让大家对现代机器的情况有个概念，下面引用前 iOS/UIKit 工程师 [Andy Matuschak](https://andymatuschak.org/) 对 iOS 内部流程的高层概述，按他的要求，前面必须加上免责声明：“这是我对过时信息的过时记忆”：

- 硬件有自己的扫描频率（例如新款触控面板为 `120 Hz`），因此可能引入高达 `8 ms` 的延迟
- 事件通过固件传递给内核；这一步相对较快，但系统调度可能会在这里引入几 `ms`
- 内核通过 mach 端口将这些事件传递给特权订阅者（这里是 `backboardd`）；可能产生更多调度损耗
- `backboardd` 必须确定哪个进程应该接收该事件；这需要对共享该信息的窗口服务器加锁（再次进入内核，产生更多调度延迟）
- `backboardd` 将该事件发送给目标进程；在被处理之前可能还有更多调度延迟
- 这些事件只在主线程上出队；主线程上可能正在执行其他任务（例如由定时器或网络活动触发的任务），因此具体增加多少延迟取决于那些工作
- UIKit 会引入 `1-2 ms` 的事件处理开销，属于 CPU 密集型
- 应用程序决定如何响应事件；由于应用通常写得不太好，这一步往往需要好几 `ms`。处理结果会被打包成一个数据驱动的更新，通过 IPC 发送给渲染服务器
	- 如果应用因为该事件需要一个新的共享内存视频缓冲区（只要发生任何非平凡的变化就会如此），就需要与渲染服务器进行往返 IPC；带来更多调度延迟
	- （平凡的变化是指渲染服务器自身就能直接合并的操作，比如仿射变换或图层颜色变化；非平凡的变化包括与文本相关的任何操作，以及大多数光栅和矢量操作）
	- 这类更新往往最终会变成三重缓冲：GPU 此刻可能正在使用一个缓冲区进行渲染；渲染服务器可能排着另一个缓冲区准备用于下一帧；而你还要向第三个缓冲区绘制。这里涉及更多（跨进程）加锁，以及更多次进入内核态。
- 渲染服务器将这些更新应用到渲染树上（几 `ms`）
- 每隔 `N Hz`，渲染树会被刷新到 GPU，由 GPU 填充一个视频缓冲区
	- 不过实际上，屏幕缓冲区通常也会采用三重缓冲，原因和上面一样：GPU 此刻正在往一个缓冲区绘制；另一个可能正在被读取，以准备另一帧
- 每隔 `N Hz`，该视频缓冲区会与另一个视频缓冲区交换，显示器直接由该内存驱动
	- （这个 `N Hz` 不一定与上一步的 `N Hz` 理想对齐）

Andy 说：“这里真正发生的*计算工作*通常非常少，只有几 `ms` 的 CPU 时间。主要开销来自：”

- 周期性扫描频率（输入设备、渲染服务器、显示器）彼此未能完美对齐
- 跨越进程边界的大量交接，每一次交接都可能让其他任务抢先被调度，而不是执行输入事件引发的后续工作
- 大量加锁，尤其是跨进程加锁，导致必须进入内核态

相比之下，在 Apple 2e 上基本上不存在交接、锁或进程边界。一些非常简单的代码运行后直接将结果写入显存，显示器在下一次扫描时就会随之更新。

### 刷新率与延迟

计算机测试结果中有一个令人好奇的地方是刷新率的影响。从 `24 Hz` 提升到 `165 Hz`，延迟改善了 `90 ms`。在 `24 Hz` 下每帧耗时 `41.67 ms`，在 `165 Hz` 下每帧耗时 `6.061 ms`。正如前面看到的，如果没有任何缓冲，我们预期帧刷新带来的平均额外延迟在第一种情况下是 `20.8ms`，第二种情况下是 `3.03 ms`（因为事件预期会落在帧内均匀分布的随机时间点，需要等待 `0ms` 到完整一帧的时间），二者之差约为 `18ms`。但实际差异却有 `90 ms`，这意味着存在相当于 `(90 - 18) / (41.67 - 6.061) = 2` 帧缓冲的延迟。

如果我们把同一台机器在其他刷新率下的结果画成图（此处未展示），可以看到它们大致符合这样一条“最佳拟合”曲线：假设在这台运行 powershell 的机器上，无论刷新率是多少，都会产生相当于 2.5 帧的延迟。这让我们可以估算一下，如果给这台低延迟游戏主机配上一台 `infinity Hz` 的显示器，延迟会是多少——预期为 `140 - 2.5 * 41.67 = 36 ms`，几乎快得赶上 70 年代和 80 年代那些既快又普通的机器了。

### 复杂性

如今人们买到的几乎每一台电脑和移动设备，都比 70 年代和 80 年代的常见型号更慢。低延迟游戏台式机和 `ipad pro` 能达到三四十年前那些快速机器的水平，但大多数市售设备甚至望尘莫及。

如果非要为延迟膨胀找一个根本原因，我们可能会说是“复杂性”。当然，我们都知道复杂性是坏东西。过去十年里，只要你参加过非学术、非企业级的技术大会，多半至少听过一场演讲在讲复杂性是万恶之源，我们应该努力降低复杂性。

不幸的是，消除复杂性比上台演讲呼吁消除复杂性要难得多。很多复杂性都会直接或间接地为我们换来某些东西。在对比现代高端键盘和 `apple 2` 键盘的输入时，我们看到，用一颗相对强大且昂贵的通用处理器来处理键盘输入，可能会比更简单、更便宜的专用逻辑更慢。但是，使用通用处理器让人们能够轻松自定义键盘，并且把“编程”键盘的问题从硬件转移到了软件，从而降低了开发键盘的成本。更昂贵的芯片确实增加了制造成本，但考虑到这些小批量手工定制键盘的成本中有很大一部分是设计成本，用制造成本换取编程的便利性似乎是一笔划算的交易。

管线的每一个环节都能看到这种权衡。最典型的例子之一，就是现代桌面电脑上运行的操作系统与 `apple 2` 上运行的循环之间的对比。现代操作系统让程序员能够编写通用代码，妥善处理同一台机器上同时运行多个程序的情况，并且整体性能还算不错；但我们为此付出了巨大的复杂性代价，而为了让这一切变得简单所引入的层层交接，最终导致了显著的延迟惩罚。

很多这类复杂性或许可以称为[偶然复杂性](http://wiki.c2.com/?AccidentalComplexity)，但其中大部分之所以存在，是因为它实在太方便了。从硬件架构到系统调用接口，再到我们使用的 I/O 框架，我们在每一层都背上了复杂性。如果今天我们能坐下来把所有系统及其接口重写一遍，其中很大一部分复杂性都可以消除；但为了降低复杂性而重新发明整个宇宙未免太不方便了，而且我们也能从规模经济中获益，所以我们就接受了现状。

出于这些以及其他种种原因，在实践中，解决“过度”复杂性导致的性能低下的办法，往往是引入更多的复杂性。特别是，我们之所以能重新找回三四十年前最快机器那样的响应速度，靠的并不是听从降低复杂性的劝告，而是堆叠更多的复杂性。

`ipad pro` 是现代工程的一项壮举；为了同时提高输入端和输出端的刷新率，并确保软件流水线中没有不必要的缓冲，背后投入的工程工作非常复杂！能够压低系统延迟的高刷新率显示器的设计与制造，在很多方面也具有不小的复杂性，而这些对平平无奇的标准 `60 Hz` 显示器来说根本没有必要。

这在降低延迟的工作中其实是一个常见主题。降低延迟的常见技巧是增加缓存，但给系统加缓存会让系统变得更复杂。对于那些会生成新数据、无法使用缓存的系统，解决方案往往更加复杂。一个例子可能是[大规模 RoCE 部署](https://en.wikipedia.org/wiki/RDMA_over_Converged_Ethernet)。它们能将远程数据访问延迟从毫秒级压低到微秒级，[从而催生出新的应用类别](https://danluu.com/infinite-disk/)。然而，这是以巨大的复杂性为代价的。早期的大规模 RoCE 部署动辄需要数十人年的投入才能做好，同时也带来了沉重的运维负担。

### 结论

想想有点荒谬：一台现代游戏电脑，运行速度是 `apple 2` 的 `4,000x`，CPU 晶体管数量是其 `500,000x`（GPU 晶体管数量更是其 `2,000,000x`），在配有刷新率接近其 `3x` 的显示器的前提下，运行经过极其精心编写的应用程序，才勉强能达到与 `apple 2` 相当的延迟。也许更荒谬的是，`powerspec g405`（在 2017 年 10 月之前你能买到的单线程性能最强的机器）在默认配置下，从键盘到屏幕的延迟（距离大约 `3 feet`，实际线缆长度也许 `10 feet`）居然比把数据包绕地球一圈还要高（从纽约经东京、伦敦再回到纽约共 `16187 mi`，由于铺设最短光纤的成本高昂，实际距离还会更长）。

积极的一面是，可以说我们正在走出延迟的黑暗时代，现在终于可以组装出一台电脑或买到一台平板，其延迟与七八十年代现成可买的设备处于同一区间。这让我有点想起屏幕分辨率和像素密度的黑暗时代：直到相对较近的时期，90 年代的 CRT 显示器在分辨率和像素密度上都还优于买得起的非笔记本 LCD 显示器。如今 4K 显示器已成常态，价格亲民的 8K 显示器也即将面世，彻底甩开了我们当年在消费级 CRT 上见到过的一切。我不知道延迟方面是否会出现同样的进步，但人总可以抱有希望。现在确实有一些独立开发者正在为某些经过极其精心编写的应用改善用户体验，但尚不清楚什么力量能促使大多数用户看到的默认体验出现显著改善。

### 其他关于延迟测量的文章

- [终端延迟](https://danluu.com/term-latency/)
- [键盘延迟](https://danluu.com/keyboard-latency/)
- [鼠标与键盘延迟对比](https://danluu.com/keyboard-v-mouse/)（人因因素，而非设备延迟）
- [编辑器延迟](https://pavelfatin.com/typing-with-pleasure/)（作者 Pavel Fatin）
- [Windows 10 合成延迟](http://www.lofibucket.com/articles/dwm_latency.html)（作者 Pekka Vaananen）
- [AR/VR 延迟](http://blogs.valvesoftware.com/abrash/latency-the-sine-qua-non-of-ar-and-vr/)（作者 Michael Abrash）
- [延迟缓解策略](https://danluu.com/latency-mitigation/)（作者 John Carmack）

### 附录：为什么要测量延迟？

延迟非常重要！对于非常简单的任务，[人们可以察觉低至 `2 ms` 甚至更短的延迟](https://pdfs.semanticscholar.org/386a/15fd85c162b8e4ebb6023acdce9df2bd43ee.pdf)。而且，增加延迟不仅会被用户察觉，[还会降低用户执行简单任务的准确度](http://www.tactuallabs.com/papers/howMuchFasterIsFastEnoughCHI15.pdf)。如果你想直观地看看延迟是什么样子，手头又没有一台超快的老电脑，[可以看看微软研究院（MSR）关于触摸屏延迟的演示](https://www.youtube.com/watch?v=vOvQCPLkPt4)。

关于响应时间最常被引用的文献是尼尔森诺曼集团（Nielsen Group）的那篇响应时间文章，它声称低于 `100ms` 的延迟感觉没有区别，会被感知为瞬时响应。验证这一点是错的有个很简单的方法：打开终端，对比运行 `sleep 0; echo "pong"` 和 `sleep 0.1; echo "test"`（或者干脆在 `100 ms` 甚至 `30 ms` 延迟下玩一款没有延迟补偿的老游戏，比如《雷神之锤 1》（Quake 1），或者在 `30 ms` 延迟的终端里打字）。关于这个以及其他延迟谬误的更多信息，[请参阅这篇关于延迟常见误区的文章](https://danluu.com/keyboard-latency/#appendix-counter-arguments-to-common-arguments-that-latency-doesn-t-matter)。

[吞吐量](https://stackoverflow.com/a/39187441/334816)也很重要，但这点已经广为人知并被广泛测量。只要去几乎任何一家主流评测或基准测试网站，你都能找到各种各样的吞吐量测试结果，所以再写额外的吞吐量测试意义不大。

### 附录：Apple 2 键盘

`apple 2e` 没有使用可编程微控制器来读取键盘，而是使用了一颗专门为读取键盘输入设计的简单得多的定制芯片 AY 3600。如果查看 [AY 3600 数据手册](https://danluu.com/AY3600.pdf)，可以看到扫描时间为 `(90 * 1/f)`，去抖时间标记为 `strobe_delay`。这两个量由几个电容和一个电阻决定，在 Apple 2e 上似乎分别是 `47pf`、`100k ohms` 和 `0.022uf`。将这些数值代入 [AY3600 数据手册](https://danluu.com/AY3600.pdf)，可以得到 `f = 50 kHz`，对应 `1.8 ms` 的扫描延迟和 `6.8 ms` 的去抖延迟（假设这些数值准确——[电容会随时间老化](http://www.kemet.com/Lists/TechnicalArticles/Attachments/191/Why%2047%20uF%20capacitor%20drops%20to%2037%20uF-%2030%20uF-%20or%20lower.pdf)，因此在我们这台老 Apple 2e 上实际延迟应该更短），所以内部键盘逻辑的延迟不到 `8.6 ms`。

相比之下，对于一款扫描率为 `167 Hz` 且[额外扫描两次来去抖](https://www.arduino.cc/en/Tutorial/Debounce)的键盘，对应的数值是 `3 * 6 ms = 18 ms`。如果是 `100Hz` 的扫描率，则变为 `3 * 10 ms = 30 ms`。`18 ms` 到 `30 ms` 的键盘扫描加去抖延迟，与[我们之前做的一些初步键盘延迟测量结果](https://danluu.com/keyboard-latency/)是一致的。

作为参考，ergodox 使用的是约 8 万个晶体管的 `16 MHz` 微控制器，而 `apple 2e` 的 CPU 是一颗 3500 个晶体管的 `1 MHz` 芯片。

### 附录：为什么 Android 手机的延迟会高于旧款 Apple 手机？

如我们所见，纯粹的处理能力对流水线中许多造成延迟的因素（比如不同进程之间的交接）帮助不大，因此一台处理器性能比古老 iPhone 强 10 倍的 Android 手机，并不能保证响应更快，即便它渲染重度 JavaScript 页面可能更快。

如果你和从事非 Apple 移动 CPU 工作的人聊聊，会发现他们跑的是像 dhrystone（一个在 1984 年诞生时就已经毫无意义的合成基准测试）和 SPEC2006（一个工作站基准测试的更新版本，在 90 年代乃至如果你关心工作站负载的话直到 21 世纪初还算有参考价值，但工作站负载与移动负载完全不同）这样的基准测试。这就是制造组件的厂商追求一个与实际用户体验只有弱相关性的[中间目标](https://danluu.com/percentile-latency/)的问题。我听说做 Pixel 手机的团队里有人关心端到端延迟，但如果你不得不使用针对 dhrystone 和 SPEC2006 这类指标优化的组件，就很难获得良好的延迟。

如果你和 Apple 的人聊聊，会发现他们非常守口如瓶，但他们相当长一段时间以来一直在以端到端用户体验为目标，而且他们能够做到 Android 厂商难以实现的“全栈”优化。这并非字面意义上的不可能，但除非是 Google 亲自在做优化，否则你不太可能看到某项芯片层面的改动一路贯穿到操作系统中；而 Google 直到最近才真正开始重视端到端体验。

在未被衡量的方面表现相对较差是一个常见主题，我们在考察[终端延迟](https://danluu.com/term-latency/)时也看到了同样的现象。在研究终端延迟之前，公开的基准测试全都面向吞吐量，注重性能的终端都在努力提升吞吐量，尽管提升终端吞吐量其实没什么用。在这些终端延迟基准测试发布之后，一些终端作者开始排查自家的延迟，并发现了可以削减缓冲、降低延迟的地方。你测量什么，就会得到什么。

### 附录：实验设置

大多数测量是使用 [iPhone SE](https://www.amazon.com/gp/product/B071W3DDM7) 的 240fps 相机（`4.167 ms` 分辨率）完成的。响应时间低于 `40 ms` 的设备使用 1000fps 相机（`1 ms` 分辨率）进行了复测，即处于 PAL 模式的 [Sony RX100 V](https://www.amazon.com/gp/product/B01M62I8Q7)。表格中的结果来自多次测试，并四舍五入到最接近的 `10 ms`，以避免造成虚假精确度的印象。对于桌面端结果，测量的是从按键开始移动到屏幕完成更新的时间。请注意，这与你在网上能找到的大多数按键到屏幕更新的测量不同：它们通常使用一种实际上消除了大部分乃至全部键盘延迟的设置；作为端到端测量，这种做法只有在你和电脑之间有心灵感应连接时才符合现实（这并不是说那些测量没用——作为程序员，如果你想要可复现的基准测试，消除你无法控制的来源所带来的测量噪声是件好事，但这对终端用户并不相关）。人们常主张从以下两个时刻之一开始测量：{按键触底，感受到轴体的段落反馈}。除了测量方便之外，似乎没有任何理由这样做，但人们常常声称那才是用户期望键盘“真正”起作用的时候。然而这些都与开关实际触发的时刻无关。按键触底与触发之间的距离，以及感受到反馈与触发之间的距离，都是任意的，并且是可以调节的。关于键盘谬误的更多信息，请参阅[这篇关于键盘延迟测量的文章](https://danluu.com/keyboard-latency/)。

另一个显著区别是，测量是在尽可能接近操作系统默认设置的情况下进行的，因为大约 0% 的用户会去折腾显示设置以减少缓冲、禁用合成器等等。等到屏幕完全停止变化才算结束，这也与大多数端到端测量不同——大多数测量只要在屏幕上检测到任何变化就认为更新“完成”了。等到屏幕完成变化，类似于 webpagetest 的“视觉完成”（visually complete）时间。

电脑的测试结果使用的是系统“默认”终端（例如 Windows 上的 PowerShell、Lubuntu 上的 lxterminal），[快终端和慢终端之间很容易产生 `20 ms` 到 `30 ms` 的差异](https://danluu.com/term-latency/)。由于同时采用了终端测试和完整端到端时间测量，本文的测量结果应该会比其他类似文章慢（那些文章往往测量游戏中首次出现变化的时间）。

`powerspec g405` 的基准结果使用的是核显（这台机器本身没有配备独立显卡），而 `60 Hz` 的结果使用的是廉价显卡。基准结果是在 `30 Hz` 下测得的，因为核显只支持 `hdmi` 输出，而它连接的显示器通过 `hdmi` 只能以 `30 Hz` 运行。

移动设备的测试是使用默认浏览器访问 [https://danluu.com](https://danluu.com/)，测量从手指开始移动到屏幕首次更新以表明发生滚动之间的延迟。对于这种测法不合理的情况（如 Kindle、Game Boy Color 等），则采取适合该平台的操作（在 Kindle 上翻页，在 Game Boy Color 上于游戏中按下方向键等）。与桌面/笔记本电脑的测量不同，这里的结束时间取首次视觉变化，以避免把多帧滚动时间都算进去。为了便于测量，测试时手指已经放在触摸屏上，并在手指开始移动时开始计时（以避免必须判断手指首次接触屏幕的时刻）。

在出现“平局”的情况下，结果按未四舍五入的延迟排序来决定先后，但这不应被视为有显著意义。`10 ms` 的差异大概也不应被视为有显著意义。

`custom haswell-e` 在开启 `gsync` 的情况下进行了测试，没有观察到差异。这台机器的年份有点随意，因为 CPU 是 `2014` 年的，但显示器更新（我认为直到 `2015` 年才买得到 `165 Hz` 显示器）。

某些现代机器的晶体管数量只是粗略估算，因为确切数字并未公开。如果你有更准确的估算值，欢迎随时联系我！

延迟和年份的色阶是线性的，时钟频率和晶体管数量的色阶是对数尺度的。

所有 Linux 结果都是在 [KPTI 之前](https://lwn.net/SubscriberLink/741878/eb6c9d3913d7cb2b/)的内核上测得的。KPTI 有可能会影响用户可感知的延迟。

测量尽可能在干净的环境下进行（条件允许时机器/设备上不运行其他程序，带电池的设备保持电量接近充满）。如果设备上同时运行其他软件，或设备电量较低，延迟可能会高得多。

如果你想找个参照来对比 Kindle，实体书中一次中等速度的翻页大约需要 `200 ms`。

*这是一项进行中的工作。下次我去西雅图时，预计会测到更多老电脑的数据。如果你知道纽约市地区有哪些老电脑我可以测试（带有原装显示器或类似显示器），请告诉我！如果你有愿意捐赠用于测试的设备，欢迎寄往*

Dan Luu  
Recurse Center  
455 Broadway, 2nd Floor  
New York, NY 10013

*感谢 [RC](https://www.recurse.com/scout/click?t=b504af89e87b77920c9b60b2a1f6d5e8)、David Albert、Bert Muthalaly、Christian Ternus、Kate Murphy、Ikhwan Lee、Peter Bhat Harkins、Leah Hanson、Alicia Thilani Singham Goodwin、Amy Huang、Dan Bentley、Jacquin Mininger、Rob、Susan Steinman、Raph Levien、Max McCrea、Peter Town、Jon Cinque、Anonymous 和 Jonathan Dahan 捐赠测试设备，同时感谢 Leah Hanson、Andy Matuschak、Milosz Danczak、amos (@fasterthanlime)、@emitter\_coupled、Josh Jordan、mrob 和 David Albert 提供意见、指正与讨论。*

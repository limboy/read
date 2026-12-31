# Moon

In the vastness of empty space surrounding Earth, the Moon is our closest celestial neighbor. Its face, periodically filled with light and devoured by darkness, has an ever-changing but dependable presence in our skies.

In this article, we’ll learn about the Moon and its path around our planet, but to experience that journey first-hand, we have to enter the cosmos itself.

Let’s take a look at the Moon as seen from space in all its sunlit glory. You can drag it around to change your point of view, and you can also use the slider to control the <b class="time_scrub">date and time</b>:

<div data-demo="moon1"><div class="drawer_container ratio_100" data-id="moon1"></div><div class="long_slider" data-id="moon1_sl0"></div></div>

In this convenient view, we can freely pan the camera around to see the Moon and its marvelous craters and mountains from various angles. Unfortunately, we don’t have that freedom of motion in our daily experience – the Moon wanders on its own path across the daily and nightly skies.

We can simulate these travels below, where you can see the current position of the Moon in the sky. You can drag that panorama around to adjust your viewing direction – this lets you see the breadth of the sky both above and below the horizon. By dragging the sliders, you can witness how the position of the Moon changes in the sky across <b class="color_date">days</b> and <b class="color_time">hours</b> of your local time. As the Moon’s placement in the sky shifts, the little arrow will guide you to its position.

You can also drag the little <b class="observer">figurine</b> on the globe in the bottom-right corner to see how the sky looks at that location on Earth. If your browser allows it, <span class="click_word">clicking</span><span class="tap_word">tapping</span> the <span class="locate_icon"></span> button will automatically put the <b class="observer">figurine</b> at your current location. This may all feel quite overwhelming at the moment, but we’ll eventually see how all these pieces fit together:

<div data-demo="sky1"><div class="split_container big_small"><div class="drawer_container" data-id="sky1"></div><div class="drawer_container ratio_100" data-id="hemi8"></div></div><div class="long_slider slider_date" data-id="sky1_sl0"></div><div class="long_slider slider_time" data-id="sky1_sl1"></div></div>

Over the course of <b class="color_time">one day</b>, the Moon travels on an arc in the sky, *almost* completing a loop around the Earth. As the <b class="color_date">days</b> pass, the Moon’s illumination also visibly changes.

You’ll probably admit that it’s a little hard to focus on the tiny Moon as it shifts its position in the sky. To make things easier to see, I’ll zoom the camera in and lock its position on the Moon:

<div data-demo="sky2"><div class="split_container big_small"><div class="drawer_container" data-id="sky2"></div><div class="drawer_container ratio_100" data-id="hemi2"></div></div><div class="long_slider slider_date" data-id="sky2_sl0"></div><div class="long_slider slider_time" data-id="sky2_sl1"></div></div>

Notice that across a <b class="color_time">single day</b>, the Moon seems to rotate, and over <b class="color_date">many days</b>, it quite visibly wobbles. These wobbly variations let us occasionally see some hidden parts on the “edges” of the Moon, but our neighbor ultimately shows us only one of its sides. In our space-floating demo, we could easily see the Moon from all sides, but on Earth, we can never see most of the *far side* of the Moon.

Over the course of <b class="color_date">days</b>, the lighting on the Moon also changes dramatically. The line between the lit and unlit parts of the Moon, known as the [*terminator*](https://en.wikipedia.org/wiki/Terminator_(solar)), sweeps across the Moon, revealing the details of its surface. Although the Moon has a spherical shape, the fully lit Moon looks more like a flat disk.

In this article, I’ll explain all the effects we’ve just seen, and we’ll also learn about gravity, ocean tides, and eclipses. Let’s begin by exploring how celestial bodies move through space and how their mere presence influences the motion of their neighbors.

## Motion in Space

Let me introduce a little cosmic playground in which we’ll do our experiments. Inside it, I put a little <b class="c0">planet</b> that floats freely in space. You can drag the <b class="c0">planet</b> around to change its position. The arrow symbolizes the initial velocity of this <b class="c0">body</b> – you can tweak this velocity by dragging the <span class="dashed c0">dashed outline</span> at the end of the arrow. To get things going, you can press the <span class="play_icon"></span> button in the bottom-left corner:

<div data-demo="space_sim1"><div class="drawer_container ratio_60 full_width" data-id="space_sim1"></div></div>

Notice that I’m drawing a ghost trail behind the moving <b class="c0">planet</b>, making it easier to track its motion. As you can see, once you let the <b class="c0">planet</b> go, it travels through space in a straight line, only to eventually get out of visible bounds.

Let’s complicate things a little by adding <b class="c2">another body</b> to this sandbox. You can tweak the positions and velocities of <b class="c0">both</b> <b class="c2">bodies</b> to see how their mutual presence impacts one another. I’m also marking the thin lines of trajectories that the bodies will take even *before* you let things go, making it easier to plan their motion:

<div data-demo="space_sim2"><div class="drawer_container ratio_60 full_width" data-id="space_sim2"></div></div>

The motion we see now isn’t as straightforward as before. In <button type="button" data-demo-action="space_sim2_f0">some scenarios</button>, the <b class="c0">two</b> <b class="c2">bodies</b> travel past each other after tweaking their initial trajectories. In <button type="button" data-demo-action="space_sim2_f1">other configurations</button>, <b class="c0">both</b> <b class="c2">objects</b> roam through space together, permanently locked in a swinging dance.

You may have also managed to make the <b class="c0">two</b> <b class="c2">bodies</b> <button type="button" data-demo-action="space_sim2_f2">run into</button> each other. We’ll eventually see a more realistic visualization of that scenario, but in this simplified simulation, when two objects collide, they just stick together and continue their coupled journey.

What’s responsible for all these effects is the force of [*gravity*](https://en.wikipedia.org/wiki/Gravity) acting on the objects. Let’s explore that interaction up close. As before, you can drag the <b class="c0">two</b> <b class="c2">bodies</b> around, and you can also change their masses using the sliders below:

<div data-demo="gravity"><div class="drawer_container ratio_40 full_width" data-id="gravity"></div><div class="slider_c0" data-id="gravity_sl0"></div><div class="slider_c2" data-id="gravity_sl1"></div></div>

The <b class="gravity_force">arrows</b> represent the force of gravity acting on the <b class="c0">two</b> <b class="c2">bodies</b> – the longer the arrow, the larger the <b class="gravity_force">force</b>. For completeness, I’m displaying the values and <button type="button" class="unit_switch" data-demo-action="switch_units">units</button> of masses and distances, but the numbers aren’t particularly important here. What matters is that when we increase either the mass of the first body <b class="c0">m<sub>1</sub></b> or the mass of the second body <b class="c2">m<sub>2</sub></b>, the <b class="gravity_force">force of gravity</b> grows too.

Moreover, the magnitude of <b class="gravity_force">gravity</b> also depends on the distance <b class="c1">r</b> between the objects. As bodies move farther apart, the <b class="gravity_force">gravity</b> weakens. Notice how the <b class="gravity_force">forces</b> acting on each body have the same magnitude, but they point towards the other body, which indicates an *attractive* force.

If you paid close attention to the lengths of the arrows, you might have noticed that the <b class="gravity_force">force</b> decreases quite rapidly with <b class="c1">distance</b>. We can visualize this with a plot, in which the **white** line shows the magnitude of <b class="gravity_force">gravity</b> as a function of <b class="c1">distance</b>. More precisely, it shows that <b class="gravity_force">gravity</b> is inversely proportional to the *square* of that <b class="c1">distance</b>:

<div data-demo="gravity2"><div class="drawer_container ratio_50 full_width" data-id="gravity2"></div><div class="slider_c0" data-id="gravity2_sl0"></div><div class="slider_c2" data-id="gravity2_sl1"></div></div>

Let’s take a very brief mathematical interlude to describe what we’ve seen in more detail. All these dependencies are captured in the following equation for the <b class="gravity_force">force</b> of gravity <b class="F">F</b> between <b class="c0">two</b> <b class="c2">objects</b> with masses <b class="c0">m<sub>1</sub></b> and <b class="c2">m<sub>2</sub></b> separated by distance <b class="c1">r</b>:

<div class="equation"> <span class="F">F</span> = <span class="G">G</span> × <span class="equation_frac"> <span class="equation_div_top"><span class="c0">m<sub>1</sub></span> × <span class="c2">m<sub>2</sub></span></span> <span class="equation_div_symbol">/</span> <span class="equation_div_bottom c1">r<sup>2</sup></span> </span> </div>

The [*gravitational constant*](https://en.wikipedia.org/wiki/Gravitational_constant) <b class="G">G</b> seen in front of the right-hand side of the equation is incredibly small, making gravity a very weak force. We have no issues lifting everyday objects despite the might of the mass of the entire Earth pulling them down.

While the strength of gravity between any two bodies is equal, the resulting change in motion is not. You may recall from elementary physics classes that force <b class="F">F</b> is equal to mass <b style="color:#93C579">m</b> times acceleration <b style="color:#93C579">a</b>. We can encapsulate this idea in a pair of simple formulas that tie these values for the <b class="c0">first</b> and <b class="c2">second</b> body:

<div class="equation"> <span class="F">F</span> = <span class="c0">m<sub>1</sub></span> × <span class="c0">a<sub>1</sub></span><br> <span class="F">F</span> = <span class="c2">m<sub>2</sub></span> × <span class="c2">a<sub>2</sub></span> </div>

By plugging in the equation for the force of gravity <b class="F">F</b> and reducing the masses, we end up with a set of two equations for the *accelerations* of the bodies:

<div class="equation"> <span class="c0">a<sub>1</sub></span> = <span class="G">G</span> × <span class="equation_frac"> <span><span class="c2">m<sub>2</sub></span></span> <span class="equation_div_symbol">/</span> <span class="equation_div_bottom c1">r<sup>2</sup></span> </span> <br> <span class="c2">a<sub>2</sub></span> = <span class="G">G</span> × <span class="equation_frac"> <span><span class="c0">m<sub>1</sub></span></span> <span class="equation_div_symbol">/</span> <span class="equation_div_bottom c1">r<sup>2</sup></span> </span> </div>

Notice that the acceleration of the first body <b class="c0">a<sub>1</sub></b> depends on the mass of the *second* body <b class="c2">m<sub>2</sub></b>. Similarly, the acceleration of the second body <b class="c2">a<sub>2</sub></b> depends on the mass of the first body <b class="c0">m<sub>1</sub></b>. Let’s see this in practice in the demonstration below, where I’m temporarily making the <b class="c2">big body</b> *twenty* times more massive than the <b class="c0">small body</b>:

<div data-demo="space_sim3"><div class="drawer_container ratio_60 full_width" data-id="space_sim3"></div></div>

Notice that the body with <b class="c0">smaller mass</b> drastically changes its course, while the motion of the <b class="c2">larger body</b> is only marginally affected. This tracks with our day-to-day experience, where every item left hanging in the air very visibly accelerates towards the staggeringly massive Earth, but our planet doesn’t jump out of its way to meet the falling object.

Now that we understand that it’s the force of gravity that makes the bodies move towards each other, let’s do a better job of tracking the motions of these objects over time. Right now, our camera is fixed in space, so the <b class="c0">two</b> <b class="c2">bodies</b> often fly out of visible bounds. Thankfully, we can easily fix this by moving the camera *with* the bodies.

In the demonstration below, I’m presenting *the same* scenario from two different vantage points. On the left, I’m showing the scene from the familiar point of view that’s fixed in space – you can plan the trajectories of the <b class="c0">two</b> <b class="c2">bodies</b> on that side.

On the right, you can see this simulation from the point of view of the camera that’s tied to the motion of <b class="c0">these</b> <b class="c2">objects</b>. I’m marking the position of that camera with a white dot <span class="camera_icon"></span> on the thin line joining the bodies. By dragging the slider, you can <b class="camera">move the camera</b> between them:

<div data-demo="space_sim5"><div class="drawer_container ratio_50 full_width" data-id="space_sim5"></div><div class="slider_camera" data-id="space_sim5_sl0"></div></div>

With the camera following the bodies, we can now track their motion forever. More importantly, we can also see the *relative* motion of the two objects. When you make the bodies <button type="button" data-demo-action="space_sim5_f0">move together</button>, you can witness how from the <button type="button" data-demo-action="space_sim5_f1">perspective</button> of the <b class="c2">teal body</b>, it’s the <b class="c0">yellow body</b> that orbits around the <b class="c2">teal body</b>, but from the <button type="button" data-demo-action="space_sim5_f2">perspective</button> of the <b class="c0">yellow body</b>, it’s the other way around.

Better yet, if we position the camera <button type="button" data-demo-action="space_sim5_f3">halfway</button> or even <button type="button" data-demo-action="space_sim5_f4">anywhere else</button> between the <b class="c0">two</b> <b class="c2">bodies</b>, *both* objects seem to orbit the camera. The perception of relative motion depends on the point of view, but there is one point that’s particularly useful for observation. In this next demonstration, I’ve added a little white trail to the camera itself. Watch how the path of the camera in space changes as you <b class="camera">reposition it</b> with the slider:

<div data-demo="space_sim6"><div class="drawer_container ratio_50 full_width" data-id="space_sim6"></div><div class="slider_camera" data-id="space_sim6_sl0"></div></div>

In general, the camera <span class="camera_icon"></span> traverses some squiggly path in space. However, there is one <button type="button" data-demo-action="space_sim6_f0">special position</button> between the <b class="c0">two</b> <b class="c2">bodies</b> for which the camera travels in a perfectly straight line. This point is known as the [*barycenter*](https://en.wikipedia.org/wiki/Barycenter_(astronomy)), and it’s located at the [*center of mass*](https://en.wikipedia.org/wiki/Center_of_mass) of <b class="c0">these</b> <b class="c2">objects</b>.

Let’s explore the concept of the barycenter a little more closely. In the demonstration below, you can once again drag the bodies around to change the distance between them, and you can also use the sliders to tweak their masses. The center of mass of these <b class="c0">two</b> <b class="c2">bodies</b> is marked with a black and white <span class="barycenter"></span> symbol:

<div data-demo="com"><div class="drawer_container ratio_40 full_width" data-id="com"></div><div class="slider_c0" data-id="com_sl0"></div><div class="slider_c2" data-id="com_sl1"></div></div>

The equation in the bottom part explains the placement of the center of mass <span class="barycenter"></span> of these two objects – it is located at a point where its distance from the first body <b class="c0" style="opacity:0.7">r<sub>1</sub></b> multiplied by that body’s mass <b class="c0">m<sub>1</sub></b> equals that point’s distance from the second body <b class="c2" style="opacity:0.7">r<sub>2</sub></b> multiplied by its mass <b class="c2">m<sub>2</sub></b>.

This simple rule becomes slightly more complicated when more than two bodies are involved. In those scenarios, the position of the center of mass is the [*weighted average*](https://en.wikipedia.org/wiki/Weighted_arithmetic_mean) of the positions of all the bodies, where the masses of these bodies serve, very appropriately, as weights.

We’ll only be interested in the center of mass of two bodies, so the demonstration we’ve just seen fits our needs well. Notice that as the bodies move farther away, the barycenter also migrates to stay in the constant proportion of the distance separating the objects. Moreover, if one of the bodies is much more massive than the other, the center of mass could lie inside that larger body.

In our space simulator, the mass of the <b class="c2">teal body</b> is three times the mass of the <b class="c0">yellow body</b>, so the barycenter <span class="barycenter"></span> of this system lies three-quarters of the way between the <b class="c0">yellow</b> and <b class="c2">teal</b> objects:

<div data-demo="space_sim6a"><div class="drawer_container ratio_50 full_width" data-id="space_sim6a"></div><div class="slider_camera" data-id="space_sim6a_sl0"></div></div>

The motion of the barycenter <span class="barycenter"></span> <button type="button" data-demo-action="space_sim6a_f0">shows us</button> that the tangled dance of two celestial bodies hides a much simpler linear motion through space *and* some additional motion of the <b class="c0">two</b> <b class="c2">bodies</b> around that barycenter <span class="barycenter"></span>.

Let’s try to see that other motion more clearly by making one more modification to the right side of the demonstrations we’ve seen. Notice that the trails left by the bodies linger in space, but ideally, we’d also want to see the paths taken by the bodies relative to the moving camera.

To make this work, we can attach a little drawing plane to the camera itself – I’m outlining that plane below with a <span class="thin">thin rectangle</span>. Then, as the bodies move around, they can trace their trails on that <span class="thin">plane</span> as well:

<div data-demo="space_sim7"><div class="drawer_container ratio_50 full_width" data-id="space_sim7"></div><div class="slider_camera" data-id="space_sim7_sl0"></div></div>

With this new method, we can see the paths the bodies took *relative* to the moving camera <span class="camera_icon"></span>. When seen from this perspective, we can finally reveal that, in most practical scenarios, the two orbiting bodies trace ellipses relative to each other.

Depending on the initial conditions, some of those ellipses are <button type="button" data-demo-action="space_sim7_f0">larger</button>, and some are <button type="button" data-demo-action="space_sim7_f1">smaller</button>. Some are <button type="button" data-demo-action="space_sim7_f2">almost circular</button>, and some are <button type="button" data-demo-action="space_sim7_f3">quite elongated</button>. Changing the <b class="camera">position of the camera</b> with the slider changes the relative sizes of these two ellipses, but they maintain their overall proportions. The ellipse of motion of one body seen from the perspective of the other is *the same* for <button type="button" data-demo-action="space_sim7_f4">both</button> <button type="button" data-demo-action="space_sim7_f5">bodies</button>, it just shifts in space.

As you [may have seen](https://ciechanow.ski/gps/#ellipse) on this blog before, an ellipse can be more formally characterized by its <b class="c2">eccentricity</b> and the size of its <b class="c0">semi-major axis</b>, which you can control using the sliders below:

<div data-demo="ellipse1"><div class="drawer_container ratio_110" data-id="ellipse1"></div><div class="slider_c2" data-id="ellipse1_sl1"></div><div class="slider_c0" data-id="ellipse1_sl0"></div></div>

<b class="c2">Eccentricity</b> specifies how elongated an ellipse is. It can be defined as the ratio of the length of the <b class="c5">dark pink segment</b> to the length of the <b class="c0">semi-major axis</b>. That <b class="c5">segment</b> spans the distance between the center of the ellipse and one of the two <b class="c4">focus points</b>, which are also jointly known as *foci*. When we watch orbital motion from the perspective of the <b style="color:#555">orbited body</b>, that <b style="color:#555">body</b> is always in one of the <b class="c4">focus points</b> of the orbital ellipse of the <b style="color:#aaa">orbiting body</b>.

I’ve also marked two special points on the orbital ellipse. At <b class="c1">apoapsis</b>, the <b style="color:#aaa">orbiting body</b> is at its farthest distance from the <b style="color:#555">orbited body</b>, and at <b class="c3">periapsis</b>, the <b style="color:#aaa">orbiting body</b> is closest to that <b style="color:#555">body</b>. These two points are collectively known as [*apsides*](https://en.wikipedia.org/wiki/Apsis), and the line joining them is known as the *line of apsides*. The simple rule for remembering which apsis is which is that <b class="c1" style="white-space:nowrap;"><span class="magic_a">a</span>poapsis</b> is the one that’s farther <span style="white-space:nowrap;"><span class="magic_a">a</span>way</span> from the <b style="color:#555">orbited body</b>.

We’ve just described the orbital ellipse and its apsides as seen from the point of view of the larger body, but in our cosmic playground we’ve seen how moving the camera around with a slider can change the perception of motion:

<div data-demo="ellipse2"><div class="drawer_container ratio_60" data-id="ellipse2"></div><div class="slider_camera" data-id="ellipse2_sl0"></div></div>

With a two-body system like this one, we actually have some flexibility in describing which body orbits which. We typically say that it’s the <b class="c0">less massive object</b> that orbits the <b class="c2">more massive one</b>, but the observer on the <b class="c0">smaller body</b> would <button type="button" data-demo-action="ellipse2_f0">just see</button> the motion of the <b class="c2">larger neighbor</b> around it.

For us, it will often be useful to describe things from the <button type="button" data-demo-action="ellipse2_f1">point of view</button> of the barycenter <span class="barycenter"></span> – we’ve seen earlier how that special point lets us decompose the motion of two solitary bodies into movement along a straight line and orbiting motion around that barycenter.

That particular viewpoint also lets us explain another irregular motion we can see in these elliptical orbits. Notice that as the two bodies are close to each other, they swing across their trajectories much faster.

You can see it best when looking at the <span class="dashed">dashed segments</span> I’ve drawn on the elliptical orbits – traversal of each brighter or darker section takes the same amount of time. These lines are visibly longer when the bodies are close, which reflects their faster motion as they travel a longer distance over the same period.

This non-uniform motion can also be seen in the angular velocity of the orbital motion, which describes how many degrees per second an orbiting body sweeps through. In this next demonstration, the <b class="c3">blue line</b> rotates with constant angular velocity, so in every second it goes across the same number of degrees. As you can see, the <b class="c1">orange line</b> joining two bodies rotates with varying speed:

<div data-demo="ellipse3"><div class="drawer_container ratio_80" data-id="ellipse3"></div><div class="slider_camera" data-id="ellipse3_sl0"></div></div>

Notice how the <b class="c1">orange line</b> is sometimes ahead of and sometimes behind the <b class="c3">blue line</b>, which shows that the orbital motion doesn’t have a constant angular velocity.

This unusual behavior is more easily explained with the following contraption, where I put the <b class="c0">two</b> <b class="c2">bodies</b> on a <b style="color:#888">giant bar</b> that spins around on an axis placed right at the center of mass <span class="barycenter"></span> of the two bodies. Using the slider you can change the <b class="c1">distance</b> between these objects:

<div data-demo="angular_momentum"><div class="drawer_container ratio_100" data-id="angular_momentum"></div><div class="slider_c1" data-id="angular_momentum_sl0"></div></div>

As the bodies <button type="button" data-demo-action="angular_momentum_f0">get closer</button>, the rotation speeds up. Conversely, as the bodies move <button type="button" data-demo-action="angular_momentum_f1">farther apart</button>, the rotation slows down. You can easily recreate a version of this experiment by holding heavy items in your hands and spinning on a desk chair with your arms spread out. As you pull them towards your torso, your rotation will speed up.

These are examples of [*conservation of angular momentum*](https://en.wikipedia.org/wiki/Angular_momentum#Conservation_of_angular_momentum), in which the speed of revolution and the mass distribution of a system are inherently tied together. Broadly speaking, when we double the distance from the axis of rotation, the angular velocity becomes *four* times smaller.

The space playgrounds we’ve looked at earlier work just like the demonstration with the bar, but instead of a slider, it’s the force of gravity that determines the distance between the bodies. Gravity pulls the objects closer together, increasing the speeds at which they swing by each other. As the bodies move past their closest distance, that increased speed shoots them out away from each other and the cycle continues.

The details of how this action creates elliptical paths are beautifully covered in [the video on Feynman’s Lost Lecture](https://www.youtube.com/watch?v=xdIjYBtnvZU), but for our needs it will be enough to just witness once more how all the initial values of masses, positions, and velocities of the <b class="c0">two</b> <b class="c2">bodies</b> decide everything about their motion:

<div data-demo="space_sim7a"><div class="drawer_container ratio_50 full_width" data-id="space_sim7a"></div><div class="slider_camera" data-id="space_sim7a_sl0"></div></div>

With a firmer grasp on orbital motion in space, we can finally see how everything we’ve learned affects the movement of our planet and its closest celestial neighbor.

## Moon and Earth

Let’s first look at the Moon and Earth side by side to compare their masses and sizes in <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">imperial units</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">metric units</button>:

<div data-demo="table_image0"><table data-id="em_table"><tr><td class="row_title"></td><td class="image" colspan="2"><div class="drawer_container ratio_50 full_width" data-id="table_image0"></div></td></tr><tr><td class="row_title"></td><td class="item_index" data-caption="">Moon</td><td class="item_index" data-caption="">Earth</td><td></td></tr><tr><td class="row_title" data-caption="">mass</td><td class="item_index"><span class="imperial_word">0.01619</span><span class="metric_word">0.07346</span></td><td class="item_index"><span class="imperial_word">1.317</span><span class="metric_word">5.972</span></td><td class="item_unit">× 10<span class="imperial_word"><sup>25</sup> lb</span><span class="metric_word"><sup>24</sup> kg</span></td></tr><tr><td class="row_title" data-caption="">mean radius</td><td class="item_index"><span class="imperial_word">1079.6</span><span class="metric_word">1737.4</span></td><td class="item_index"><span class="imperial_word">3958.8</span><span class="metric_word">6371.0</span></td><td class="item_unit"><span class="imperial_word">mi</span><span class="metric_word">km</span></td></tr><tr><td class="row_title" data-caption="">volume</td><td class="item_index"><span class="imperial_word">0.5270</span><span class="metric_word">2.1968</span></td><td class="item_index"><span class="imperial_word">25.9876</span><span class="metric_word">108.321</span></td><td class="item_unit">× 10<sup>10</sup> <span class="imperial_word">mi</span><span class="metric_word">km</span><sup>3</sup></td></tr><tr><td class="row_title" data-caption="">mean density</td><td class="item_index"><span class="imperial_word">208.8</span><span class="metric_word">3344</span></td><td class="item_index"><span class="imperial_word">344.2</span><span class="metric_word">5513</span></td><td class="item_unit"><span class="imperial_word">lb/ft<sup>3</sup></span><span class="metric_word">kg/m<sup>3</sup></span></td></tr></table></div>

The Earth’s mean radius is only around 3.67 times larger than that of the Moon. Since the volume of a sphere grows with the third power of its radius, and the Earth is on average much denser, our planet’s mass ends up being around 81.3 times larger than the Moon’s.

Let’s try to replicate this table in our space simulator, where I added <b style="color:#4A79AD">two</b> <b style="color:#999">bodies</b> with sizes and masses matching those of the <b style="color:#4A79AD">Earth</b> and the <b style="color:#999">Moon</b>. Let’s see how these values affect the motion of the two objects:

<div data-demo="space_sim8"><div class="drawer_container ratio_50 full_width" data-id="space_sim8"></div><div class="slider_camera" data-id="space_sim8_sl0"></div></div>

With our <b style="color:#4A79AD">simulated Earth</b> being so massive, we can quite easily make this <b style="color:#999">Moon</b> orbit the <b style="color:#4A79AD">Earth</b> with various ellipses. Unfortunately, while this simulation correctly mimics the relative sizes of the real Earth and Moon, it doesn’t reflect the cosmic scale of the distance between these two bodies.

Let’s see how far away the Moon really is. In the demonstration below, you can use the slider to <b class="camera">zoom away</b> from the Earth until the Moon’s position becomes visible:

<div data-demo="earth_scale"><div class="drawer_container ratio_25 full_width" data-id="earth_scale"></div><div class="long_slider slider_camera" data-id="earth_scale_sl0"></div></div>

If you drag the slider all the way <button type="button" data-demo-action="earth_scale_f0">to the right</button>, you’ll notice that I’m actually marking *three* distances between the centers of the Earth and the Moon. The orbit of the Moon doesn’t form a perfect circle, so the separating distance varies as the Moon gets closest to the Earth at periapsis and farthest away at apoapsis. The values shown here in <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">miles</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">kilometers</button> are the predicted <b style="color:#7AB8BA">maximum</b>, <b style="color:#C4B897">mean</b>, and <b style="color:#DDA8A8">minimum</b> of that distance in the 21<sup>st</sup> century.

Let’s see the orbit of the Moon in more detail. The following demonstration shows the motion of our neighbor from the perspective of the Earth itself. You can drag around the following demonstration to change the viewing angle. The slider lets you control the <b class="time_speed">speed of time</b>:

<div data-demo="m_orbit1"><div class="drawer_container ratio_100" data-id="m_orbit1"></div><div class="slider_speed" data-id="m_orbit1_sl0"></div></div>

With all the sizes and distances replicated realistically, it may be hard to see these tiny bodies. To make things more legible, you can press the <span class="planet_icon"></span> button in the bottom right corner to toggle between the real and *ten* times larger artificial sizing of these bodies.

With this three-dimensional view, we can now see that the Moon’s motion lies in the [*orbital plane*](https://en.wikipedia.org/wiki/Orbital_plane) that I’m marking with a <b class="orbital">faint gray disc</b>. To help us orient ourselves in space, I’ve also added a <b class="c2">line</b> that marks a fixed reference direction pointing at some very distant stars.

On average, it takes the Moon <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.322 days</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 days, 7 hours, and 44 minutes</button> to complete the whole orbit, as measured by crossings of the <b class="c2">reference line</b>. That period is known as the *sidereal month*, where *sidereal* means “with respect to stars”. This is only one of the four different types of [*lunar months*](https://en.wikipedia.org/wiki/Lunar_month) that we’ll explore in this article.

As the Moon orbits the Earth, it traces the familiar elliptical shape. We can quite clearly see how the elliptical eccentricity shifts the Moon’s path relative to the perfect circle of the visualization of the <b class="orbital">orbital plane</b> that I’ve drawn above.

Let’s take a closer look at some of the parameters of the Moon’s orbit. In this next demonstration, I’m using the current position and velocity of the Moon to calculate an ellipse that best describes the Moon’s orbit at *that* moment in time. I’m drawing this ellipse with a <span class="dashed">dashed line</span>, while the <span class="solid">solid trail</span> shows the actual path the Moon took:

<div data-demo="m_orbit2"><div class="drawer_container ratio_110" data-id="m_orbit2"></div><div class="slider_speed" data-id="m_orbit2_sl0"></div></div>

Since we’re making the <span class="dashed">ellipse</span> fit the current orbital motion, this <span class="dashed">idealized ellipse</span> matches the <span class="solid">actual trail</span> very well in the vicinity of the orbiting Moon. However, farther away from the Moon this best-fitting <span class="dashed">ellipse</span> *diverges* from the <span class="solid">path</span> the Moon actually took. This shows us that while it’s pretty close, the Moon’s trajectory doesn’t form a perfect ellipse.

As we see in the labels, both eccentricity and the length of the semi-major axis of this “currently best-fitting” ellipse vary over time. Measured over a long period, the eccentricity of the Moon’s orbit has the average value of 0.0549, while the semi-major axis has the average length of <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">239,071 mi</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">384,748 km</button>.

Moreover, the fitted orbital <span class="dashed">ellipse</span> not only changes its shape, but also its orientation. The <b class="c0">line of apsides</b> of the ellipse, which joins the <b class="c1">apoapsis</b> and the <b class="c3">periapsis</b>, wobbles over time in a quite chaotic manner.

These effects happen because the Earth and the Moon aren’t the sole bodies in space – they’re both part of the Solar System. True to its name, the Solar System is dominated by the Sun itself, and it’s primarily the effects of the Sun’s gravity that cause all these [*perturbations*](https://en.wikipedia.org/wiki/Perturbation_(astronomy)) of the Moon’s orbit.

We’ll soon explore the influence of the Sun in more detail, but for now let’s focus on the changes of the positions of <b class="c1">apoapsis</b> and <b class="c3">periapsis</b>. In the demonstration below, I’ve made time flow even faster than before. Additionally, every time the Moon is at its closest to the Earth, that is, when it’s at the <b class="c3">periapsis</b>, I’m leaving a little <b class="descending">marker</b> on the orbital plane:

<div data-demo="m_orbit3"><div class="drawer_container ratio_100" data-id="m_orbit3"></div><div class="slider_speed" data-id="m_orbit3_sl0"></div></div>

Notice how the <b class="c0">line of apsides</b> wobbles back and forth, but across many months, it overall makes steady progress rotating, when <button type="button" data-demo-action="m_orbit3_f0">seen from above</button>, in the counter-clockwise direction. Averaged over a long time, this <b class="c0">line of apsides</b> makes a full rotation in <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">8.85 years</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">8 years and 310 days</button>, which defines the period of the Moon’s [*apsidal precession*](https://en.wikipedia.org/wiki/Apsidal_precession).

The <b class="descending">markers</b> that I drop when the Moon crosses the <b class="c3">periapsis</b> measure the *anomalistic month*. Notice that the lengths of anomalistic months vary a lot as they happen on different parts of the orbit. Sometimes it takes the Moon less than 25 days to get closest to the Earth again, but sometimes it takes it over 28 days to reach <b class="c3">periapsis</b> again. Over a long time, the anomalistic month has a *mean* length of <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.554 days</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 days, 13 hours, and 3 minutes</button>.

This period is a bit longer than the <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.322 days</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 days, 7 hours, and 44 minutes</button> of the sidereal month, which is tracked by the crossings of the <b class="c2">reference line</b>. When averaged over time, the <b class="c0">line of apsides</b> rotates steadily in the same direction as the Moon’s orbital motion, so it takes the Moon a bit more time to catch up to <b class="c3">periapsis</b>.

All the demonstrations we’ve seen also show one more effect that we didn’t account for in our simple playground simulations – both the Earth and the Moon spin around their axes. You can see this more clearly in the demonstration below where I glued a <b style="color:#3F86D2">blue arrow</b> to the surface of the Earth, and a <b style="color:#aaa">gray arrow</b> to the surface of the Moon:

<div data-demo="m_orbit4"><div class="drawer_container ratio_100" data-id="m_orbit4"></div><div class="slider_speed" data-id="m_orbit4_sl0"></div></div>

When viewed <button type="button" data-demo-action="m_orbit4_f0">from the side</button>, we can see that the axes of rotation of these two bodies aren’t neatly perpendicular to the <b class="orbital">orbital plane</b>, and they also spin at very different rates. Our planet takes roughly <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">23.93 hours</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">23 hours and 56 minutes</button> or [*almost*](https://ciechanow.ski/earth-and-sun/#es_earth_rotation) one day to complete a full revolution and point towards the <b class="c2">reference direction</b> again. The Moon rotates much slower, taking <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.322 days</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 days, 7 hours, and 44 minutes</button> to revolve just once and align with <b class="c2">that direction</b> again.

<button type="button" data-demo-action="m_orbit4_f1">From above</button>, we can see that the <b style="color:#aaa">gray arrow</b> fixed to the Moon’s surface generally points towards the Earth, as indicated by the thin line joining the two bodies. If you pay close attention, you’ll notice that this <b style="color:#aaa">arrow</b> is sometimes pointing a bit ahead of that direction and sometimes a bit behind that direction.

This is a consequence of the Moon’s non-circular orbit – we’ve seen earlier how the angular velocity of an orbiting body changes as it sweeps through its orbital ellipse. The Moon rotates around its axis with more or less constant speed, but the Moon’s angular position relative to the Earth doesn’t advance at a constant rate. As a result, the two rotating motions don’t always perfectly cancel each other out.

In a close-up view of the bodies, you might have also noticed that the rotation axis of the Moon is tilted relative to its <b class="orbital">orbital plane</b>. Similarly, the axis of rotation of our planet is also tilted relative to that <b class="orbital">plane</b>. Let’s briefly switch our point of view to align ourselves straight-up with the Earth’s rotation axis:

<div data-demo="m_orbit4a"><div class="drawer_container ratio_100" data-id="m_orbit4a"></div><div class="slider_speed" data-id="m_orbit4a_sl0"></div></div>

From this perspective, we can see that the Moon’s <b class="orbital">orbital plane</b> is [*inclined*](https://en.wikipedia.org/wiki/Orbital_inclination) to our planet. Notice how the Moon’s position relative to the Earth changes during its orbital motion – it is sometimes “above” and sometimes “below” our planet, revealing the truly three-dimensional aspects of the Moon’s motion.

All the orbital observations we’ve made will help to explain some of the effects we’ve seen at the beginning of this article, where we looked at the Moon through the eyes of an observer on the ground. Before we investigate these effects, we need to build a bit more intuition about how objects in space look to someone viewing them from the surface of Earth.

## Eyes on the Heavens

Let’s first place ourselves on Earth and look at the sky in which I artificially put three <b class="c0">colorful</b> <b class="c2">celestial</b> <b class="c4">bodies</b>. You can drag the demonstration around to change which part of the sky you’re looking at. If you lose track of these bodies, the little arrows will guide you back to their area of the sky:

<div data-demo="sky5"><div class="drawer_container ratio_100" data-id="sky5"></div></div>

Although the markers of the compass directions are of some help, it may be quite hard to grasp how this view from the Earth’s surface corresponds to the more external view from space we’ve gotten used to.

Let me clarify things in the next demonstration, where the left side shows the same view we’ve just seen, and the right side shows the same scene, but *as seen from space*. I’ve also outlined the sky view on the left with <b class="c0">the</b> <b class="c2">four</b> <b class="c1">colored</b> <b class="c3">lines</b> – as you pan around the landscape on the left, you can see that square outline reflected on the right. I’ve also added a <b class="observer">figurine</b> that represents a *vastly* enlarged observer standing on the ground. The <b class="observer">figurine’s</b> body and its *right* hand always point in the current direction of observation:

<div data-demo="sky6"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky6"></div><div class="drawer_container ratio_100" data-id="hemi1"></div></div></div>

With that external view, we can see how the observer on the ground can’t see the sky in *every* possible direction. Half of it is obscured by the Earth itself, with the horizon clipping the whole breadth of the surrounding sky to only the visible hemisphere.

Moreover, notice how the actual size of an object doesn’t match its size seen in the Earthly observer’s sky. For example, both <b class="c0">yellow</b> and <b class="c2">teal</b> bodies are of the same *physical* size, but the <b class="c2">latter</b> looks smaller in the sky. Similarly, the <b class="c4">pink</b> body is physically larger than the <b class="c0">yellow</b> one, but they share a similar size from the observer’s point of view.

We can understand these sizing effects with the help of cones that shoot out from the position of the observer towards the bodies in space. Note that these cones start on the ground here, because the actual observer is much smaller than the gigantic illustrative <b class="observer">figurine</b>.

The size of the intersection of those cones with the hemisphere of the sky, or the size of the [*projected area*](https://ciechanow.ski/lights-and-shadows/#solid-angles), determines the *visible* size. Intuitively, the farther away the object, the smaller it appears. If the projection occupies a larger fraction of the total hemisphere, the object will look larger as well.

We can conveniently describe the size of objects in the sky by measuring the *angle* spanned by the visible cone. In the demonstration below, I’m showing a flat side view of this <b style="color:#7A662A">cone</b>. You can drag the <b class="c0">yellow body</b> around to change its distance from the <b class="observer">observer</b>. You can also use the slider to change the size of that <b class="c0">body</b>:

<div data-demo="fov"><div class="drawer_container full_width ratio_20" data-id="fov"></div><div class="slider_c0" data-id="fov_sl0"></div></div>

The closer the object is to the <b class="observer">observer</b>, or the larger the body, the greater the <b class="c1">angle</b> of the visible cone. That <b class="c1">angle</b> is known as the [*angular diameter*](https://en.wikipedia.org/wiki/Angular_diameter) or *angular size* of the observed object.

Having experienced how objects in the night sky may look at a fixed moment in time, let’s see how the Earth’s rotation affects observations done from the ground. In the demonstration below, you can <b class="time_scrub">scrub through time</b> with the slider to witness the effects of the spin of our planet:

<div data-demo="sky6a"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky6a"></div><div class="drawer_container ratio_100" data-id="hemi1a"></div></div><div class="long_slider" data-id="sky6a_sl0"></div></div>

This scene may seem a bit contrived, because <b class="c0">the</b> <b class="c2">three</b> <b class="c4">objects</b> are just magically floating in space at fixed positions. Fortunately, it’s a decent representation of how all the stars in the night sky appear to Earthly observers – they’re distant enough that over the course of a day they essentially don’t move relative to the Earth’s center. As our planet spins, <b class="c0">these</b> <b class="c2">three</b> <b class="c4">objects</b> seem to rise over the horizon, travel across the visible sky, and then set below the horizon again.

You’ll probably agree that it’s a little annoying to have to manually keep panning through the night sky to look at these objects, so on the left side of this next demonstration I’m automatically adjusting the viewing angle to track the <b class="c2">teal</b> body. On the right side, I’m locking the camera on the <b class="observer">figurine</b> itself. Don’t be misled by what you see here – the Earth is still rotating around its axis, the camera just rotates with it:

<div data-demo="sky6b"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky6b"></div><div class="drawer_container ratio_100" data-id="hemi1b"></div></div><div data-id="sky6b_sl0"></div></div>

As seen through the observer’s eyes on the left side, the <b class="c0">other</b> <b class="c4">objects</b> now seem to rotate around the <b class="c2">teal</b> one, but this is purely a consequence of the <b class="observer">observer</b> turning on the ground to keep facing the <b class="c2">teal</b> body.

You may have experienced something similar when watching an airplane flying over your head. As the plane is approaching, its front is closer to you and its tail is in the back, but after the plane has passed over, you see the plane’s tail as being closer to you, and its front is more distant. In your eyes the plane has rotated, but in fact the plane has kept its course the entire time, and it was *you* who turned to keep an eye on it.

When these celestial bodies disappear beneath the horizon, it becomes impossible to track them, but thankfully in these computer simulations I can make the Earth transparent, giving us an unobstructed view of the full sphere of the surrounding space:

<div data-demo="sky6c"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky6c"></div><div class="drawer_container ratio_100" data-id="hemi1c"></div></div><div data-id="sky6c_sl0"></div></div>

With this approach we can now see the entire trajectory of <b class="c0">the</b> <b class="c2">three</b> <b class="c4">objects</b> as an observer on Earth sees them. Because these objects don’t move relative to the center of our planet, they travel on closed paths, returning to where they came from after the Earth completes one revolution around its axis over the course of <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">23.93 hours</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">23 hours and 56 minutes</button>.

Let’s bring back the Moon into the picture. In the simulation below, we can see the Moon in the starry sky as seen from the surface of the Earth. Note that I removed all the visual effects related to sunlight, including the daytime blue sky and any illumination changes on the surface of the Moon itself.

We’ll bring in those effects later on, but for now we’ll just look at the *artificially* lit Moon over the course of the next 24 hours – you can <b class="time_scrub">scrub through this time</b> with the slider. You can now also drag the little <b class="observer">figurine</b> around the globe to change the observer’s location, or <span class="click_word">click</span><span class="tap_word">tap</span> the button <span class="locate_icon"></span> in the corner to jump to your location:

<div data-demo="sky8"><div class="split_container big_small"><div class="drawer_container" data-id="sky8"></div><div class="drawer_container ratio_100" data-id="hemi10"></div></div><div class="long_slider" data-id="sky8_sl0"></div></div>

Notice how small the Moon actually is in the sky – it only spans around 0.5° of the viewing angle. Just like our colorful objects did, the Moon also travels across the sky as the Earth rotates. However, because the Moon *moves* relative to the center of our planet, it doesn’t quite close up its path. This is easily observable from space:

<div data-demo="m_orbit5"><div class="drawer_container ratio_100" data-id="m_orbit5"></div><div data-id="m_orbit5_sl0"></div></div>

Notice that over the course of 24 hours, the Moon moves ahead on its orbit, so a bit more time has to pass for the Earth to rotate to have our neighbor be over roughly the same spot on the Earth again. Moreover, the inclined <b class="orbital">orbital plane</b> shifts the Moon to be a little lower or higher relative to the Earth, so its arc in the sky shifts too.

Let’s go back to observing the Moon from Earth. To see our neighbor more clearly, I’ll increase the zoom level of the camera, and I’ll lock it on the Moon:

<div data-demo="sky10"><div class="split_container big_small"><div class="drawer_container" data-id="sky10"></div><div class="drawer_container ratio_100" data-id="hemi12"></div></div><div class="long_slider" data-id="sky10_sl0"></div></div>

When viewed this way, the Moon seems to rotate over the course of one day, but this effect is purely a consequence of the <b class="observer">observer</b> turning around to face the Moon – we’ve already seen this behavior with colorful objects seemingly rotating in space.

The observer stands up vertically on the ground, so as the Earth rotates, the <b class="observer">observer’s</b> “up” and “towards the Moon” directions change in space. How much these directions change depends on the <b class="c2">latitude</b> of the <b class="observer">observer’s</b> location. When seen from the <button type="button" data-demo-action="sky10_f0">equator</button>, the Moon “rotates” quite rapidly as it passes over the <b class="observer">observer’s</b> head. On the <button type="button" data-demo-action="sky10_f1">North</button> and <button type="button" data-demo-action="sky10_f2">South</button> Poles, the “up” direction is fixed in space, which removes that daily rotation. Notice that even on the poles, the Moon still visibly turns a little over the course of a day.

To investigate these subtler aspects of the Moon’s motion in the sky, we have to give ourselves a bit more time for observations. In the demonstration below, you can track the Moon over the next 30 days. You can still drag the <b class="observer">figurine</b> to some other location, but the observer’s Moon-facing rotation can make things pretty nauseating outside of the poles, so you can always <button type="button" data-demo-action="sky11_f0">get back</button> to that stationary location:

<div data-demo="sky11"><div class="split_container big_small"><div class="drawer_container" data-id="sky11"></div><div class="drawer_container ratio_100" data-id="hemi14"></div></div><div class="long_slider" data-id="sky11_sl0"></div></div>

Notice that over the course of a month the Moon wobbles visibly, and it also changes its size. The oscillations we see here are caused by the Moon’s orbital motion.

Let’s see this more clearly from space by drawing the cone of visibility of the Moon for the observer on the surface of the Earth. Unlike in previous examples, where I’ve aligned the rotation of the camera to the <b class="c2">reference line</b>, this time I’ve synchronized our perspective with the orbital motion of the Moon, giving us an unchanging perspective on that body:

<div data-demo="m_orbit8"><div class="drawer_container ratio_100" data-id="m_orbit8"></div><div data-id="m_orbit8_sl0"></div></div>

As we’ve discussed earlier, the Moon’s orbit around the Earth isn’t perfectly circular. The Moon changes its distance to our planet, which affects how large it looks in the sky. Below you can see a side-by-side comparison of the Moon’s visible size when it’s at <b class="c1">apoapsis</b> and <b class="c3">periapsis</b>:

<div data-demo="sky13"><div class="split_container" data-id="moon_halves"><div class="drawer_container ratio_200" data-id="sky13"></div><div class="drawer_container ratio_200" data-id="sky13a"></div></div></div>

The Moon’s orbital motion is also responsible for the periodic wobbles, which we can see clearly by once more gluing an arrow to its surface:

<div data-demo="m_orbit9"><div class="drawer_container ratio_100" data-id="m_orbit9"></div><div data-id="m_orbit9_sl0"></div></div>

We can see <button type="button" data-demo-action="m_orbit9_f0">from above</button> that the Moon appears to wobble from side to side, because the angular speed with which it sweeps the orbit varies over time, while the angular speed with which it rotates around its axis is almost constant. Similarly, in a <button type="button" data-demo-action="m_orbit9_f1">side view</button>, we can see that the axis of rotation of the Moon is tilted relative to its orbital plane, so we sometimes see more of the Moon’s top and sometimes more of its bottom.

All the effects we’ve seen here are known as [*librations*](https://en.wikipedia.org/wiki/Libration). Over the course of many days, librations make it possible to see around 59% of the Moon’s surface. However, because of the Moon’s synchronized spin and orbital motion, a large part of the Moon’s surface is never visible from Earth. It’s finally time to investigate how the Moon got locked into that motion by taking a more detailed look at gravity and the structure of celestial bodies.

## Gravity at Scale

So far, we’ve only been experimenting with gravitational interactions between two objects, but it’s time we vastly increased the number of participating entities. In the demonstration below, I randomly distributed over <b class="c0">1200 bodies</b> – they all gravitationally attract each other:

<div data-demo="sph_sim1"><div class="drawer_container ratio_50 full_width" data-id="sph_sim1"></div></div>

We’re watching this scene from afar, so the individual <b class="c0">bodies</b> we see here are very big – each on the order of dozens of <span class="imperial_word">miles</span><span class="metric_word">kilometers</span> across. Initially, these <b class="c0">objects</b> move very slowly, but the mutual gravitational forces consistently accelerate them towards each other, increasing their speed and kinetic energy.

This simple simulation doesn’t reflect this, but once these <b class="c0">bodies</b> collide, this energy gets released by heating up the matter constituting the <b class="c0">objects</b>. When hot enough, the matter loses its solid form and starts to behave more like a fluid that can relatively easily change its shape. The pushing pressure from the surrounding neighbors and the heat from the decay of radioactive isotopes also help to maintain that liquid form.

When in this state, this mass of matter can’t really maintain any rigid shape, and after wobbling for a while, it reaches an equilibrium forming a sphere. When no other forces are involved, this liquid spherical shape balances itself perfectly – any mountain that stands out gets gravitationally pulled towards the center, and any valley gets squeezed out by the surrounding matter trying to fill the empty space.

In the simulation we’ve just seen, all the <b class="c0">bodies</b> started frozen in space. Let’s see what happens when we give these <b class="c0">objects</b> some initial random velocity:

<div data-demo="sph_sim2"><div class="drawer_container ratio_50 full_width" data-id="sph_sim2"></div></div>

After a while, we end up with a similar spherical shape, but this time this blob rotates. What we’re witnessing here is another example of the conservation of angular momentum in action.

From our previous examples, you may associate angular momentum with some kind of spinning or orbital motion, but even the simplest movement on a straight line contains a rotational component when seen from an appropriate point. Below you’ll find a replica of the very first space simulation we’ve played with in this article, but this time I’m also drawing an additional <span class="dashed">dashed line</span> spanned between the <b class="c0">yellow planet</b> and the central <b class="c3">blue point</b>:

<div data-demo="space_sim1a"><div class="drawer_container ratio_60 full_width" data-id="space_sim1a"></div></div>

That <span class="dashed">dashed line</span> turns as the <b class="c0">body</b> moves in a straight line, revealing the rotational motion relative to the <b class="c3">blue point</b>. Even in this scenario, the angular momentum of the system is maintained.

Through all the collisions in our complex system, the velocity and the angular momentum of each of the hundreds of bodies constantly change, but relative to some fixed point, the *sum* of the angular momenta of all the bodies remains constant. Whatever original value of angular momentum this system had persists forever.

In the initially chaotic motion of all the bodies, there is some average amount of rotational motion. Once all these bodies get closer to each other, the angular velocity grows high enough to be visible. This is the exact equivalent of two planets orbiting each other more quickly as the distance between them decreases, but it happens here on a much larger scale.

There is one more aspect of these self-aggregating blobs that we should explore. In this next demonstration, one-fourth of the objects are <b style="color:#4172B1">colored blue</b>. These <b style="color:#4172B1">bodies</b> are much denser than the <b class="c0">others</b>, so each is also more massive:

<div data-demo="sph_sim3"><div class="drawer_container ratio_50 full_width" data-id="sph_sim3"></div></div>

Notice that in the final liquefied planet these <b style="color:#4172B1">denser objects</b> have a tendency to aggregate at the center of the body. We’re basically observing [buoyancy](https://ciechanow.ski/naval-architecture/#buoyancy) in action, where this <b style="color:#4172B1">denser material</b> sinks to the “bottom” of the planetary blob and the <b class="c0">lighter one</b> floats to the surface.

These accumulation, or [*accretion*](https://en.wikipedia.org/wiki/Accretion_(astrophysics)), processes that I’ve crudely simulated with a small number of bodies happened on an absolutely massive scale during the formation of Earth and other planets. The whole [fascinating history](https://en.wikipedia.org/wiki/Formation_and_evolution_of_the_Solar_System) of the early Solar System is beyond the scope of our discussions, but the simple simulations we’ve seen highlight the origins of the Earth’s rotation and illustrate why it’s [*differentiated*](https://en.wikipedia.org/wiki/Planetary_differentiation) with a heavy iron core in the middle.

A few different theories have been suggested to explain the origin of the Moon itself. These days the leading one is the [*giant impact hypothesis*](https://en.wikipedia.org/wiki/Giant-impact_hypothesis), in which a large body hit the early Earth around 4.5 billion years ago.

Scientific opinions differ not only on the size, speed, and composition of the impacting body, but also on the subsequent process of the Moon’s formation from the resulting debris.

Some [earlier papers](https://adsabs.harvard.edu/pdf/1976LPI.....7..120C) assume the Moon simply formed from the matter scattered into space after the collision. Other authors [suggest](https://arxiv.org/pdf/1802.10223) that the energy released during the impact created a huge, partially vaporized cloud of matter from which small moonlets condensed and accreted to create the Moon. Some other [recent research](https://iopscience.iop.org/article/10.3847/2041-8213/ac8d96/pdf) shows with [beautiful computer simulations](https://www.youtube.com/watch?v=kRlhlCWplqk) that the proto-Moon may have formed immediately after the impact.

Any theory of the Moon’s origin has to end up with the Earth and the Moon in a state similar to the one they’re in right now. For example, if we estimate that during the collision, only a small amount of matter got ejected beyond the reach of the Moon’s and Earth’s gravity, the total mass of the two bodies before and after the impact should be more or less the same.

Moreover, the Moon is on average much less dense than Earth, because the Moon’s iron core is comparatively [much smaller](https://www.nature.com/articles/s41586-023-05935-7) than that of Earth’s. If we assume that the colliding body and proto-Earth formed in the same area of the Solar System and therefore had a similar composition, then this implies that a large part of the impacting object’s iron core must have transferred to our planet.

The Moon and Earth also share very similar ratios of isotopes of some elements, suggesting that the ejected material that formed the Moon was a mix of the proto-Earth and the other proto-planet.

Let’s try to recreate some simple collision scenarios using our rudimentary simulations. In the demonstration below, you can drag the impacting body around and change its initial velocity, similarly to how we did this in the introductory orbital simulations:

<div data-demo="sph_sim5"><div class="drawer_container ratio_50 full_width" data-id="sph_sim5"></div></div>

We don’t know what the initial conditions of this collision actually were, but when everything finally settled, we most likely ended up with the Moon orbiting Earth and both bodies spinning around their axes.

The simulation below gives a rough overview of this situation. Note that it doesn’t try to accurately reflect the distances, speeds, or surface details involved in those early stages, but it will be enough to help us explore the other details of gravitational effects between the <b style="color:#4480BF">Earth</b> and the <b style="color:#999">Moon</b>:

<div data-demo="tides1"><div class="drawer_container ratio_100" data-id="tides1"></div><div class="slider_camera" data-id="tides1_sl0"></div></div>

Let’s first try to understand what forces the Earth imposed on this early Moon when we incorporate the more fine-grained scale of gravitational interactions we’ve been playing with. In the demonstration below, I put <b class="c4">three</b> <b class="c0">small</b> <b class="c2">bodies</b> far away from the <b class="proto_earth">Earth</b>. Initially, <b class="c4">these</b> <b class="c0">three</b> <b class="c2">objects</b> are evenly spaced, but notice what happens to the distances between them over time:

<div data-demo="tides3"><div class="drawer_container ratio_30 full_width" data-id="tides3"></div></div>

The <span class="dashed c4">dashed</span> <span class="dashed c2">circles</span> show the original positions of the <b class="c4">pink</b> and <b class="c2">teal</b> objects relative to the central <b class="c0">yellow</b> body. Quite clearly, the three bodies seem to drift apart.

Recall that the force of gravity is proportional to the inverse of the square of distance between the objects. When an object is close to its <b class="proto_earth">massive neighbor</b>, it’s also close to each tiny parcel of matter that makes up that <b class="proto_earth">neighbor</b>. We can visualize this with a plot and arrows that show the Earth’s <b class="gravity_force">gravitational forces</b> acting on these <b class="c4">equally</b> <b class="c0">spaced</b> <b class="c2">objects</b> placed at a varying offset – you can control it with the slider below:

<div data-demo="tides4"><div class="drawer_container ratio_40 full_width" data-id="tides4"></div><div data-id="tides4_sl0"></div></div>

The <b class="c4">pink body</b> is closest to <b class="proto_earth">Earth</b>, so it experiences the strongest <b class="gravity_force">force</b> and the strongest acceleration. Conversely, the <b class="c2">teal body</b> is the most distant, so it feels the weakest <b class="gravity_force">force</b> and it doesn’t increase its velocity as fast as the <b class="c4">closer</b> <b class="c0">bodies</b>. It’s this *variation* in <b class="gravity_force">forces</b> that increased the distance separating the objects in the previous simulation.

Even though <b class="c4">all</b> <b class="c0">three</b> <b class="c2">bodies</b> were moving towards the planet, from the perspective of the <b class="c0">central body</b> both its neighbors moved *away* from it. It’s easiest to understand this effect by calculating the *difference* between the <b class="gravity_force">forces</b> acting on that <b class="c0">central body</b> and its neighbors. I’m drawing these force differences with <b class="c0">yellow arrows</b> that have been scaled up to be more legible:

<div data-demo="tides4a"><div class="drawer_container ratio_30 full_width" data-id="tides4a"></div><div data-id="tides4a_sl0"></div></div>

These <b class="c0">yellow arrows</b> show actual forces on the <b class="c4">pink</b> and <b class="c2">teal</b> bodies *relative* to the <b class="c0">yellow body</b>. As seen by the <b class="c0">yellow body</b>, its <b class="c4">two</b> <b class="c2">neighbors</b> are pulled away by these so-called [*tidal forces*](https://en.wikipedia.org/wiki/Tidal_force), which arise from differences in gravity experienced by the bodies.

Our early Moon isn’t immune to these effects either. Because of its orbital motion, it doesn’t crash into our planet, but its parts closest to the Earth feel a stronger pull than the Moon’s central sections. Those central parts are in turn pulled more forcefully than the Moon’s parts most distant from the Earth. We can visualize these forces by putting the <b class="gravity_force">gravity arrows</b> on small sections of the Moon:

<div data-demo="tides5"><div class="drawer_container ratio_100" data-id="tides5"></div><div class="slider_camera" data-id="tides5_sl0"></div></div>

If we then calculate the difference between the <b class="gravity_force">force</b> acting on each of those small sections and the <b class="c5">force</b> acting on the center of mass of the Moon, we can visualize the <b class="c0">tidal forces</b> acting on the Moon itself. For clarity, I’m drawing the arrows much larger than the gravity differences actually are:

<div data-demo="tides5a"><div class="drawer_container ratio_100" data-id="tides5a"></div><div class="slider_camera" data-id="tides5a_sl0"></div></div>

As you can see, the <b class="c0">tidal forces</b> are trying to flatten and stretch the Moon both towards and away from the Earth. Thankfully, the self-gravity of the Moon is strong enough and the Moon is [far away enough](https://en.wikipedia.org/wiki/Roche_limit) that these differences in the Earth’s gravity don’t pull the Moon’s body apart. However, the Moon does stretch a little, forming an elongated shape.

In the demonstration below, you can visualize this <b class="time_scrub">stretching</b> with the second slider, but be aware that the distortion you’re playing with here is *vastly* exaggerated:

<div data-demo="tides6"><div class="drawer_container ratio_100" data-id="tides6"></div><div class="slider_camera" data-id="tides6_sl0"></div><div data-id="tides6_sl1"></div></div>

As this early Moon keeps spinning around its axis, its different parts get closer and farther away from the proto-Earth. The elongation travels across the Moon’s surface, continuously morphing its shape. As you can imagine, it takes a lot of energy to deform a celestial body, and some of this energy inevitably gets lost due to friction.

These losses introduce a delay to the entire deformation process, and the maximum elongation is reached a little *after* that area of the Moon has been closest to the Earth. As a result, the elongated bulge doesn’t point directly *at* the Earth, but it’s carried ahead by the spin of the Moon – the elongated shape is a bit *off-axis*. In the demonstration below, you can play with an overemphasized degree of this <b class="c3">delay</b>:

<div data-demo="tides7"><div class="drawer_container ratio_100" data-id="tides7"></div><div class="slider_camera" data-id="tides7_sl0"></div><div class="slider_c3" data-id="tides7_sl1"></div></div>

Let’s pause here for a minute to understand what effect the <b class="c0">tidal forces</b> may have on this stretched and skewed body. In the demonstration below, I’m drawing a <b style="color:#888">long bar</b> that gets pulled by <b style="color:#78593A">two ropes</b> attached to its ends. Using the slider you can scrub through time to see how this contraption would behave when pulled by these <b class="c0">forces</b>:

<div data-demo="twist"><div class="drawer_container full_width ratio_30" data-id="twist"></div><div data-id="twist_sl0"></div></div>

Notice that initially the <b style="color:#888">bar</b> is rotated, so it’s a little off-axis with the directions of the <b class="c0">pulling forces</b>. This gives the <b style="color:#78593A">ropes</b> some leverage, and the <b class="c0">pulling forces</b> rotate the entire <b style="color:#888">bar</b> clockwise until it’s aligned *with* those <b class="c0">forces</b>.

This is very similar to what happens to our spinning early Moon deformed by <b class="c0">tidal forces</b>. Since the elongation is slightly off-axis, the <b class="c0">tidal forces</b> rotate the Moon clockwise, which gently decreases the Moon’s existing counterclockwise spin!

The actual elongation and the off-axis skew of the early Moon were much smaller than what I’ve depicted here, and its non-circular orbit complicated things even more, but the net result of <b class="c0">tidal forces</b> was to slow down the Moon’s spin until it was synchronized with the Moon’s average orbital motion.

In this whole process, the angular momentum of the Moon had to be conserved, so as the Moon’s spinning motion slowed down, its distance from the Earth increased. This kept the overall balance of how quickly all the matter rotated and how far from the center of rotation it all was.

In the last few paragraphs we’ve only focused on the effects of Earth’s gravity on the Moon, but everything we’ve discussed also manifests in the influence of the Moon’s gravity on Earth. The Moon also creates a slightly elongating bulge on Earth that [travels across](https://en.wikipedia.org/wiki/Earth_tide) our planet as Earth rotates.

Earth also used to rotate faster, but tidal forces slowed down its rotation, transferring some of the angular momentum from the rotational motion to the joint orbital motion. This has also increased the distance between the two bodies.

Even today, Earth is very gently slowing its rotation, with the average day getting longer by about 2 milliseconds per century. As a result, the Moon is also moving away from our planet at the rate of around <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">1.5 inches</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">3.8 centimeters</button> per year. Part of the present-day energy dissipation is caused by the deformation of Earth itself, but most of the energy gets lost in the oceans in the form of [*tides*](https://en.wikipedia.org/wiki/Tide).

The forces driving the ocean tides have the very same nature as the ones we’ve just discussed. To understand how they work, let’s look at a <b class="c3">fictional planet</b> completely covered with a deep layer of water and orbited by a <b class="c1">smaller neighbor</b>. The **white arrows** symbolize the <b class="c1">neighbor’s</b> gravity forces acting on the water at that location. The slider lets you control the <b class="time_speed">speed of time</b>:

<div data-demo="tides3d1"><div class="drawer_container ratio_100" data-id="tides3d1"></div><div class="slider_speed" data-id="tides3d1_sl0"></div></div>

Water closer to the <b class="c1">orange body</b> experiences a stronger pull than the water farther away. The solid part of the water-covered <b class="c3">planet</b> also gets gravitationally pulled by the <b class="c1">neighbor</b> with some force. Like before, we can calculate the difference between the **force** acting on each parcel of water and the <b class="c5">force</b> acting on the center of the solid body, which will show us the <b class="c0">tidal forces</b> acting on the water:

<div data-demo="tides3d2"><div class="drawer_container ratio_100" data-id="tides3d2"></div><div class="slider_speed" data-id="tides3d2_sl0"></div></div>

Subject to these <b class="c0">tidal forces</b>, the surface of the water will deform until it reaches a new balance with the gravitational forces of the <b class="c3">planet</b> itself. It’s actually pretty hard for <b class="c0">tidal forces</b> to just raise the water against the force of gravity of the <b class="c3">planet</b>. The tidal deformation is primarily caused by “sliding” the water away from the regions where the <b class="c0">tidal forces</b> act tangentially to the surface.

Here we’ll make an idealized assumption that, on this <b class="c3">planet</b>, water can very quickly travel and deform under the influence of gravity. It’s not super realistic, but this simplification will help illustrate some fundamentals of tidal motions. The demonstration below shows an exaggerated view of that tidally deformed ocean. I’ve also added a little <b class="observer">figurine</b> that you can drag around to more easily see the water level at that location:

<div data-demo="tides3d5"><div class="drawer_container ratio_110" data-id="tides3d5"></div><div class="slider_speed" data-id="tides3d5_sl0"></div></div>

The plot below shows the water level over time at the <b class="observer">observer’s</b> location. As the <b class="c3">planet</b> spins, different areas of the ocean are directly in line with the <b class="c1">orbiting body</b>, so the water level oscillates over time. Notice that the tidal forces create <button type="button" data-demo-action="tides3d5_f2">*two* bulges</button>, so during a single rotation of the planet the <b class="observer">observer</b> experiences two *high tides* and two *low tides*.

In this perfectly aligned system, the <b class="c1">smaller planet</b> orbits the <b class="c3">bigger one</b> right around the equator, and that’s where the water bulges have their <button type="button" data-demo-action="tides3d5_f0">highest amplitude</button>, creating the largest difference between low and high tides. As you drag the <b class="observer">observer</b> to the region <button type="button" data-demo-action="tides3d5_f1">where</button> the bulges aren’t as pronounced, the tides become weaker.

Let’s disturb this equatorial symmetry by making the orbit of the <b class="c1">small body</b> inclined relative to the <b class="c3">big planet</b>:

<div data-demo="tides3d7"><div class="drawer_container ratio_100" data-id="tides3d7"></div><div class="slider_speed" data-id="tides3d7_sl0"></div></div>

Notice that we still experience two bulges, but they no longer happen at the same latitude. In most areas, the two high and low tides are no longer even, because the <b class="observer">observer</b> may be closer or farther away from the nearby bulge. This creates some additional once-per-day variation on top of the regular twice-per-day oscillation. Moreover, the <b class="c1">body’s</b> motion on the inclined orbit now also moves the bulges up and down the globe, adding once-per-month variation to these tidal amplitudes.

Any additional body present in the system would also exert its tidal forces, creating another pair of bulges. As the relative positions of these bodies change, their bulges could line up to create tides of greater amplitude. These bulges could also be shifted relative to each other, with a low tide caused by one body partially cancelling out the high tide from the other.

What we’ve explored here is only a simplified model of what would happen on a planet fully covered with water. For example, we didn’t account for tidal deformation of the crust itself or any latency in the water displacement caused by energy dissipation. However, the underlying principles roughly match the system that drives the tidal forces on Earth. The Moon and, to a lesser extent, the Sun both *impose* tidal forces on the bodies of water on Earth.

How the water on Earth *reacts* to these forces is very heavily influenced by the geography of the land itself. The size and placement of the continents and islands, the shape of coastlines, gulfs, bays, and straits, and the depth of the sea floor all significantly affect the actual amplitude and frequencies of tides observed at any given location.

In [some areas](https://en.wikipedia.org/wiki/Bay_of_Fundy) of the world, the mean difference between a high and low tide can reach over <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">38 feet</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">11 meters</button>, but in [some seas](https://en.wikipedia.org/wiki/Baltic_Sea), the tides can be barely perceptible. A [global view](https://www.youtube.com/watch?v=PSJRymZ5bJs) of the tidal motions reveals complicated patterns that clearly don’t neatly fall into the simple bulge model, but the local changes in tide levels can still be broken down into cycles that follow the relative motions of the Moon, the Earth, and the Sun.

We’ve already seen some other glimpses of the influence of the Sun, like how it affected the Moon’s orbit by changing its eccentricity and semi-major axis. To understand the full impact of the Sun on the Moon’s trajectory, we have to finally properly introduce our home star.

## Moon, Earth, and Sun

Let’s put the three celestial bodies side by side to compare their statistics in <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">imperial units</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">metric units</button>:

<div data-demo="table_image1"><table data-id="ems_table"><tr data-id="sun_row"><td class="row_title"></td><td class="image" colspan="3"><div class="drawer_container ratio_33 full_width" data-id="table_image1"><div data-id="sun"></div></div></td><td class="item_unit"></td></tr><tr><td class="row_title"></td><td class="item_index" data-caption="">Moon</td><td class="item_index" data-caption="">Earth</td><td class="item_index" data-caption="">Sun</td><td></td></tr><tr><td class="row_title" data-caption="">mass</td><td class="item_index"><span class="imperial_word">0.01619</span><span class="metric_word">0.07346</span></td><td class="item_index"><span class="imperial_word">1.317</span><span class="metric_word">5.972</span></td><td class="item_index"><span class="imperial_word">438,470</span><span class="metric_word">1,988,500</span></td><td class="item_unit">× <span class="imperial_word"><sup>25</sup> lb</span><span class="metric_word"><sup>24</sup> kg</span></td></tr><tr><td class="row_title" data-caption="">mean radius</td><td class="item_index"><span class="imperial_word">1079.6</span><span class="metric_word">1737.4</span></td><td class="item_index"><span class="imperial_word">3958.8</span><span class="metric_word">6371.0</span></td><td class="item_index"><span class="imperial_word">432,300</span><span class="metric_word">695,700</span></td><td class="item_unit"><span class="imperial_word">mi</span><span class="metric_word">km</span></td></tr><tr><td class="row_title" data-caption="">volume</td><td class="item_index"><span class="imperial_word">0.5270</span><span class="metric_word">2.1968</span></td><td class="item_index"><span class="imperial_word">25.9876</span><span class="metric_word">108.321</span></td><td class="item_index"><span class="imperial_word">33,810,247</span><span class="metric_word">140,927,257</span></td><td class="item_unit">× 10<sup>10</sup> <span class="imperial_word">mi</span><span class="metric_word">km</span><sup>3</sup></td></tr><tr><td class="row_title" data-caption="">mean density</td><td class="item_index"><span class="imperial_word">208.8</span><span class="metric_word">3344</span></td><td class="item_index"><span class="imperial_word">344.2</span><span class="metric_word">5513</span></td><td class="item_index"><span class="imperial_word">87.9</span><span class="metric_word">1408</span></td><td class="item_unit"><span class="imperial_word">lb/ft<sup>3</sup></span><span class="metric_word">kg/m<sup>3</sup></span></td></tr></table><div class="slider_camera" data-id="table_image1_sl0"></div></div>

With a mass that’s 332,950 times larger than that of the Earth, the Sun completely dwarfs the other two bodies. Even though the Sun has a much lower density, its radius is still over 109 times larger than our planet’s.

At normal zoom scale, you may barely be able to see the speck of the Earth, and the Moon will most likely be almost completely invisible. To remedy this, you can use the slider to <b class="camera">zoom in</b> on all three bodies, letting you witness how absolutely massive the Sun is.

The distance to the Sun is even more staggering. In the demonstration below, you can <b class="camera">zoom away</b> from the Earth-Moon system until our star is seen:

<div data-demo="sun_scale"><div class="drawer_container ratio_30 full_width" data-id="sun_scale"></div><div class="slider_camera" data-id="sun_scale_sl0"></div></div>

The seemingly large <b class="c3">distance</b> between the Earth and the Moon almost completely disappears when put in this perspective, and the smallness of those two bodies makes them vanish into the darkness. The values shown here in <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">miles</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">kilometers</button> are the <b style="color:#7AB8BA">maximum</b>, <b style="color:#C4B897">mean</b>, and <b style="color:#DDA8A8">minimum</b> distance between the Sun and the barycenter <span class="barycenter"></span> of the Earth-Moon system in the 21<sup>st</sup> century.

While the distances and sizes we’ve just seen are correct, the positions and motions of the Earth and the Moon relative to the Sun are a little more involved. In the demonstration below, you can see a three-dimensional simulation of the Earth and the Moon on their joint path around the Sun. You can drag it around to change the viewing angle, use the first slider to <b class="camera">zoom in</b> on these bodies, or tweak the <b class="time_speed">speed of time</b> with the second slider:

<div data-demo="em_orbit1"><div class="drawer_container ratio_100" data-id="em_orbit1"></div><div class="slider_camera" data-id="em_orbit1_sl0"></div><div class="slider_speed" data-id="em_orbit1_sl1"></div></div>

With these three bodies involved, we can no longer describe the entirety of the motion of the Earth and the Moon in a simple, two-dimensional manner. Let’s dissect what’s going on by first focusing on the path of the Earth-Moon barycenter <span class="barycenter"></span> around the Sun:

<div data-demo="em_orbit2"><div class="drawer_container ratio_100" data-id="em_orbit2"></div><div class="slider_camera" data-id="em_orbit2_sl0"></div><div class="slider_speed" data-id="em_orbit2_sl1"></div></div>

From a <button type="button" data-demo-action="em_orbit2_f0">top-down view</button>, we can clearly see the familiar elliptical shape. When observed <button type="button" data-demo-action="em_orbit2_f1">from the side</button>, we see that the motion of the barycenter lies in a flat plane, which I’m highlighting with <b class="ecliptic">blue color</b>. This plane is known as the [*ecliptic*](https://en.wikipedia.org/wiki/Ecliptic).

Traditionally, the <b class="ecliptic">ecliptic</b> has been defined as the plane of motion of the Earth around the Sun, but the [*modern definition*](https://www.iau.org/static/resolutions/IAU2006_Resol1.pdf) is based on the average motion of the *barycenter* of the Earth-Moon system. If you <button type="button" data-demo-action="em_orbit2_f2">zoom in</button> on the barycenter <span class="barycenter"></span> up close, you can see how the Moon and, to a *much* lesser extent, the Earth, bob up and down through this <b class="ecliptic">plane</b> as they orbit around the Sun. In some sense, *both* bodies orbit the Sun, and the Moon also orbits the Earth at the same time.

With the Sun present, the barycenter <span class="barycenter"></span> no longer travels on a straight line like it did in our simple two-body space simulations. In general, the gravitational motion of [three bodies](https://en.wikipedia.org/wiki/Three-body_problem) can get very chaotic, but, luckily for us, the Moon and the Earth have settled into a balanced and predictable system.

The Earth-Moon barycenter <span class="barycenter"></span> is located inside the body of our planet, so the barycenter’s motion around the Sun very closely matches the familiar yearly motion that we experience on Earth. You can read more about the Earth’s journey in my [earlier article](https://ciechanow.ski/earth-and-sun/), but for our needs here it will be enough to assume that it takes the Earth-Moon system roughly one year to orbit the Sun.

Let’s take a closer look at the motions of the Earth and the Moon around their barycenter. We’ve already discussed how the motion of the Moon around the Earth forms the Moon’s <b class="orbital">orbital plane</b> – I’m marking it with a <b class="orbital">faint gray disc</b> in the demonstration below:

<div data-demo="em_orbit5"><div class="drawer_container ratio_100" data-id="em_orbit5"></div><div class="slider_camera" data-id="em_orbit5_sl0"></div><div class="slider_speed" data-id="em_orbit5_sl1"></div></div>

The <b class="orbital">orbital plane</b> of the Moon doesn’t lie flat in the <b class="ecliptic">ecliptic</b>, but it is instead inclined to it at an <b class="c3">angle</b>. This <b class="c3">inclination angle</b> varies a bit over time, reaching an average value of 5.145°.

The <b class="c3">inclination angle</b> lets us specify one aspect of the orientation of the Moon’s <b class="orbital">orbital plane</b>, but there is also another angle we need to consider. Notice that the intersection of the inclined <b class="orbital">orbital plane</b> with the <b class="ecliptic">ecliptic</b> forms a straight line called the <b class="line_of_nodes">line of nodes</b>:

<div data-demo="em_orbit6"><div class="drawer_container ratio_100" data-id="em_orbit6"></div><div class="slider_camera" data-id="em_orbit6_sl0"></div><div class="slider_speed" data-id="em_orbit6_sl1"></div></div>

This <b class="line_of_nodes">line</b> gets crossed by the Moon in two places: on its way <b class="descending">below</b> and <b class="ascending">above</b> the <b class="ecliptic">ecliptic</b>. These <b class="descending">two</b> <b class="ascending">points</b> are known as [*orbital nodes*](https://en.wikipedia.org/wiki/Orbital_node). The <b class="descending">red point</b> is the <b class="descending">descending node</b> because the Moon submerges, or *descends*, under the <b class="ecliptic">ecliptic</b>. Similarly, the <b class="ascending">green point</b> is the <b class="ascending">ascending node</b> because the Moon rises, or *ascends*, above the <b class="ecliptic">ecliptic</b>.

To orient the <b class="line_of_nodes">line of nodes</b> in space, we have to bring in our <b class="c2">reference direction</b>. The <b class="c0">angle</b> between that <b class="c2">reference direction</b> and the <b class="ascending">ascending node</b> direction of the <b class="line_of_nodes">line of nodes</b> is known as the <b class="c0">longitude of the ascending node</b>:

<div data-demo="em_orbit7"><div class="drawer_container ratio_100" data-id="em_orbit7"></div><div class="slider_camera" data-id="em_orbit7_sl0"></div><div class="slider_speed" data-id="em_orbit7_sl1"></div></div>

Even when running this simulation <button type="button" data-demo-action="em_orbit7_f0">200,000 times faster</button> than real life, the <b class="c0">longitude of the ascending node</b> seems to fluctuate only a little, keeping the <b class="line_of_nodes">line of nodes</b> relatively stable in space. However, when we speed things up even more, we begin to notice some predictable movement:

<div data-demo="em_orbit7a"><div class="drawer_container ratio_100" data-id="em_orbit7a"></div><div class="slider_camera" data-id="em_orbit7a_sl0"></div><div class="slider_speed" data-id="em_orbit7a_sl1"></div></div>

The <b class="line_of_nodes">line of nodes</b> consistently rotates over time, which we can see reflected in the angle very slowly looping through all 360 degrees. This effect is known as [*nodal precession*](https://en.wikipedia.org/wiki/Nodal_precession), and it is primarily caused by the gravitational force of the Sun disturbing the Moon’s path.

When <button type="button" data-demo-action="em_orbit7a_f0">seen from above</button>, the <b class="orbital">orbital plane</b> of the Moon rotates clockwise, which is the *opposite* direction of the Moon’s orbit around the Earth. It takes around <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">18.61 years </button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">18 years and 223 days</button> for the <b class="orbital">orbital plane</b> to complete one rotation.

The period between passages of the Moon through the <b class="ascending">ascending node</b> is known as the *draconic month*. Because of the nodal precession, it takes the Moon a little less time to get back to the <b class="ascending">ascending node</b> than it takes it to cross the <b class="c2">reference line</b>, so a draconic month averages <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">27.212 days</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">27 days, 5 hours, and 5 minutes</button>.

The nodal precession has two other consequences for the relative motion of the Earth and the Moon, but to see them, we first have to visualize the spinning motion of these two bodies in more detail. Below I’ve marked <b class="c0">two</b> <b class="c1">angles</b> between the axes of rotation of the <b class="earth">Earth</b> and the <b class="moon">Moon</b> and the direction perpendicular to the <b class="ecliptic">ecliptic plane</b>. This measures the [*axial tilt*](https://en.wikipedia.org/wiki/Axial_tilt) of these bodies relative to the <b class="ecliptic">ecliptic</b>:

<div data-demo="em_orbit8"><div class="drawer_container ratio_100" data-id="em_orbit8"></div><div class="slider_camera" data-id="em_orbit8_sl0"></div><div class="slider_speed" data-id="em_orbit8_sl1"></div></div>

The Earth’s <b class="earth">axis of rotation</b> holds steadily in space, with the current value of its <b class="c0">axial tilt</b> at around 23.44°. Right now, this value very gently decreases at the rate of roughly 0.013° per century.

On the other hand, the Moon’s <b class="moon">axis of rotation</b> is almost exactly perpendicular to the <b class="ecliptic">ecliptic plane</b>. The Moon’s <b class="c1">axial tilt</b> measures only 1.543° on average, with small fluctuations similar to the inclination changes its <b class="orbital">orbital plane</b> experiences.

Let’s take a top-down view of these axes of rotation. In this next demonstration, I’m marking the <b class="c4">two</b> <b class="c5">angles</b> between the <b class="c2">reference direction</b> and the two planes that contain the axes of rotation of the <b class="earth">Earth</b> and the <b class="moon">Moon</b> and are also perpendicular to the <b class="ecliptic">ecliptic</b>:

<div data-demo="em_orbit9"><div class="drawer_container ratio_100" data-id="em_orbit9"></div><div class="slider_camera" data-id="em_orbit9_sl0"></div><div class="slider_speed" data-id="em_orbit9_sl1"></div></div>

This rotating motion of the axis of rotation of a celestial body is known as [*axial precession*](https://en.wikipedia.org/wiki/Axial_precession). The Earth’s axis <b class="c4">rotates</b> very slowly, completing a full cycle in roughly 26,000 years.

Compared to the Earth’s axis, the Moon’s axis <b class="c5">rotates</b> much more rapidly, finishing one turn in <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">18.61 years </button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">18 years and 223 days</button>. You may recall that this is the exact same duration as the Moon’s nodal precession, where the <b class="line_of_nodes">line of nodes</b> rotates over time. In fact, the orientation of the Moon’s axis of rotation is strictly controlled by the orientation of the Moon’s <b class="orbital">orbital plane</b>.

This dependence is reflected in the demonstration below, where I’m drawing a <b class="c3">blue line</b> that’s perpendicular to the <b class="ecliptic">ecliptic plane</b>, a <b class="gray">dark gray line</b> that’s perpendicular to the Moon’s <b class="orbital">orbital plane</b>, and the <b class="moon">white line</b> of the Moon’s rotation axis:

<div data-demo="em_orbit10"><div class="drawer_container ratio_100" data-id="em_orbit10"></div><div class="slider_camera" data-id="em_orbit10_sl0"></div><div class="slider_speed" data-id="em_orbit10_sl1"></div></div>

<b class="c3">These</b> <b class="gray">three</b> <b class="white">lines</b> always lie flat in the same plane. This relation is summarized in [*Cassini’s third law*](https://en.wikipedia.org/wiki/Cassini%27s_laws), which states that the Moon’s <b class="white">rotational axis</b> stays in the plane formed by the <b class="c3">other</b> <b class="gray">two</b> lines. As the Moon’s <b class="orbital">orbital plane</b> rotates in nodal precession, so does the Moon’s <b class="white">axis of rotation</b>.

The final aspect of nodal precession that we need to consider deals with its impact on observers on Earth. As the Moon’s <b class="orbital">orbital plane</b> rotates, it can be aligned with the Earth’s axis of rotation to a higher or lower degree.

In the simulation below, I rotated the camera’s “up” direction to match the Earth’s <b class="earth">axis of rotation</b> and I also keep rotating the viewing angle with the Moon’s <b class="orbital">orbital plane</b>, giving us an unchanging outlook on these elements. I then mark the <b class="c0">angle</b> between the Earth’s <b class="earth">axis</b> and the <b class="gray">direction perpendicular</b> to the Moon’s <b class="orbital">orbital plane</b>:

<div data-demo="em_orbit12"><div class="drawer_container ratio_100" data-id="em_orbit12"></div><div class="slider_camera" data-id="em_orbit12_sl0"></div><div class="slider_speed" data-id="em_orbit12_sl1"></div></div>

Notice that this <b class="c0">angle</b> oscillates over a long period of time, reaching a minimum of around 18.13° and a maximum of around 28.72° – I’m marking these extremes with fainter lines. Over the course of <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">18.61 years </button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">18 years and 223 days</button>, the orbital plane goes through its entire tilting cycle.

Depending on that <b class="c0">relative angle</b> of the Moon’s orbital plane, observers on Earth can see the Moon sweeping through the sky in a broader or narrower band. In the demonstration below, the trail we see marks 30 days of the Moon’s path in the sky. The slider lets you jump through time over the whole period of the next <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">18.61 years </button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">18 years and 223 days</button>:

<div data-demo="sky14"><div class="split_container big_small"><div class="drawer_container" data-id="sky14"></div><div class="drawer_container ratio_100" data-id="hemi16"></div></div><div class="long_slider" data-id="sky14_sl0"></div></div>

Notice that the width of the “band” of the Moon’s position gets thinner and thicker over the years, in correlation with changes between the relative orientation of the Moon’s orbital plane and the Earth’s axis of rotation.

It’s primarily the Sun’s gravity that disturbs the Moon’s orbit from the pristine elliptical path. As the Moon orbits around Earth and those two bodies orbit around the Sun, the distance between the Sun and the Moon varies. This changes the strength of those gravitational interactions, causing the precessing effects.

What I’ve discussed here are only the major and most visible components of the Moon’s motion through space. Historically, the science of [*lunar theory*](https://en.wikipedia.org/wiki/Lunar_theory) tries to decompose the motion of the Moon into various cyclical elements that depend on the relative position of the Moon, the Earth, and the Sun. Many of these effects even have their [own names](https://en.wikipedia.org/wiki/Lunar_theory#Largest_or_named_lunar_inequalities).

The [modern developments](https://ssd.jpl.nasa.gov/doc/Park.2021.AJ.DE440.pdf) in the prediction of the Moon’s position rely on direct computer simulation of the motion of all the planets, their moons, and hundreds of other small bodies in the Solar System. These calculations also account for other effects like the non-spherical shapes of the bodies or more complicated gravitational interactions arising from [general relativity](https://en.wikipedia.org/wiki/General_relativity).

For us, it’s time to stop observing merely the gravitational influences of the Sun. We’re finally ready to cast some light on the visual aspects of its presence.

## Sunlight

Let’s see how the Earth and the Moon actually look in space. To make it easier to find the Sun when you’re <b class="camera">zoomed in</b>, the <b class="c0">yellow lines</b> indicate the “towards the Sun” direction for the two bodies:

<div data-demo="em_orbit20"><div class="drawer_container ratio_100" data-id="em_orbit20"></div><div class="slider_camera" data-id="em_orbit20_sl0"></div><div class="slider_speed" data-id="em_orbit20_sl1"></div></div>

Since the Sun is so far away, at any given time the sunlight splits the Moon and the Earth into pretty much even halves of lit and unlit parts. As these bodies spin around their axes, they experience their respective *solar* days. In the demonstration below, I added the familiar arrows glued to the surface of these bodies, letting us track their orientation more precisely:

<div data-demo="em_orbit22"><div class="drawer_container ratio_100" data-id="em_orbit22"></div><div class="slider_camera" data-id="em_orbit22_sl0"></div><div class="slider_speed" data-id="em_orbit22_sl1"></div></div>

For our planet, it takes, on average, 24 hours for the same location on the ground to point <b class="c0">at the Sun</b> again. The Moon rotates much more slowly, so the equivalent cycle of one solar day on the Moon lasts <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">29.530 days</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">29 days, 12 hours, and 44 minutes</button> of Earth time.

These periods are longer than a single spin around the axes of rotation, as measured by crossings of the <b class="c2">reference direction</b>. These bodies keep moving in their orbits and the <b class="c0">“towards the Sun”</b> direction keeps advancing too, requiring more body rotation for the arrows to line up with <b class="c0">that direction</b> again.

Let’s jump back onto the surface of Earth to see how the sunlight affects what we see in the sky. You can use the sliders below to independently change the <b class="color_date">date</b> and <b class="color_time">time</b>:

<div data-demo="sky20"><div class="split_container big_small"><div class="drawer_container" data-id="sky20"></div><div class="drawer_container ratio_100" data-id="hemi20"></div></div><div class="slider_date" data-id="sky20_sl0"></div><div class="slider_time" data-id="sky20_sl1"></div></div>

Notice that the sunlight [*scatters*](https://en.wikipedia.org/wiki/Rayleigh_scattering) through Earth’s atmosphere, giving the sky the familiar blue color during daytime, and a yellowish and reddish tint at sunrise and sunset. I’m once more making Earth transparent, letting you look below the horizon where I’m hiding any atmospheric effects.

Notice that we can often see the Moon in the daytime blue sky, because the sunlight reflected from the Moon’s surface contributes additional light to the light coming from the sky itself. The dark part of the Moon doesn’t reflect any light, so we only see the bare blue shade of the sky in that unlit area.

Most importantly for us, over the course of <b class="color_date">many days</b>, the lighting on the Moon changes too, but to see it better we have to zoom in and lock the camera on the Moon’s lit surface:

<div data-demo="sky23"><div class="split_container big_small"><div class="drawer_container" data-id="sky23"></div><div class="drawer_container ratio_100" data-id="hemi23"></div></div><div class="slider_date" data-id="sky23_sl0"></div><div class="slider_time" data-id="sky23_sl1"></div></div>

As time passes, the Moon goes through its [*phases*](https://en.wikipedia.org/wiki/Lunar_phase), progressing between being fully lit and not lit at all. Traditionally, these phases have particular names, which you can <b class="time_scrub">scrub</b> through in the demonstration below:

<div data-demo="sky26"><div class="drawer_container ratio_100" data-id="sky26"></div><div class="dark" data-id="sky26_seg0"></div><div class="long_slider" data-id="sky26_sl0"></div></div>

To see the progress of light with minimal distraction, I’m showing these phases as seen from the North or South Pole and with all the atmospheric effects removed. As we’ve seen earlier, a more typical observer will see the Moon go through its phases embedded in the dark or bright skies, and the Moon will rotate as the observer shifts around to keep it in view.

The Moon phases are caused by changes in the relative positions of the Moon, the Earth, and the Sun. In the demonstration below, you can see the space view of these bodies, with the cone of visibility showing what an observer on Earth sees as <b class="time_scrub">time passes</b>. For clarity, you can change the size of the objects with the button <span class="planet_icon"></span> in the bottom right corner:

<div data-demo="em_orbit25"><div class="drawer_container ratio_100" data-id="em_orbit25"></div><div class="slider_camera" data-id="em_orbit25_sl0"></div><div data-id="em_orbit25_sl1"></div></div>

The Sun always lights up roughly half of the Moon, and the phases seen from Earth change because we see different portions of the Moon’s lit surface.

The period between occurrences of the same phase is known as the *synodic month* – this period averages <button type="button" class="short_time unit_switch" data-demo-action="switch_time_units">29.530 days</button><button type="button" class="long_time unit_switch" data-demo-action="switch_time_units">29 days, 12 hours, and 44 minutes</button>. The average synodic month has the same duration as the average solar day on the Moon, because the locked spin and orbital motions keep them even.

The synodic month is the longest of the four lunar months we looked at. As the Moon and the Earth progress on their path around the Sun, it takes the Moon a bit more time to be in the same relative position to the Earth and the Sun. The length of a calendar month is based on the synodic month, but the length of each of the twelve months has been adjusted to make them all fit neatly into a whole calendar year.

When we look at the new or full moon from above the ecliptic plane, the Sun, the Moon, and the Earth are all aligned. However, because of the inclination of the Moon’s orbital plane, the three bodies typically don’t form a straight line, and the side view shows that the Moon is a little below or above the ecliptic.

We can see this best when we look at shadows cast in space by the Earth and the Moon. To make the dark cones of the shadows cast by the two bodies visible, I’m filling the entire space with the Sun’s light:

<div data-demo="em_orbit30"><div class="drawer_container ratio_100" data-id="em_orbit30"></div><div class="slider_camera" data-id="em_orbit30_sl0"></div><div class="slider_speed" data-id="em_orbit30_sl1"></div></div>

When the Moon, the Earth, and the Sun align and either the Earth or the Moon is in its neighbor’s shadow, we get to experience truly breathtaking astronomical events – eclipses. To grasp the details of eclipses, let’s first try to understand the conical shapes of the shadows we’ve just seen and what impact they have on the observers.

The demonstration below shows an illustrative example of the <b style="color:#fff">Sun</b>, some <b class="c2">celestial body</b>, and an <b class="observer">observer</b> looking at the <b style="color:#fff">Sun</b>. The right side shows how the <b class="observer">observer</b>, wearing darkening equipment, sees the <b style="color:#fff">Sun</b>. You can drag that <b class="c2">celestial body</b> around to see how its placement affects the visuals for the <b class="observer">observer</b>:

<div data-demo="shadow"><div class="drawer_container full_width ratio_30" data-id="shadow"></div></div>

Notice that the sunlight forms three distinct zones. Inside the <b class="c3">blue zone</b>, the <b class="observer">observer</b> doesn’t see the <b style="color:#fff">Sun</b> at all – it’s <button type="button" data-demo-action="shadow_f0">completely obscured</button> by the <b class="c2">planet</b>. In the <b class="c1">orange zone</b>, the <b class="observer">observer</b> sees the <b style="color:#fff">Sun</b> <button type="button" data-demo-action="shadow_f1">partially occluded</button>, with the <b style="color:#fff">Sun</b> getting more exposed as the <b class="observer">observer</b> is closer to the outer border of the <b class="c1">orange zone</b>. Outside of the <b class="c1">orange zone</b>, the observer always sees <button type="button" data-demo-action="shadow_f2">the entire</button> <b style="color:#fff">Sun</b>.

When the Moon obscures the Sun, causing Earth to be in the Moon’s shadow, a *solar* eclipse occurs. These conditions can only be met around a new moon, but a new moon doesn’t guarantee that a solar eclipse will occur.

In the previous simulation, it was easy for us to just drag the <b class="c2">planet</b> around to hide the <b style="color:#fff">Sun</b> from the <b class="observer">observer</b> floating somewhere in space. Unfortunately, the Moon’s inclined orbit makes it much harder for its shadow to land in the right spot to occlude the Sun for observers on Earth.

We can see it more clearly in the Earthly skies by tracking the position of the new moon over the course of several synodic months – you can <b class="time_scrub">flip through them</b> with the slider. I’m drawing the outline of the Moon with a <b class="c5">dark pink line</b>:

<div data-demo="sky28"><div class="split_container big_small"><div class="drawer_container" data-id="sky28"></div><div class="drawer_container ratio_100" data-id="hemi28"></div></div><div data-id="sky28_sl0"></div></div>

Coincidentally, notice that the Moon during a new moon is never visible to the naked eye because the sunlight hits the Moon’s surface almost entirely on its opposite side. The Moon is also either placed in the blazingly bright skies near the Sun, or it’s hidden under the horizon in the night sky. However, if the Moon’s position relative to the ecliptic is fortunate enough, the fringe of its lit new moon surface can be just [barely visible](http://www.astrophoto.fr/new_moon_2010april14.html) in carefully taken telescope photography.

For the Sun and the Moon to visually overlap, the Moon has to be very close to the <b class="ecliptic">ecliptic plane</b>. For this to happen, the <b class="line_of_nodes">line of nodes</b> that joins the locations at which the Moon <b class="descending">sinks under</b> or <b class="ascending">rises above</b> the <b class="ecliptic">ecliptic</b> needs to more or less point <b class="c0">towards the Sun</b>.

You can experience this below by <b class="time_scrub">scrubbing through time</b> with the second slider to arrive at the conditions leading to the solar eclipse that passed across North America on [April 8, 2024](https://en.wikipedia.org/wiki/Solar_eclipse_of_April_8,_2024):

<div data-demo="em_orbit6a"><div class="drawer_container ratio_100" data-id="em_orbit6a"></div><div class="slider_camera" data-id="em_orbit6a_sl0"></div><div data-id="em_orbit6a_sl1"></div></div>

Let’s analyze the shadow cast on the Earth on that day in more detail. In the demonstration below, the right side shows the observer on the sunlit Earth with the visible Moon’s shadow sweeping across the Earth. The left side shows the zoomed-in view of the Sun, as seen by that observer through eclipse glasses:

<div data-demo="sky30"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky30"></div><div class="drawer_container ratio_100" data-id="hemi30"></div></div><div class="long_slider" data-id="sky30_sl0"></div></div>

Notice the <b class="c3">blue</b> and <b class="c1">orange</b> curves on the Earth. They match the shadow zones we’ve seen before, and they divide the surface of our planet into three distinct regions. Outside of the <b class="c1">orange</b> shape the Sun isn’t occluded by the Moon, so these areas of the Earth don’t experience any effects of the eclipse.

On the *inside* of the <b class="c1">orange</b> shape, the Sun is partially occluded by the Moon – these areas experience a *partial* solar eclipse. The closer the observer is to the <b class="c3">blue</b> shape, the more obscured the Sun is, and the darker the area on the ground.

Finally, inside the <b class="c3">blue region</b>, the Sun is <button type="button" data-demo-action="sky30_f0">completely occluded</button> by the Moon, and a *total* solar eclipse occurs. Below you’ll find a re-enactment of this event, showing [the Sun’s visible corona](https://en.wikipedia.org/wiki/Stellar_corona) and [prominences](https://en.wikipedia.org/wiki/Solar_prominence) shooting out from the Sun’s surface:

<div data-demo="eclipse"><div class="drawer_container ratio_100" data-id="eclipse"></div></div>

Although the Sun is very big, it’s also very far away, so it ends up having almost the same size as the Moon in the visible sky, making total solar eclipses possible. Recall, however, that the Moon traverses a non-circular orbit, so its visible size in the sky changes over time. When the Moon is farther away from Earth it may never completely cover the Sun. This happened during the solar eclipse of [October 14, 2023](https://en.wikipedia.org/wiki/Solar_eclipse_of_October_14,_2023):

<div data-demo="sky33"><div class="split_container"><div class="drawer_container ratio_100" data-id="sky33"></div><div class="drawer_container ratio_100" data-id="hemi33"></div></div><div class="long_slider" data-id="sky33_sl0"></div></div>

<button type="button" data-demo-action="sky33_f0">This</button> type of eclipse is known as an *annular* eclipse, and when it happens, the critical <b class="c3">blue region</b> of totality ceases to exist, because some parts of the Sun are always visible.

When it’s Earth that casts its shadow onto the Moon, a *lunar* eclipse occurs. A lunar eclipse occurs only around a full moon. In the demonstration below, you can see the total lunar eclipse that occurred on [November 8, 2022](https://en.wikipedia.org/wiki/November_2022_lunar_eclipse). The <b class="c1">orange</b> and <b class="c3">blue</b> shapes yet again define the regions where, from the perspective of the Moon, the Sun is <b class="c1">partially</b> or <b class="c3">fully</b> occluded. Note that, to reflect the perceptual effects of this event, I’m adjusting the camera’s brightness setting as the Moon gets obscured:

<div data-demo="sky36"><div class="split_container big_small"><div class="drawer_container" data-id="sky36"></div><div class="drawer_container ratio_100" data-id="hemi36"></div></div><div class="long_slider" data-id="sky36_sl0"></div></div>

During totality, the dim red light on the fully occluded areas of the Moon is revealed. This red tint happens because the sunlight scatters and refracts through Earth’s atmosphere – the surface of the Moon “sees” the red ring of sunset and sunrise all around our planet with the Sun hidden right behind the horizon of the entire globe.

Eclipses are so rare because many orbital motions, each with a different period, need to align for them to happen. If the Moon’s orbit wasn’t inclined, somewhere on Earth we’d experience a solar eclipse during every new moon and a lunar eclipse during every full moon.

There is one more sunlight-related effect you might have observed in the night sky. When looking at a crescent Moon, you’ll sometimes see that even the part that isn’t sunlit is still somewhat visible. I’m simulating this event here:

<div data-demo="sky40"><div class="drawer_container ratio_100" data-id="sky40"></div></div>

What lights up the dark part of the Moon is actually the sunlight reflected from Earth in an effect aptly known as [*earthshine*](https://en.wikipedia.org/wiki/Earthlight_(astronomy)). The intensity of earthshine depends on the cloud cover on Earth and the relative positions of the three bodies.

At this point we’ll once more leave the surface of Earth to venture back into space, giving us the full freedom of motion to explore the interaction of sunlight with the surface of the Moon:

<div data-demo="moon3"><div class="drawer_container ratio_100" data-id="moon3"></div><div class="long_slider" data-id="moon3_sl0"></div></div>

As we look at the lit Moon, its surface features become distinguishable only by the variation in color as well as the shadows cast near the terminator area where the light hits the surface at an oblique angle – you might have noticed the edges of all the craters and mountains. Let’s explore the details of the lunar surface up close.

## Lunar Surface

Although a realistic view of the Moon gives us an impression of its surface, we can get a much better look at its shape with the help of two visual tweaks. First, I’ll color the elevation – the <b><span class="elevation_gradient">brighter the color</span></b>, the higher the altitude of that area. The Moon has no sea level to speak of, so the altitude equal to the Moon’s mean radius is typically designated as the baseline of <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">0 feet</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">0 meters</button>. Second, I’ll make the height differences in the 3D model *ten times* as large as they actually are, making the elevation changes much more prominent:

<div data-demo="moon5"><div class="drawer_container ratio_80" data-id="moon5"></div></div>

This mode reveals the enormous variation on the Moon’s surface. The [highest point](https://en.wikipedia.org/wiki/Selenean_summit) on the Moon rises <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">35,387 feet</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">10,786 meters</button> over the Moon’s mean radius, while the [lowest point](https://en.wikipedia.org/wiki/Antoniadi_(lunar_crater)) sinks <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">30,112 feet</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">9,178 meters</button> below that average value.

Large swaths of the Moon are covered with [*impact craters*](https://en.wikipedia.org/wiki/Impact_crater), and many of them have even more craters inside them. These craters formed when various *impactors* like meteoroids and asteroids hit the Moon’s surface.

Depending on the size and speed of the impactor, different types of craters can develop. Smaller impacting projectiles form *simple craters* with bowl-like shapes and raised rims. Larger objects hitting the surface form [*complex craters*](https://en.wikipedia.org/wiki/Complex_crater). In complex craters, the area under the impact can spring back up to form a central rebound – a mountain peak formed in the middle of the crater. The most energetic impacts create [*multi-ring basins*](https://en.wikipedia.org/wiki/Multi-ringed_basin) with concentric ridges surrounding the central site of impact. If you look closely, you can see all these types of craters on the surface of the Moon.

Notice that all craters share a circular shape. Impactors hit the Moon with extremely high velocity, on the order of <button type="button" class="imperial_word unit_switch" data-demo-action="switch_units">12 to 45 miles</button><button type="button" class="metric_word unit_switch" data-demo-action="switch_units">20 to 70 kilometers</button> per *second*. When a colliding body slams into the ground, it creates a strong compressive shock wave, which expands hemispherically in the ground in all directions.

The propagation of this explosion-like shockwave is responsible for the rounded shape of the crater, even when the impacting body itself isn’t spherical or when it strikes the Moon at an angle. In fact, an impactor is [most likely](https://www.researchgate.net/publication/11766531_Understanding_Oblique_Impacts_from_Experiments_Observations_and_Modeling) to hit the surface of a planet at a 45° angle, and only very oblique strikes create [elongated craters](https://en.wikipedia.org/wiki/Messier_%28crater%29).

This shock wave excavates the ground matter, ejecting it all around the crater. As the debris falls, it often forms smaller secondary craters. The material ejected during impact can also cover much greater distances, creating [*ray systems*](https://en.wikipedia.org/wiki/Ray_system). You can see them as streaks on the surface of the Moon. In the demonstration below, the little draggable indicator pinpoints the same location on both views, letting you see the <b><span class="elevation_gradient">elevation</span></b> of the features visible in regular sunlight:

<div data-demo="moon7"><div class="drawer_container full_width ratio_50" data-id="moon7"></div><div class="long_slider" data-id="moon7_sl0"></div></div>

You may have noticed that many of the largest basins have relatively smooth, craterless bottoms – these are [*lunar maria*](https://en.wikipedia.org/wiki/Lunar_mare). Maria is a plural form of the Latin word *mare*, which stands for a *sea*. These impact basins were flooded by lava around three billion years ago, erasing the history of any existing craters in that area.

Because of the different chemical composition of that lava, the maria are darker, which we can easily see on the Moon’s surface. Maria are readily visible with the naked eye from Earth, forming the Moon’s unique splotches.

The early Solar System was a violent place, but the Moon continues to be struck by meteoroids even in the present day. While the accumulated effects of all larger and smaller impacts are immediately visible in the forms of craters, many micro-impactors also affected the Moon’s surface. The Moon has a virtually nonexistent atmosphere, so even the tiniest pieces of space dust can hit the Moon’s surface without burning up in the air, as they do on Earth.

Over the billions of years since the Moon’s formation, each impact has continued to break the surface rocks, spreading them across a larger area. All of these impacting processes covered the Moon’s surface with a layer of [*lunar regolith*](https://en.wikipedia.org/wiki/Lunar_regolith), which consists of minuscule pieces of rock, often bonded with melted glass formed during impact. The powdery nature of lunar regolith is perhaps best captured by the iconic photograph of [Buzz Aldrin’s](https://en.wikipedia.org/wiki/Buzz_Aldrin) footprint from the [*Apollo 11*](https://en.wikipedia.org/wiki/Apollo_11) mission:

![Buzz Aldrin's footprint](/demos/moon/footprint.jpg)

The very fine-grained form of lunar regolith is also responsible for the unusual brightness of the full moon, so let’s explore that phenomenon in the last section of this article.

## Lunar Brightness

Let’s establish the baseline for how common objects behave when lit by light. Below I’m showing you a simple sphere covered with matte gray paint. I’m illuminating this sphere with a distant Sun-like light source coming from the direction indicated by the <b class="c0">yellow arrow</b>. You can use the slider to tweak that <b class="c0">light direction</b> and you can drag the sphere around to change your viewing angle:

<div data-demo="brdf1"><div class="drawer_container ratio_110" data-id="brdf1"></div><div class="slider_c0" data-id="brdf1_sl0"></div></div>

For the sake of clarity, I’m only drawing one <b class="c0">light arrow</b>, but every place on this sphere is hit by light coming from that direction. The brightness of each part of this matte sphere depends only on the angle at which the light strikes it. Moreover, the brightness of each area doesn’t change as we pan the camera around. You can see this in the <b class="c3">small circle</b> under the demonstration – its brightness matches the brightness of the place <b class="c3">marked</b> on the sphere, at least as long as we can see that spot.

Most importantly, when the observer is positioned <button type="button" data-demo-action="brdf1_f0">straight on</button> with the direction of the <b class="c0">incoming light</b>, the sides of the sphere are visibly darker, giving it a familiar three-dimensional appearance.

This matches our daily experience with how many matte surfaces look, and perhaps you already had a chance to [explore the details](https://ciechanow.ski/lights-and-shadows/) of these effects. However, if I were to cover this sphere with lunar soil, its appearance would change – you can experience this below:

<div data-demo="brdf2"><div class="drawer_container ratio_110" data-id="brdf2"></div><div class="slider_c0" data-id="brdf2_sl0"></div></div>

Notice that when you pan the camera around, the brightness of the <b class="c3">marked patch</b> changes subtly. Moreover, as your viewing angle approaches the angle of the <b class="c0">incoming light</b>, the surface gets <button type="button" data-demo-action="brdf2_f0">brighter</button> and <button type="button" data-demo-action="brdf2_f1">brighter</button> and it also becomes increasingly uniformly shaded. When viewed <button type="button" data-demo-action="brdf2_f2">straight on</button> with the <b class="c0">incoming light</b>, a sphere covered in lunar soil looks more like a flat disc than a three-dimensional object. For the same <b class="c3">patch</b> of surface, the amount of light reaching the observer now also depends on the relative position of the observer.

Let’s try to understand these view-dependent interactions. On the left side of the next demonstration, we’re once more seeing a sphere covered in lunar soil with a <b class="c3">marked patch</b> on it. On the right side, I’m visualizing the same <b class="c3">marked patch</b>, the <b class="c0">direction of light</b> hitting it, and the <b class="c2">viewing direction</b> from which we’re looking at that patch on the *left* side. I symbolically draw that <b class="c2">viewing direction</b> on the left side with just one arrow that always points *into* the screen, but every part of the sphere shares pretty much the same viewing direction since we’re watching it from afar.

As you drag the camera on the left side, you’ll see that <b class="c2">viewing direction</b> changing on the right. This gives you a different perspective on these <b class="c0">two</b> <b class="c2">directions</b>, letting you see how they change relative to the <b class="c3">spot</b>:

<div data-demo="brdf4"><div class="split_container"><div class="drawer_container ratio_100" data-id="brdf4"></div><div class="drawer_container ratio_100" data-id="brdf4a"></div></div><div class="slider_c0" data-id="brdf4_sl0"></div></div>

Notice the <b class="c1">angle</b> marked between the <b class="c0">light direction</b> and the <b class="c2">viewing direction</b>. This angle is known as the [*phase angle*](https://en.wikipedia.org/wiki/Phase_angle_(astronomy)), and its value strongly affects the brightness of each section of this sphere. As we decrease the <b class="c1">phase angle</b> by aligning the <b class="c2">viewing direction</b> with the <b class="c0">light direction</b>, the surface covered with lunar soil becomes brighter.

In the demonstration below, we can compare the visuals of a classic matte sphere on the left with a lunar soil sphere on the right. The plots below track the dependence between the <b class="c1">phase angle</b> and the *total* amount of reflected light reaching you from the surfaces of each sphere:

<div data-demo="brdf3"><div class="drawer_container full_width ratio_70" data-id="brdf3"></div></div>

As you drag the view around, your <b class="c1">phase angle</b> changes. This obscures or reveals a larger fraction of the lit surface, affecting how much light we see. As expected, for a <button type="button" data-demo-action="brdf3_f0">maximum</button> <b class="c1">phase angle</b>, both surfaces get completely dark because the light illuminates the hidden halves of the spheres.

However, when the <b class="c1">phase angle</b> is <button type="button" data-demo-action="brdf3_f1">very small</button> and we’re looking at the lunar sphere from a similar direction as the <b class="c0">incoming light</b>, the brightness of the lunar sphere rapidly increases in an effect known as [*opposition surge*](https://en.wikipedia.org/wiki/Opposition_surge). You may have noticed this when watching the night sky – the Moon is significantly brighter during a full moon than even a few days before or after that phase.

On Earth, we have borderline no control over the <b class="c1">phase angle</b> – the position of our planet, the Moon, and the Sun predetermine the <b class="c0">light direction</b>, the <b class="c2">viewing direction</b>, and the resulting <b class="c1">phase angle</b> for us:

<div data-demo="em_orbit50"><div class="drawer_container ratio_100" data-id="em_orbit50"></div><div class="slider_camera" data-id="em_orbit50_sl0"></div><div class="slider_speed" data-id="em_orbit50_sl1"></div></div>

These interactions between the lunar soil and light aren’t just visible from Earth, but also directly on the surface of the Moon. Below you can find a photograph from the Apollo 11 mission showing a brighter halo right where the camera’s viewing direction is very close to the direction of the sunlight hitting the surface:

![Opposition effect on the Moon](/demos/moon/opposition.jpg)

To understand how opposition surge arises, we have to investigate the interactions between the grains of lunar regolith and the light shining on them. Let’s first take a look at some simple models of grains of Moon dust casting shadows on a <b style="color:#999">gray disc</b>. You can change the <b class="c0">direction of the light</b> with the slider:

<div data-demo="shadow_hiding"><div class="drawer_container ratio_100" data-id="shadow_hiding"></div><div class="slider_c0" data-id="shadow_hiding_sl0"></div></div>

As you change the <b class="c0">direction</b> of the incoming light, the shadows also move around to be on the opposite side of the light. When you then <button type="button" data-demo-action="shadow_hiding_f0">look at the scene</button> from the <b class="c0">direction of the light</b>, you’ll notice that all the darkness from the shadows disappears – they’re hidden behind the grains themselves. Naturally, the shadows are still there, they’re just not visible from that specific angle.

Even in this simple scene, we already witness how a few shadow-casting grains can visibly affect the perceived darkness, so let’s scale things up by viewing a large collection of grains from a bit farther away. You can once more control the <b class="c0">direction</b> of the incoming light with the slider:

<div data-demo="shadow_hiding2"><div class="drawer_container ratio_100" data-id="shadow_hiding2"></div><div class="slider_c0" data-id="shadow_hiding2_sl0"></div></div>

All the randomly oriented grains cast shadows on each other, and when viewed <button type="button" data-demo-action="shadow_hiding2_f0">from the side</button>, these shadows make the surface look visibly dark. However, when we glance at the surface from <button type="button" data-demo-action="shadow_hiding2_f1">roughly the same angle</button> as the <b class="c0">incoming light</b>, the surface becomes much brighter. This happens even when the light hits the surface at a <button type="button" data-demo-action="shadow_hiding2_f2">very shallow angle</button>.

These conditions are met almost exactly during a full moon or at the center of an astronaut’s camera pointed at the ground – the phase angle is small because the viewing direction is very strongly aligned with the incoming sunlight.

The effect we’ve just seen is known as *shadow hiding*. It was originally believed that shadow hiding is the principal cause of the opposition surge, but in the 1990s another effect started to gain traction as the possible explanation for this phenomenon.

This other effect is slightly more complicated, and it requires looking at the wave nature of light. I’ve [briefly discussed](https://ciechanow.ski/cameras-and-lenses/#waves) these concepts before, but to recap, light is an electromagnetic wave that travels through space with its electric and magnetic components oscillating with a set frequency.

In the demonstration below, I’m drawing a simple, *pulsating* spherical <b style="color:#fff">source</b> that emits light in every direction. The light emitted from this <b style="color:#fff">source</b> spreads out spherically, but if I drew the emitted waves as a set of overlapping spheres, it would be quite difficult to grasp how the electric field varies over time. Instead, I’m showing the changing amplitude of just one *slice* through this field, and I’m using two colors to distinguish <b class="emp">positive</b> and <b class="emn">negative</b> values. The slider below lets you control the <b class="time_scrub">wavelength</b> of this light, which determines the distance between two consecutive <b class="emp">peaks</b> or <b class="emn">valleys</b>:

<div data-demo="em_mesh"><div class="drawer_container ratio_100" data-id="em_mesh"></div><div data-id="em_mesh_sl0"></div></div>

Notice that the amplitude, or “height”, of the wave decreases with distance, which we can also see in the decreasing intensity of the <b class="emp">red</b> and <b class="emn">blue</b> colors.

Let’s take a closer look at how these waves spread over a longer distance. On the left side of the next demonstration, we can see a top-down view of a <b style="color:#fff">source</b> emitting light, while on the right side, we see how this wave looks to an <b class="c1">observer</b> that <b class="c2">looks at</b> this <b style="color:#fff">source</b> from far away. You can drag the <b style="color:#fff">source</b> around to change its position:

<div data-demo="em1"><div class="drawer_container full_width ratio_45" data-id="em1"></div><div data-id="em1_sl0"></div></div>

Far away from the <b style="color:#fff">source</b>, the radii of spheres of propagating waves become very large, so the arcs of individual <b class="emp">peaks</b> or <b class="emn">valleys</b> look like straight lines.

An electromagnetic wave like this could travel through the vacuum of space completely uninterrupted. However, any tiny object put in the light’s path will scatter it to some extent, creating a new wave.

In the demonstration below, I put a small <b style="color:#999">grain</b> of lunar regolith in the path of the incoming light – you can drag this <b style="color:#999">speck</b> around to change its position. You can also control the <b class="c0">direction</b> of this light with the second slider. This little <b style="color:#999">dust speck</b> scatters the incoming light and acts like a new light source emitting waves that eventually reach the <b class="c1">observer</b>:

<div data-demo="em2"><div class="drawer_container full_width ratio_45" data-id="em2"></div><div data-id="em2_sl0"></div><div class="slider_c0" data-id="em2_sl1"></div></div>

In general, the amplitude of this newly scattered wave can vary with direction, but for simplicity I’m showing it here as a simple spherical wave that spreads uniformly in all directions.

Let’s add one more <b style="color:#999">lunar grain</b> to our scene. The light will now scatter from both <b style="color:#999">particles</b>, and the resulting waves will [*interfere*](https://en.wikipedia.org/wiki/Wave_interference) with each other – where two <b class="emp">peaks</b> or two <b class="emn">valleys</b> overlap perfectly, their amplitude doubles, but when a <b class="emp">peak</b> meets a <b class="emn">valley</b>, they cancel each other out, creating dark areas:

<div data-demo="em3"><div class="drawer_container full_width ratio_45" data-id="em3"></div><div class="dark" data-id="em3_seg0"></div><div data-id="em3_sl0"></div><div class="slider_c0" data-id="em3_sl1"></div></div>

As you drag the <b class="time_scrub">wavelength</b> slider, or you change the <b class="c0">direction</b> of the incoming light, *or* you move the <b style="color:#999">grains</b> around, you’ll see that the interference patterns of light reaching the <b class="c1">observer</b> change drastically.

So far, we’ve only looked at the scattering of the directly incoming light, but the light scattered by each grain interacts with the *other* grains as well. Those grains scatter the originally scattered light, which can then be scattered by other grains, and so on.

Let’s take a closer look at the light interactions across *two* scattering events, that is, when <b class="c0">incoming light</b> scatters from the first grain, then scatters from the second grain, and then reaches the <b class="c1">observer</b>, *or* when the <b class="c0">incoming light</b> scatters from the second grain, then scatters from the first grain, and finally reaches the <b class="c1">observer</b>:

<div data-demo="em4"><div class="drawer_container full_width ratio_45" data-id="em4"></div><div class="dark" data-id="em4_seg0"></div><div data-id="em4_sl0"></div><div class="slider_c0" data-id="em4_sl1"></div></div>

Now it’s really hard to see what’s going on, so I’m going to make two changes. First, I’ll split all the light into the incoming, once-scattered, and twice-scattered components – you can choose between them in the next demonstration. Second, I’ll make the source *continuously* emit light, letting us see the resulting interference patterns in more detail:

<div data-demo="em4a"><div class="drawer_container full_width ratio_45" data-id="em4a"></div><div class="dark" data-id="em4a_seg0"></div><div data-id="em4a_sl0"></div><div class="slider_c0" data-id="em4a_sl1"></div></div>

We can now easily see how the <button type="button" data-demo-action="em4a_f0">singly scattered light</button> reaching the <b class="c1">observer</b> is very sensitive to the placement of the grains, the <b class="time_scrub">wavelength</b>, and the <b class="c0">direction</b> of the incoming light.

If a rough surface is lit with a light of a single frequency, e.g. created by a laser, one could indeed see a [*speckle*](https://en.wikipedia.org/wiki/Speckle_(interference)#Types) of these constructive and destructive interference regions hitting the observer from various elements of the surface. Thankfully, sunlight contains a whole spectrum of various frequencies, so all these patterns average out to some baseline intensity of light that the observer can see.

It may seem that the light reaching the observer after <button type="button" data-demo-action="em4a_f1">scattering twice</button> is as messy as it was after just one scattering event. However, when the incoming light <button type="button" data-demo-action="em4a_f2">hits the two particles</button> from the <b class="c2">viewing direction</b>, the doubly-scattered waves reaching the <b class="observer">observer</b> always interfere constructively, regardless of the light’s <b class="time_scrub">wavelength</b> or how those particles are positioned!

To understand why this happens, we need to trace the path that the light travels. In the demonstration below, you can <b class="time_scrub">scrub through time</b> with the second slider to look at the path that one <b class="emp">peak</b> and one <b class="emn">valley</b> of an incoming wave take. For clarity, I’m hiding the wave of the incoming light after it has scattered off the two grains. Similarly, I’m also hiding the waves generated by the first scattering events, leaving only the waves of the *second* scattering:

<div data-demo="em5"><div class="drawer_container full_width ratio_45" data-id="em5"></div><div class="slider_c0" data-id="em5_sl0"></div><div class="long_slider" data-id="em5_sl1"></div></div>

The <b class="c5">dark pink trail</b> shows the path of light hitting and scattering from the first particle, then hitting and scattering from the second particle, and then eventually arriving at the <b class="c1">observer</b>. The <b class="c4">light pink trail</b> shows the path of light hitting and scattering from the *second* particle, then hitting and scattering from the first particle, and then arriving at the <b class="c1">observer</b> as well.

If the <b class="c0">incoming light direction</b> <button type="button" data-demo-action="em5_f0">matches</button> the <b class="c2">viewing direction</b>, <b class="c5">both</b> <b class="c4">trails</b> traverse the *exact* same path, just in the opposite order. As the <b class="emp">peaks</b> and <b class="emn">valleys</b> on the <b class="c5">two</b> <b class="c4">paths</b> travel the same distance from the source all the way to the <b class="c1">observer</b>, they always add up constructively for *all* grain positions. This positive interference creates consistently brighter light that reaches the <b class="c1">observer</b> when the <b class="c0">incoming light</b> and <b class="c2">viewing</b> directions are aligned.

Light waves incoming from <button type="button" data-demo-action="em5_f1">some other direction</button> traverse different paths of different lengths, so they interact with each other more or less randomly, with various degrees of constructive or destructive interference. Across all the grain positions and light wavelengths, this results in some average baseline intensity of this second scatter.

This entire effect is known as [*coherent backscattering*](https://en.wikipedia.org/wiki/Coherent_backscattering). The same interactions happen for any two, three, or more consecutive scattering events between the same collection of grains. As long as the scattered incoming light has a path to eventually leave the surface, it also means it can travel along the same path in the other direction.

Coherent backscattering is currently believed to be the primary contributor to the opposition surge, with a smaller influence from shadow hiding, but both of these effects make the full moon a bright presence in the night skies.

Our journey around the Moon ends here, and so does this article. As we leave the darkness of space, let’s take a final look at the Earth and Moon so beautifully captured in a [photograph](https://en.wikipedia.org/wiki/Earthrise) taken from space:

![Earthrise](/demos/moon/earthrise.jpg)

## Further Reading

For a short and approachable read, [Moon Owners' Workshop Manual](https://www.amazon.com/Moon-Manual-Haynes-Owners-Workshop/dp/0857338269) discusses many of the general facts and discoveries about the Moon, all presented with great photographs and illustrations. The same publisher also has guides on the [Apollo 11](https://www.amazon.com/Mission-AS-506-Apollo-including-Saturn/dp/0760366578) and [later Apollo missions](https://www.amazon.com/NASA-Moon-Missions-Operations-Manual/dp/1785212109) – they very accessibly cover the technical aspects of that wondrous era of lunar exploration.

[Lunar Sourcebook](https://www.lpi.usra.edu/publications/books/lunar_sourcebook/) is a book on many aspects of lunar history and geology. Although the title is three decades old and many of its data-dense sections are only useful as a reference, its [free availability](https://www.lpi.usra.edu/publications/books/lunar_sourcebook/pdf/LunarSourceBook.pdf) makes it unbeatable for deeper dives into lunar sciences.

Finally, [Luna Cognita](https://link.springer.com/book/10.1007/978-1-4939-1664-1) can only be described as a labor of love. Over the course of *three* thick volumes, Robert A. Garfinkle presents a wealth of information on the Moon, including a thorough description of *every* crater, ridge, and mountain one can observe on each day of the entire synodic month.

## Final Words

The Moon may be just an unassuming neighbor in the sky, but its presence affects our lives in many subtle ways. When it reflects sunlight off its scarred surface to guide the way in the darkness of night, or as it breathes life into oceans by rhythmically raising tides, or when it cloaks the Sun in a rare and awe-inspiring total solar eclipse, the Moon reminds us of the celestial world right outside of the safe confines of our planet.

Traveling through the cold and empty space by Earth’s side, the Moon is always just there. It may be barren and dull, but, undeterred by its own lifelessness, it never leaves us completely alone.

Perhaps the next time you catch a glimpse of the Moon’s shiny surface beaming in the night sky, you’ll see it a little differently – not as a mundane fixture of the heavens, but as a fellow companion that gently affects our own existence.

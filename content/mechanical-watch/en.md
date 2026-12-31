# Mechanical Watch

In the world of modern portable devices, it may be hard to believe that merely a few decades ago the most convenient way to keep track of time was a mechanical watch. Unlike their quartz and smart siblings, mechanical watches can run without using any batteries or other electronic components.

Over the course of this article, I’ll explain the workings of the mechanism seen in the demonstration below. You can drag the device around to change your viewing angle, and you can use the slider to peek at what’s going on inside:

<div data-demo="hero"><div class="drawer_container ratio_100" data-id="hero"></div><div data-id="hero_sl0"></div></div>

What you see here is known as the *movement* – the inner part of a mechanical watch that’s usually enclosed in a metal case. In this article, I’m focusing on a watch movement itself, since beautiful watch cases merely hide the intricate mechanisms which are the real stars of the show.

The entire watch movement has a lot of parts, and in this blog post I’ll explain the purpose of each one. The world of watchmaking is jargon-heavy, so many of the components may have unfamiliar names, but you shouldn’t feel pressured to remember them – the names and parts will be <b class="color_red">color-coded</b> for easy reference.

In a functioning watch many parts are in constant motion. By default, all animations in this article are <span data-demo-when="playing">enabled, but if you find them distracting, or if you want to save power, you can <button type="button" data-demo-action="global_animate:false">globally pause</button> all the following demonstrations.</span><span data-demo-when="paused">disabled, but if you prefer to have things moving as you read, you can <button type="button" data-demo-action="global_animate:true">globally unpause</button> them and have animations running.</span>

While the entire watch movement has many parts, the timekeeping system, which forms the core function of any watch, consists of just seven major elements which we can lay out in a straight line:

<div data-demo="hero_movement"><div class="drawer_container ratio_40" data-id="hero_movement"></div></div>

It may not look like much, but these parts still have a lot of interesting details about them that contribute to the <b class="color_hand">second hand</b> rotating at a correct pace. We’ll start exploring these details by focusing on the source of power for this entire contraption.

## Power

Purely mechanical devices have a few different ways to power themselves, but one of the simplest methods to store energy is to use a spring. Most springs we see in daily life are *coil* springs. In the demonstration below, you can move the <b class="color_red">mass</b> attached to this type of <b class="color_yellow">spring</b> to see it bounce:

<div data-demo="coil_spring"><div class="drawer_container ratio_100" data-id="coil_spring"></div><div class="slider_red" data-id="coil_spring_sl0"></div></div>

When a <b class="color_yellow">spring</b> like this is compressed, it stores some energy that is then released when the compressing tension is removed. Mechanical watches typically use a different kind of spring – a spiral *torsion* spring. This type of <b class="color_yellow">spring</b> is loaded when it’s twisted. When let go, the <b class="color_yellow">spring</b> unwinds in the opposite direction to eventually settle in its natural state:

<div data-demo="torsion_spring"><div class="drawer_container ratio_100" data-id="torsion_spring"></div><div class="slider_red" data-id="torsion_spring_sl0"></div></div>

In a mechanical watch, we ultimately want to show rotating hands, so a spinning motion that a torsion spring provides is particularly useful. A <b class="color_gray">spring</b> in a typical mechanical watch has a slightly more complicated shape – you can see it below in its relaxed state. By dragging the <b class="color_gray">slider</b>, you can try to wind it midair, but as soon as you let go, it will snap back to its original shape:

<div data-demo="mainspring_s"><div class="drawer_container ratio_100" data-id="mainspring_s"></div><div class="slider_gray long_slider" data-id="mainspring_s_sl0"></div></div>

As you can see, this <b class="color_gray">spring</b> is quite strong, and it wants to expand very rapidly. To contain the <b class="color_gray">spring</b>, we have to put it in a casing known as a <b class="color_red">barrel</b>:

<div data-demo="mainspring_barrel"><div class="drawer_container ratio_100" data-id="mainspring_barrel"></div><div class="slider_assembly" data-id="mainspring_barrel_sl0"></div></div>

Once in the <b class="color_red">barrel</b>, the <b class="color_gray">spring</b> still wants to expand to its original state, but the <b class="color_red">barrel’s</b> wall keeps it in place. This <b class="color_gray">spring</b> is the storage of energy for the watch, and its name, the *mainspring*, reflects its importance.

Unfortunately, we can’t really get any useful work from the <b class="color_gray">mainspring</b> in this state – it has already expanded to the largest possible size. To store more energy in it, we need to wind it tightly using the <b class="color_yellow">arbor</b> that we’ll first attach on the inner side of the <b class="color_gray">mainspring</b>:

<div data-demo="mainspring_arbor"><div class="drawer_container ratio_100" data-id="mainspring_arbor"></div><div class="slider_assembly" data-id="mainspring_arbor_sl0"></div></div>

If you look closely, the <b class="color_gray">mainspring</b> has a little hole near its end – you can see it in the center of the demonstration. The <b class="color_yellow">arbor</b> has a little hook that grabs onto that hole:

<div data-demo="mainspring_arbor_hook"><div class="drawer_container ratio_100" data-id="mainspring_arbor_hook"></div><div class="slider_yellow" data-id="mainspring_arbor_hook_sl0"></div></div>

When the <b class="color_yellow">arbor</b> is turned, it pulls the <b class="color_gray">mainspring</b> with it, causing it to wind. In the demonstration below, we’re holding the <b class="color_red">barrel</b> tight, and you can turn the <b class="color_yellow">arbor</b> by dragging the slider:

<div data-demo="mainspring_wind0"><div class="drawer_container ratio_100" data-id="mainspring_wind0"></div><div class="slider_yellow" data-id="mainspring_wind0_sl0"></div></div>

Notice that as soon as you let go of the <b class="color_yellow">arbor</b> by releasing the slider, the <b class="color_gray">mainspring</b> will turn the <b class="color_yellow">arbor</b> right back. This is less than desired – we want the <b class="color_red">barrel</b> to turn instead, so that it can power the other parts of the watch. To get some useful work from the <b class="color_gray">mainspring</b>, we’ll have to keep holding on to the <b class="color_yellow">arbor</b> and instead let the <b class="color_red">barrel</b> go when we want to use the stored energy:

<div data-demo="mainspring_wind1"><div class="drawer_container ratio_100" data-id="mainspring_wind1"></div><div class="slider_yellow" data-id="mainspring_wind1_sl0"></div></div>

We’ll soon see how this is accomplished in practice, but for now, we’ll assume that the <b class="color_yellow">arbor</b> is held tight and the <b class="color_gray">mainspring</b> ends up rotating the <b class="color_red">barrel</b>, just like in the demonstration above. Before we finish up with the <b class="color_gray">mainspring</b> and the <b class="color_red">barrel</b>, let’s discuss two other details that make this mechanism more reliable. Let me bring up the relaxed spring one more time:

<div data-demo="mainspring_s2"><div class="drawer_container ratio_100" data-id="mainspring_s2"></div><div class="slider_gray long_slider" data-id="mainspring_s2_sl0"></div></div>

The <b class="color_blue">metal strip</b> attached to the <b class="color_gray">mainspring</b> provides additional tension to its outer part. That <b class="color_blue">metal strip</b> really wants to snap back to its straight shape, so it pushes against the wall of the <b class="color_red">barrel</b>, creating a lot of friction that keeps the mainspring in place:

<div data-demo="mainspring_friction"><div class="drawer_container ratio_100" data-id="mainspring_friction"></div></div>

This locks the outer end of the <b class="color_gray">mainspring</b> when the <b class="color_yellow">arbor</b> moves the inner. If we were to keep winding the <b class="color_gray">spring</b> past its maximum capacity, we’d overpower that friction, letting the <b class="color_gray">mainspring</b> slip inside – this acts as a safety mechanism to prevent the parts from breaking.

As we’ve seen, in its relaxed state, the <b class="color_gray">mainspring</b> forms an S-shape with varied curvature throughout. This helps to balance the tension in the <b class="color_gray">mainspring’s</b> different sections when it is inside the <b class="color_red">barrel</b>. Notice that the inner sections of the wound spring have a much smaller radius than the outer parts. If the relaxed spring was just a straight piece of metal, then after winding, the inner parts would be bent much more than the outer parts. With the S-shaped spring, the outer sections of the spring are also under a similar tension because they want to get back to their curve that is bent in the opposite direction.

To secure the <b class="color_gray">mainspring</b> and prevent dust from getting in, we close the <b class="color_red">barrel</b> with a lid that snaps into its place:

<div data-demo="mainspring_lid"><div class="drawer_container ratio_100" data-id="mainspring_lid"></div><div class="slider_assembly" data-id="mainspring_lid_sl0"></div></div>

We’ve managed to make some parts rotate, and one could naively think that we could just attach a <b class="color_hand">watch hand</b> to the <b class="color_red">barrel</b> to make it track time. Unfortunately, that won’t really work – you can witness this in the demonstration below. You can see how this “watch” behaves after you wind the <b class="color_gray">mainspring</b> with the slider and let it go:

<div data-demo="mainspring_wind2"><div class="drawer_container ratio_100" data-id="mainspring_wind2"></div><div class="slider_yellow" data-id="mainspring_wind2_sl0"></div></div>

We clearly have some work to do – the <b class="color_hand">hand</b> spins way too fast, and it only does a few rotations before the <b class="color_gray">mainspring</b> inside the <b class="color_red">barrel</b> runs out of the stored energy. Clearly, this contraption won’t let us track time in any reliable way.

If we wanted our watch to run continuously for around 40 hours on a single wind, we’d need the minute hand to complete 40 rotations in that time. Moreover, the second hand should cover around 40 × 60 = 2400 complete rotations in that time. We need to find a way to convert a small number of revolutions of the <b class="color_red">barrel</b> into a large number of revolutions of the hands. This is where gears come in.

## Gears

I’ve [talked about gears](https://ciechanow.ski/gears/) on this blog before, so let me just recap things very briefly. Gears can be used to change the speed of rotation between two different axes. In the demonstration below, you can witness that by observing little dots I put on each gear – the <b class="color_yellow">yellow gear</b>, which is powered by the bigger <b class="color_red">red gear</b>, takes much less time to finish a single revolution:

<div data-demo="gears_base"><div class="drawer_container ratio_100" data-id="gears_base"></div></div>

An important aspect of two matching gears is their number of teeth. Each tooth in one gear meets with a space between teeth in the other gear, so within a unit of time, both gears rotate by the same number of teeth. If the number of teeth in two gears is different, those gears can take a different amount of time to complete a single rotation. In the demonstration below, you can change the *ratio* of the number of teeth between the driving <b class="color_red">red gear</b> and the driven <b class="color_yellow">yellow gear</b> to see how it affects the speed of rotation of that <b class="color_yellow">yellow gear</b>:

<div data-demo="gears_base2"><div class="drawer_container ratio_50" data-id="gears_base2"></div><div data-id="gears_base2_seg0"></div></div>

These gears are intended to work with each other, so the ratio of teeth is equivalent to the ratio of the gear radii. When the <b class="color_red">driving gear</b> has <button type="button" data-demo-action="gears_base2_f0">more teeth</button> than the <b class="color_yellow">driven gear</b>, the <b class="color_yellow">driven gear</b> makes more rotations than the <b class="color_red">driving gear</b>. We can use this behavior to make the second hand of a watch rotate many times on a single rotation of the barrel.

Let’s consider how much of a speed increase we have to do here. The barrel can rotate close to 7 times on a single wind, but we want the second hand to complete around 2400 revolutions in the same time. We need the ratio of teeth, or the ratio of radii, to be around 343:1. Let’s see how that would look in practice. In the demonstration below, you can use the slider to look at the two gears from further away:

<div data-demo="gears_base3"><div class="drawer_container ratio_50" data-id="gears_base3"></div><div data-id="gears_base3_sl0"></div></div>

As you can see, these proportions are ridiculous – to make the <b class="color_red">red gear</b> fit in any reasonably sized watch, the <b class="color_yellow">yellow gear</b> would have to be absolutely tiny, and both gears would have to have very fragile, microscopic teeth.

Instead, mechanical watches use a *train* of gears with multiple gears working in pairs – each pair increases the speed to some extent. In the demonstration below, you can see the four wheels participating in this reduction. Notice that there are two gears on most axes of rotation. You can control the speed of rotation of this gear train using the slider:

<div data-demo="gear_train"><div class="drawer_container ratio_50" data-id="gear_train"></div><div data-id="gear_train_sl0"></div></div>

The <b class="color_red">barrel</b> acts as the <b class="color_red">first wheel</b>. It drives the <b class="color_orange">second wheel</b>, which drives the <b class="color_yellow">third wheel</b>, which finally drives the <b class="color_green">fourth wheel</b>. Notice that each big gear drives a smaller gear called a *pinion*. A pinion is mounted on the same shaft as the next big gear, so we’re able to keep increasing the speed on each axis. This approach has significant advantages – we’re able to make the overall mechanism much smaller, and we’ll soon use one of the intermediate wheels that rotates at a slower rate to drive minute and hour hands.

Before we finish up with gears, let me quickly mention the shape of their teeth. While many bigger machines use an [involute shape](https://ciechanow.ski/gears/#strings-attached) for the profile of their gear teeth, mechanical watches commonly use *cycloidal* profiles which are obtained by [rolling a circle on the surface of another circle](https://www.tec-science.com/mechanical-power-transmission/cycloidal-gear/geometry-of-cycloidal-gears/).

Let’s see how the so-called *going train* that we’ve assembled works when we wind the <b class="color_gray">mainspring</b> through the <b class="color_yellow">arbor</b> and let the watch run:

<div data-demo="gear_train2"><div class="drawer_container ratio_50" data-id="gear_train2"></div><div class="slider_yellow" data-id="gear_train2_sl0"></div></div>

We’ve certainly achieved the goal of the <b class="color_hand">second hand</b> rotating many times on a single rotation of the <b class="color_red">barrel</b>, but the speed of revolution of that <b class="color_hand">hand</b> is still completely untamed. We need to find a way to control the rate of release of the energy stored in the <b class="color_gray">mainspring</b> – we’ll do this with the *escapement*.

## Escapement

Let’s start by looking at the two components that create the escapement – the <b class="color_cyan">escape wheel</b> and the <b class="color_blue">pallet fork</b>:

<div data-demo="escapement_parts"><div class="drawer_container ratio_100" data-id="escapement_parts"></div></div>

Notice the unusual shape of the teeth of the <b class="color_cyan">escape wheel</b> – it’s very different than the gears we’ve seen before. Its top part hosts a regularly shaped gear that can be used to turn that <b class="color_cyan">wheel</b>.

The <b class="color_blue">pallet fork</b> itself is made of metal, but notice the two <b class="color_jewel">pinkish</b> transparent parts at its end. These are <b class="color_jewel">jewels</b> made from synthetic [ruby](https://en.wikipedia.org/wiki/Ruby). That compound is not only very hard, which prevents its wear, but it also has a low coefficient of friction with steel. Let’s see why these properties are important by observing how these two components interact with each other:

<div data-demo="escapement_action"><div class="drawer_container ratio_100" data-id="escapement_action"></div><div data-id="escapement_action_sl0"></div></div>

The <b class="color_cyan">escape wheel</b> wants to rotate as indicated by the <b class="color_red">red arrow</b>. The <b class="color_blue">pallet fork</b> prevents that motion, but as we pivot that <b class="color_blue">pallet fork</b> back and forth, we let the <b class="color_cyan">escape wheel</b> briefly *escape* from that jail only to be stopped again.

We’ll see the details of that interaction in a few paragraphs, but right now, this mechanism lets us control the rotation of the <b class="color_cyan">escape wheel</b> by simply moving the <b class="color_blue">pallet fork</b> from one side to another. Let’s see how these pieces fit into the rest of the assembly. In the demonstration below, I’ve wound the spring for you, so the <b class="color_red">barrel</b>, through the gear train, ends up trying to rotate the <b class="color_cyan">escape wheel</b>. Using the two buttons, you can switch the position of the <b class="color_blue">pallet fork</b>:

<div data-demo="gear_train3"><div class="drawer_container ratio_50" data-id="gear_train3"></div><div data-id="gear_train3_seg0"></div></div>

The mainspring wants to unwind by rotating the <b class="color_cyan">escape wheel</b>, but the <b class="color_blue">pallet fork</b> only allows this to happen for a brief period of time. Because of the gear reduction, the rotation of the <b class="color_red">barrel</b> is pretty much invisible. However, if you observe the <b class="color_hand">hand</b> attached to the <b class="color_green">fourth wheel</b>, you can see it gently rotate as you swing the <b class="color_blue">pallet fork</b> back and forth.

The little timekeeping mechanism is almost fully functional now. The last remaining piece here is a device that will automatically tick the <b class="color_blue">pallet fork</b> back and forth. However, for the watch to track time correctly, that ticking action has to happen at an appropriate cadence. This is where the *balance* comes in – it forms the beating heart of a watch.

## Balance

Let’s bring up the first torsion spring we saw before – recall that once you twist it from its original position, it will oscillate back and forth, only to settle after a while:

<div data-demo="torsion_spring2"><div class="drawer_container ratio_100" data-id="torsion_spring2"></div><div class="slider_red" data-id="torsion_spring2_sl0"></div></div>

We can control the rate of this periodic motion by adjusting two parameters. The first one is the *stiffness* of the spring, which primarily depends on its height, thickness, and length, as well as the type of material from which it’s made. The second one is the mass and its distribution, or, more precisely, the [moment of inertia](https://en.wikipedia.org/wiki/Moment_of_inertia) of the object that the spring rotates. Moment of inertia increases when more mass is put further away from the axis of rotation. In the demonstration below, you can tweak both the <b class="color_yellow">stiffness</b> of the spring and <b class="color_blue">moment of inertia</b> of the attached mass to see how these parameters affect the period of rotation:

<div data-demo="torsion_spring3"><div class="drawer_container ratio_100" data-id="torsion_spring3"></div><div class="slider_red" data-id="torsion_spring3_sl0"></div><div class="slider_yellow" data-id="torsion_spring3_sl1"></div><div class="slider_blue" data-id="torsion_spring3_sl2"></div></div>

By carefully tuning these parameters, we can make this system oscillate at a desired rate. This idea of using a torsion spring with attached mass is exactly what mechanical watches use as their source of precise time tracking. The balance is formed by the <b class="color_violet">balance wheel</b> attached to the <b class="color_gray">balance spring</b>. In this watch, the <b class="color_violet">balance wheel</b> oscillates back and forth at a fairly high frequency:

<div data-demo="balance_wheel"><div class="drawer_container ratio_100" data-id="balance_wheel"></div><div class="slider_violet" data-id="balance_wheel_sl0"></div></div>

At the <button type="button" data-demo-action="balance_wheel_f0">bottom side</button> of the balance wheel, you’ll find another pinkish transparent jewel called a <b class="color_jewel">jewel roller</b>. While small, this part is very important – this <b class="color_jewel">jewel</b> hits the other end of the <b class="color_blue">pallet fork</b> as the <b class="color_violet">balance wheel</b> rotates, which in turn pushes the <b class="color_blue">pallet fork</b> back and forth. Let’s first look at an overview of how the <b class="color_violet">balance wheel</b> interacts with the other parts. In the demonstration below, you can slow things down with the slider:

<div data-demo="gear_train4"><div class="drawer_container ratio_40" data-id="gear_train4"></div><div data-id="gear_train4_sl0"></div></div>

Let’s look at this interaction up close, as it deserves closer attention. In the demonstration below, you can scrub back and forth in time to see all the action as it happens:

<div data-demo="gear_train5"><div class="drawer_container ratio_100" data-id="gear_train5"></div><div class="long_slider" data-id="gear_train5_sl0"></div><div data-caption="gear_train5_explainer"><b class="color_violet">balance wheel</b> is swinging back</div><div data-caption="gear_train5_explainer"><b class="color_jewel">jewel roller</b> strikes the <b class="color_blue">pallet fork</b>, knocking it out of position</div><div data-caption="gear_train5_explainer"><b class="color_cyan">escape wheel</b> unlocks and pushes the <b class="color_jewel">jewel</b> of the <b class="color_blue">pallet fork</b></div><div data-caption="gear_train5_explainer"><b class="color_blue">pallet fork</b> pushes the <b class="color_jewel">jewel roller</b> and the <b class="color_violet">balance wheel</b></div><div data-caption="gear_train5_explainer"><b class="color_cyan">escape wheel</b> locks again</div><div data-caption="gear_train5_explainer"><b class="color_violet">balance wheel</b> continues its swing</div></div>

As the <b class="color_violet">balance wheel</b> swings, the <b class="color_jewel">jewel roller</b> strikes the <b class="color_blue">pallet fork</b>, which unlocks the <b class="color_cyan">escape wheel</b>. Once unlocked, the <b class="color_cyan">escape wheel</b>, powered by the mainspring, pushes on the <b class="color_blue">pallet fork</b>, which, through the <b class="color_jewel">jewel roller</b>, pushes on the <b class="color_violet">balance wheel</b> itself. This causes the <b class="color_violet">balance wheel</b> to gain some energy, which prevents it from stopping after a while – it’s equivalent to giving a push to a person swinging on a swing. When the <b class="color_violet">balance wheel</b> comes back, it performs the same action, just in the other direction.

You may also have noticed a subtle dance between the <b class="color_yellow">little horn</b> at the end of the <b class="color_blue">pallet fork</b> and the <b class="color_green">notched disk</b> on the <b class="color_violet">balance wheel</b>. Those parts make sure that the <b class="color_blue">pallet fork</b> can switch sides only at the appropriate time – it’s a safety mechanism that prevents the watch from locking up when the watch is shaken or dropped:

<div data-demo="gear_train7"><div class="drawer_container ratio_100" data-id="gear_train7"></div><div data-id="gear_train7_sl0"></div></div>

Once the <b class="color_blue">pallet fork</b> unlocks the <b class="color_cyan">escape wheel</b>, that wheel has to start spinning very quickly. This is why gears in the gear train have holes in them – it reduces their moment of inertia so that the <b class="color_red">barrel</b> can accelerate them more quickly.

It’s also important to mention that the gear train not only increases the speed of the gears, but it also reduces the forces acting on the balance. The <b class="color_red">barrel</b> itself turns quite forcefully, but at the <b class="color_cyan">escape wheel</b>, the [torque](http://ciechanow.ski/gears/#torque) is greatly reduced, which prevents the <b class="color_cyan">escape wheel</b> from pushing the <b class="color_blue">pallet fork</b> and thus the <b class="color_violet">balance wheel</b> with too much vigor.

Let’s look at the entirety of what we’ve built so far one last time. I’m now running the mechanism at its normal speed:

<div data-demo="gear_train6"><div class="drawer_container ratio_50" data-id="gear_train6"></div></div>

In this watch movement, the <b class="color_violet">balance wheel</b> does a full back-and-forth swing four times per second, hitting the <b class="color_blue">pallet fork</b> twice during each cycle, for a total of 8 *beats* per second or 28,800 beats per hour. While different watches may have different rates, they all do a tiny turn of the <b class="color_hand">second hand</b> many times per second, which gives mechanical watches the illusion of a very smooth hand motion.

In principle, all the pieces we have here are sufficient for the watch to run, but we’re still missing a few details. More importantly, we’ve just been hanging the parts in the air, so it’s time we started a proper assembly of the complete watch movement.

## Mainplate

We’ll start with the **mainplate**, which forms the main body of the movement:

<div data-demo="main_plate"><div class="drawer_container ratio_100" data-id="main_plate"></div></div>

Notice that it has *a lot* of different openings – we’ll fill them in by the end of this article. The pink elements are yet again <b class="color_jewel">ruby jewels</b>. They form bearings in which the axes of various components can rotate. Let’s look at a simple jewel up close:

<div data-demo="jewel"><div class="drawer_container ratio_100" data-id="jewel"></div></div>

Notice that a <b class="color_jewel">jewel</b> has a small basin in it. To even further reduce energy losses of the rotating components, a small amount of special oil is placed in that cavity. That oil sticks to the <b class="color_jewel">jewel</b> and a shaft that rotates inside it to further decrease the friction, which lets the watch run longer on a single wind, while also reducing wear on the delicate mechanical parts.

The first two components we will mount onto the mainplate are the <b class="color_cyan">escape wheel</b> and the <b class="color_blue">pallet fork</b>:

<div data-demo="pallet_fork_assembly"><div class="drawer_container ratio_100" data-id="pallet_fork_assembly"></div><div class="slider_assembly" data-id="pallet_fork_assembly_sl0"></div></div>

The <b class="color_blue">pallet fork</b> itself is then topped with the <b class="color_bridge">pallet fork bridge</b>. That <b class="color_bridge">bridge</b> holds the other end of the <b class="color_blue">pallet fork’s</b> axis, and it is attached to the mainplate with <b class="color_dark_gray">two screws</b>:

<div data-demo="pallet_fork_bridge_assembly"><div class="drawer_container ratio_100" data-id="pallet_fork_bridge_assembly"></div><div class="slider_assembly" data-id="pallet_fork_bridge_assembly_sl0"></div></div>

Notice that in this watch, the side-to-side movement of the <b class="color_blue">pallet fork</b> is limited by the shape of the two knobs in the central part of the <b class="color_bridge">pallet fork bridge</b>:

<div data-demo="pallet_fork_limits"><div class="drawer_container ratio_100" data-id="pallet_fork_limits"></div><div class="slider_blue" data-id="pallet_fork_limits_sl0"></div></div>

This ensures that the <b class="color_cyan">escape wheel</b> can only push the <b class="color_blue">pallet fork</b> so far before the motion is physically stopped by these knobs.

Next, we can put the rest of the gear train in. All four wheels are cleverly arranged so that they occupy only a small amount of space:

<div data-demo="main_plate_gears"><div class="drawer_container ratio_100" data-id="main_plate_gears"></div><div class="slider_assembly" data-id="main_plate_gears_sl0"></div></div>

Notice that the <b class="color_green">fourth wheel</b> goes directly through the center of the watch – you can see its axis poking on the other side. By the end of our assembly, we’ll attach a second hand on the end of that long axis. To secure all elements in place, we cap them with a <b class="color_bridge">train wheel bridge</b>, which provides the setting for the other ends of the shafts for all rotating parts. That <b class="color_bridge">bridge</b> is <b class="color_dark_gray">screwed</b> to the mainplate to hold everything in place:

<div data-demo="main_plate_gears2"><div class="drawer_container ratio_100" data-id="main_plate_gears2"></div><div class="slider_assembly" data-id="main_plate_gears2_sl0"></div></div>

The only remaining part from the initial mechanism that we haven’t yet mounted is the balance, which forms its own little assembly. Let’s build it up first by attaching all the parts to the <b class="color_bridge">balance bridge</b>:

<div data-demo="balance_assembly"><div class="drawer_container ratio_100" data-id="balance_assembly"></div><div class="slider_assembly" data-id="balance_assembly_sl0"></div></div>

Notice that the <b class="color_gray">balance spring</b> is very delicate, and the <b class="color_violet">balance wheel</b> ends up stretching it out. Because of its thinness, the <b class="color_gray">balance spring</b> is often referred to as a *hairspring*. The <b class="color_yellow">yellow</b> and <b class="color_cyan">teal</b> components both regulate the behavior of the balance. Let’s see how they work in action:

<div data-demo="balance_assembly2"><div class="drawer_container ratio_100" data-id="balance_assembly2"></div><div class="slider_yellow" data-id="balance_assembly2_sl0"></div><div class="slider_cyan" data-id="balance_assembly2_sl1"></div></div>

The <b class="color_yellow">yellow components</b> are firmly attached to the <b class="color_gray">balance spring</b>, and by turning them, we can adjust the resting position of the <b class="color_violet">balance wheel</b> and its <b class="color_jewel">jewel roller</b>. This ensures that both the “tick” and “tock” phases of the <b class="color_violet">balance wheel</b> swing take the same amount of time.

The <b class="color_cyan">teal components</b> can freely slide on the <b class="color_gray">hairspring</b>, but they reduce or increase its effective length as they prevent the tail section of the <b class="color_gray">hairspring</b> from oscillating freely. By adjusting the position of these <b class="color_cyan">teal components</b>, we can modify the duration of a single beat and make the watch run slightly faster or slower. That speed regulation can also be fine-tuned using the <b class="color_gray">screw</b> in the top part – its head is not centered, so when turned, it will gently rotate the little <b class="color_cyan">teal fork</b>.

The <b class="color_gray">hairspring</b> is made from special alloys like [Nivarox](https://en.wikipedia.org/wiki/Nivarox) that keep the spring’s stiffness invariant to temperature differences, which improves the overall timekeeping accuracy.

The final portion of the balance assembly is the shock protector mechanism, which consists of the <b class="color_yellow">casing</b>, <b class="color_jewel">two jewels</b>, and a <b class="color_cyan">tiny spring</b> that keeps everything in place:

<div data-demo="balance_assembly3"><div class="drawer_container ratio_100" data-id="balance_assembly3"></div><div class="slider_assembly" data-id="balance_assembly3_sl0"></div></div>

This mechanism protects the fragile tips of the <b class="color_violet">balance shaft</b> from breaking when the watch experiences a sudden jerk. Let’s see how these pieces act together when the <b class="color_violet">balance shaft</b> is jolted around:

<div data-demo="shock_protector"><div class="drawer_container ratio_100" data-id="shock_protector"></div><div class="slider_violet" data-id="shock_protector_sl0"></div></div>

When the watch is shaken, the motion of the <b class="color_violet">shaft</b> is absorbed by the <b class="color_cyan">spring</b>, similarly to the suspension system in a car. If the jerk is very strong, then the much thicker and stronger part of the <b class="color_violet">balance shaft</b> carries the load through the <b class="color_gray">case</b>, which protects the fragile tip from breaking.

Let’s attach the entire balance assembly to the rest of the movement we’ve built so far. Notice that the other end of the <b class="color_violet">balance wheel’s</b> axis also rests on the shock protection jewels embedded in the mainplate:

<div data-demo="balance_assembly_assembly"><div class="drawer_container ratio_100" data-id="balance_assembly_assembly"></div><div class="slider_assembly" data-id="balance_assembly_assembly_sl0"></div></div>

With that last step, we’ve actually finished recreating the core of the watch mechanism that we’ve previously seen floating in the air. However, you may remember that I’ve glossed over the little detail of how to make sure that the <b class="color_gray">mainspring</b> stays wound. Let’s see what happens if we actually try to wind the watch using the <b class="color_yellow">arbor</b>. For the sake of clarity, I also cut a hole in the top part of the <b class="color_red">barrel</b> so that you can see the <b class="color_gray">spring</b> inside:

<div data-demo="arbor_spring_wind"><div class="drawer_container ratio_100" data-id="arbor_spring_wind"></div><div class="slider_yellow" data-id="arbor_spring_wind_sl0"></div></div>

As long as the <b class="color_yellow">arbor</b> is held, the <b class="color_gray">mainspring</b> can power the rest of the watch – you can see the rotation of the <b class="color_hand">second hand</b> attached to the <b class="color_green">fourth wheel</b> on the other side of the watch. However, as we let the <b class="color_yellow">arbor</b> go, the <b class="color_gray">mainspring</b> finds an easy way to release its tension by just turning the <b class="color_yellow">arbor</b> back – the <b class="color_gray">spring</b> quickly loses all its stored energy, and the watch stops.

To prevent the <b class="color_gray">mainspring</b> from unwinding on its own, we need to restrain the <b class="color_yellow">arbor</b> from turning counterclockwise, while still allowing the *clockwise* rotation so that we can wind the <b class="color_gray">spring</b>. This seemingly complicated problem is solved with a very simple mechanism known as the *click* – let’s see how it works.

## Click

To continue developing our assembly, we firstly need to put a solid foundation in the form of the <b class="color_bridge">barrel bridge</b> – it holds the <b class="color_red">barrel</b> in place and provides structure for other parts. Since this <b class="color_bridge">bridge</b> will make some areas inaccessible, we’re also going to attach a <b class="color_cyan">little lever</b> that we will get back to at a later point:

<div data-demo="arbor_barrel_bridge"><div class="drawer_container ratio_100" data-id="arbor_barrel_bridge"></div><div class="slider_assembly" data-id="arbor_barrel_bridge_sl0"></div></div>

Then, we’ll <b class="color_dark_gray">screw</b> in the <b class="color_green">ratchet wheel</b> onto the <b class="color_yellow">arbor</b>. Notice that the <b class="color_green">ratchet wheel</b> has a square opening, which matches the square shape of the top part of the <b class="color_yellow">arbor</b>:

<div data-demo="arbor_ratchet_wheel"><div class="drawer_container ratio_100" data-id="arbor_ratchet_wheel"></div><div class="slider_assembly" data-id="arbor_ratchet_wheel_sl0"></div></div>

Those matching square shapes will cause the <b class="color_yellow">arbor</b> to turn when the <b class="color_green">ratchet wheel</b> is turned. I temporarily removed the <b class="color_dark_gray">screw</b> to make things easier to see:

<div data-demo="arbor_ratchet_wheel_turn"><div class="drawer_container ratio_100" data-id="arbor_ratchet_wheel_turn"></div><div class="slider_green" data-id="arbor_ratchet_wheel_turn_sl0"></div></div>

Here come the three critical pieces of the puzzle. Firstly, we put the little <b class="color_blue">click</b> in the opening on top of the <b class="color_bridge">barrel bridge</b>:

<div data-demo="click_assembly"><div class="drawer_container ratio_100" data-id="click_assembly"></div><div class="slider_assembly" data-id="click_assembly_sl0"></div></div>

Within its limited range, the <b class="color_blue">click</b> can rotate back and forth on its little axis:

<div data-demo="click_rotation"><div class="drawer_container ratio_100" data-id="click_rotation"></div><div class="slider_blue" data-id="click_rotation_sl0"></div></div>

The second piece of the puzzle is a <b class="color_red">click spring</b>. This little piece of metal is very springy. When we <b class="color_green">squeeze</b> it, it wants to pop back:

<div data-demo="click_spring_flex"><div class="drawer_container ratio_100" data-id="click_spring_flex"></div><div class="slider_red" data-id="click_spring_flex_sl0"></div></div>

We compress that <b class="color_red">click spring</b> a little, and we also put it into the <b class="color_bridge">barrel bridge</b>:

<div data-demo="click_spring_assembly"><div class="drawer_container ratio_100" data-id="click_spring_assembly"></div><div class="slider_assembly" data-id="click_spring_assembly_sl0"></div></div>

Notice that when we try to rotate the <b class="color_blue">click</b>, the <b class="color_red">click spring</b> will push it back in place as soon as we let go:

<div data-demo="click_rotation_spring"><div class="drawer_container ratio_100" data-id="click_rotation_spring"></div><div class="slider_blue" data-id="click_rotation_spring_sl0"></div></div>

The final piece of the puzzle is the <b class="color_yellow">crown wheel</b>, which also lands on the <b class="color_bridge">barrel bridge</b>. It’s secured in place with a <b class="color_dark_gray">screw</b> with a left-handed thread – unlike most regular screws, this one is fastened when turned in the *counterclockwise* direction:

<div data-demo="crown_wheel_assembly"><div class="drawer_container ratio_100" data-id="crown_wheel_assembly"></div><div class="slider_assembly" data-id="crown_wheel_assembly_sl0"></div></div>

Notice how the teeth of the <b class="color_yellow">crown wheel</b> interact with the <b class="color_green">ratchet wheel</b>. While it looks as if the <b class="color_yellow">crown wheel</b> was missing every other tooth, the two gears can still mesh and function together. The gaps in the <b class="color_yellow">crown wheel</b> allow the little post on the <b class="color_blue">click</b> to fall between the <b class="color_yellow">crown wheel’s</b> teeth.

If we <b class="color_turn">turn</b> the <b class="color_yellow">crown wheel</b> counterclockwise, it will mesh with the <b class="color_green">ratchet wheel</b> and wind the spring. Notice how the teeth of the <b class="color_yellow">crown wheel</b> end up pushing the <b class="color_blue">click</b> away, but it snaps back as soon as there is some space:

<div data-demo="crown_wheel_ccw"><div class="drawer_container ratio_100" data-id="crown_wheel_ccw"></div><div class="slider_assembly" data-id="crown_wheel_ccw_sl0"></div></div>

When the <b class="color_blue">click</b> snaps back and hits the <b class="color_yellow">crown wheel</b>, it makes a *clicking* sound, which explains its name.

The counterclockwise turn of the <b class="color_yellow">crown wheel</b> allows us to wind the mainspring, so let’s see what happens when we try to <b class="color_turn">turn</b> it in the opposite direction. In the simulation below, notice how the <b class="color_yellow">crown wheel’s</b> teeth jam with the <b class="color_blue">click</b>, preventing the <b class="color_yellow">crown wheel’s</b> rotation:

<div data-demo="crown_wheel_cw"><div class="drawer_container ratio_100" data-id="crown_wheel_cw"></div><div class="slider_assembly" data-id="crown_wheel_cw_sl0"></div></div>

This simple mechanism allows us to wind the mainspring by turning the <b class="color_yellow">crown wheel</b>, which you can do in the demonstration below. The <b class="color_blue">click</b> also prevents the mainspring from unwinding on its own – that’s why you can’t drag back the slider without restarting the entire simulation:

<div data-demo="crown_wheel_go"><div class="drawer_container ratio_100" data-id="crown_wheel_go"></div><div class="slider_yellow" data-id="crown_wheel_go_sl0"></div></div>

The <b class="color_hand">second hand</b> on the other side of the watch shows how the seconds are tracked, but a functional watch should show minutes and hours as well. Let’s see how this watch movement accomplishes these goals with a set of gears that form the so-called *motion works*.

## Motion Works

In our movement, the second hand is cleverly mounted on the fourth wheel of the power train since that wheel rotates once per minute with high precision. For the minute hand to turn at the correct pace, we need *some* axis to rotate 60 times slower than that. Thankfully, the designers of this watch movement used an ingenious way to harness some of that speed reduction from the other gears.

If you look closely, you can see that the small gear of the <b class="color_yellow">third wheel</b> from the other side of the watch is exposed through a little opening. We can mount a <b class="color_green">cannon pinion</b> with its <b class="color_blue">driving wheel</b> onto the center of the watch and have that <b class="color_blue">driving wheel</b> mesh with the <b class="color_yellow">small gear</b>:

<div data-demo="cannon_pinion_assembly"><div class="drawer_container ratio_100" data-id="cannon_pinion_assembly"></div><div class="slider_assembly" data-id="cannon_pinion_assembly_sl0"></div></div>

When that <b class="color_yellow">third wheel</b> rotates, it turns the <b class="color_blue">driving wheel</b> and thus the <b class="color_green">cannon pinion</b>. By mounting the minute hand on that <b class="color_green">cannon pinion</b>, we can keep track of passing minutes – the number of teeth in all the involved gears is carefully calculated to achieve the desired 60 times speed reduction compared to the second hand.

Let’s see the functional second hand and minute hand in the demonstration below. The slider lets you control the speed of flowing time so that you don’t have to wait too patiently to see hands change their position:

<div data-demo="cannon_pinion_action"><div class="drawer_container ratio_100" data-id="cannon_pinion_action"></div><div data-id="cannon_pinion_action_sl0"></div></div>

The hour hand itself needs to rotate 12 times slower than the minute hand, but we can easily achieve that using two additional gears. The intermediate <b class="color_red">minute wheel</b> meshes with the <b class="color_green">cannon pinion</b>, and the <b class="color_yellow">hour wheel</b> meshes with the pinion of that <b class="color_red">minute wheel</b>:

<div data-demo="hour_wheel_assembly"><div class="drawer_container ratio_100" data-id="hour_wheel_assembly"></div><div class="slider_assembly" data-id="hour_wheel_assembly_sl0"></div></div>

The <b class="color_yellow">hour wheel</b> can loosely rotate on the <b class="color_green">cannon pinion</b> so that they can both turn independently of each other. By putting the hour hand on that <b class="color_yellow">hour wheel</b>, we can finish assembling the mechanism that drives the hands of the watch. I’ve also attached a *dial* that has each of the twelve hours marked – it actually lets us read the time that the hands are showing:

<div data-demo="hour_wheel_action"><div class="drawer_container ratio_100" data-id="hour_wheel_action"></div><div data-id="hour_wheel_action_sl0"></div></div>

Timekeeping is the fundamental function of every watch, but many devices go beyond that by adding various additional features known as *complications*. While our movement is not very sophisticated, it still has a nice complication that shows the current day of the month right in the little window on the right side of the dial. Let’s see how this feature is implemented.

## Date

The date mechanism in this watch consists of four major parts – the <b class="color_red">jumper spring</b>, the <b class="color_green">indicator gear</b>, the <b class="color_bridge">date jumper plate</b> with its <b class="color_blue">gear</b>, and the big date ring itself with all possible 31 days imprinted on it:

<div data-demo="date_assembly"><div class="drawer_container ratio_100" data-id="date_assembly"></div><div class="slider_assembly" data-id="date_assembly_sl0"></div></div>

To explain how this mechanism works, I’ll first hide all the unrelated parts. I’ll also remove the cover from the <b class="color_green">indicator gear</b>, which reveals a <b class="color_orange">small torsion spring</b> hidden inside it. Let’s see how these pieces work together when the <b class="color_yellow">hour wheel</b> rotates. You can go back and forth in time using the slider:

<div data-demo="date_action"><div class="drawer_container ratio_100" data-id="date_action"></div><div data-id="date_action_sl0"></div></div>

As the <b class="color_yellow">hour wheel</b> turns, it rotates the <b class="color_blue">gear</b> in the <b class="color_bridge">date jumper plate</b>. The other side of that <b class="color_blue">gear</b> then turns the <b class="color_green">indicator gear</b> and the <b class="color_orange">torsion spring</b> attached to it. That <b class="color_orange">spring</b> snags onto a tooth on the date ring and gets flexed, but at some point it starts to push the date ring forward. When the ring rotates enough, the <b class="color_red">jumper spring</b> rapidly snaps the ring to the next position.

You may wonder why we need this complicated mechanism in the first place. One could naively assume that we could directly tie the rotation of the date ring to the rotation of the <b class="color_yellow">hour wheel</b>, similarly to how we rotated the <b class="color_yellow">hour wheel</b> in sync with minutes, albeit at a slower pace. Unfortunately, this would cause the current date to *continuously* rotate under the little window in the dial, making it hard to read. You can see that behavior on the left side in the demonstration below:

<div data-demo="date_flow"><div class="drawer_container ratio_60" data-id="date_flow"></div></div>

On the right side, you can see the date indicator as operated by the mechanism that we’ve just built – the date only changes around midnight. You may have realized that the date tracking in our movement is not particularly smart. This watch always counts 31 days every month, so we have to change the date a day after a shorter month occurs. Moreover, if the watch hasn’t been running for a while, the time itself may be incorrectly set. We need to find a way to adjust date and time on our watch.

Thankfully, gears driving the minute hand, the hour hand, and the date indicator are all connected, so we can adjust everything by turning a <b class="color_red">single gear</b>. I’ll briefly hide the <b class="color_yellow">hour wheel</b> to make things visible:

<div data-demo="hour_wheel_time_set"><div class="drawer_container ratio_100" data-id="hour_wheel_time_set"></div><div class="slider_red" data-id="hour_wheel_time_set_sl0"></div></div>

Notice that when we turn the <b class="color_red">minute wheel</b>, only the <b class="color_green">cannon pinion</b> turns. That <b class="color_green">pinion</b> fits tightly inside its <b class="color_blue">driving gear</b> – it usually turns with that <b class="color_blue">gear</b>. However, when the <b class="color_blue">driving gear</b> can’t rotate because it’s blocked by the rest of the gear train, the <b class="color_green">cannon pinion</b> can overpower the friction of that tight fit and rotate on its own. This lets us set time without interfering with the gear train, which could break the delicate parts.

With the <b class="color_yellow">hour wheel</b> in place, rotation of the <b class="color_red">minute wheel</b> also sets the hour, and, if we turn that <b class="color_red">gear</b> long enough, the date:

<div data-demo="hour_wheel_time_set2"><div class="drawer_container ratio_100" data-id="hour_wheel_time_set2"></div><div class="slider_red" data-id="hour_wheel_time_set2_sl0"></div></div>

With every step, our watch is becoming more complete, but we still have a few inconveniences in our way. To change the time and to wind the mainspring, we have to turn the internal gears of the movement, which normally are safely hidden inside the watch case.

Moreover, in every month that lasts fewer than 31 days, we currently have to tweak the time setting, as that’s the only way to adjust the date. Ideally, we’d find a way to set the date separately from the time.

To fix these problems, we’ll assemble the *keyless works*, which is a mechanism that will let us resolve all these issues.

## Keyless Works

Firstly, let’s look at the <b class="color_dark_gray">crown</b>, which is the main interface for operating the watch, and the <b class="color_gray">stem</b> that is attached to that crown:

<div data-demo="stem_crown"><div class="drawer_container ratio_100" data-id="stem_crown"></div></div>

The crown sits freely on the outside of the watch and is directly touched by the user. Notice that part of the stem has a square cross section. The stem carries two additional components – the <b class="color_red">winding pinion</b> and the <b class="color_blue">sliding pinion</b>. First, let’s slide them on to see how they fit:

<div data-demo="winding_sliding_pinion"><div class="drawer_container ratio_100" data-id="winding_sliding_pinion"></div><div class="slider_assembly" data-id="winding_sliding_pinion_sl0"></div></div>

The <b class="color_red">winding pinion</b> has a circular opening, so it can rotate on the <b class="color_gray">stem</b> easily. However, the <b class="color_blue">sliding pinion</b> has a *square* opening which aligns with the section of the <b class="color_gray">stem</b> that has a square shape. That square interlocking causes the <b class="color_blue">sliding pinion</b> to rotate with the <b class="color_gray">stem</b> as the <b class="color_turn">crown turns</b>:

<div data-demo="sliding_pinion_rotation"><div class="drawer_container ratio_100" data-id="sliding_pinion_rotation"></div><div class="slider_crown_turn" data-id="sliding_pinion_rotation_sl0"></div></div>

Let’s put these pieces into the main assembly. I temporarily removed the date ring so that it doesn’t get in our way:

<div data-demo="crown_stem_pinion_assembly"><div class="drawer_container ratio_100" data-id="crown_stem_pinion_assembly"></div><div class="slider_assembly" data-id="crown_stem_pinion_assembly_sl0"></div></div>

Notice that the <b class="color_red">winding pinion</b> meshes with the <b class="color_yellow">crown wheel</b> on the other side of the watch. To actually turn the <b class="color_red">winding pinion</b>, we first have to move the <b class="color_blue">sliding pinion</b> all the way towards it – I symbolize this pushing force with the <b class="color_blue">blue arrow</b> below. If we now <b class="color_turn">turn the crown</b>, the matching shape of the neighboring surfaces on the <b class="color_red">winding pinion</b> and the <b class="color_blue">sliding pinion</b> causes them to interlock. We’re ultimately able to turn the <b class="color_yellow">crown wheel</b> and the rest of the mainspring-winding machinery by <b class="color_turn">turning the crown</b> clockwise:

<div data-demo="crown_stem_pinion_turn"><div class="drawer_container ratio_100" data-id="crown_stem_pinion_turn"></div><div class="slider_crown_turn" data-id="crown_stem_pinion_turn_sl0"></div></div>

However, if we <b class="color_turn">rotate</b> the crown in the *other* direction, the shape of the neighboring surfaces will push the <b class="color_blue">sliding pinion</b> away, because the <b class="color_yellow">crown wheel</b>, and therefore the <b class="color_red">winding pinion</b>, can’t rotate in the opposite direction. This safety mechanism ensures that any forceful rotation of the crown in the “wrong” direction won’t break the movement.

It seems that we’ve achieved our goal of being able to wind the spring by simply <b class="color_turn">turning the crown</b>. Unfortunately, we still have a small problem to solve – we need something to actually exert the force that pushes the <b class="color_blue">sliding pinion</b> towards the <b class="color_red">winding pinion</b>.

Moreover, in some cases we want the <b class="color_turn">rotation of the crown</b> to serve different purposes. Other than winding the mainspring, in our watch we want to be able to adjust the date, and, separately, the time. We’ll choose each of those three actions by pulling the crown in and out.

Let’s build a mechanism that will solve these problems. Firstly, we’ll put the <b class="color_yellow">corrector lever</b> and the <b class="color_green">setting lever</b> in place:

<div data-demo="corrector_setting_level_assembly"><div class="drawer_container ratio_100" data-id="corrector_setting_level_assembly"></div><div class="slider_assembly" data-id="corrector_setting_level_assembly_sl0"></div></div>

If we now <b class="color_pull">pull the crown</b> in and out, these parts will rotate on their little pivots with a fairly complex interaction between them:

<div data-demo="corrector_setting_level_interaction"><div class="drawer_container ratio_100" data-id="corrector_setting_level_interaction"></div><div class="slider_crown_pull" data-id="corrector_setting_level_interaction_sl0"></div></div>

With the other parts in the way, it may be hard to see what’s going on, so let’s look at these components on their own. Notice the intricate interlocking that happens when we <b class="color_pull">pull the crown</b> in and out with the slider:

<div data-demo="corrector_setting_level_interaction1"><div class="drawer_container ratio_100" data-id="corrector_setting_level_interaction1"></div><div class="slider_crown_pull" data-id="corrector_setting_level_interaction1_sl0"></div></div>

A groove in the <b class="color_gray">stem</b> ends up locking with a <b class="color_red">small post</b> in the <b class="color_green">setting lever</b>, causing it to rotate as the <b class="color_pull">crown is pulled</b>. The <b class="color_orange">other post</b> on the <b class="color_green">setting lever</b> ends up pushing and hooking with the <b class="color_yellow">corrector lever</b>, making it rotate as well.

So far, the mechanism doesn’t do anything interesting, so let’s put the <b class="color_orange">setting wheel</b> on top of the <b class="color_yellow">corrector lever</b>:

<div data-demo="setting_wheel_asembly"><div class="drawer_container ratio_100" data-id="setting_wheel_asembly"></div><div class="slider_assembly" data-id="setting_wheel_asembly_sl0"></div></div>

That <b class="color_orange">wheel</b> can move freely on its post. If we now <b class="color_pull">pull the crown</b> in and out we can see that the <b class="color_orange">setting wheel</b> engages with the minute works:

<div data-demo="setting_wheel_interaction"><div class="drawer_container ratio_100" data-id="setting_wheel_interaction"></div><div class="slider_crown_pull" data-id="setting_wheel_interaction_sl0"></div></div>

By turning that <b class="color_orange">setting wheel</b>, we’ll be able to set time on the watch, but to turn that <b class="color_orange">wheel</b>, we need to slide the <b class="color_blue">sliding pinion</b> towards it so that the <b class="color_turn">rotation of the crown</b> and the attached <b class="color_blue">sliding pinion</b> rotates the <b class="color_orange">setting wheel</b>:

<div data-demo="setting_wheel_sliding_pinion_interaction"><div class="drawer_container ratio_100" data-id="setting_wheel_sliding_pinion_interaction"></div><div class="slider_crown_turn" data-id="setting_wheel_sliding_pinion_interaction_sl0"></div></div>

This poses a challenge – we need to control the position of the <b class="color_blue">sliding pinion</b> to, depending on the mode, engage the <b class="color_red">winding pinion</b> to wind the mainspring, or the <b class="color_orange">setting wheel</b> to set the time. This is where the <b class="color_cyan">yoke</b> comes in:

<div data-demo="yoke_asembly"><div class="drawer_container ratio_100" data-id="yoke_asembly"></div><div class="slider_assembly" data-id="yoke_asembly_sl0"></div></div>

In the close-up down below, you can observe that the <b class="color_cyan">yoke</b> fits into the groove on the <b class="color_blue">sliding pinion</b>, so as the <b class="color_cyan">yoke</b> rotates on its pivot, it will push the <b class="color_blue">sliding pinion</b> in and out, causing it to *slide*. Additionally, the <b class="color_cyan">yoke</b> itself is pushed by the <b class="color_green">setting lever</b> as we <b class="color_pull">pull the crown</b>:

<div data-demo="yoke_interaction"><div class="drawer_container ratio_100" data-id="yoke_interaction"></div><div class="slider_crown_pull" data-id="yoke_interaction_sl0"></div></div>

We’re almost done with this little mechanism, we just need to finish the little details. Firstly, we want to keep all the fragile pieces in place – right now nothing prevents them from falling off their careful placement. Secondly, when we <b class="color_pull">pull the crown</b>, there are no distinctive stops in its movement – by turning the crown we may accidentally change the current mode. Finally, when we <b class="color_pull">push the crown</b> all the way in to switch back to the winding mode, we want the <b class="color_cyan">yoke</b> to reliably return to its initial position. This is where the <b class="color_violet">setting lever jumper</b> comes in – it serves all three of these purposes:

<div data-demo="jumper_asembly"><div class="drawer_container ratio_100" data-id="jumper_asembly"></div><div class="slider_assembly" data-id="jumper_asembly_sl0"></div></div>

That part is <b class="color_dark_gray">screwed</b> to the mainplate, which prevents the other parts from falling out. Its various arms and legs also help to keep the things pressed down. Let’s see how the <b class="color_violet">setting lever jumper</b> helps us with the other two problems. Notice the three small grooves that I’m pointing out with the <b class="color_dark_gray">gray arrows</b>:

<div data-demo="jumper_interaction"><div class="drawer_container ratio_100" data-id="jumper_interaction"></div><div class="slider_crown_pull" data-id="jumper_interaction_sl0"></div></div>

As we <b class="color_pull">pull the crown</b> in and out, the **small post** in the <b class="color_green">setting lever</b> ends up snapping into one of those three places. To jump between the grooves, that **small post** has to bend the long arm of the <b class="color_violet">jumper</b>, which creates tension that pushes that **small post** into the closest groove. We end up with three distinct positions that all the pieces can rest in – once locked, we can reliably turn the crown without risk of accidentally changing the current mode.

Finally, on the other end of the <b class="color_violet">setting lever jumper</b>, we also have a thin section that is kept under tension against the <b class="color_cyan">yoke</b> – I’m pointing out its location with a <b class="color_dark_gray">gray arrow</b>:

<div data-demo="jumper_interaction2"><div class="drawer_container ratio_100" data-id="jumper_interaction2"></div><div class="slider_crown_pull" data-id="jumper_interaction2_sl0"></div></div>

As the <b class="color_cyan">yoke</b> rotates, that springy piece of metal wants to rotate the <b class="color_cyan">yoke</b> back. When the crown is in the date or time setting mode, the <b class="color_green">setting lever</b> prevents the <b class="color_cyan">yoke</b> from coming back, but once we return to the winding mode, that spring in the <b class="color_violet">jumper</b> will rotate the <b class="color_cyan">yoke</b> back, causing the <b class="color_blue">sliding pinion</b> to move back as well.

There is actually one additional clever bit that’s been hiding in plain sight. If you recall, we put a small <b class="color_cyan">lever</b> right on the mainplate before we started working on the winding mechanism. The short end of that <b class="color_cyan">lever</b> fits in the groove of the <b class="color_blue">sliding pinion</b>. When we <b class="color_pull">pull the crown</b> and move the <b class="color_blue">sliding pinion</b>, that <b class="color_cyan">lever</b> rotates:

<div data-demo="stop_lever_interaction"><div class="drawer_container ratio_100" data-id="stop_lever_interaction"></div><div class="slider_crown_pull" data-id="stop_lever_interaction_sl0"></div></div>

When turned all the way, that <b class="color_cyan">lever</b> rubs against the <b class="color_violet">balance wheel</b>, preventing it from moving – this stops the watch. As a result, when we <b class="color_pull">pull the crown</b> all the way out to enter the time setting mode, that <b class="color_cyan">stop lever</b> blocks the <b class="color_violet">balance wheel</b>, which stops the watch in an action known as *hacking*. This lets us set the time without the second hand changing on its own at the same time, aiding with more precise time adjustment.

Let’s look at the functions of this entire mechanism one more time with all the participating pieces in place. When the crown is fully pushed in, its <b class="color_turn">rotation</b> will rotate the <b class="color_blue">sliding pinion</b>, which turns the <b class="color_red">winding pinion</b>, and then the <b class="color_yellow">crown wheel</b>, and finally the <b class="color_green">ratchet wheel</b> to wind the mainspring:

<div data-demo="crown_wind"><div class="drawer_container ratio_100" data-id="crown_wind"></div><div class="slider_crown_turn" data-id="crown_wind_sl0"></div></div>

When the crown is pulled all the way out, its <b class="color_turn">rotation</b> turns the <b class="color_blue">sliding pinion</b>, the <b class="color_orange">setting wheel</b>, and then the <b class="color_red">minute wheel</b>, the <b class="color_yellow">hour wheel</b>, and the hidden <b class="color_green">cannon pinion</b>, which allows us to set the time:

<div data-demo="crown_time_set"><div class="drawer_container ratio_100" data-id="crown_time_set"></div><div class="slider_crown_turn" data-id="crown_time_set_sl0"></div></div>

Finally, when the crown is pushed roughly halfway through, we enter date setting mode, but to see it work, we still need to attach an additional <b class="color_dark_gray">date corrector</b> that fits into the small groove on the mainplate:

<div data-demo="crown_date_set_assembly"><div class="drawer_container ratio_100" data-id="crown_date_set_assembly"></div><div class="slider_assembly" data-id="crown_date_set_assembly_sl0"></div></div>

Notice that the <b class="color_dark_gray">date corrector</b> can freely slide up and down in that groove. If we now pull the crown out midway and <b class="color_turn">turn</b> it, we end up rotating that <b class="color_dark_gray">date corrector</b>, which then can engage with the teeth on the inside of the date ring. The <b class="color_red">date jumper spring</b> makes sure that we lock the date ring at a valid position:

<div data-demo="crown_date_set"><div class="drawer_container ratio_100" data-id="crown_date_set"></div><div class="slider_crown_turn" data-id="crown_date_set_sl0"></div></div>

Personally, I think this entire mechanism known as the *keyless works* is a real mechanical marvel. The intricate interactions are so well balanced, and each part serves many different roles. Older pocket watches were wound by a separate key, with the crown being used only to set the time, but modern watches get away with not having a winding key, which explains the *keyless* name. With just a few carefully shaped pieces and a single crown, we can control various settings of the watch. Before we move on, let’s secure the remaining pieces with the <b class="color_bridge">minute train bridge</b>:

<div data-demo="minute_bridge_assembly"><div class="drawer_container ratio_100" data-id="minute_bridge_assembly"></div><div class="slider_assembly" data-id="minute_bridge_assembly_sl0"></div></div>

We’re almost done building the watch movement. The final component that we’ll assemble will make the watch automatically wind itself as we roam around.

## Automatic Winding

When the person wearing a watch moves their arms throughout the day, the orientation of that watch in space changes quite a lot. Even during a leisurely walk, the watch swings slightly relative to the ground. Normally, all the energy used to move the watch goes to waste, but an automatic winding mechanism manages to capture some of it to wind the mainspring.

Let’s first try to understand the main idea by attaching the complete automatic winding mechanism to the watch. Its primary part is the <b class="color_blue">weight</b> that can rotate freely around the center. When that <b class="color_blue">weight</b> rotates, it drives a <b class="color_yellow">bunch of gears</b>, with the <b class="color_orange">last one</b> connecting to the <b class="color_green">ratchet wheel</b> that is used to wind the mainspring hidden inside the <b class="color_red">barrel</b>:

<div data-demo="automatic_assembly_base"><div class="drawer_container ratio_100" data-id="automatic_assembly_base"></div><div class="slider_assembly" data-id="automatic_assembly_base_sl0"></div></div>

The fact that the <b class="color_blue">weight</b> can rotate freely is critical here. In the demonstration below, you can witness what happens to the <b class="color_blue">weight</b> as you rotate the watch in space by dragging it around. Gravity works towards the bottom of this website – it always pulls the <b class="color_blue">weight</b> down, which makes it turn relative to the rest of the watch:

<div data-demo="automatic_gravity"><div class="drawer_container ratio_100" data-id="automatic_gravity"></div></div>

If you recall our discussion of watch winding, you may remember that the <b class="color_green">ratchet wheel</b> can only turn in one direction with the click preventing the mainspring from just unwinding on its own. However, the <b class="color_blue">weight</b> can swing back and forth, which would normally imply that any gear system that is connected to that <b class="color_blue">weight</b> would also rotate in both directions.

If you look at the automatic winding mechanism on its own, you can witness something unusual – as you turn the <b class="color_blue">weight</b> back and forth with the slider, the <b class="color_orange">output gear</b> turns only in *one* direction. I put a little **black dot** on that <b class="color_orange">gear</b> to make it easier to see:

<div data-demo="automatic_behavior"><div class="drawer_container ratio_100" data-id="automatic_behavior"></div><div class="slider_blue" data-id="automatic_behavior_sl0"></div></div>

To understand how this happens, let’s first look at all the parts involved in the mechanism:

<div data-demo="automatic_assembly"><div class="drawer_container ratio_100" data-id="automatic_assembly"></div><div class="slider_assembly" data-id="automatic_assembly_sl0"></div></div>

The <b class="color_green">green gear</b> is attached directly to the bottom of the <b class="color_blue">weight</b>, so when the <b class="color_blue">weight</b> rotates, that <b class="color_green">gear</b> turns the <b class="color_blue">two blue</b> gears on the underside of the <b class="color_yellow">yellow gears</b>. Most of this composition is similar to things we’ve seen before with gears kept in place by bridges. However, you may have guessed that the doubled-up pairs of <b class="color_yellow">yellow</b> and <b class="color_blue">blue</b> gears are responsible for the magic here. Let’s see how they’re constructed:

<div data-demo="reversing_wheel_assembly"><div class="drawer_container ratio_100" data-id="reversing_wheel_assembly"></div><div class="slider_assembly" data-id="reversing_wheel_assembly_sl0"></div></div>

The <b class="color_blue">blue gear</b> can rotate freely on the <b class="color_yellow">yellow gear</b>, and the fish-like <b class="color_dark_gray">levers</b> can also rotate around their axes through the holes in the <b class="color_blue">blue gear</b>. Notice that the inner part of the <b class="color_yellow">yellow gear</b> has a particular shape. In the demonstration below, I removed most of the central part of the <b class="color_blue">blue gear</b> so that you can see what’s going on inside. You can rotate that <b class="color_blue">gear</b> back and forth using the slider to see how the parts interact:

<div data-demo="reversing_wheel_interaction"><div class="drawer_container ratio_100" data-id="reversing_wheel_interaction"></div><div class="slider_blue" data-id="reversing_wheel_interaction_sl0"></div></div>

Notice that when you rotate the <b class="color_blue">blue gear</b> counterclockwise, the <b class="color_dark_gray">levers</b> just slide through the internals of the <b class="color_yellow">yellow gear</b>. However, when you rotate the <b class="color_blue">blue gear</b> *clockwise*, one of the <b class="color_dark_gray">levers</b> gets stuck, and it starts to turn the <b class="color_yellow">yellow gear</b> with it. This clever mechanism transfers power from the <b class="color_blue">blue gear</b> to the <b class="color_yellow">yellow gear</b> only in one direction.

The autowinding assembly contains *two* such gears – one will drive the <b class="color_orange">output gear</b> when turned clockwise, and one will turn that <b class="color_orange">gear</b> when turned counterclockwise. In the demonstration below, you can witness what happens when you rotate the <b class="color_green">gear</b> attached to the weight. To make things easier to see, I removed all of the nonfunctional parts:

<div data-demo="automatic_interaction"><div class="drawer_container ratio_100" data-id="automatic_interaction"></div><div class="slider_green" data-id="automatic_interaction_sl0"></div></div>

Notice that I’m highlighting a pair of <b class="color_yellow">yellow</b> and <b class="color_blue">blue</b> gears only when they’re *actively* transferring power directly from the <b class="color_green">weight gear</b> to the <b class="color_orange">output gear</b>. Only one such pair is active at a time – the other either spins idly, or acts as an intermediate to change the direction of rotation to make sure the <b class="color_orange">output gear</b> always winds the spring.

Notice that the <b class="color_orange">output gear</b> rotates very little relative to the <b class="color_green">gear</b> attached to the weight, so it takes a lot of arm swinging to fully wind the mainspring. However, over the course of a day, the automatic winding mechanism can usually ensure that the mainspring stays wound.

## The Size of it All

In all the examples so far, we had the comfort of looking at the parts at a fairly large magnification, but in this last demonstration down below, you can finally see how tiny all the components are. By dragging the slider, you can change the viewing size:

<div data-demo="credit_card_size"><div class="drawer_container ratio_100" data-id="credit_card_size"></div><div data-id="credit_card_size_sl0"></div></div>

That rounded rectangle surrounding the watch corresponds to the size of a credit card – if you have one handy, you can put it on screen and drag the slider until the card fits in that outline. Hopefully, this really puts in perspective how small all the parts we’ve talked about are.

## Further Watching and Reading

There are many YouTube channels dedicated to mechanical watches, but I particularly like [Wristwatch Revival](https://www.youtube.com/c/WristwatchRevival/videos), which is dedicated to fixing broken watches, which very often involves a complete dissection of a movement, and a repair or replacement of broken parts. Although the creator is not a professional watchmaker, the videos are packed with information and are very enjoyable to watch.

[Watchmaking](https://www.amazon.com/Watchmaking-George-Daniels/dp/0856677043) by George Daniels is a book dedicated to the process of actually *making* watches from scratch. While few will undertake this journey, the publication also explains many of the considerations required when designing a watch movement and its parts. Many of the book’s pages are accompanied by pretty technical illustrations that help to explain the concepts.

## Final Words

In the 1970s, mechanical watches started to be dethroned by quartz models, which track time by electronically counting vibrations of a quartz crystal. As technology progressed, typical watches only increased their reliance on digital circuits. Modern smart reincarnations resemble their archetypes only in shape and placement on wrists.

Mechanical watches are not as accurate as digital ones. They require maintenance and are more fragile. Despite all these drawbacks, these devices show a *true* mastery of engineering. With creative use of miniature gears, levers, and springs, a mechanical watch rises from its dormant components to become truly alive.

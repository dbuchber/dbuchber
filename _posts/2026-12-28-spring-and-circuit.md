---
layout: "post"
lang: "en"
title: "What takes the place of a spring in a circuit?"
description: "A capacitor and an inductor both store energy. A change of variables shows why either can play the role of a spring."
date: "2026-12-28 12:00:00 +0100"
topic: "research"
project: "hsa"
cover: /assets/spring.svg
cover_alt: "A spring and a resonant circuit with an inductor and capacitor."
series: "Hierarchical Semantic Attention · 01"
permalink: "/blog/spring-and-circuit/"
---
Pull a mass away from its resting position and let go. The further you pull, the harder the spring pulls back. If you wanted to build an electrical version of that experiment, which component would you choose?

I like this question because a useful first answer leads to two candidates. The spring stores energy. A capacitor stores it in an electric field, an inductor in a magnetic field. To choose between them, we need to decide what will stand for displacement.

## Follow one term
{:#mechanism}

For a linear spring with damping, the equation of motion is

**m x″ + b x′ + k x = F**

Here x measures displacement. The first derivative x′ is velocity and the second derivative x″ is acceleration. Look at the one term without a derivative. The coefficient k tells us how much restoring force we get per unit of displacement.

Choose what should play the role of force and follow that same term in the electrical equation.

{% include analogy.html %}

## A test for a model
{:#test}

Suppose a model always answers “capacitor”. In the first setting it would be right every time. If we change the convention and it keeps giving the same answer, we have learned something about the limits of that success.

This is why I want to test pairs of examples where a small change matters. Imagine a feedback loop that measures charge. If the sensor switches to current, the signal becomes the first derivative of charge. The correction moves from the restoring term to the damping term. The components can stay exactly where they are.

My first experiments focus on that smaller problem. Can a model follow the sensor through the loop and apply a rule learned in mechanics to an electrical example? Recognising the correct component under both conventions remains a broader goal.

[Explore the HSA project](/research/hsa/)

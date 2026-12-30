---
layout: "post"
lang: "en"
title: "Which speakers should play the doorbell?"
description: "How Audio Conductor routes sounds in Home Assistant by room, quiet hours and priority."
date: "2026-12-28 11:00:00 +0100"
topic: "engineering"
project: "audio-conductor"
cover: /assets/audio.svg
cover_alt: "One speaker plays the doorbell while another stays silent."
series: "Home Assistant · Audio Conductor"
permalink: "/blog/home-assistant-audio-conductor/"
---
A doorbell rings while music is playing in the living room. Someone is working upstairs and a child is asleep. Playing the chime everywhere is easy. Deciding where it belongs takes more thought.

That is the problem I built **Audio Conductor** for. It is a custom Home Assistant integration that separates the event that asks for a sound from the rules that decide which speakers should play it.

## One event, different rooms
{:#rooms}

Consider a setup with a hallway, a kitchen and a bedroom. During the day, a doorbell request might reach all three rooms. In the evening, quiet hours could exclude the bedroom. A less important notification could wait when another sound has priority.

The automation that detects the doorbell stays the same. I can adjust the routing rules in one place. That becomes useful as soon as a second automation needs to respect the same quiet hours.

## When a speaker stays silent
{:#history}

Silence can mean that the system made the right decision. The history lets me check how a request was handled before I start looking for problems with the speaker. If a room was excluded by a rule, changing the device settings would solve the wrong problem.

This first version focuses on short sounds such as chimes. Speech and music requests are separate pieces of work.

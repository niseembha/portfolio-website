# Niseem Bhattacharya

Current portfolio copy comes first. The public résumé and earlier handoff follow in separate sections. Keep their dates, roles and figures tied to their sources.

## Profile

**Name**  Niseem Bhattacharya

**Location**  Dallas, TX · Class of 2027

**Eyebrow**  Student engineer · AI + impact

**Headline**  I build the layer between signal and action.

**Introduction**  AI, machine learning, and full-stack systems across healthcare, research, automation, and community impact.

**About**  Curious by default. Persistent in practice.

### Biography

I’m Niseem Bhattacharya, a student engineer who likes turning unfamiliar problems into useful technology.

Off-screen, I’m usually watching a movie, gaming, getting food with friends, or playing basketball or golf. I’m always looking for the next hard problem—and the right people to tackle it with.

**Photo**  [assets/identity/profile-image.jpg](assets/identity/profile-image.jpg)

**Email**  niseem2008@gmail.com

### Links

**Email**  <mailto:niseem2008@gmail.com>

**GitHub**  <https://github.com/niseembha>

**LinkedIn**  <https://www.linkedin.com/in/niseem-bhattacharya-b48907363/>

**Résumé**  [assets/identity/resume.pdf](assets/identity/resume.pdf)

## Projects

### Hillion

**Case study href**  `#/projects/hillion`

**Play href**  <https://hillion.app/>

**Tagline**  My high school, reimagined as a daily 3D mystery game.

**Summary**  Every school day, players follow seven clues across a virtual Greenhill campus to identify a mystery senior.

#### Media

**Title**  [assets/hillion/web/title-screen.webp](assets/hillion/web/title-screen.webp)

**Title small**  [assets/hillion/web/title-screen-small.webp](assets/hillion/web/title-screen-small.webp)

**Field**  [assets/hillion/web/field-north-renders.webp](assets/hillion/web/field-north-renders.webp)

**Vsi**  [assets/hillion/web/vsi-renders.webp](assets/hillion/web/vsi-renders.webp)

**Walk**  [assets/hillion/web/first-clue-walk.mp4](assets/hillion/web/first-clue-walk.mp4)

**Walk poster**  [assets/hillion/web/first-clue-walk.webp](assets/hillion/web/first-clue-walk.webp)

**Clue**  [assets/hillion/web/timed-clue.webp](assets/hillion/web/timed-clue.webp)

**Yearbook**  [assets/hillion/web/my-yearbook.webp](assets/hillion/web/my-yearbook.webp)

**ID**  hillion

**Category**  Creative technology · Game development

**Date**  November 2026 – Present

**Role**  Creator & Developer (AI-assisted)

**Platform**  Web

**Technologies**  Three.js · JavaScript · WebGL2 · Cloudflare Workers · D1 · R2 · Web Audio API

#### Links

**Label**  Play Hillion  
**Href**  <https://hillion.app/>

#### Analytics

**Date**  2026-12-13

**Filters**  All-time · All Editions · All Rules

##### Metrics

**Value**  480  
**Label**  Unique players  
**Scope**  Distinct browser identities

**Value**  1,980  
**Label**  Games completed

**Value**  653  
**Label**  Archived games completed  
**Scope**  After entering via My Yearbook

**Value**  261  
**Label**  Returning players  
**Scope**  Active on at least two different days

**Campus stops**  Brinkmann Field · Phillips Athletic Entrance · VSI / STEM + Innovation Center · Briggs Clocktower · Foote Quadrangle · Fulton Upper School · Marshall Performing Arts Center

#### Database reads

**Label**  Before  
**Rows**  308521

**Label**  After  
**Rows**  947

**Clue flow**  Camera arrives · Server opens clue · Browser shows countdown · Server checks guess · Result saved

#### Case study

Back to projects

Independent creative technology project

Hillion

My high school, reimagined as a daily 3D mystery game.

Every school day, players follow seven clues across a virtual Greenhill campus to identify a mystery senior. Solving a mystery earns an achievement and fills a page in a digital yearbook.

Play Hillion

The title screen at Brinkmann Field.

Role

Creator & Developer (AI-assisted)

Timeline

November 2026 – Present

Platform

Web

Technologies

Three.js · JavaScript · WebGL2 · Cloudflare Workers · D1 · R2 · Web Audio API

Hillion in the wild

Historical snapshot · December 13, 2026

Unique players

480

Distinct browser identities

Games completed

1,980

Archived games completed

653

After entering via My Yearbook

Returning players

261

Active on at least two different days

Reporting filters · All-time · All Editions · All Rules

The idea

A daily ritual for my school.

I wanted to make something my school could look forward to each day. Setting the mystery on campus made the familiar route part of the game. Places we walk past every day became places to stop and look for an envelope.

A new senior each school day gave players a reason to come back. Once people started playing, feedback from classmates and teachers gave me a better sense of which parts were worth refining.

The 3D campus

Rebuilding Greenhill by walking it.

I walked the route in person and recorded nine clips. Paired with an annotated campus map, they helped me place entrances, paths, and the landmarks that come into view as you round a corner.

The campus is built procedurally in Three.js. I used geometry and generated textures for masonry, pavement, foliage, and signs, then added warm sunlight, soft distance fog, and a few animated peacocks. I simplified shapes to keep the places recognizable and give the camera clear sightlines.

Real footage

Early render

Revised render

North of Brinkmann Field. I opened up the sightline to the Phillips Athletic Entrance.

Real footage

Early render

Revised render

VSI courtyard. I adjusted the tree canopy and placed tables to match the route.

Seven stops on the clue route

Brinkmann Field

Phillips Athletic Entrance

VSI / STEM + Innovation Center

Briggs Clocktower

Foote Quadrangle

Fulton Upper School

Marshall Performing Arts Center

The daily mystery

From the first envelope to the reveal.

Each envelope is somewhere on campus. When you arrive and open it, you have 20 seconds to search the roster and guess. A wrong guess keeps the timer running. Skip or run out of time and the camera takes you to the next stop.

Download the campus walk clip

Walk to the envelope. A first-person approach from Brinkmann Field.

Make your guess. The timer runs as you search. Clue text is redacted.

Players can revisit unlocked clues, skip walks, enable reduced motion, replay archived mysteries, and share spoiler-free results.

Achievements & yearbook

A mystery worth keeping.

A correct guess earns an achievement based on the clue you solved, from One in a Hillion to Saved by the Bell. Each has its own icon, color, animation, and synthesized sound. An unsolved mystery earns Lost on the Hill.

The camera moves to a 3D yearbook that opens to reveal the featured senior. Between games, My Yearbook keeps completed mysteries, past achievements, and gaps you can fill by replaying archived editions.

My Yearbook, the collection players return to between mysteries. Initials are redacted.

Engineering

Under the hood.

Making daily editions cheaper to look up

To decide whether a mystery could be shown, the original queries repeatedly walked playable editions and scanned candidate rosters. I switched to indexed edition and correction lookups and a small, trigger-maintained table that records consent blockers. The browser also sends its roster version so D1 only needs to return roster data when it changes.

D1 rows read · Matched local benchmark

99.69% fewer rows read

Before

308,521

After

947

Same 24 requests across 15 fictional editions. The benchmark measured rows read in a local fixture.

A clock you can’t reset by refreshing

When the camera arrives, the browser asks the Worker to open the clue. The Worker records the opening time and deadline. The browser shows a local countdown using an estimated clock offset, while the server checks every guess against the saved deadline. Attempt revisions, unique action IDs, and guarded writes keep retries and simultaneous actions from creating conflicting results.

Camera arrives

Server opens clue

Browser shows countdown

Server checks guess

Result saved

Giving the interface priority

Spatial culling, instanced meshes, selective shadow refreshes, and adaptive pixel density reduce the GPU workload. A matched campus walk on an Apple M4 in Chrome went from 197 to 176 average draw calls, with both builds reporting 60 FPS.

In a separate SwiftShader stress test with 4× CPU throttling, the 95th-percentile browser frame interval while reading a clue improved from 450 ms to 17 ms. The optimized 3D background updated about 8.1 times per second, leaving the interface and countdown responsive.

Scoring the scene in the browser

The Web Audio API synthesizes the music, ambience, interface sounds, and achievement cues. Camera-relative panning, distance weighting, and crossfades tie sounds to the scene. Separate audio buses and voice limits keep busy moments under control.

I iterated on when a sound lands relative to a camera move, an achievement animation, and the yearbook opening so a correct guess feels immediate and the reveal has time to breathe.

Publishing a new mystery every school day

A Cloudflare Worker serves the game and its APIs. D1 holds editions, attempts, and aggregate analytics. Optional approved portraits stay in private R2 storage and are served through the Worker after access checks.

The Worker checks publication eligibility on request against the Chicago calendar, so scheduled editions unlock at midnight. The same publishing system handles consent, corrections, and withdrawals.

Development & launch

The game got better once people played it.

I built Hillion over several weeks in November and December 2026 with extensive AI-assisted coding. I came up with the concept, recorded the campus, directed the reconstruction and implementation, tested the game, and made the calls about pacing, sound, and how it should feel to play.

After I deployed it, I kept gathering feedback from classmates and teachers and checking aggregate gameplay analytics. I refined camera transitions and correct-guess feedback, added clue history and spoiler-free sharing, and kept working on rendering and database performance.

Play Hillion

### MedSight

**ID**  medsight

**Index**  01

**Date**  April 2026

**Image**  [assets/projects/MedSight.jpg](assets/projects/MedSight.jpg)

**Alt**  MedSight presentation graphic featuring a pair of smart glasses

**Featured**  True

**Award**  Best Use of ElevenLabs

**Summary**  A clinical observation platform that translates passive smart-glasses data into structured behavioral telemetry and physician-facing reports.

#### Details

Built computer-vision and LLM pipelines to quantify activity, engagement, and distraction.

Designed multi-layer analytics for trend detection and longitudinal monitoring.

Won Best Use of ElevenLabs at HackSMU VII among competing student teams.

#### Links

**Label**  View on Devpost  
**Href**  <https://devpost.com/software/medsight-bu2x7l>

**Category**  Clinical AI / HackSMU VII

**Technologies**  Computer Vision · LLMs · Clinical Analytics · ElevenLabs

#### Dialog copy

01 / 04

Inside the build

### DiaTrend

**ID**  diabetes

**Index**  02

**Subtitle**  Diabetes Screening & Longitudinal Glucose Tracking

**Date**  May 2025 — Present

**Image**  [assets/diabetes-project/diatrend-hero.png](assets/diabetes-project/diatrend-hero.png)

**Alt**  DiaTrend blue D logo with a medical cross and heartbeat line against a soft glucose-trend graphic

#### Screenshots

**Image**  [assets/diabetes-project/diatrend-home-page.png](assets/diabetes-project/diatrend-home-page.png)  
**Alt**  DiaTrend Home screen with recent glucose summaries and health tracking  
**Caption**  Home · Daily overview

**Image**  [assets/diabetes-project/diatrend-diagnostic-page.png](assets/diabetes-project/diatrend-diagnostic-page.png)  
**Alt**  DiaTrend informational ML screening screen with health inputs  
**Caption**  Screening · Saved assessments

**Image**  [assets/diabetes-project/diatrend-glucosetrends-page.png](assets/diabetes-project/diatrend-glucosetrends-page.png)  
**Alt**  DiaTrend Trends screen visualizing recorded glucose measurements over time  
**Caption**  Trends · Glucose over time

#### Stats

**Value**  2,704  
**Label**  NHANES participants

**Value**  91.5%  
**Label**  Held-out accuracy

**Value**  0.917  
**Label**  Held-out ROC-AUC

**Value**  3  
**Label**  External benchmark datasets

**Featured**  True

**Summary**  From NHANES-based ML research to a deployed FastAPI backend and a mobile app for informational diabetes screening, glucose logging, and long-term health trends.

#### Details

Developed the screening pipeline from NHANES August 2021–August 2023 data, validated the final model on held-out participants, and benchmarked it on three external diabetes datasets.

Deployed the model through FastAPI using five health inputs: glucose, diastolic blood pressure, insulin, BMI, and age.

Built the TypeScript / React Native / Expo app around four core areas—Home, Track, Trends, and Profile—for glucose logging, summaries, trend visualization, health profiles, and saved screening assessments.

Integrated Supabase authentication and health-data storage, with row-level security restricting users to their own health records.

**Research note**  Research manuscript in preparation for submission with SMU Clinical and Computer Science Professor Kasi Periyasamy.

**Screening note**  Informational screening, not a medical diagnosis tool. Held-out NHANES metrics describe model evaluation, not clinical diagnostic performance.

**Category**  SMU Research · Healthcare ML · Mobile Development

**Technologies**  React Native · TypeScript · Expo · FastAPI · Supabase · scikit-learn · NHANES

**Legacy image**  [assets/projects/diabetes.webp](assets/projects/diabetes.webp)

#### Dialog copy

02 / 04

Private build · No public project link

**Link notice**  Private build · No public project link

#### Historical resources

**Label**  Display Board  
**Href**  <https://drive.google.com/file/d/1-JsIRE4ojWB0ulnSyJsRCQfOvOFhH838/view?usp=sharing>

**Label**  Colab Notebooks  
**Href**  <https://docs.google.com/document/d/100_mn5hdXVUQiQkVFQ8cCMYLEsQMgA9KD0sDzxCyBeE/edit?tab=t.0>

### RF Time-Frequency Detection

**ID**  rf-detection

**Index**  03

**Date**  2026 — Present

**Featured**  True

#### Comparison

**Image**  [assets/fudge-ee-research/binary_sigma_1.0_snr_6.02dB.png](assets/fudge-ee-research/binary_sigma_1.0_snr_6.02dB.png)  
**Alt**  Binary time-frequency detection at 6.02 dB SNR showing a continuous rising chirp track  
**Label**  Higher SNR · 6.02 dB  
**Caption**  Clean time-frequency detection

**Image**  [assets/fudge-ee-research/binary_sigma_9.0_snr_-13.06dB.png](assets/fudge-ee-research/binary_sigma_9.0_snr_-13.06dB.png)  
**Alt**  Binary time-frequency detection at −13.06 dB SNR showing a fragmented chirp track and false detections  
**Label**  Lower SNR · −13.06 dB  
**Caption**  Fragmented time-frequency detection

#### Supporting figures

**Image**  [assets/fudge-ee-research/chirp_without_noise_real_part.png](assets/fudge-ee-research/chirp_without_noise_real_part.png)  
**Alt**  Time-domain plot of the real part of a simulated linear chirp without noise  
**Label**  Clean chirp  
**Caption**  Time-domain signal before added noise

**Image**  [assets/fudge-ee-research/chirp_with_noise_real_part.png](assets/fudge-ee-research/chirp_with_noise_real_part.png)  
**Alt**  Time-domain plot of the real part of a simulated linear chirp with added noise  
**Label**  Noisy chirp  
**Caption**  Noise obscures the underlying signal

**Summary**  Ongoing ECE research into RF detection using Fourier analysis, IQ data, filtering, and spectrograms, focused on recovering weak chirp signals in noisy environments.

**Affiliation**  Research with Dr. Gerald Fudge · East Texas A&M University

#### Details

Studied and implemented digital signal-processing foundations: sampling, digital frequency, FFTs, filtering, convolution, and frequency response.

Worked with complex-valued IQ data, magnitude and phase representations, and analytic signals; built time-domain, frequency-domain, and time-frequency views using FFTs and spectrograms.

Simulated complex linear chirps and thresholded spectrogram magnitude to produce binary detection images. Tested different SNR levels to examine when continuous tracks fragment and false detections appear.

Currently exploring clustering methods to group fragmented detections into individual time-frequency pulses.

**Progression**  Signals → Sampling → Fourier transform / FFT → Filtering → IQ data → Spectrograms → Time-frequency detection → Weak-signal fragmentation → Pulse grouping

**Category**  Electrical Engineering · Signal Processing · RF Systems

**Technologies**  Signal Processing · RF · FFT · IQ Data · Spectrograms · Fourier Analysis · Python · MATLAB

#### Dialog copy

03 / 04

From clean signal to noisy detection

**Link notice**  Private build · No public project link

### Chess Puzzle Auto-Solver

**ID**  chess

**Index**  04

**Date**  November 2025

**Image**  [assets/projects/chess-bot.webp](assets/projects/chess-bot.webp)

**Alt**  A chess puzzle interface being read by the auto-solver bot

**Featured**  False

**Summary**  A Python bot that sees an on-screen chess position, translates it to FEN, asks Stockfish for a move, and executes it autonomously.

#### Details

Detected live board state and piece positions from screen captures with OpenCV.

Translated visual board data into FEN notation for engine-selected moves.

Integrated Stockfish and PyAutoGUI for repeated autonomous puzzle execution.

#### Links

**Label**  View source  
**Href**  <https://github.com/niseembha/chess-puzzle-bot>

**Label**  Watch demo  
**Href**  <https://www.youtube.com/watch?v=jw0oQ7wH5rA>

**Category**  Computer Vision / Automation

**Technologies**  OpenCV · Stockfish · PyAutoGUI · Python

**Original image**  [assets/projects/chess-bot.png](assets/projects/chess-bot.png)

#### Dialog copy

04 / 04

### Personal Portfolio Website

**ID**  portfolio

**Source**  Résumé

**Category**  Selected Projects & Independent Work

**Technologies**  React · JavaScript · HTML · CSS · Vite

#### Links

**Href**  <https://niseembha.github.io/portfolio-website/>

**Href**  <https://github.com/niseembha/portfolio-website>

#### Details

Personal Portfolio Website | Live Site | GitHub 2026 | 5 hrs/wk, 8 wks/yr

• Designed and coded an interactive portfolio using React, JavaScript, HTML, CSS, and Vite to showcase research, projects, and academic interests.

**Media**  [assets/identity/favicon.svg](assets/identity/favicon.svg) · [assets/identity/favicon-original.svg](assets/identity/favicon-original.svg)

### GrantMate

**ID**  grantmate

**Source**  Résumé

**Category**  Research & Professional Experience

**Technologies**  Flask · React · MySQL · APIs · OpenAI API

#### Details

Datacolor.ai & InzpireU Summer 2025

AI & Data Engineering Intern 30 hrs/wk, 8 wks/yr

• Contributed to GrantMate, an AI-assisted grant platform used by five nonprofit organizations and supporting approximately 56 grant applications.

• Built automated web-scraping and data-ingestion pipelines that streamlined grant research and were estimated to save more than 200 hours of manual work.

• Developed grant-search and document-analysis features using Flask, React, MySQL, APIs, and the OpenAI API, including compatibility scoring and automated PDF information extraction.

**Related experience**  datacolor · inzpireu

## Experience

### UT Southwestern Medical Center

**ID**  stars

**Role**  Computational Biology & AI Protein Design Intern

**Program**  STARS Summer Research Program

**Lab**  Pool Lab / Dr. Allan-Hermann Pool

**Place**  Dallas, TX

**Date**  June — July 2026

**Image**  [assets/STARS/utsw-logo.gif](assets/STARS/utsw-logo.gif)

**Alt**  UT Southwestern Medical Center seal

**Summary**  Integrated mouse and human transcriptomic data to identify candidate pain-associated neuronal targets, then built computational protein-design workflows that produced 13 KCNK13 designs and 142 GPR139 docking candidates.

**Tech**  Computational Biology · Protein Design · Python · R

#### Detail

**Eyebrow**  STARS Summer Research Program · Pool Lab

**Title**  Computational design for more targeted pain research.

**Overview**  Spinal projection neurons carry sensory signals from the spinal cord to the brain, but their human molecular identities are less resolved than their mouse counterparts. This project connected cross-species single-cell analysis with AI-assisted protein design to investigate more selective ways of reaching candidate pain-associated neurons.

##### Hero

**Image**  [assets/STARS/smiling-next-to-poster.png](assets/STARS/smiling-next-to-poster.png)

**Alt**  Niseem Bhattacharya standing beside his STARS research poster at UT Southwestern

##### Sections

**Label**  Finding targets  
**Text**  Integrated a molecular atlas of mouse spinal projection neurons with human spinal-cord single-cell RNA-seq data. Cross-species label transfer identified candidate human populations corresponding to characterized mouse SPNs, and cell-surface expression analysis prioritized KCNK13 and GPR139 as potential molecular targets.

**Label**  KCNK13 · BindCraft  
**Text**  Designed candidate binders against an extracellular region of KCNK13, using residue D69 as an important design hotspot. BindCraft generated 13 accepted computational designs across four distinct protein backbones.

**Label**  GPR139 · Multistage pipeline  
**Text**  Built a complementary workflow using MetaGen, RIFDock, ProteinMPNN, and AlphaFold to generate scaffolds, dock them against GPR139, design sequences, and evaluate predicted structures. RIFDock identified 142 strong docking candidates.

##### Results

**Value**  13  
**Label**  Accepted KCNK13 computational designs

**Value**  04  
**Label**  Distinct KCNK13 protein backbones

**Value**  142  
**Label**  Strong GPR139 docking candidates

**Tools**  Python · R · Linux · BindCraft · MetaGen · RIFDock · ProteinMPNN · AlphaFold

##### Presentation

**Image**  [assets/STARS/presenting-poster.png](assets/STARS/presenting-poster.png)

**Alt**  Niseem Bhattacharya explaining his computational pain research during the STARS poster session

##### Poster

**Image**  [assets/STARS/poster-actual.jpg](assets/STARS/poster-actual.jpg)

**Alt**  Research poster summarizing cross-species spinal projection neuron analysis and computational binder design for KCNK13 and GPR139

##### Dialog copy

STARS Summer Research Program · June — July 2026

Research poster session · UT Southwestern Medical Center

Research arc

Results

Computational candidates, ready for experimental testing.

These figures describe predicted designs and docking hits—not experimentally validated binders or a clinical treatment.

Research communication

From reproducible workflows to scientific Q&A.

Presented the project at the STARS research poster session after documenting both protein-design workflows for future researchers in the lab.

Presenting the project during the STARS poster session.

The final research poster.

Open full size

### Datacolor.ai

**ID**  datacolor

**Role**  Software Engineering Intern

**Place**  McKinney, TX

**Date**  May — Aug 2025

**Image**  [assets/experience/datacolor.jpeg](assets/experience/datacolor.jpeg)

**Alt**  Datacolor.ai logo

**Href**  <https://datacolor.ai/>

**Summary**  Built the full-stack foundations of an AI grant platform: multi-source search, MySQL caching, compatibility scoring, and PDF analysis.

**Tech**  React · Flask · MySQL · OpenAI API

### InzpireU

**ID**  inzpireu

**Role**  Web Scraping & Data Extraction Intern

**Place**  Remote

**Date**  Jun — Aug 2025

**Image**  [assets/experience/inzpireu.jpeg](assets/experience/inzpireu.jpeg)

**Alt**  InzpireU star logo

**Href**  <https://www.inzpireu.com/>

**Summary**  Built authenticated scraping and data-ingestion pipelines that cleaned large grant datasets into reliable, database-ready structures.

**Tech**  Python · Requests · BeautifulSoup · Data pipelines

## Leadership

### HornetHacks

**ID**  hornethacks

**Category**  Hackathon · Leadership · Community

**Role**  Founder / Lead Organizer

**Description**  Planning and leading a student-run hackathon for the DFW high-school community, coordinating sponsorships, operations, logistics, participant planning, outreach, website development, and overall event organization.

**Image**  [assets/community/hornet-hacks.png](assets/community/hornet-hacks.png)

**Href**  <https://hornethacks.com>

**Approval**  MLH Hack Day Approved

**Support**  Google Gemini · MLH · DigitalOcean

### Table of Hope

**ID**  table-of-hope

**Category**  Nonprofit · Leadership · Community Service

**Role**  Co-Founder

**Description**  Co-founded Table of Hope Dallas to bring fresh meals to underserved communities. Organizing service efforts and coordinating a volunteer team to prepare and deliver meals with care, while raising funds to sustain the work. I also designed and launched the organization’s public website to support its service mission.

**Image**  [assets/community/tableofhope.png](assets/community/tableofhope.png)

**Href**  <https://tableofhopedallas.org/>

#### Stats

**Value**  10,000  
**Label**  meals prepared & distributed with volunteers

**Value**  $7k  
**Label**  raised to support operations & outreach

## Capabilities

### Build

**Items**  React · Next.js · JavaScript · HTML · CSS · Flask

### Model

**Items**  Python · R · PyTorch · scikit-learn · Pandas · NumPy

### Ship

**Items**  Git · GitHub · MySQL · SQLite · Raspberry Pi

### Design

**Items**  Figma · Framer · UX Design · Automation · Java

## Education

### Greenhill School

**Activity**  Basketball · 4 years

**Location**  Dallas, TX

#### SAT

**Total**  1520

**Reading writing**  730

**Math**  790

#### AP scores

**Course**  AP Physics 2  
**Score**  5

**Course**  AP United States Government and Politics  
**Score**  5

**Course**  AP Computer Science A  
**Score**  5

**Course**  AP Calculus BC  
**Score**  5

**AP note**  Remaining AP exams are planned for senior year; scores pending.

#### Recognition

Certificate of Achievement — Outstanding Accomplishment in AP Physics 2

High Honor Roll

**Label**  Class of 2027

**Image**  [assets/education/greenhill.webp](assets/education/greenhill.webp)

**Alt**  Greenhill School letter G mark

**Href**  <https://www.greenhill.org/>

**Text**  Class of 2027 · GPA 4.01 · AP Calculus BC, AP Physics 2, AP Computer Science A, Honors Applied Computer Science, Honors UX Design, Adv. Topics Tutorial - Design + Innovation, AP Physics C, AP Statistics, and Multivariable Calculus (post-AP).

**Original image**  [assets/education/greenhill.png](assets/education/greenhill.png)

### Harvard Computer Society AI Bootcamp

**Label**  Machine Learning

**Image**  [assets/education/harvardaibootcamp.webp](assets/education/harvardaibootcamp.webp)

**Alt**  Harvard Society for AI Bootcamp website

**Href**  <https://drive.google.com/file/d/1lKFoPjhPkbQp4oEjsezRjgZF1Cy68jeQ/view>

**Text**  Hands-on work in machine learning, NLP, and computer vision, including PyTorch sentiment and image-classification projects.

**Original image**  [assets/education/harvardaibootcamp.png](assets/education/harvardaibootcamp.png)

### Harvard CS50P

**Label**  Python

**Image**  [assets/education/cs50p.jpg](assets/education/cs50p.jpg)

**Alt**  Harvard CS50 Python programming course graphic

**Href**  <https://drive.google.com/file/d/1g9PXpdSNnX3UI8sUxBW_-2lvxvDlX6FG/view>

**Text**  Foundations in Python, data structures, and algorithms—completed with the chess puzzle bot as a final project.

## Honors

### HackSMU VII Winner: Best Use of ElevenLabs

**Context**  Regional · Hackathon recognition

### Kathryn and Ashley H. Priddy Young Scientist Award

**Context**  Regional · Dallas Regional Science & Engineering Fair

### National Merit Commended Student

**Context**  National recognition

### AP Scholar with Honor

**Context**  National recognition

## Creative work

### editsbyseem

**Video**  [assets/creative-section/sports-edit-trimmed.mp4](assets/creative-section/sports-edit-trimmed.mp4)

**Poster**  [assets/creative-section/sports-poster.jpg](assets/creative-section/sports-poster.jpg)

**ID**  sports

**Category**  Video Editing · Sports Media

**Role**  Sports Video Editor

**Description**  Self-taught in Premiere Pro and After Effects; creating sports mixtapes for Division I football and basketball athletes and an NBA player, earning 100K+ views.

**Metric**  100K+

**Metric label**  Total views

**Tools**  Premiere Pro · After Effects

**Preview**  Sports mixtapes

**Preview note**  Watch featured edit on Instagram

**Preview href**  <https://www.instagram.com/p/DTlulGykQQ3/>

**Action**  View edits

**Href**  <https://www.instagram.com/editsbyseem/>

**Alternate video**  [assets/creative-section/sports-edit-web.mp4](assets/creative-section/sports-edit-web.mp4)

### Anime Edits

**Video**  [assets/creative-section/anime-edit-web.mp4](assets/creative-section/anime-edit-web.mp4)

**Poster**  [assets/creative-section/anime-poster.jpg](assets/creative-section/anime-poster.jpg)

**ID**  anime

**Category**  Video Editing · Animation · Short-form Media

**Description**  A separate TikTok account for experimenting with pacing, music synchronization, transitions, effects, and short-form visual storytelling.

**Metric**  30K+

**Metric label**  Total views

**Tools**  After Effects · Premiere Pro

**Preview**  In rhythm.

**Preview note**  Watch featured edit on TikTok

**Preview href**  <https://www.tiktok.com/@meesin_editss2/video/7665584255015128333?lang=en>

**Action**  View TikTok

**Href**  <https://www.tiktok.com/@meesin_editss2?lang=en>

**Alternate video**  [assets/creative-section/anime-edit.mp4](assets/creative-section/anime-edit.mp4)

### Piano

**Video**  [assets/creative-section/piano-video.mp4](assets/creative-section/piano-video.mp4)

**Poster**  [assets/creative-section/piano-poster.jpg](assets/creative-section/piano-poster.jpg)

**ID**  piano

**Category**  Music · Performance

**Description**  About eight years at the piano—a space to interpret music and keep growing artistically. I play in recitals several times a year and perform at senior living communities.

**Metric**  ~8

**Metric label**  Years of piano

**Tools**  Recitals · Community performances

**Preview**  My favorite to play.

**Preview note**  Watch the performance on YouTube

**Preview href**  <https://www.youtube.com/watch?v=CG0Eo4DUQ1g>

**Performance note**  I know many songs; this video is a playful take on my favorite song to play.

**Action**  Watch performance

**Href**  <https://www.youtube.com/watch?v=CG0Eo4DUQ1g>

### BBU Food Reviews

**Image**  [assets/creative-section/bbu.png](assets/creative-section/bbu.png)

**Image alt**  BBU Food Reviews collage featuring noodle bowls, dumplings, and friends sharing a meal

**ID**  bbu

**Category**  Food · Friends · Just for Fun

**Description**  A casual food-review account my friends and I made just for fun—trying restaurants, rating what we eat, and keeping a visual journal of the places we visit together.

**Preview**  At the table.

**Preview note**  Our food journal on Instagram

**Preview href**  <https://www.instagram.com/bbufoodreviews/>

**Action**  View BBU

**Href**  <https://www.instagram.com/bbufoodreviews/>

## Navigation

**Label**  Experience  
**Href**  `#experience`

**Label**  Projects  
**Href**  `#projects`

**Label**  Leadership & Initiatives  
**Href**  `#leadership`

**Label**  Education  
**Href**  `#education`

**Label**  Creative Work  
**Href**  `#creative`

**Label**  About  
**Href**  `#about`

**Label**  Contact  
**Href**  `#contact`

## Section headings and interface copy

### ExperienceSection

01

Experience

Where systems met real constraints.

Research and production work across computational biology, AI, and data systems—turning ambiguous questions into reproducible technical workflows.

All work experiences

Explore research

Visit company

### ProjectShowcase

02

Selected systems

Built where the stakes get real.

Selected work in game development, clinical AI, healthcare research, and electrical engineering.

All projects

Creative technology · Game development

Winner · Best Use of ElevenLabs

Explore system

View app screens

### EducationSection

04

Learning loop

Learn. Test. Build again.

A foundation in rigorous coursework, strengthened by putting new ideas directly into working systems.

View all education

Class of 2027 · Dallas, TX

Visit school

SAT · Superscore

730 Reading & Writing · 790 Math

AP exam scores

Academic recognition · Greenhill School

View certificate

External awards

Honors & Recognition

### ImpactSection

03

Leadership & Initiatives

Building with people.

Organizations and events I help found, organize, and lead.

Sponsors & Support

Visit HornetHacks

Visit Table of Hope

### CreativeWorkSection

Creative Work

Beyond engineering.

Visual storytelling, rhythm, and a little room to experiment.

Watch the featured edit

**CapabilitiesSection**  05 · Working set · Tools follow the problem.

### ProjectsArchive

Back to selected

02

Project archive

All projects.

No filler.

A growing archive of systems, experiments, research, and tools—featured work and the useful builds in between.

05

Projects documented

Creative technology · Game development

Hillion

My high school, reimagined as a daily 3D mystery game.

Three.js

WebGL2

Cloudflare Workers

Read the case study

Play Hillion

Index / 04

Newest and featured first

### ExperienceArchive

Back to selected

01

Experience archive

All experience.

Real constraints.

Every role, research collaboration, and technical environment that shaped how I turn ambiguous problems into reliable systems.

03

Roles documented

Timeline / 03

Most recent first

### EducationArchive

Back to selected

04

Education archive

All education.

Always building.

The schools, programs, and focused courses behind the technical foundation—and the projects used to put each lesson into practice.

03

Programs documented

Learning index / 03

School, programs, and certificates

### Footer

NB

.

Designed & engineered by Niseem Bhattacharya.

Dallas, TX · 2026

**Hero**  Raw signal · Real-world impact · Drag · Click + drag to reveal my name · 004% · NB / 27 · Move your cursor — it’s watching · Explore projects · Open résumé · Portfolio / 2026 · Signal resolved — Niseem Bhattacharya · Niseem resolved into real-world impact

**About**  06 · A little more human · Curious by default. Persistent in practice. · NB / 26 · Dallas, Texas · Based in · Dallas, Texas · Currently · Class of 2027 · BUILD · QUESTION · LEARN · SHIP · · Engineering for the future · Let’s connect · niseem2008@gmail.com · GitHub · LinkedIn · Email · Résumé

**Menu**  Dallas, Texas · Building for useful impact.

**Titles**  Niseem Bhattacharya — AI, Systems & Impact · Hillion — Niseem Bhattacharya · All Projects — Niseem Bhattacharya · All Experience — Niseem Bhattacharya · All Education — Niseem Bhattacharya

**Hero**  NISEEM

**App screens**  DiaTrend · App screens · ← Previous · Next → · Close app screens

## Metadata

### Person

**@context**  <https://schema.org>

**@type**  Person

**Name**  Niseem Bhattacharya

**Url**  <https://niseembha.github.io/portfolio-website/>

**Email**  <mailto:niseem2008@gmail.com>

#### Home location

**@type**  Place

**Name**  Dallas, Texas

#### Same as

<https://github.com/niseembha>

<https://www.linkedin.com/in/niseem-bhattacharya-b48907363/>

**Knows about**  Artificial intelligence · Machine learning · Software engineering · Computer vision · Healthcare technology

**Description**  The portfolio of Niseem Bhattacharya — a student building ambitious AI, healthcare, automation, and social-impact technology.

**Og:type**  website

**Og:title**  Niseem Bhattacharya — AI, systems & impact

**Og:description**  AI, machine learning, healthcare, automation, and technology built for real-world impact.

**Og:image**  <https://niseembha.github.io/portfolio-website/assets/MedSight.jpg>

**Og:url**  <https://niseembha.github.io/portfolio-website/>

**Twitter:card**  summary_large_image

## Public résumé transcription

### Contact

Niseem Bhattacharya

Dallas, TX | niseem2008@gmail.com | 214-797-7330

Portfolio | GitHub | LinkedIn

### Education

EDUCATION

Greenhill School, Addison, TX Expected Graduation: May 2027

Senior; GPA: 4.01 Unweighted

Selected Coursework: AP Physics C, AP Statistics, Post-AP Multivariable Calculus, AP Calculus BC, AP Physics 2,

AP Computer Science A, Honors Applied Computer Science, Honors UX Design, Advanced Topics Tutorial in Design &

Innovation

Standardized Testing:

SAT: 1520 Superscore (730 Reading & Writing, 790 Math)

AP Scores: AP Calculus BC (5), AP Physics 2 (5), AP Computer Science A (5), AP United States Government and Politics

(5), AP Physics C: Mechanics (will take), AP Physics C: Electricity and Magnetism (will take), AP Statistics (will take)

Independent Academic Programs: Harvard Computer Society AI Bootcamp; Harvard CS50P; SMU Lyle Engineering

Camp

### Honors

HONORS & RECOGNITION

• National Merit Commended Student – recognized through the National Merit Scholarship Program.

• Kathryn and Ashley H. Priddy Young Scientist Award – Dallas Regional Science Fair; supported research participation in UT Southwestern's STARS program.

• Certificate of Achievement – Outstanding Accomplishment in AP Physics 2 – Greenhill School.

• AP Scholar with Honor – College Board recognition.

• High Honor Roll – Greenhill School.

### STARS

RESEARCH & PROFESSIONAL EXPERIENCE

UT Southwestern Medical Center – STARS Program, Dallas, TX June 2026 – July 2026

AI/ML Research Intern, Pool Lab – Dr. Allan-Hermann Pool 40 hrs/wk, 8 wks/yr

• Selected for UT Southwestern's competitive eight-week STARS research program.

• Combined human and mouse single-cell RNA sequencing data to study neuronal populations involved in transmitting pain signals from the spinal cord to the brain.

• Designed protein binders for KCNK13 using BindCraft, ultimately generating 13 accepted designs across four protein backbones and evaluating structural placement around an extracellular binding region.

• Built a separate GPR139 computational design workflow using MetaGen, RIFDock, ProteinMPNN, and AlphaFold, producing 142 promising docking candidates for further evaluation.

### RF research

East Texas A&M University / Greenhill Advanced Topics Tutorial Summer 2026 – Present

Signal Processing Researcher – Dr. Gerald Fudge 12 hrs/wk, 8 wks/yr

• Built Python simulations of frequency-varying chirp signals embedded in complex Gaussian noise and generated time-frequency spectrograms across progressively lower signal-to-noise ratios.

• Developed binary detection masks from spectrogram data and reduced SNR until signals fragmented, creating a controlled testbed for evaluating detection and clustering methods.

• Tested K-means, spectral, and agglomerative clustering on fragmented time-frequency detections; advancing toward wideband sensing and Nyquist Folding Receiver (NyFR) hardware experimentation.

### DiaTrend

Southern Methodist University, Dallas, TX May 2025 – Present

Machine Learning Researcher & App Developer – Prof. Kasi Periyasamy 10 hrs/wk, 40 wks/yr

• Developed DiaTrend, a full-stack diabetes risk prediction and monitoring application, expanding initial machine-learning research into a tool for tracking patient health over time.

• Cleaned and modeled 986 patient records using logistic regression, scaling, imputation, and stratified validation; achieved ROC-AUC of approximately 0.85 while restructuring the pipeline to reduce data leakage.

• Developed application features for risk estimation, glucose logging, longitudinal visualization, progression tracking, and monitoring so that model output could be interpreted over time rather than viewed as a one-time score.

• Presented the research through the Dallas Regional Science Fair and received the Kathryn and Ashley H. Priddy Young Scientist Award.

### GrantMate

Datacolor.ai & InzpireU Summer 2025

AI & Data Engineering Intern 30 hrs/wk, 8 wks/yr

• Contributed to GrantMate, an AI-assisted grant platform used by five nonprofit organizations and supporting approximately 56 grant applications.

• Built automated web-scraping and data-ingestion pipelines that streamlined grant research and were estimated to save more than 200 hours of manual work.

• Developed grant-search and document-analysis features using Flask, React, MySQL, APIs, and the OpenAI API, including compatibility scoring and automated PDF information extraction.

### MedSight

SELECTED PROJECTS & INDEPENDENT WORK

MedSight – HackSMU VII | Devpost April 2026 | 24 hrs/wk, 1 wk/yr

• Built MedSight with a team at HackSMU VII, using smart-glasses input to passively capture patient behavior and convert observations into structured information for physicians.

• Developed a computer-vision and language-model pipeline to extract behavioral signals and organize them into clinically useful summaries and trends.

• Integrated real-time voice functionality through ElevenLabs; won Best Use of ElevenLabs at HackSMU VII.

### Chess solver

Python Chess Puzzle Auto-Solver | GitHub | Demo November 2025 | 10 hrs/wk, 2 wks/yr

• Built an autonomous chess-puzzle solver for Harvard CS50P using OpenCV, Stockfish, and PyAutoGUI to connect computer vision, chess analysis, and desktop automation.

• Detected on-screen board positions, reconstructed them in FEN notation, generated engine-selected moves with Stockfish, and executed them automatically on screen.

### Portfolio

Personal Portfolio Website | Live Site | GitHub 2026 | 5 hrs/wk, 8 wks/yr

• Designed and coded an interactive portfolio using React, JavaScript, HTML, CSS, and Vite to showcase research, projects, and academic interests.

### Table of Hope

LEADERSHIP & COMMUNITY INVOLVEMENT

Table of Hope Dallas January 2025 – Present

Co-Founder & Co-President 5 hrs/wk, 40 wks/yr

• Co-founded and co-lead a student-run service organization addressing food insecurity in Dallas and India.

• Helped scale the organization to serve 10,000+ people and raise $6,000+ for food distribution and community outreach.

• Built the organization’s website, coordinated volunteers and distributions, and used recipient feedback to guide future outreach.

### HornetHacks

HornetHacks 2026 – Present

Co-Founder 10 hrs/wk, 16 wks/yr

• Co-founded an MLH-approved high-school hackathon for students across the Dallas–Fort Worth area.

• Secured sponsor support from Google Gemini and DigitalOcean and built the event website and registration platform.

• Currently leading sponsor coordination, participant outreach, school logistics, and event operations ahead of the hackathon.

### YMSL

Young Men’s Service League (YMSL) Grades 9–11

Member 2 hrs/wk, 10 wks/yr

• Completed 50+ hours of community service through YMSL, participating in volunteer projects supporting local nonprofit organizations and community needs.

### Math Lab

SCHOOL INVOLVEMENT & ACADEMIC SERVICE

Greenhill Math Lab

Volunteer Peer Tutor – Junior Year | 1 hr/wk, 25 wks/yr

• Volunteered in Greenhill’s Math Lab during junior year, helping other students work through homework, course concepts, and challenging math problems.

### Philosophy Club

Philosophy Club

Member – Junior Year | 1 hr/wk, 20 wks/yr

• Participated during junior year, discussing philosophical questions and ideas outside my regular coursework.

### Chess Club

Chess Club

Student Leader – Junior Year | 2 hrs/wk, 20 wks/yr

• Took an active role in Greenhill’s Chess Club during junior year and continued playing chess independently outside of school.

### Sports editing

CREATIVE, MUSIC & ATHLETICS

Independent Sports Video Editing – @editsbyseem

Video Editor 10 hrs/wk, 20 wks/yr | 3 years

• Self-taught Adobe Premiere Pro and After Effects to create basketball and football highlight edits, motion graphics, and short-form sports content.

• Produced videos for multiple Division I athletes and an NBA player, helping generate 100,000+ total views.

### Piano

Piano

Pianist 3 hrs/wk, 50 wks/yr | 8 years

• Studied piano for 8 years, completing the Bastien Piano Basics curriculum through Level 4 and performing in 3–4 recitals annually.

• Perform monthly at three senior-living communities, using music as an ongoing form of community service.

### Basketball

Greenhill Basketball

Boys’ JV Player & Girls’ Varsity Practice Player 7 hrs/wk, 20 wks/yr | Grades 9–12

• Played two seasons of boys’ JV basketball; moved up to varsity early sophomore year during football season.

• Served as a girls’ varsity practice player junior and senior year, providing live-game repetitions and additional competition during practices.

### Golf

Greenhill JV Golf

JV Golfer 10 hrs/wk, 10 wks/yr | Sophomore Year

• Competed on Greenhill’s JV golf team for one season while balancing basketball and other extracurricular commitments.

### Digital media

Additional Digital Media Projects

Independent creative work

• Created short-form anime video edits on TikTok, with posts receiving more than 30,000 combined views. @meesin_editss2, 3 hrs/wk, 15 wks/yr

• Help run a casual food-focused Instagram account with friends, taking responsibility for creating, editing, and publishing posts from restaurants and outings. @bbufoodreviews, 1 hr/wk, 15 wks/yr

### Skills

TECHNICAL & CREATIVE SKILLS

Programming: Python, Java, JavaScript, R

Machine Learning / Data: scikit-learn, PyTorch, Pandas, NumPy, computer vision

ECE / Research: FFTs, spectrograms, signal-processing simulation, Raspberry Pi, Linux/Ubuntu

Web / Software: React, Flask, MySQL, Git/GitHub

Design / Media: Adobe Premiere Pro, After Effects, Figma

### Embedded links

<mailto:niseem2008@gmail.com>

<https://niseembha.github.io/portfolio-website/>

<https://github.com/niseembha>

<https://www.linkedin.com/in/niseem-bhattacharya-b48907363/?isSelfProfile=true>

<https://drive.google.com/file/d/1lKFoPjhPkbQp4oEjsezRjgZF1Cy68jeQ/view>

<https://drive.google.com/file/d/1g9PXpdSNnX3UI8sUxBW_-2lvxvDlX6FG/view?usp=sharing>

<https://devpost.com/software/medsight-bu2x7l>

<https://github.com/niseembha/chess-puzzle-bot>

<https://www.youtube.com/watch?v=jw0oQ7wH5rA>

<https://niseembha.github.io/portfolio-website/>

<https://github.com/niseembha/portfolio-website>

<https://tableofhopedallas.org/>

<https://hornethacks.com/>

<https://www.instagram.com/editsbyseem/>

<https://www.tiktok.com/%40meesin_editss2?lang=en>

<https://www.instagram.com/bbufoodreviews/>

## Historical handoff · earlier wording and links

### Navigation

```text
Browser/page title:
Niseem Bhattacharya

Navigation:
Home
Work
Projects
Contact

Buttons and links:
View Projects
Get In Touch
More work
More projects
Open PDF
Back to main page
```

### Introduction

```text
Eyebrow:
Portfolio

Main heading:
Hi, I’m Niseem.

Hero statement:
I build AI tools, explore machine learning, and create technology for real-world impact.

Display phrase:
AI + IMPACT

Location card:
Based In
Dallas, TX

About Me
I build technology that solves real problems.

From creating AI tools to working on nonprofit initiatives like Table of Hope,
I enjoy exploring how technology can solve real problems and create meaningful
impact. I’m always learning, building, and looking for new challenges to tackle.

In my free time, I like watching movies and shows, playing video games, eating
with friends, and playing basketball and golf.
```

### Skills

```text
Languages:
Java
Python
JavaScript
HTML
CSS

Tools:
Git
GitHub
Visual Studio Code
Raspberry Pi
Figma
Framer

Frameworks & Libraries:
React
Next.js
Flask
scikit-learn
Pandas
NumPy
PyTorch
PyAutoGUI

Databases:
MySQL
SQLite
```

### Work

```text
Homepage section:
Work
Places where I’ve worked and learned.
These experiences have helped me develop technical skills, collaborate with
others, and apply what I’m learning to real-world problems.

All-work page:
Work
All Work Experiences
This section highlights what I build, how I approach problems, and the skills I
bring to my work. It outlines my core capabilities and areas of focus beyond the
featured projects on the homepage.
```

### Datacolor

```text
DATACOLOR.AI
Role label: Software Engineer Intern
Title: Datacolor.ai

Website card description:
Built a full-stack AI-powered grant platform integrating federal and private
data sources with scalable caching for efficient retrieval. Implemented
intelligent matching and PDF analysis to evaluate and summarize grant
opportunities for nonprofits.

Organization link:
https://datacolor.ai/

Résumé details:
Datacolor.ai, McKinney, TX
May 2025 – August 2025
Software Engineering Intern

• Built a grant search platform integrating federal and private APIs with MySQL
  for caching and retrieval.
• Implemented AI-powered matching using OpenAI API to generate nonprofit
  compatibility scores.
• Developed a full-stack web application with a Flask backend and React frontend.
• Added PDF upload and AI-driven analysis to extract and summarize grant
  applications.
```

### InzpireU

```text
INZPIREU
Role label: Web Scraping & Data Extraction Intern
Title: InzpireU

Website card description:
Built automated web-scraping pipelines using Python, Requests, and BeautifulSoup
with authenticated access to collect large-scale grant data. Parsed, cleaned,
and structured datasets into database-ready formats while implementing scalable
ingestion workflows with duplicate detection and consistency checks.

Organization link:
https://www.inzpireu.com/

Résumé details:
InzpireU, Remote
June 2025 – August 2025
Web Scraping & Data Extraction Intern

• Built automated web-scraping pipelines using Python, Requests, and
  BeautifulSoup with authenticated access.
• Parsed, cleaned, and structured large grant datasets into JSON and
  database-ready formats.
• Developed scalable ingestion workflows with duplicate detection and data
  consistency checks.
• Streamlined grant data collection processes to improve reliability and
  efficiency.
```

### School

```text
GREENHILL SCHOOL
Label: Education
Title: Greenhill School

Website card text:
Greenhill School — Addison, TX
Junior (Class of 2027) · GPA: 4.01
Relevant Coursework: AP Calculus BC, AP Physics 2, AP Computer Science A,
Honors Applied Computer Science, Honors UX Design

Organization link:
https://www.greenhill.org/

Résumé details:
Junior | Greenhill School, Addison, TX
GPA: 4.01
Expected Graduation: May 2027

Relevant Coursework: AP Calculus BC, AP Physics 2, AP Computer Science A,
Honors Applied Computer Science, Honors UX Design, Harvard AI Bootcamp,
Harvard CS50P
```

### CS50P

```text
HARVARD CS50P
Label: Education
Title: Harvard CS50's Introduction to Programming with Python

Description:
Completed Harvard's CS50's Introduction to Programming with Python, mastering
foundational programming concepts, data structures, and algorithms. Built a
python chess bot as my final project.

Certificate/link:
https://drive.google.com/file/d/1g9PXpdSNnX3UI8sUxBW_-2lvxvDlX6FG/view
```

### Bootcamp

```text
HARVARD AI BOOTCAMP
Label: Education
Title: Harvard AI Bootcamp

Description:
Completed Harvard's AI Bootcamp, gaining hands-on experience with machine
learning algorithms, natural language processing, and computer vision. Built
projects including a sentiment analysis tool and an image classifier using
PyTorch.

Certificate/link:
https://drive.google.com/file/d/1lKFoPjhPkbQp4oEjsezRjgZF1Cy68jeQ/view
```

### Table of Hope

```text
TABLE OF HOPE DALLAS
Role label: Co-Founder
Title: Table of Hope Dallas

Website card description:
Co-founded a nonprofit dedicated to cooking and delivering meals to underserved
communities, helping prepare and distribute over 1,000 meals with a volunteer
team. Designed and launched the organization’s website using Framer and led
social media efforts to grow engagement. Raised over $3,000 to support
operations and expand outreach.

Organization link:
https://tableofhopedallas.org/

Résumé details:
Table of Hope Dallas, Texas
January 2025 – Present
Co-Founder

• Co-founded a nonprofit focused on cooking and delivering meals to underserved
  communities.
• Designed and launched the organization’s website using Framer, managing
  layout, branding, and content.
• Prepared and distributed 1,000+ meals alongside a volunteer team.
• Raised over $4,000 and led social media efforts to promote events and grow
  community engagement.
```

### Projects

```text
Homepage section:
Projects
Some of the things I’ve been building.
Projects at the intersection of AI, software, research, and curiosity.

All-projects page:
Projects
All Projects
A fuller archive of the tools, research systems, and experiments I’ve built
across AI, healthcare, automation, and civic technology.
```

### Chess

```text
PYTHON CHESS PUZZLE AUTO-SOLVER BOT
Category: Chess Bot

Website summary:
Built a Python chess bot using Stockfish, OpenCV, and PyAutoGUI to automatically
solve on-screen puzzles. Used computer vision to detect board state from live
screen captures and convert it into FEN notation, enabling engine-driven move
selection and autonomous gameplay.

Demo Video:
https://www.youtube.com/watch?v=jw0oQ7wH5rA

GitHub:
https://github.com/niseembha/chess-puzzle-bot

Résumé details:
Python Chess Puzzle Auto-Solver Bot
November 2025

• Built a Python chess bot using Stockfish, PyAutoGUI, and OpenCV to solve
  on-screen puzzles.
• Used computer vision to detect board state and piece positions from live
  screen captures.
• Translated visual board data into FEN notation to drive engine-selected moves.
• Integrated automation and vision to move the mouse autonomously for repeated
  puzzle execution.
```

### Diabetes

```text
DIABETES RISK PREDICTION & PROGRESSION MODELING
Category: Diabetes Research

Website summary:
Built a diabetes risk prediction model (ROC-AUC ~0.85) using logistic regression
on 986 patient records, with a leakage-free validation pipeline. Developed a
simulation engine to model weekly progression scenarios, and conducted the
research under SMU professor Kasi Periyasamy for the Dallas Regional Science
Fair.

Display Board:
https://drive.google.com/file/d/1-JsIRE4ojWB0ulnSyJsRCQfOvOFhH838/view?usp=sharing

Colab Notebooks:
https://docs.google.com/document/d/100_mn5hdXVUQiQkVFQ8cCMYLEsQMgA9KD0sDzxCyBeE/edit?tab=t.0

Résumé details:
Diabetes Risk Prediction & Progression Modeling
May 2025 – Present

• Trained a logistic regression model on 986 patient records to predict
  diabetes risk, achieving ROC-AUC ≈ 0.85.
• Engineered a leakage-corrected stage classifier using scaling, imputation, and
  stratified validation.
• Built a simulated weekly progression engine modeling deterioration and
  intervention risk scenarios.
• Conducted research under mentorship of SMU professor Kasi Periyasamy;
  competed in Dallas Regional Science Fair.
```

### MedSight

```text
MEDSIGHT
Category: HackSMU VII Clinical AI

Website summary:
Built an AI-powered clinical observation platform at HackSMU VII that turns
passive smart-glasses data into structured behavioral telemetry and
physician-facing reports. The system captures first-person context, extracts
activity, engagement, and distraction signals, compares trends against patient
baselines, and summarizes clinically useful follow-up insights.

Devpost:
https://devpost.com/software/medsight-bu2x7l

Résumé details:
MedSight (HackSMU VII Winner)
April 2026

• Built an AI platform that converts smart-glasses data into behavioral insights
  for physicians.
• Developed computer vision and LLM pipelines to quantify activity, engagement,
  and distraction.
• Designed a multi-layer analytics system for trend detection and longitudinal
  monitoring.
• Won Best Use of ElevenLabs at HackSMU VII among competing student teams.
```

### Earlier résumé

```text
Niseem Bhattacharya
github.com/niseembha | Portfolio Website | linkedin.com/in/niseem-bhattacharya
Dallas, TX | niseem2008@gmail.com | 214-797-7330

EDUCATION
Junior | Greenhill School, Addison, TX
GPA: 4.01
Expected Graduation: May 2027

Relevant Coursework: AP Calculus BC, AP Physics 2, AP Computer Science A,
Honors Applied Computer Science, Honors UX Design, Harvard AI Bootcamp,
Harvard CS50P

SKILLS
Languages: Java, Python, JavaScript, HTML, CSS
Tools: Git, GitHub, Visual Studio Code, Raspberry Pi, Figma, Framer
Frameworks & Libraries: React, Next.js, Flask, scikit-learn, Pandas, NumPy,
PyTorch, PyAutoGUI
Databases: MySQL, SQLite

EXPERIENCE
Datacolor.ai, McKinney, TX — May 2025 – August 2025
Software Engineering Intern
• Built a grant search platform integrating federal and private APIs with MySQL
  for caching and retrieval
• Implemented AI-powered matching using OpenAI API to generate nonprofit
  compatibility scores
• Developed a full-stack web application with a Flask backend and React frontend
• Added PDF upload and AI-driven analysis to extract and summarize grant
  applications

InzpireU, Remote — June 2025 – August 2025
Web Scraping & Data Extraction Intern
• Built automated web-scraping pipelines using Python, Requests, and
  BeautifulSoup with authenticated access
• Parsed, cleaned, and structured large grant datasets into JSON and
  database-ready formats
• Developed scalable ingestion workflows with duplicate detection and data
  consistency checks
• Streamlined grant data collection processes to improve reliability and
  efficiency

PROJECTS
Python Chess Puzzle Auto-Solver Bot | GitHub | Demo Video — November 2025
• Built a Python chess bot using Stockfish, PyAutoGUI, and OpenCV to solve
  on-screen puzzles
• Used computer vision to detect board state and piece positions from live
  screen captures
• Translated visual board data into FEN notation to drive engine-selected moves
• Integrated automation and vision to move the mouse autonomously for repeated
  puzzle execution

Diabetes Risk Prediction & Progression Modeling | Colab Notebooks |
Display Board — May 2025 – Present
• Trained a logistic regression model on 986 patient records to predict diabetes
  risk, achieving ROC-AUC ≈ 0.85
• Engineered a leakage-corrected stage classifier using scaling, imputation, and
  stratified validation
• Built a simulated weekly progression engine modeling deterioration and
  intervention risk scenarios
• Conducted research under mentorship of SMU professor Kasi Periyasamy;
  competed in Dallas Regional Science Fair

MedSight (HackSMU VII Winner) | Devpost — April 2026
• Built an AI platform that converts smart-glasses data into behavioral insights
  for physicians
• Developed computer vision and LLM pipelines to quantify activity, engagement,
  and distraction
• Designed a multi-layer analytics system for trend detection and longitudinal
  monitoring
• Won Best Use of ElevenLabs at HackSMU VII among competing student teams

LEADERSHIP & COMMUNITY INVOLVEMENT
Table of Hope Dallas, Texas — January 2025 – Present
Co-Founder
• Co-founded a nonprofit focused on cooking and delivering meals to underserved
  communities
• Designed and launched the organization’s website using Framer, managing
  layout, branding, and content
• Prepared and distributed 1,000+ meals alongside a volunteer team
• Raised over $4,000 and led social media efforts to promote events and grow
  community engagement
```

### Remote resources

Python: https://cdn.simpleicons.org/python/111111

JavaScript: https://cdn.simpleicons.org/javascript/111111

HTML: https://cdn.simpleicons.org/html5/111111

CSS: https://cdn.simpleicons.org/css/111111

Git: https://cdn.simpleicons.org/git/111111

GitHub: https://cdn.simpleicons.org/github/111111

Raspberry Pi: https://cdn.simpleicons.org/raspberrypi/111111

Figma: https://cdn.simpleicons.org/figma/111111

Framer: https://cdn.simpleicons.org/framer/111111

React: https://cdn.simpleicons.org/react/111111

Next.js: https://cdn.simpleicons.org/nextdotjs/111111

Flask: https://cdn.simpleicons.org/flask/111111

scikit-learn: https://cdn.simpleicons.org/scikitlearn/111111

Pandas: https://cdn.simpleicons.org/pandas/111111

NumPy: https://cdn.simpleicons.org/numpy/111111

PyTorch: https://cdn.simpleicons.org/pytorch/111111

MySQL: https://cdn.simpleicons.org/mysql/111111

SQLite: https://cdn.simpleicons.org/sqlite/111111

<https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap>

## Media inventory

**Path**  [assets/STARS/poster-actual.jpg](assets/STARS/poster-actual.jpg)  
**Alt**  Research poster summarizing cross-species spinal projection neuron analysis and computational binder design for KCNK13 and GPR139

**Path**  [assets/STARS/presenting-poster.png](assets/STARS/presenting-poster.png)  
**Alt**  Niseem Bhattacharya explaining his computational pain research during the STARS poster session

**Path**  [assets/STARS/smiling-next-to-poster.png](assets/STARS/smiling-next-to-poster.png)  
**Alt**  Niseem Bhattacharya standing beside his STARS research poster at UT Southwestern

**Path**  [assets/STARS/utsw-logo.gif](assets/STARS/utsw-logo.gif)  
**Alt**  UT Southwestern Medical Center seal

**Path**  [assets/community/hornet-hacks.png](assets/community/hornet-hacks.png)  
**Alt**  HornetHacks geometric bee logo in mint green and white

**Path**  [assets/community/tableofhope.png](assets/community/tableofhope.png)  
**Alt**  Table of Hope Dallas seal

**Path**  [assets/creative-section/anime-edit-web.mp4](assets/creative-section/anime-edit-web.mp4)

**Path**  [assets/creative-section/anime-edit.mp4](assets/creative-section/anime-edit.mp4)

**Path**  [assets/creative-section/anime-poster.jpg](assets/creative-section/anime-poster.jpg)

**Path**  [assets/creative-section/bbu.png](assets/creative-section/bbu.png)  
**Alt**  BBU Food Reviews collage featuring noodle bowls, dumplings, and friends sharing a meal

**Path**  [assets/creative-section/piano-poster.jpg](assets/creative-section/piano-poster.jpg)

**Path**  [assets/creative-section/piano-video.mp4](assets/creative-section/piano-video.mp4)

**Path**  [assets/creative-section/sports-edit-trimmed.mp4](assets/creative-section/sports-edit-trimmed.mp4)

**Path**  [assets/creative-section/sports-edit-web.mp4](assets/creative-section/sports-edit-web.mp4)

**Path**  [assets/creative-section/sports-poster.jpg](assets/creative-section/sports-poster.jpg)

**Path**  [assets/diabetes-project/diatrend-diagnostic-page.png](assets/diabetes-project/diatrend-diagnostic-page.png)

**Path**  [assets/diabetes-project/diatrend-glucosetrends-page.png](assets/diabetes-project/diatrend-glucosetrends-page.png)

**Path**  [assets/diabetes-project/diatrend-hero.png](assets/diabetes-project/diatrend-hero.png)  
**Alt**  DiaTrend blue D logo with a medical cross and heartbeat line against a soft glucose-trend graphic

**Path**  [assets/diabetes-project/diatrend-home-page.png](assets/diabetes-project/diatrend-home-page.png)

**Path**  [assets/education/cs50p.jpg](assets/education/cs50p.jpg)  
**Alt**  Harvard CS50 Python programming course graphic

**Path**  [assets/education/greenhill.png](assets/education/greenhill.png)

**Path**  [assets/education/greenhill.webp](assets/education/greenhill.webp)  
**Alt**  Greenhill School letter G mark

**Path**  [assets/education/harvardaibootcamp.png](assets/education/harvardaibootcamp.png)

**Path**  [assets/education/harvardaibootcamp.webp](assets/education/harvardaibootcamp.webp)  
**Alt**  Harvard Society for AI Bootcamp website

**Path**  [assets/experience/datacolor.jpeg](assets/experience/datacolor.jpeg)  
**Alt**  Datacolor.ai logo

**Path**  [assets/experience/inzpireu.jpeg](assets/experience/inzpireu.jpeg)  
**Alt**  InzpireU star logo

**Path**  [assets/fudge-ee-research/binary_sigma_1.0_snr_6.02dB.png](assets/fudge-ee-research/binary_sigma_1.0_snr_6.02dB.png)  
**Alt**  Binary time-frequency detection at 6.02 dB SNR showing a continuous rising chirp track

**Path**  [assets/fudge-ee-research/binary_sigma_9.0_snr_-13.06dB.png](assets/fudge-ee-research/binary_sigma_9.0_snr_-13.06dB.png)  
**Alt**  Binary time-frequency detection at −13.06 dB SNR showing a fragmented chirp track and false detections

**Path**  [assets/fudge-ee-research/chirp_with_noise_real_part.png](assets/fudge-ee-research/chirp_with_noise_real_part.png)  
**Alt**  Time-domain plot of the real part of a simulated linear chirp with added noise

**Path**  [assets/fudge-ee-research/chirp_without_noise_real_part.png](assets/fudge-ee-research/chirp_without_noise_real_part.png)  
**Alt**  Time-domain plot of the real part of a simulated linear chirp without noise

**Path**  [assets/hillion/web/field-north-renders.webp](assets/hillion/web/field-north-renders.webp)  
**Alt**  A frame from the real northbound walk beside the early and revised 3D renders. The revision opens the view toward the athletic entrance.

**Path**  [assets/hillion/web/first-clue-walk.mp4](assets/hillion/web/first-clue-walk.mp4)

**Path**  [assets/hillion/web/first-clue-walk.webp](assets/hillion/web/first-clue-walk.webp)

**Path**  [assets/hillion/web/my-yearbook.webp](assets/hillion/web/my-yearbook.webp)  
**Alt**  The My Senior Yearbook collection screen showing completed and missing entries by month

**Path**  [assets/hillion/web/timed-clue.webp](assets/hillion/web/timed-clue.webp)  
**Alt**  An envelope next to the clue panel with a roster search field, clue history, and 15 seconds remaining

**Path**  [assets/hillion/web/title-screen-small.webp](assets/hillion/web/title-screen-small.webp)

**Path**  [assets/hillion/web/title-screen.webp](assets/hillion/web/title-screen.webp)  
**Alt**  Hillion’s title screen looking across the rendered Greenhill campus

**Path**  [assets/hillion/web/vsi-renders.webp](assets/hillion/web/vsi-renders.webp)  
**Alt**  A frame from the real VSI courtyard walk beside the early and revised 3D renders. The revision adjusts the tree canopy and places tables at the edge of the walkway.

**Path**  [assets/identity/favicon-original.svg](assets/identity/favicon-original.svg)

**Path**  [assets/identity/favicon.svg](assets/identity/favicon.svg)

**Path**  [assets/identity/profile-image.jpg](assets/identity/profile-image.jpg)  
**Alt**  Niseem Bhattacharya

**Path**  [assets/identity/resume.pdf](assets/identity/resume.pdf)

**Path**  [assets/projects/MedSight.jpg](assets/projects/MedSight.jpg)  
**Alt**  MedSight presentation graphic featuring a pair of smart glasses

**Path**  [assets/projects/chess-bot.png](assets/projects/chess-bot.png)

**Path**  [assets/projects/chess-bot.webp](assets/projects/chess-bot.webp)  
**Alt**  A chess puzzle interface being read by the auto-solver bot

**Path**  [assets/projects/diabetes.webp](assets/projects/diabetes.webp)

## Routes

`#top`

`#/projects`

`#/projects/hillion`

`#/experience`

`#/education`

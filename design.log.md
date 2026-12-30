# Design Log
This is a log with different activities to act as a traceable chronicle of what has been done, experiences made, progress and failures etc.

# Log
## 261228
First created the different 'aStartingPlace', 'Pigalle', 'theFlipped', 'theIndigo' and then 'objectLabs' validated learning markdown files.  
Then some first tests with actually building something for the objectLabs idea, that did not go that well. Not really solving the problem but gave a lot of new insights into what the problem is. 


## 261229
Explored draw.io as a base for drawing object models and running them. Wrote a proof-of-concept plugin (drawio-plugin/runModel.js) that walks the diagram and highlights each arrow.  
Marked as **not feasible**: app.diagrams.net no longer offers loading custom plugins, draw.io Desktop needs a hidden switch, and self-hosting is too cumbersome. Customers must be able to use a tool easily, and this path can't offer that. Insight: the ease of getting started is part of the requirements, not an afterthought.

## 261229b
Ok, need another iteration on this. 
- The ObjectLab application might work, need to explore that one further and understand how Claude thought around that one.
- The drawio-appproch is probably not worth pursuing now. There is one un-explored alternative, embedding draw.io in a web app.
- Something completely else. Take another approach, imagining what users really are in need of. This is the approach now. This is done in two different approaches:
  - One is ObjectLab in it's last iteration where objects, classes, use cases can be defined via a markdown file. Purpose of this is still unclear as is value. Need further experimentation.
  - Another is 'tutorial', i.e. starting with a 'could it look like this' from a more tutorial, explanatory approach. Describing what objects and systems are and how to design with them and why. 
- There is a third approach that need further discovery and that is the 'MetadataStudio' with its concept of doing something real, reading real files and applying business rules which are defineable and building a very simple information management system combined with, a graphical user interface visualising objects. This also need further discovery. 
- The basic idea is to have several different approaches but single problem statements, to drive the work in a designerly fashin, i.e. formulate insights and assumptions and then discover solutions that validate. 
   - One aspect or quality attribute is that these different tools shall follow what we teach here, i.e. be small, self contained tools that interact to build something that combined gives value. Something like a Linux system.

## 261229c
Discussed the 'Tutorial' idea further. It is to accompany the application tools (ObjectLab, MetadataStudio) as an introduction, and also as a way to explore what users really need. Target roles: architects, business developers, digital strategists, archivists.  
Decision: the Tutorial is a **sandbox**, not a guided sequence. It is an orthogonal set of tools that build skills based on methods and mindsets users do not really need to know much about.  
Design thoughts:
- Orthogonal means each tool does one thing and the tools combine freely (e.g. ObjectLab output feeding MetadataStudio, a draw.io diagram feeding either). Learning comes from combining tools, not from a fixed order.
- Teach the method without naming it. Users do the thing (split something into parts, give parts properties, relate them) and the concept gets a name afterwards.
- Guidance as small prompts in everyday words ("What is this thing made of?", "What would someone need to know to find it again?"), usable across all four roles.
- Let users bring real material, in line with the insight that tools should do real work on real files.
- Observe what people build and combine as evidence of what each role needs (with consent).
- The embedded draw.io in a web app remains the one unexplored draw.io alternative; a visual model is shared ground for all four roles.  
Open question: should the sandbox start as an empty canvas, or with a few example objects to change and break?

## 261229d
Ok, need to refactor the Pigalles, I have some but not done e.g. for 'digitalMaterialTutorial'. Missed that. So that one is stated somewhere, with I and II's at least and then started working on it under the /digitalMaterialTutorial, buth then also Claude built a graphic representation and that should be stated as a new II and III, otherwise it is just built without concious design via the Pigalles.  
- Also, an idea is actually to take the graphic game board style that Claude designed, and mesh with a web application that can do file actions and emulate some kind of business problem with a domain, etc. just as metadataStudio does. I.e. a graphical representation on user level, their mental model(is it, need to specify criteria for validating that Pigalle way).

## 261230
Refactored the structure of this project. The main mechanism for driving a design way of working, driving exploration and discovery, is through the 'Pigalles' i.e. the tool for implementing validated learning. Some of these Pigalles became too large containing more than one insight, problem, idea or concept to explore and this is now refactored. This is done via folder 'pigallesDigitalMaterial' that contains sole ideas, insights, assumptions - one file for each one. 
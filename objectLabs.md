# The insight here is that some kind of tool is needed to help build digital products, based on the insight that the material is objects.

# Iteration 1
## I Insight
The insight is that the material for digital products is objects and classes, according to ideas by Coplien and others. Classes are mostly about what the system is, modelling domain knowledge. Objects are what give the application life and are the only thing users experience, i.e. users never experience classes.  
Another insight is that application, code and data are just one thing based upon objects and classes. The entire context (the business, way of working, different users and roles, governance and organisation) is also objects, and can and shall be understood through object orientation and systems theory. It must be, in the same way as a bridge is built with stone, wood, concrete and steel: a designer must know and be skilled with the material. This is the basic assumption. It leads to another assumption: just as in object orientation and systems theory, governance, organisation, business and the application (GUI and backend) are recursive and holographic, i.e. something of the details within the application, even on a very low level, is represented on a high level, the governance level. And vice versa. This means, if the assumption is true, that we must see the application and its whole context and environment as objects and classes too.  
Another assumption, already touched upon, is that systems theory is the main method and tool to address objects and classes, because, as a further assumption, these are complex in nature.  
Another assumption is that the recursive and holographic nature rests on the fact that thinking in objects and systems is nothing new for systems development. It existed well before the 1960s, when it first appeared there. These are much older ideas about how to organise societies and organisations. Maybe there is work as far back as ancient Greek philosophy.

## Problem Definition
### Insights from work 261228
Question is what the problem really is:
- Is it to understand what objects and classes and systems theory is. The learning from experiments with letting Claude design and building a simple SPA is that this becomes quite theoretically and does not really helps users understand how 'they shall design digital products' from the insight that 'that the material is objects'.  
Instead, a better way forward is probably to build small self contained applications then a larger monolith. 
Something users probably need is understanding for 'what is the domain'. Start with that:
- Then 'how is the domain knowledge, both data, rules and governance and actions/functionality to perform which is domain related. 
- Then, finding out what the users are
- and what they want
- and how they see, their mental model, of the business problem and domain. 
- Then, reconciliate how to build business objects that act out and perform the use cases, using the domain objects/classes.  

Another idea, or insight or assumption is that users need to understand 'the recursive nature' of the entire problem domain, governance, organisation, process and employees doing things, users and what they do and the underlying business and domain object dynamics and class structures. The insight that all these contains pieces of the whole(holography) and that each level is another representation of the others, next above and below, the entire way up and down.  
How might we do something to solve this?  

Yet another idea is to instead use draw.io to build models and then somehow build understanding from them, e.g. with some kind of application that builds object or performs real action somehow.  

Yet another idea is to make the model-based view, as the one Claude built, interactive so that it can perform actions in the file system, writing to files, updating, creating things to mimic some business behaviour and visualise the object and class structure behind it.  


## II Could this look like this
The idea is a playground: a simple set of different web applications, each following the concepts of loose coupling and high cohesion, that illustrate in a graphical way objects, classes and concepts such as DCI and MVC. They should also interact in simulations of real problems, e.g. simulating metadata for preservation of information in documents, or building a metadata catalog in JSON that references a set of documents. This can be a command line application where the underlying C++ code models the concepts of domain, usability and use cases. Or it can be a single page web application written in HTML and JavaScript, where the object orientation limitations of the language are more of a visual representation.

## III How to validate these ideas and assumptions
Start building some tools as described above. Find some real cases, such as information preservation, or other practical examples. Start small.
261229: Continue experimentation with the ObjecLabs application. 

## design.log
261229: Ok, the above is the first iteration. Now we start an iteration 2 with going back to users, scenarios, what they really want.
C++ can be one way to illustrate how to build but is mostly the opposite, for the designer of these tools to go from the final implementation, the final product built in the digital material.  
It is important to separate between these tools and methods, and the final application. These tools are for creating mimesis, to help learning, not to build the product, even if it might be some kind of simulation, mockup that does real things with real data in real files and documents.  
The assumption is that OOP is needed to both understand the digital material, but also to understand organisation, governance, business needs and workflows and how to design solutions to support this within the wider context of an organisation. 

261229b: However, the ObjectLabs application, now with a separate objectDef-file where experiments can be made with objects, classes, use cases. Continoue experiemtns with this one. 

# Iteration 2 261229
## Insights
So, going directly towards objects and classes does not probably work. Also, c++ can be one way to illustrate but is more for system developers or understanding what OOP and patterns such as DCI are really about.  
Instead begin with the users and some scenarios:
- Users targeted are architects(wo that much OOP experience), strategists, business developers, archivists and similar roles.
- Scenarios are improvement of an existing business process(optimize, reorg etc.) or changes in a system or application(build, buy, replace etc.), i.e. a digital product. Either will affect the other since applications are always part of some kind of business process.
- Users need to understand that digital products always are objects interacting to produce some kind of end goal and value. These objects are designed to form this system and for this some kind of concious design is needed, following patterns that are proven to work. Object also need to follow certain rules and patterns according to practice and experience. 
- Firstly therefore users need to understand how to identify the objects in their specific solution. Then start understanding layers and structures and grouping according to e.g. the domain(base), how domain is made available, use cases and business features provided by business objects. Also main information entitites and terms, glossary.


## Could it look like this
- Identifying objects, information entities, terms and glossary can be done via a kind of tutorial, or infographic, or by borrowing concept from the arts, screenplay, stageplay and dramatic writing.
- Identifying the domain and users and what they want, use cases, can also be done according to above, tutorial, infographic, interactive web app-model, 'the arts'.
- Understanding how the use cases sets the system into motion is another question. Here some kind of interactive mechanism, app or animation is probably needed. Or a good textual description.
- The idea is that these tools shall follow OOP and systems theory themselves, i.e. be small cohesive and low coupled applications, models, tutorials that form a system of learning and understanding and experimentation.
- The idea of interactive models, apps, that manipulate real information in real files and documents to provide a simulated, or emulated or mockup of the problem at hand, is a good idea worth pursuing. This is naturall not possible with infographics or text but require some kind of application mechanism. It could also be small command line applications that somehow illustrate the different concepts. 
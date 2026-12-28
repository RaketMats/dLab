# The insight here is that some kind of tool is needed to help build digital products, based on the insight that the material is objects.

# I Insight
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


# II Could this look like this
The idea is a playground: a simple set of different web applications, each following the concepts of loose coupling and high cohesion, that illustrate in a graphical way objects, classes and concepts such as DCI and MVC. They should also interact in simulations of real problems, e.g. simulating metadata for preservation of information in documents, or building a metadata catalog in JSON that references a set of documents. This can be a command line application where the underlying C++ code models the concepts of domain, usability and use cases. Or it can be a single page web application written in HTML and JavaScript, where the object orientation limitations of the language are more of a visual representation.

# III How to validate these ideas and assumptions
Start building some tools as described above. Find some real cases, such as information preservation, or other practical examples. Start small.

# design.log

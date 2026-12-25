# Philosophy

This file holds Yona's thoughts on software engineering philosophy: the values, principles, maxims, and other wisdom that should be kept in mind while developing the software.

It's mostly not directly actionable, but it should be kept in mind when making decisions and designing.

### Theory building

[Programming is Theory Building](https://gwern.net/doc/cs/algorithm/1985-naur.pdf) and that theory is critically important.

The first and most critical job of any software engineering process is to ensure that a coherent theory is built and owned by the team authoring the software.

Without it, authors cannot think about the software, because they do not understand it.

The core of theory is the nomenclature and hierarchy of ideas that make up the domain model.

An author should be able to answer questions like:

- What is concept X?
- What makes X different from concept Y?
- Why not join X and Y into one idea?
- Where does X live in the tree of ideas: Does it describe a group or is it part of a group?

The realization of the importance of this in the agentic era is what led to the development of the [human-driven development](https://github.com/Yona-Appletree/human-driven-development) process that this repo uses.

### Answering questions

Software architecture is about providing a framework for answering questions. Where does this go? What should this be named? How should we make this decision?

**Examples:**

- Naming conventions
- Classes of IDs and similar
- Adopting standards like the [AEPs](https://aep.dev)
- Defining categories (like the zones)

### Change

Change is the heartbeat of software engineering, or "nothing is sacred."

It's what makes software different from other disciplines, and should be taken seriously.

It's critical that change be easy and smooth. 
When changing something there should always be an upgrade path that's tested and automated.

When designing anything, always ask: "how can we make this easy to change later? because it probably will."

**Examples:**

- Versioning the code
- Identifying and versioning interfaces that will change
- Migrations and tests for them
- Continuous integration, deployment, and observability

### Testing, validation, and measurement

Code is only as good as the tests that validate it, and measurement tells us how good it is.

This is kept in mind when designing and implementing every feature:

- what measurements matter?
- how do we measure them?
- how do we track them over time?
- what defines correctness? 
- what likely problems will occur with this code?
- how do we test for them?

### Build on the shoulders of giants

Research existing solutions, use established and industry-standard terminology, and adapt them for our use-cases.

The important part of existing solutions is the theory and engineering work.

Where possible, use existing solutions.
If that's not possible because of limitations of the environment, adapt them. 
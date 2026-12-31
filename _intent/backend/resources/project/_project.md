---
kind: resource
singular: project
plural: projects
path: projects/<id>
reach: global
---

# Project resource

The Project resource represents a stored project in the [Backend](../../_backend.md).

It holds the authored content of the [Project](../../../project/_project.md), its [revisions](#revisions) and any other necessary metadata.

## Revisions

Projects can change, and each time they do, a new Revision is created.

Each Revision references one or more previous Revisions, creating a graph, much like Git.

Revisions are identified by a hash-based identifier.

Logically, each Revision holds the entire [Content](#content) of the project, regardless of how it is stored.

## Content

Project Content are the authored files that make up a Project.

## Controllers

A project lists the [controllers](../controller/_controller.md) it is installed on.

A simulated controller is always available, and is not listed.

## Revisions

Every change to a project makes a new revision.

Revisions are identified by a hash of their contents.

Revisions mention their parent revision(s), which form a git-like version graph.
